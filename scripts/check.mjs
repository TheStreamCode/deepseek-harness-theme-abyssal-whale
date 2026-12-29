import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = file => readFileSync(path.join(ROOT, file), 'utf8');
const pkg = JSON.parse(read('package.json'));

assert.equal(pkg.name, '@thestreamcode/dsh-abyssal-whale');
assert.match(pkg.version, /^\d+\.\d+\.\d+$/);
assert.equal(pkg.type, 'module');
assert.equal(pkg.license, 'MIT');
assert.equal(pkg.engines?.dsh, '^0.4.0-rc.1');
assert.equal(pkg.dsh?.bundle?.patch, './cordis.patch.yml');
assert.equal(pkg.dsh?.client?.platform, 'web');
assert.equal(pkg.dsh?.client?.immediately, undefined, 'client bundle is not stage-one prefetched');
assert.ok(pkg.dsh.client.inject.includes('@deepseek-ai/dsh-client-ui-conversation'));
assert.ok(pkg.dsh.client.inject.includes('@deepseek-ai/dsh-client-ui-theme'));
assert.equal(pkg.repository?.url, 'git+https://github.com/TheStreamCode/deepseek-harness-theme-abyssal-whale.git');

for (const [subpath, target] of Object.entries(pkg.exports)) {
  if (subpath.includes('*')) {
    const dir = path.dirname(target);
    assert.ok(existsSync(path.join(ROOT, dir)), `export directory ${dir}`);
    assert.ok(readdirSync(path.join(ROOT, dir)).some(name => name.endsWith('.json')), `export files in ${dir}`);
  } else {
    assert.ok(existsSync(path.join(ROOT, target)), `export ${subpath} -> ${target}`);
  }
}

const requiredFiles = ['index.js', 'client.js', 'cordis.patch.yml', 'icon.png', 'icon-light.png', 'art/hero.webp', 'art/hero-wide.webp', 'art/seabed.webp', 'art/hero-light.webp', 'art/hero-wide-light.webp', 'art/seabed-light.webp', 'docs/preview.webp', 'docs/chat-preview.webp', 'docs/preview-light.webp', 'docs/chat-preview-light.webp', 'docs/seabed-preview.webp', 'docs/visual-qa.md', 'docs/artwork.md', 'docs/ultrawide.md', 'docs/GUIDE.md', 'README.md', 'LICENSE', 'CODE_OF_CONDUCT.md', 'SUPPORT.md', 'AGENTS.md', 'TRADEMARKS.md', '.editorconfig', '.github/CODEOWNERS', '.github/FUNDING.yml', '.github/PULL_REQUEST_TEMPLATE.md', '.github/ISSUE_TEMPLATE/feature_request.yml', 'locale/en.json', 'scripts/light-art.py', 'scripts/embed-art.mjs'];
for (const file of requiredFiles) assert.ok(existsSync(path.join(ROOT, file)), `required file ${file}`);
for (const entry of pkg.files) {
  if (entry.includes('*')) {
    const dir = path.dirname(entry);
    assert.ok(existsSync(path.join(ROOT, dir)), `packaged directory ${dir}`);
    assert.ok(readdirSync(path.join(ROOT, dir)).length > 0, `packaged directory ${dir} is not empty`);
  } else {
    assert.ok(existsSync(path.join(ROOT, entry)), `packaged entry ${entry}`);
  }
}

const patch = read('cordis.patch.yml');
assert.match(patch, /^- insert:\s*$/m);
assert.match(patch, /^\s+- id: abyssal-whale\s*$/m);
// The row name must stay inside the inserted list item, one level deeper than
// `- id:`; a flatter line parses as an entry without a name and fails to mount.
assert.match(
  patch,
  /^- insert:\n {4}- id: abyssal-whale\n {6}name: '@thestreamcode\/dsh-abyssal-whale'\s*$/m,
  'cordis.patch.yml inserts the theme row with its name at the row indentation',
);

