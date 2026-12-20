// Embed the committed artwork into client.js as data URLs.
//
// The bundle ships without a build step, so the base64 payloads live directly
// in client.js. This script is the only supported way to refresh them:
//
//   node scripts/embed-art.mjs
//
// Run scripts/light-art.py first when the dark artwork changed, then this.
// scripts/check.mjs verifies that every embedded payload still matches its file.

import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CLIENT = path.join(ROOT, 'client.js');

const ASSETS = [
  ['HERO_IMAGE', 'art/hero.webp', 'image/webp'],
  ['HERO_WIDE_IMAGE', 'art/hero-wide.webp', 'image/webp'],
  ['SEABED_IMAGE', 'art/seabed.webp', 'image/webp'],
  ['ICON_IMAGE', 'icon.png', 'image/png'],
  ['HERO_IMAGE_LIGHT', 'art/hero-light.webp', 'image/webp'],
  ['HERO_WIDE_IMAGE_LIGHT', 'art/hero-wide-light.webp', 'image/webp'],
  ['SEABED_IMAGE_LIGHT', 'art/seabed-light.webp', 'image/webp'],
  ['ICON_IMAGE_LIGHT', 'icon-light.png', 'image/png'],
];

let source = readFileSync(CLIENT, 'utf8');

for (const [name, file, mime] of ASSETS) {
  const bytes = readFileSync(path.join(ROOT, file));
  const data = `data:${mime};base64,${bytes.toString('base64')}`;
  const pattern = new RegExp(`const ${name} = "[^"]*";`, 'g');
  const found = source.match(pattern) ?? [];
  if (found.length !== 1) {
    throw new Error(`${name}: expected exactly one declaration in client.js, found ${found.length}`);
  }
  source = source.replace(pattern, () => `const ${name} = "${data}";`);
  console.log(`${name.padEnd(22)} ${file.padEnd(26)} ${bytes.length} bytes`);
}

writeFileSync(CLIENT, source);
console.log(`client.js ${readFileSync(CLIENT).length} bytes`);
