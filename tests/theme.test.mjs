import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CLIENT = readFileSync(path.join(ROOT, 'client.js'), 'utf8');
const UPSTREAM = JSON.parse(readFileSync(path.join(ROOT, 'tests', 'upstream-theme-tokens.json'), 'utf8'));
const EXTRA_TOKENS = [
  '--shiki-foreground', '--shiki-background', '--shiki-token-constant', '--shiki-token-string',
  '--shiki-token-comment', '--shiki-token-keyword', '--shiki-token-parameter', '--shiki-token-function',
  '--shiki-token-string-expression', '--shiki-token-punctuation', '--shiki-token-link',
  '--dsw-focus-ring-color', '--dsw-menu-surface-fill',
];
const SCHEMES = ['light', 'dark'];
// Rendered in this order inside every component: dark artwork first, light second.
const ART_ORDER = ['dark', 'light'];

function element(type, props, ...children) {
  return { element: true, type, props: props ?? {}, children: children.flat(Infinity) };
}

function loadDefinition() {
  let definition;
  const fakeReact = { createElement: element };
  const sandbox = {
    window: { __ModuleLoader__: { load(value) { definition = value; } } },
  };
  vm.runInNewContext(CLIENT, sandbox, { filename: 'client.js' });
  assert.ok(definition, 'the module loader receives a definition');
  return { definition, sandbox, factory: () => definition.factory((name) => {
    assert.equal(name, 'react');
    return fakeReact;
  }) };
}

function makeHarness(initialPreference = 'system') {
  const state = {
    preference: initialPreference,
    setThemeCalls: [],
    tokenCalls: [],
    styleElements: [],
    effects: [],
    listeners: new Map(),
    onDisposers: [],
    registrations: [],
    injections: [],
  };
  const document = {
    createElement(tag) {
      assert.equal(tag, 'style');
      const style = { id: '', textContent: '', removed: false, remove() { this.removed = true; } };
      return style;
    },
    head: { appendChild(style) { state.styleElements.push(style); } },
  };
  const theme = {
    getTheme() { return { preference: state.preference, active: { colorScheme: state.preference === 'dark' ? 'dark' : 'light' } }; },
    setTheme(id) {
      state.setThemeCalls.push(id);
      state.preference = id;
    },
    overrideTokens(source, tokens) {
      state.tokenCalls.push({ source, tokens });
      return () => { state.tokenCalls[state.tokenCalls.length - 1].disposed = true; };
    },
  };
  const ctx = {
    effect(factory, label) {
      const dispose = factory();
      state.effects.push({ label, dispose });
      return dispose;
    },
    on(event, listener) {
      if (!state.listeners.has(event)) state.listeners.set(event, []);
      state.listeners.get(event).push(listener);
      const dispose = () => state.listeners.set(event, state.listeners.get(event).filter(value => value !== listener));
      state.onDisposers.push(dispose);
      return dispose;
    },
    theme,
    slots: {
      inject(name, factory) {
        const dispose = factory();
        state.injections.push({ name, dispose });
        return dispose;
      },
      register(options, component) {
        const entry = { options, component, disposed: false };
        state.registrations.push(entry);
        return () => { entry.disposed = true; };
      },
    },
  };
  return { ctx, state, document };
}

function run(initialPreference = 'system') {
  const { definition, sandbox, factory } = loadDefinition();
  const plugin = factory();
  const harness = makeHarness(initialPreference);
  sandbox.document = harness.document;
  plugin.apply(harness.ctx);
  return { definition, plugin, ...harness };
}

function allElements(node, out = []) {
  if (Array.isArray(node)) {
    for (const item of node) allElements(item, out);
  } else if (node && node.element === true) {
    if (typeof node.type === 'function') {
      return allElements(node.type({ ...node.props, children: node.children }), out);
    }
    out.push(node);
    for (const child of node.children) allElements(child, out);
  }
  return out;
}

function registration(state, slotName) {
  const found = state.registrations.find(({ options }) => options.name === slotName);
  assert.ok(found, `registers ${slotName}`);
  return found;
}

function hexToRgb(value) {
  const match = /^#([0-9a-f]{6})$/i.exec(value);
  if (!match) throw new Error(`expected a solid hex colour, got ${value}`);
  const raw = match[1];
  return [0, 2, 4].map(index => Number.parseInt(raw.slice(index, index + 2), 16));
}