const client = read('client.js');
assert.equal((client.match(/window\.__ModuleLoader__\.load\(/g) ?? []).length, 1);
assert.ok(client.includes("id: '@thestreamcode/dsh-abyssal-whale'"));
assert.ok(!/from ['"]@deepseek-ai\//.test(client), 'no direct Harness package imports');
assert.ok(!/\bimport\s|\bexport\s+(function|const|default)/.test(client), 'client artifact has no ESM syntax');
assert.ok(!/https?:\/\//.test(client), 'client makes no external references');
assert.ok(!/setInterval|setTimeout|requestAnimationFrame|fetch\(|WebSocket|XMLHttpRequest|localStorage/.test(client));
assert.ok(!/sessionStorage|location\.reload/.test(client), 'no reload or debug hooks');
assert.ok(!/setTheme/.test(client), 'the theme never writes the Appearance preference');

const icon = readFileSync(path.join(ROOT, 'icon.png'));
const iconBytes = icon.length;
assert.ok(iconBytes <= 256 * 1024, 'plugin icon within DSH 256 KiB limit');
assert.deepEqual([...icon.subarray(0, 8)], [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a], 'icon is a PNG');
assert.equal(icon.readUInt32BE(16), 512, 'icon width');
assert.equal(icon.readUInt32BE(20), 512, 'icon height');
assert.equal(icon[25], 6, 'icon has an alpha channel');

const iconLight = readFileSync(path.join(ROOT, 'icon-light.png'));
assert.ok(iconLight.length <= 256 * 1024, 'light plugin icon within DSH 256 KiB limit');
assert.deepEqual([...iconLight.subarray(0, 8)], [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a], 'light icon is a PNG');
assert.equal(iconLight.readUInt32BE(16), 512, 'light icon width');
assert.equal(iconLight.readUInt32BE(20), 512, 'light icon height');
assert.equal(iconLight[25], 6, 'light icon has an alpha channel');

const hero = readFileSync(path.join(ROOT, 'art/hero.webp'));
assert.equal(hero.subarray(0, 4).toString('ascii'), 'RIFF');
assert.equal(hero.subarray(8, 12).toString('ascii'), 'WEBP');
assert.ok(hero.length < 300 * 1024, 'hero artwork is a compact web asset');

const heroWide = readFileSync(path.join(ROOT, 'art/hero-wide.webp'));
assert.equal(heroWide.subarray(0, 4).toString('ascii'), 'RIFF');
assert.equal(heroWide.subarray(8, 12).toString('ascii'), 'WEBP');
assert.ok(heroWide.length < 300 * 1024, 'ultrawide hero artwork is a compact web asset');

const heroLight = readFileSync(path.join(ROOT, 'art/hero-light.webp'));
assert.equal(heroLight.subarray(0, 4).toString('ascii'), 'RIFF');
assert.equal(heroLight.subarray(8, 12).toString('ascii'), 'WEBP');
assert.ok(heroLight.length < 300 * 1024, 'light hero artwork is a compact web asset');

const heroWideLight = readFileSync(path.join(ROOT, 'art/hero-wide-light.webp'));
assert.equal(heroWideLight.subarray(0, 4).toString('ascii'), 'RIFF');
assert.equal(heroWideLight.subarray(8, 12).toString('ascii'), 'WEBP');
assert.ok(heroWideLight.length < 300 * 1024, 'light ultrawide hero artwork is a compact web asset');

const seabed = readFileSync(path.join(ROOT, 'art/seabed.webp'));
assert.equal(seabed.subarray(0, 4).toString('ascii'), 'RIFF');
assert.equal(seabed.subarray(8, 12).toString('ascii'), 'WEBP');
assert.equal(seabed.subarray(12, 16).toString('ascii'), 'VP8X', 'seabed uses the extended WebP container');
assert.ok((seabed[20] & 0x10) === 0x10, 'seabed VP8X flags include alpha');
assert.ok(seabed.includes(Buffer.from('ALPH')), 'seabed artwork carries a dedicated alpha payload');
assert.equal(seabed.readUIntLE(24, 3) + 1, 1983, 'seabed canvas width');
assert.equal(seabed.readUIntLE(27, 3) + 1, 793, 'seabed canvas height');
assert.ok(seabed.length > 64 * 1024 && seabed.length < 300 * 1024, 'seabed artwork is a compact transparent web asset');

const seabedLight = readFileSync(path.join(ROOT, 'art/seabed-light.webp'));
assert.equal(seabedLight.subarray(0, 4).toString('ascii'), 'RIFF');
assert.equal(seabedLight.subarray(8, 12).toString('ascii'), 'WEBP');
assert.equal(seabedLight.subarray(12, 16).toString('ascii'), 'VP8X', 'light seabed uses the extended WebP container');
assert.ok((seabedLight[20] & 0x10) === 0x10, 'light seabed VP8X flags include alpha');
assert.ok(seabedLight.includes(Buffer.from('ALPH')), 'light seabed artwork carries a dedicated alpha payload');
assert.equal(seabedLight.readUIntLE(24, 3) + 1, 1983, 'light seabed canvas width');
assert.equal(seabedLight.readUIntLE(27, 3) + 1, 793, 'light seabed canvas height');
assert.ok(seabedLight.length > 32 * 1024 && seabedLight.length < 300 * 1024, 'light seabed artwork is a compact transparent web asset');

const guide = read('docs/GUIDE.md');
const preview = readFileSync(path.join(ROOT, 'docs/preview.webp'));
assert.equal(preview.subarray(0, 4).toString('ascii'), 'RIFF');
assert.equal(preview.subarray(8, 12).toString('ascii'), 'WEBP');
assert.ok(preview.length > 20 * 1024 && preview.length < 1024 * 1024, 'README home preview is a compact illustrative screenshot');
assert.match(guide, /^!\[Abyssal Whale applied to the DeepSeek Harness home screen\]\(preview\.webp\)$/m);
const chatPreview = readFileSync(path.join(ROOT, 'docs/chat-preview.webp'));
assert.equal(chatPreview.subarray(0, 4).toString('ascii'), 'RIFF');
assert.equal(chatPreview.subarray(8, 12).toString('ascii'), 'WEBP');
assert.ok(chatPreview.length > 20 * 1024 && chatPreview.length < 1024 * 1024, 'README chat preview is a compact illustrative screenshot');
assert.match(guide, /^!\[Abyssal Whale active chat preview with sample English content and a soft halo around the composer\]\(chat-preview\.webp\)$/m);
const previewLight = readFileSync(path.join(ROOT, 'docs/preview-light.webp'));
assert.equal(previewLight.subarray(0, 4).toString('ascii'), 'RIFF');
assert.equal(previewLight.subarray(8, 12).toString('ascii'), 'WEBP');
assert.equal(previewLight.readUInt32LE(4) + 8, previewLight.length, 'light home preview is a complete WebP container');
assert.ok(previewLight.length > 20 * 1024 && previewLight.length < 1024 * 1024, 'README light home preview is a compact illustrative screenshot');
assert.match(guide, /^!\[Abyssal Whale applied to the DeepSeek Harness home screen in the light scheme\]\(preview-light\.webp\)$/m);
const chatPreviewLight = readFileSync(path.join(ROOT, 'docs/chat-preview-light.webp'));
assert.equal(chatPreviewLight.subarray(0, 4).toString('ascii'), 'RIFF');
assert.equal(chatPreviewLight.subarray(8, 12).toString('ascii'), 'WEBP');
assert.equal(chatPreviewLight.readUInt32LE(4) + 8, chatPreviewLight.length, 'light chat preview is a complete WebP container');
assert.ok(chatPreviewLight.length > 20 * 1024 && chatPreviewLight.length < 1024 * 1024, 'README light chat preview is a compact illustrative screenshot');
assert.match(guide, /^!\[Abyssal Whale light scheme in an active chat, with sea-glass artwork under the transcript\]\(chat-preview-light\.webp\)$/m);
assert.match(guide, /All four previews are illustrative renders with sample English content\. No personal session names or messages are shown\./);

// Storefront metadata is repo-only (it is not part of the published tarball),
// so nothing else would notice a declared image that no longer exists.
const screenshots = JSON.parse(read('screenshots.json'));
assert.ok(Array.isArray(screenshots) && screenshots.length >= 2, 'storefront screenshots are declared');
for (const entry of screenshots) {
  assert.match(entry, /^docs\/[a-z-]+\.webp$/, `storefront screenshot ${entry} uses a docs WebP path`);
  assert.ok(existsSync(path.join(ROOT, entry)), `declared storefront screenshot ${entry} exists`);
}
for (const entry of ['docs/preview.webp', 'docs/preview-light.webp', 'docs/chat-preview.webp', 'docs/chat-preview-light.webp']) {
  assert.ok(screenshots.includes(entry), `storefront screenshots declare ${entry}`);
}
const seabedPreview = readFileSync(path.join(ROOT, 'docs/seabed-preview.webp'));
assert.equal(seabedPreview.subarray(0, 4).toString('ascii'), 'RIFF');
assert.equal(seabedPreview.subarray(8, 12).toString('ascii'), 'WEBP');
assert.ok(seabedPreview.length > 8 * 1024 && seabedPreview.length < 512 * 1024, 'seabed preview is a compact asset');
assert.match(guide, /^!\[The transparent chat artwork shown on pure black\]\(seabed-preview\.webp\)$/m);
assert.match(read('README.md'), /\[docs\/visual-qa\.md\]\(docs\/visual-qa\.md\)/);
assert.match(read('README.md'), /\[`docs\/artwork\.md`\]\(docs\/artwork\.md\)/);
assert.match(read('README.md'), /\[`docs\/ultrawide\.md`\]\(docs\/ultrawide\.md\)/);

const embeddedHero = client.match(/const HERO_IMAGE = "(data:image\/webp;base64,[A-Za-z0-9+/=]+)"/);
const embeddedHeroWide = client.match(/const HERO_WIDE_IMAGE = "(data:image\/webp;base64,[A-Za-z0-9+/=]+)"/);
const embeddedIcon = client.match(/const ICON_IMAGE = "(data:image\/png;base64,[A-Za-z0-9+/=]+)"/);
const embeddedSeabed = client.match(/const SEABED_IMAGE = "(data:image\/webp;base64,[A-Za-z0-9+/=]+)"/);
const embeddedHeroLight = client.match(/const HERO_IMAGE_LIGHT = "(data:image\/webp;base64,[A-Za-z0-9+/=]+)"/);
const embeddedHeroWideLight = client.match(/const HERO_WIDE_IMAGE_LIGHT = "(data:image\/webp;base64,[A-Za-z0-9+/=]+)"/);
const embeddedIconLight = client.match(/const ICON_IMAGE_LIGHT = "(data:image\/png;base64,[A-Za-z0-9+/=]+)"/);
const embeddedSeabedLight = client.match(/const SEABED_IMAGE_LIGHT = "(data:image\/webp;base64,[A-Za-z0-9+/=]+)"/);
assert.ok(
  embeddedHero && embeddedHeroWide && embeddedIcon && embeddedSeabed
  && embeddedHeroLight && embeddedHeroWideLight && embeddedIconLight && embeddedSeabedLight,
  'both artwork sets are embedded as data URLs',
);
assert.deepEqual(Buffer.from(embeddedHero[1].split(',')[1], 'base64'), hero, 'embedded hero matches art/hero.webp');
assert.deepEqual(Buffer.from(embeddedHeroWide[1].split(',')[1], 'base64'), heroWide, 'embedded ultrawide hero matches art/hero-wide.webp');
assert.deepEqual(Buffer.from(embeddedIcon[1].split(',')[1], 'base64'), icon, 'embedded icon matches icon.png');
assert.deepEqual(Buffer.from(embeddedSeabed[1].split(',')[1], 'base64'), seabed, 'embedded seabed matches art/seabed.webp');
assert.deepEqual(Buffer.from(embeddedHeroLight[1].split(',')[1], 'base64'), heroLight, 'embedded light hero matches art/hero-light.webp');
assert.deepEqual(Buffer.from(embeddedHeroWideLight[1].split(',')[1], 'base64'), heroWideLight, 'embedded light ultrawide hero matches art/hero-wide-light.webp');
assert.deepEqual(Buffer.from(embeddedIconLight[1].split(',')[1], 'base64'), iconLight, 'embedded light icon matches icon-light.png');
assert.deepEqual(Buffer.from(embeddedSeabedLight[1].split(',')[1], 'base64'), seabedLight, 'embedded light seabed matches art/seabed-light.webp');

const meta = JSON.parse(read('locale/en.json')).meta;
assert.ok(meta.title.length > 0 && meta.description.length > 40, 'plugin display metadata is present');
assert.equal(meta.detail, undefined, 'the README is the detail document');

const license = read('LICENSE');
assert.match(license, /^MIT License\n\nCopyright \(c\) 2026 Michael Gasperini \(Mikesoft\)\n/);

const readme = read('README.md');
for (const heading of ['Install', 'Quick start', 'Features', 'Requirements and compatibility', 'Configuration', 'Privacy and security', 'Troubleshooting', 'Development', 'Support', 'Contributing', 'License']) {
  assert.ok(readme.includes(`## ${heading}`), `README section: ${heading}`);
}
assert.ok(readme.includes('Maintained by Michael Gasperini (Mikesoft).'), 'README maintainer footer');
assert.ok(readme.includes('docs/GUIDE.md'), 'README links the detailed guide');
const readmeWords = readme.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
assert.ok(readmeWords <= 1200, `README length ${readmeWords} words within 1200-word plugin limit`);
assert.equal(read('.github/CODEOWNERS').trim(), '* @TheStreamCode');

const workflowPath = path.join(ROOT, '.github/workflows/ci.yml');
if (existsSync(workflowPath)) {
  const workflow = readFileSync(workflowPath, 'utf8');
  assert.match(workflow, /permissions:\s*\n\s+contents: read/);
  assert.match(workflow, /node scripts\/check\.mjs/);
  assert.match(workflow, /node --test/);
}

assert.ok(!read('package.json').includes('"dependencies"'), 'no runtime dependencies');

console.log(`Manifest OK: ${pkg.name}@${pkg.version}, DSH ${pkg.engines.dsh}`);
console.log(`Checked ${requiredFiles.length} required files, ${pkg.files.length} package entries, icon ${iconBytes} bytes.`);