function luminance(value) {
  const channels = hexToRgb(value).map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrast(a, b) {
  const [high, low] = [luminance(a), luminance(b)].sort((left, right) => right - left);
  return (high + 0.05) / (low + 0.05);
}

function schemeTokens(state, scheme) {
  return Object.fromEntries(
    Object.entries(state.tokenCalls[0].tokens).map(([name, pair]) => [name, pair[scheme]]),
  );
}

test('the client artifact uses the DSH module-loader contract', () => {
  const { definition, plugin } = run();
  assert.equal(definition.id, '@thestreamcode/dsh-abyssal-whale');
  assert.equal(typeof definition.factory, 'function');
  assert.deepEqual([...plugin.inject], ['slots', 'theme']);
  assert.equal(typeof plugin.apply, 'function');
});

test('applying registers one complete palette layer covering both schemes', () => {
  const { state } = run();
  assert.equal(state.tokenCalls.length, 1);
  const { source, tokens } = state.tokenCalls[0];
  assert.equal(source, '@thestreamcode/dsh-abyssal-whale');
  const names = Object.keys(tokens);
  assert.ok(names.length >= 160, `expected a full token set, got ${names.length}`);
  for (const token of UPSTREAM.tokens) assert.ok(token in tokens, `covers ${token}`);
  for (const token of EXTRA_TOKENS) assert.ok(token in tokens, `covers ${token}`);
  for (const [name, pair] of Object.entries(tokens)) {
    assert.match(name, /^--/);
    assert.ok(name.startsWith('--dsw-') || name.startsWith('--shiki-') || name === '--dsw-focus-ring-color' || name === '--dsw-menu-surface-fill', `unexpected token ${name}`);
    for (const scheme of SCHEMES) {
      const value = pair[scheme];
      assert.equal(typeof value, 'string', `${name} ${scheme} is a string`);
      assert.ok(value.length > 0, `${name} ${scheme} is populated`);
    }
  }
  // The slideshow stage is deliberately black in both palettes; everything else
  // has to be its own light value, or the theme would keep dark chrome in Light.
  const invariant = names.filter(name => tokens[name].light === tokens[name].dark);
  assert.deepEqual(invariant, ['--dsw-alias-bg-presentation-stage'], 'only the presentation stage is scheme-invariant');
  for (const name of names) assert.equal(name.startsWith('--dsw-static-'), false, 'raw primitives are not overridden');
});

test('the palette follows the host appearance and never writes the preference', () => {
  for (const preference of ['light', 'dark', 'system']) {
    const { state } = run(preference);
    assert.deepEqual(state.setThemeCalls, [], `starting on ${preference} does not force a scheme`);
    assert.equal(state.preference, preference, 'the stored preference is untouched');
    assert.equal(state.listeners.get('theme/change'), undefined, 'no theme listener is installed');
  }
});

test('the frame replaces the stock whale on home and adds the transparent seabed in chats', () => {
  const { state } = run();
  const frame = registration(state, 'conversation.hero.frame');
  assert.equal(frame.options.id, 'pixel-whale');
  assert.equal(frame.options.priority, -1, 'a lower priority shadows the shipped layer at priority 0');
  const child = { marker: 'wrapped-content' };
  const rendered = frame.component({ hero: true, children: child });
  const nodes = allElements(rendered);

  for (const scheme of SCHEMES) {
    const base = nodes.find(node => node.type === 'img' && node.props.className === `dsh-aw-art dsh-aw-art-base dsh-aw-art-${scheme}`);
    assert.ok(base, `hero rendering contains the ${scheme} pixel-art image`);
    assert.match(base.props.src, /^data:image\/webp;base64,/);
    assert.equal(base.props.alt, '');
    assert.equal(base.props.width, 1672);
    assert.equal(base.props.height, 941);
    assert.equal(base.props.draggable, false);

    const wide = nodes.find(node => node.type === 'img' && node.props.className === `dsh-aw-art dsh-aw-art-wide dsh-aw-art-${scheme}`);
    assert.ok(wide, `hero rendering contains the ${scheme} ultrawide image for CSS container selection`);
    assert.match(wide.props.src, /^data:image\/webp;base64,/);
    assert.notEqual(wide.props.src, base.props.src);
    assert.equal(wide.props.width, 3104);
    assert.equal(wide.props.height, 1380);
    assert.equal(wide.props.draggable, false);
  }

  const artSources = nodes.filter(node => node.type === 'img').map(node => node.props.src);
  assert.equal(new Set(artSources).size, 4, 'both schemes ship their own base and wide artwork');
  assert.equal(nodes.some(node => ['picture', 'source'].includes(node.type)), false, 'container queries select the image without viewport media sources');
  assert.ok(rendered.children.includes(child), 'children are rendered');
  assert.ok(nodes.some(node => node.props.className === 'dsh-aw-scene'));
  assert.equal(nodes.some(node => ['svg', 'canvas', 'script', 'iframe'].includes(node.type)), false);

  const chat = frame.component({ hero: false, children: child });
  const chatNodes = allElements(chat);
  for (const scheme of SCHEMES) {
    const seabed = chatNodes.find(node => node.type === 'img' && node.props.className === `dsh-aw-seabed dsh-aw-seabed-${scheme}`);
    assert.ok(seabed, `chat rendering contains the ${scheme} transparent seabed image`);
    assert.match(seabed.props.src, /^data:image\/webp;base64,/);
    assert.equal(seabed.props.alt, '');
    assert.equal(seabed.props.width, 1983);
    assert.equal(seabed.props.height, 793);
    assert.equal(seabed.props.draggable, false);
  }
  assert.ok(chat.children.includes(child), 'children are rendered in chats too');
  assert.ok(chatNodes.some(node => node.props.className === 'dsh-aw-chat-scene'));
  assert.equal(chatNodes.some(node => node.type === 'img' && typeof node.props.className === 'string' && /(?:^|\s)dsh-aw-art(?:\s|$)/.test(node.props.className)), false, 'hero whale is not repeated in chats');
  assert.equal(chatNodes.some(node => ['svg', 'canvas', 'script', 'iframe'].includes(node.type)), false);
});

test('the hero emblem occupies the brand slot, ships both schemes and follows the requested size', () => {
  const { state } = run();
  const mark = registration(state, 'conversation.hero.brand.mark');
  const at28 = allElements(mark.component({ size: 28 })).filter(node => node.type === 'img');
  assert.equal(at28.length, 2, 'one emblem per scheme');
  for (const [index, scheme] of ART_ORDER.entries()) {
    const node = at28[index];
    assert.equal(node.props.className, `dsh-aw-mark dsh-aw-mark-${scheme}`);
    assert.equal(node.props.width, 28);
    assert.equal(node.props.height, 28);
    assert.equal(node.props.alt, '');
    assert.equal(node.props.draggable, false);
    assert.match(node.props.src, /^data:image\/png;base64,/);
  }
  assert.notEqual(at28[0].props.src, at28[1].props.src, 'the light emblem is its own asset');
  const fallback = allElements(mark.component({})).filter(node => node.type === 'img');
  assert.equal(fallback[0].props.width, 32);
});

test('the stylesheet is present locally and contains no motion or network primitives', () => {
  const { state } = run();
  assert.equal(state.styleElements.length, 1);
  const style = state.styleElements[0];
  assert.equal(style.id, 'dsh-abyssal-whale-style');
  assert.match(style.textContent, /\.dsh-aw-scene\b/);
  assert.match(style.textContent, /\.dsh-aw-art\b/);
  assert.match(style.textContent, /\.dsh-aw-chat-scene\b/);
  assert.match(style.textContent, /\.dsh-aw-seabed\b/);
  assert.match(style.textContent, /\[data-chat-flow\]/);
  const chatBackdrop = '[data-conversation-content]:not([data-conversation-variant="embedded"]):has(.dsh-aw-chat-scene):has([data-chat-flow])';
  assert.ok(style.textContent.includes(`${chatBackdrop} [data-conversation-scroll] {`), 'only the active standalone Chat backdrop promotes its scroll box');
  assert.ok(style.textContent.includes(`${chatBackdrop} [data-composer-seat][data-conversation-region="composer"] {\n  background: transparent;\n}`), 'the active Chat backdrop removes the composer-seat bottom fade');
  assert.match(style.textContent, /\[data-conversation-content\]:not\(\[data-conversation-variant="embedded"\]\):has\(\[data-chat-flow\]\) \.dsh-aw-chat-scene \{\s*display: block;\s*\}/, 'the backdrop only displays for a non-embedded Chat flow');
  assert.doesNotMatch(style.textContent, /@keyframes|\banimation\b|\btransition\b/);
  assert.doesNotMatch(style.textContent, /url\(|@import/);
  const heightAt = style.textContent.indexOf('@media (max-height: 760px)');
  const tabletAt = style.textContent.indexOf('@media (max-width: 960px)');
  const mobileAt = style.textContent.indexOf('@media (max-width: 640px)');
  assert.ok(heightAt !== -1 && heightAt < tabletAt && tabletAt < mobileAt, 'width breakpoints override the short-window rule');
  assert.match(style.textContent, /\.dsh-aw-art-wide \{\s*display: none;\s*\}/, 'the wide hero is hidden before its query matches');
  const wideHeroAt = style.textContent.indexOf('@container (min-width: 1269px) and (min-aspect-ratio: 195/100) and (max-aspect-ratio: 5/2)');
  assert.ok(wideHeroAt > mobileAt, 'the ultrawide hero rule layers after the standard responsive rules');
  const wideHeroBlock = style.textContent.slice(wideHeroAt, style.textContent.indexOf('@container (max-width: 920px)', wideHeroAt));
  assert.match(wideHeroBlock, /\.dsh-aw-art-base \{\s*display: none;\s*\}/);
  assert.match(wideHeroBlock, /\.dsh-aw-art-wide \{\s*display: block;\s*width: 100%;\s*height: 100%;\s*object-fit: cover;\s*object-position: center bottom;\s*\}/, 'wide panes let the wide hero cover the whole pane without distortion');
  assert.equal((style.textContent.match(/container-type:\s*size/g) ?? []).length, 2, 'both decorative scene containers expose their full box to container queries');
  const compactAt = style.textContent.indexOf('@container (max-width: 920px)');
  const narrowAt = style.textContent.indexOf('@container (max-width: 520px)');
  assert.ok(compactAt > mobileAt && narrowAt > compactAt, 'container breakpoints layer the compact seabed after the base art');
  const wideAt = style.textContent.indexOf('@container (min-width: 1867px) and (min-aspect-ratio: 195/100) and (max-aspect-ratio: 5/2)');
  assert.ok(wideAt > narrowAt && wideAt < style.textContent.indexOf('@media (prefers-reduced-transparency: reduce)'), 'the ultrawide rule follows the compact layout and keeps the accessibility fallbacks last');
  const wideBlock = style.textContent.slice(wideAt, style.textContent.indexOf('@media (prefers-reduced-transparency: reduce)', wideAt));
  assert.match(wideBlock, /@container \(min-width: 1867px\) and \(min-aspect-ratio: 195\/100\) and \(max-aspect-ratio: 5\/2\) \{\s*\.dsh-aw-seabed \{\s*width: 100%;\s*\}/, 'wide panes let the seabed span the pane so the side clusters sit on its edges');
  assert.doesNotMatch(style.textContent, /@media \(min-width: 1867px\)|@media \(min-aspect-ratio:/, 'ultrawide layout selection is container-driven');
  assert.match(style.textContent, /@media \(prefers-reduced-transparency: reduce\)/);
  assert.match(style.textContent, /@media \(prefers-contrast: more\)/);
  assert.doesNotMatch(CLIENT, /setInterval|setTimeout|requestAnimationFrame|WebSocket|XMLHttpRequest|fetch\(/);
  assert.doesNotMatch(CLIENT, /from ['"]@deepseek-ai\//);
  assert.doesNotMatch(CLIENT, /<script|<image/);
});

test('each scheme paints only its own artwork and chrome', () => {
  const { state } = run();
  const css = state.styleElements[0].textContent;
  assert.match(css, /body\[data-ds-dark-theme\] \.dsh-aw-art-light,\nbody\[data-ds-dark-theme\] \.dsh-aw-seabed-light,\nbody\[data-ds-dark-theme\] \.dsh-aw-mark-light \{\s*display: none;\s*\}/, 'dark mode hides every light asset');
  assert.match(css, /body:not\(\[data-ds-dark-theme\]\) \.dsh-aw-art-dark,\nbody:not\(\[data-ds-dark-theme\]\) \.dsh-aw-seabed-dark,\nbody:not\(\[data-ds-dark-theme\]\) \.dsh-aw-mark-dark \{\s*display: none;\s*\}/, 'light mode hides every dark asset');

  // Chrome tokens are published per scheme on body, so the halo, caret and
  // selection follow the resolved appearance instead of a hardcoded palette.
  const darkBlock = css.slice(css.indexOf('body {\n  --dsh-aw-halo-edge'), css.indexOf('body:not([data-ds-dark-theme]) {'));
  const lightBlock = css.slice(css.indexOf('body:not([data-ds-dark-theme]) {'), css.indexOf('.dsh-aw-frame {'));
  assert.match(darkBlock, /--dsh-aw-caret: #82b6ff;/);
  assert.match(darkBlock, /--dsh-aw-selection: rgba\(77, 107, 254, 0\.40\);/);
  assert.match(lightBlock, /--dsh-aw-caret: #24565a;/);
  assert.match(lightBlock, /--dsh-aw-selection: rgba\(42, 96, 99, 0\.22\);/);
  for (const name of ['--dsh-aw-halo-edge', '--dsh-aw-halo-core', '--dsh-aw-halo-aura', '--dsh-aw-halo-inset', '--dsh-aw-ring', '--dsh-aw-caret', '--dsh-aw-selection', '--dsh-aw-selection-ink', '--dsh-aw-contrast-edge']) {
    assert.ok(darkBlock.includes(`${name}:`), `${name} has a dark value`);
    assert.ok(lightBlock.includes(`${name}:`), `${name} has a light value`);
  }
  assert.match(css, /\[data-composer-input\] \{\s*caret-color: var\(--dsh-aw-caret\);\s*\}/);
  assert.match(css, /::selection \{\s*background: var\(--dsh-aw-selection\);\s*color: var\(--dsh-aw-selection-ink\);\s*\}/);
});

test('chat-only composer overrides do not leak into embedded conversations or non-chat views', () => {
  const { state } = run();
  const css = state.styleElements[0].textContent;
  // Embedded conversations and non-chat views still render the frame and its
  // hidden `.dsh-aw-chat-scene`. Matching on that element alone would remove
  // the host's composer-seat fade in those surfaces even though the artwork is
  // display:none there. The shared gate requires both a real chat flow and a
  // non-embedded conversation.
  assert.doesNotMatch(css, /\[data-conversation-content\]:has\(\.dsh-aw-chat-scene\) (?:\[data-conversation-scroll\]|\[data-composer-seat\])/);
  assert.match(css, /\[data-conversation-content\]:not\(\[data-conversation-variant="embedded"\]\):has\(\[data-chat-flow\]\) \.dsh-aw-chat-scene \{\s*display: block;/);
  assert.match(css, /\[data-conversation-content\]\[data-conversation-variant="embedded"\] \.dsh-aw-chat-scene \{\s*display: none;/);
  assert.doesNotMatch(
    css,
    /\[data-conversation-content\]:not\(\[data-conversation-variant="embedded"\]\):has\(\.dsh-aw-frame\) \[data-composer-card\]/,
    'the frame alone never gates the composer glow',
  );

  // The same leak class applied to the composer glow: a standalone
  // trajectory/review body mounts the frame and the composer card but has no
  // `[data-chat-flow]`, so the chat scene stays `display: none` and the halo
  // would float over a plain surface. Every glow selector must therefore opt
  // into the hero phase (where the whale artwork is rendered) or a live Chat
  // flow, and still exclude embedded conversations.
  const withoutComments = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const glowRules = [...withoutComments.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
    .map(([, selector, body]) => ({ selector: selector.trim(), body }))
    .filter(rule => rule.selector.includes('[data-composer-card]') && !rule.selector.includes('[aria-busy'));
  assert.equal(glowRules.length, 8, 'base, focus, hover, focus-visible and three accessibility glow rules');
  for (const { selector } of glowRules) {
    for (const part of selector.split(',')) {
      const single = part.trim();
      assert.match(single, /\[data-content-phase="hero"\]|:has\(\[data-chat-flow\]\)/, `${single} requires the hero phase or a live Chat flow`);
      assert.match(single, /:not\(\[data-conversation-variant="embedded"\]\)/, `${single} excludes embedded conversations`);
    }
  }
});

test('the composer glow covers the home hero and the active Chat and respects accessibility preferences', () => {
  const { state } = run();
  const css = state.styleElements[0].textContent;
  const hero = '[data-conversation-content]:not([data-conversation-variant="embedded"])[data-content-phase="hero"]:has(.dsh-aw-frame) [data-composer-card]';
  const chat = '[data-conversation-content]:not([data-conversation-variant="embedded"]):has(.dsh-aw-frame):has([data-chat-flow]) [data-composer-card]';
  const glow = suffix => `${hero}${suffix},\n${chat}${suffix}`;

  assert.ok(css.includes(`${glow('')} {`), 'the glow base covers the hero phase and a live Chat flow');
  assert.ok(css.includes(`${glow('::before')} {`), 'the glow is painted by a dedicated pseudo-element');
  assert.ok(css.includes(`${glow(':focus-within::before')} {`), 'the halo brightens while the composer is focused');
  assert.ok(css.includes(`${glow(' button:focus-visible')} {`), 'composer controls get a visible focus ring');
  assert.ok(css.includes(`${glow(' button:hover:not(:disabled)')} {`), 'composer controls brighten on hover');
  const glowBlock = css.slice(css.indexOf(`${glow('::before')} {`), css.indexOf(`${glow(':focus-within::before')} {`));
  assert.match(glowBlock, /0 0 0 1px var\(--dsh-aw-halo-edge\)/, 'the halo edge is scheme-driven');
  assert.match(glowBlock, /0 0 24px 0 var\(--dsh-aw-halo-core\)/, 'the halo core is scheme-driven');
  assert.match(glowBlock, /0 0 64px 4px var\(--dsh-aw-halo-aura\)/, 'the halo aura is scheme-driven');

  const reducedAt = css.indexOf('@media (prefers-reduced-transparency: reduce)');
  const contrastAt = css.indexOf('@media (prefers-contrast: more)');
  assert.ok(reducedAt >= 0 && contrastAt > reducedAt, 'accessibility fallbacks follow the layout rules');
  const reducedBlock = css.slice(reducedAt, contrastAt);
  const contrastBlock = css.slice(contrastAt);
  assert.ok(reducedBlock.includes(glow('::before')), 'reduced transparency hides the halo');
  assert.match(contrastBlock, /outline: 1px solid var\(--dsh-aw-contrast-edge\)/);
  assert.ok(contrastBlock.includes(glow('::before')), 'increased contrast replaces the halo with a solid edge');
  assert.ok(contrastBlock.includes(glow('')), 'the contrast outline follows the same hero and Chat scopes');

  const compactAt = css.indexOf('@container (max-width: 920px)');
  const narrowAt = css.indexOf('@container (max-width: 520px)');
  assert.match(css.slice(compactAt, narrowAt), /opacity: 0\.48;/);
  assert.match(css.slice(narrowAt, css.indexOf('@container (min-width: 1867px)', narrowAt)), /opacity: 0\.42;/);
});

test('the compatibility layer is universal instead of plugin-specific', () => {
  const { state } = run();
  const css = state.styleElements[0].textContent;
  assert.match(css, /body \{\s*accent-color: var\(--dsw-alias-brand-primary-new-colorprimary-new-color\);\s*\}/, 'native controls in any plugin follow the accent colour');
  assert.match(css, /dialog::backdrop \{\s*background: var\(--dsw-alias-bg-mask-1\);\s*\}/, 'native dialog scrims follow the palette');
  assert.match(css, /mark \{\s*background: var\(--dsw-alias-markdown-tag\);\s*color: var\(--dsw-alias-label-primary\);\s*\}/);
  assert.doesNotMatch(css, /\.dshfs-|\.dsfs-act-|dsh-free-search/, 'no per-plugin bridge ships any more');
  assert.doesNotMatch(css, /!important/, 'the layer never forces a declaration');
  assert.doesNotMatch(css, /prefers-color-scheme/, 'scheme selection comes from the host attribute, not a media query');
});

test('the light/dark review refinements are wired to the reviewed surfaces', () => {
  const { state } = run();
  const css = state.styleElements[0].textContent;
  assert.match(
    css,
    /body \[data-composer-card\] button\[aria-busy="false"\]:disabled \{\s*background: var\(--dsw-alias-interactive-bg-hover\);\s*color: var\(--dsw-alias-label-dimmed\);\s*opacity: 1;/,
    'the idle send button gets a neutral disabled fill',
  );
  assert.match(css, /body \[data-chat-flow\] table thead th \{\s*background: var\(--dsw-alias-interactive-bg-hover\);\s*\}/, 'chat table headers get a scan band');
  assert.match(css, /body \[data-chat-flow\] :is\(p, li\) \{\s*max-width: 78ch;\s*\}/, 'prose is capped without touching tables and code');
  assert.match(
    css,
    /body:not\(\[data-ds-dark-theme\]\) \[data-message-bubble\] \{\s*outline: 1px solid var\(--dsw-specific-bubble-highlight\);\s*outline-offset: -1px;\s*\}/,
    'the light bubble gets a hairline edge',
  );
  assert.match(css, /body \[data-shortcut-modal="settings"\] h3 \{\s*color: var\(--dsw-alias-label-secondary\);\s*\}/, 'settings section headers step up to secondary');
  assert.match(css, /body:not\(\[data-ds-dark-theme\]\) \.dsh-aw-seabed \{\s*bottom: 118px;\s*opacity: 0\.32;\s*\}/, 'the light compact seabed sits lower and quieter');

  const tokens = schemeTokens(state, 'light');
  assert.equal(tokens['--dsw-specific-bubble'], '#dce9e3');
  assert.equal(tokens['--dsw-specific-bubble-highlight'], '#c6dbd3');
  assert.equal(tokens['--dsw-alias-markdown-code-block'], '#efe8da');
  assert.equal(tokens['--dsw-alias-markdown-code-block-banner'], '#e7decd');
  assert.equal(tokens['--shiki-background'], '#efe8da');
});

test('disposal removes the styles, palette layer and slot contributions', () => {
  const { state } = run();
  for (const effect of state.effects) effect.dispose();
  assert.equal(state.styleElements[0].removed, true);
  assert.equal(state.tokenCalls[0].disposed, true);
  for (const injection of state.injections) injection.dispose();
  assert.ok(state.registrations.every(entry => entry.disposed), 'slot registrations are released');
  assert.equal(state.effects.length, 2);
});

test('reapplying after disposal leaves exactly one active style, palette layer and slot pair', () => {
  const app = run('light');
  for (const effect of app.state.effects) effect.dispose();
  for (const injection of app.state.injections) injection.dispose();
  for (const dispose of app.state.onDisposers) dispose();
  app.plugin.apply(app.ctx);

  const activeStyles = app.state.styleElements.filter(style => !style.removed);
  assert.equal(activeStyles.length, 1, 'one live stylesheet after reload');
  assert.equal(activeStyles[0].id, 'dsh-abyssal-whale-style');
  assert.equal(app.state.tokenCalls.filter(call => !call.disposed).length, 1, 'one live palette layer');
  assert.equal(app.state.registrations.filter(entry => !entry.disposed).length, 2, 'one live frame and brand mark');
});

test('the dark palette keeps true-black, OLED-friendly surfaces', () => {
  const { state } = run();
  const tokens = schemeTokens(state, 'dark');
  assert.equal(tokens['--dsw-alias-bg-base'], '#000000');
  assert.equal(tokens['--dsw-alias-bg-presentation-stage'], '#000000');
  assert.equal(tokens['--dsw-specific-sidebar-fill'], '#000000');
  for (const name of ['--dsw-alias-bg-layer-1', '--dsw-alias-bg-layer-2', '--dsw-alias-bg-layer-3', '--dsw-alias-bg-overlay']) {
    assert.ok(luminance(tokens[name]) < 0.05, `${name} remains an OLED-friendly dark surface`);
  }
});

test('the light palette stays warm and never reaches pure white', () => {
  const { state } = run();
  const tokens = schemeTokens(state, 'light');
  const surfaces = [
    '--dsw-alias-bg-base', '--dsw-alias-bg-layer-1', '--dsw-alias-bg-layer-2',
    '--dsw-alias-bg-layer-3', '--dsw-alias-bg-overlay', '--dsw-specific-sidebar-fill',
    '--dsw-specific-input-major', '--dsw-alias-settings-card-fill',
  ];
  for (const name of surfaces) {
    const value = tokens[name];
    assert.notEqual(value.toLowerCase(), '#ffffff', `${name} is never pure white`);
    const [r, , b] = hexToRgb(value);
    assert.ok(r > b, `${name} stays on the warm side of neutral (r ${r} > b ${b})`);
    assert.ok(luminance(value) < 0.99, `${name} stays below full-white luminance`);
  }
  // Text keeps the theme's cobalt ink instead of a neutral black, so it is dark
  // and slightly blue; the warmth of the scheme lives in the paper surfaces.
  for (const name of ['--dsw-alias-label-primary', '--dsw-alias-label-secondary', '--dsw-alias-label-tertiary', '--dsw-alias-label-dimmed']) {
    assert.ok(luminance(tokens[name]) < 0.2, `${name} stays an ink tone`);
  }
  assert.equal(tokens['--dsw-alias-bg-presentation-stage'], '#000000', 'a slideshow stage stays black in both schemes');
});

for (const scheme of SCHEMES) {
  test(`primary semantic colour pairs meet WCAG AA in the ${scheme} palette`, () => {
    const { state } = run();
    const tokens = schemeTokens(state, scheme);
    const bgs = ['--dsw-alias-bg-base', '--dsw-alias-bg-layer-1', '--dsw-alias-bg-layer-2', '--dsw-alias-bg-layer-3', '--dsw-alias-bg-overlay', '--dsw-specific-bubble', '--dsw-specific-input-major'];
    const text = ['--dsw-alias-label-primary', '--dsw-alias-label-secondary', '--dsw-alias-label-tertiary', '--dsw-alias-label-dimmed', '--dsw-alias-link'];
    for (const bg of bgs) {
      for (const fg of text) {
        const ratio = contrast(tokens[fg], tokens[bg]);
        assert.ok(ratio >= 4.5, `${fg} on ${bg}: ${ratio.toFixed(2)}:1`);
      }
    }
    for (const fg of ['--dsw-alias-state-business-primary', '--dsw-alias-state-success-primary', '--dsw-alias-state-warn-primary', '--dsw-alias-state-error-primary', '--dsw-alias-state-done-primary']) {
      for (const bg of ['--dsw-alias-bg-base', '--dsw-alias-bg-layer-2']) {
        const ratio = contrast(tokens[fg], tokens[bg]);
        assert.ok(ratio >= 4.5, `${fg} on ${bg}: ${ratio.toFixed(2)}:1`);
      }
    }
    assert.ok(contrast(tokens['--dsw-alias-label-on-color'], tokens['--dsw-alias-button-info-fill']) >= 4.5);
    assert.ok(contrast(tokens['--dsw-alias-label-primary-foreground'], tokens['--dsw-alias-button-primary-fill']) >= 4.5);
    assert.ok(contrast(tokens['--dsw-alias-label-document-preview'], tokens['--dsw-alias-bg-document-preview']) >= 4.5);
    assert.ok(contrast(tokens['--dsw-alias-tooltip-label'], tokens['--dsw-alias-tooltip-bg']) >= 4.5);
    assert.ok(contrast(tokens['--dsw-alias-toast-label'], tokens['--dsw-alias-toast-bg']) >= 4.5);
  });

  test(`syntax tokens and diff markers remain readable on their surfaces in the ${scheme} palette`, () => {
    const { state } = run();
    const tokens = schemeTokens(state, scheme);
    const syntax = [
      '--shiki-foreground', '--shiki-token-constant', '--shiki-token-string', '--shiki-token-comment',
      '--shiki-token-keyword', '--shiki-token-parameter', '--shiki-token-function',
      '--shiki-token-string-expression', '--shiki-token-punctuation', '--shiki-token-link',
    ];
    for (const fg of syntax) {
      const ratio = contrast(tokens[fg], tokens['--shiki-background']);
      assert.ok(ratio >= 4.5, `${fg}: ${ratio.toFixed(2)}:1 on code background`);
    }
    assert.ok(contrast(tokens['--dsw-alias-file-diff-added-marker'], tokens['--dsw-alias-file-diff-added-bg']) >= 4.5);
    assert.ok(contrast(tokens['--dsw-alias-file-diff-deleted-marker'], tokens['--dsw-alias-file-diff-deleted-bg']) >= 4.5);
  });
}
