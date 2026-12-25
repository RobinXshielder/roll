// Builds the public index.html from build/deck.html + build/card.html.
// Secrets stay in build/secret/ (git-ignored):
//   fragment.txt  the secret #fragment for the link (created on first run if missing)
//   giftcode.txt  the gift code (placeholder used if missing)
// Run from the repo root: node build/build.mjs
import { randomBytes, pbkdf2Sync, createCipheriv } from 'node:crypto';
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const secret = join(here, 'secret');
mkdirSync(secret, { recursive: true });

const readOr = (p, fallback) => (existsSync(p) ? readFileSync(p, 'utf8').trim() : fallback);

// 1. Secret link fragment (128 bits, base64url).
const fragPath = join(secret, 'fragment.txt');
if (!existsSync(fragPath)) writeFileSync(fragPath, randomBytes(16).toString('base64url') + '\n');
const fragment = readOr(fragPath, '');
const fragBuf = Buffer.from(fragment, 'utf8');

// 2. Gift code.
const code = readOr(join(secret, 'giftcode.txt'), 'GIFT_CODE_PLACEHOLDER');
if (code === 'GIFT_CODE_PLACEHOLDER') console.warn('warning: build/secret/giftcode.txt missing, using placeholder');
// A web link in giftcode.txt becomes a clickable text link; anything else is shown as plain text.
const giftHtml = /^https?:\/\/\S+$/.test(code)
  ? `<a href="${code.replace(/&/g, '&amp;').replace(/"/g, '&quot;')}" target="_blank" rel="noopener" style="color:inherit">Click here to receive the link</a>`
  : code;

// 3. Inner experience: swipe-through with the Christmas card inside an iframe.
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const card = readFileSync(join(here, 'card.html'), 'utf8');
const cardSection = `<section class="card" data-kind="card" style="padding:0"><iframe title="Julekort" style="width:100%;height:100%;border:0" srcdoc="${esc(card)}"></iframe></section>`;

// Photos live only in the git-ignored build/secret/photos/NN.jpg, embedded as data URIs inside the encrypted payload.
const photoDir = join(secret, 'photos');
const photoFiles = existsSync(photoDir) ? readdirSync(photoDir).filter(f => /^\d+\.jpe?g$/i.test(f)).sort() : [];
if (!photoFiles.length) console.warn('warning: no photos in build/secret/photos/, using placeholders');
const photo = (n, file) => file
  ? `<section class="card" data-kind="photo"><figure><div class="photo"><img alt="Bilde ${n}" src="data:image/jpeg;base64,${readFileSync(join(photoDir, file)).toString('base64')}"></div></figure></section>`
  : `<section class="card" data-kind="photo"><figure><div class="photo">BILDE ${n}</div></figure></section>`;
// The story (text cards and photo groups) comes from build/story.mjs.
const sum = readOr(join(secret, 'giftsum.txt'), 'SUM_PLACEHOLDER');
if (sum === 'SUM_PLACEHOLDER') console.warn('warning: build/secret/giftsum.txt missing, using SUM_PLACEHOLDER');
const story = (await import('./story.mjs')).default;
const parts = [];
for (const item of story) {
  if (item.text) parts.push(`<section class="card text" data-kind="text">${item.text.replaceAll('{{SUM}}', sum)}</section>`);
  if (item.photos) for (const n of item.photos) {
    const name = `${String(n).padStart(2, '0')}.jpg`; // matched by file name, so removing other files does not shift numbers
    parts.push(photo(n, photoFiles.includes(name) ? name : undefined));
  }
  if (item.placeholders) for (let k = 1; k <= item.placeholders; k++) parts.push(photo(`plass ${k}`, undefined)); // empty box until the real picture exists
}
// Videos (build/secret/videos/NN.mp4) come after the photos, embedded in the encrypted payload too.
const videoDir = join(secret, 'videos');
const videoFiles = existsSync(videoDir) ? readdirSync(videoDir).filter(f => /^\d+\.mp4$/i.test(f)).sort() : [];
for (const f of videoFiles) {
  const src = `data:video/mp4;base64,${readFileSync(join(videoDir, f)).toString('base64')}`;
  parts.push(`<section class="card" data-kind="video"><div class="photo"><video controls playsinline preload="metadata" src="${src}"></video></div></section>`);
}
let deck = readFileSync(join(here, 'deck.html'), 'utf8');
if (!deck.includes('<!--PHOTOS-->')) throw new Error('deck.html is missing the <!--PHOTOS--> marker');
deck = deck.replace('<!--PHOTOS-->', parts.join('\n')).replace('<!--CARD-->', '').replaceAll('GIFT_CODE_PLACEHOLDER', giftHtml);

// 4. Encrypt: random data key K seals the inner page; K is wrapped once per accepted passcode.
const seal = (key, iv, plain) => {
  const c = createCipheriv('aes-256-gcm', key, iv);
  const ct = Buffer.concat([c.update(plain), c.final()]);
  return Buffer.concat([iv, ct, c.getAuthTag()]); // iv || ciphertext || tag, as WebCrypto expects
};
const K = randomBytes(32);
const payload = seal(K, randomBytes(12), Buffer.from(deck, 'utf8')).toString('base64');
const wrapped = ['pare', 'pere'].map(p => {
  const wk = pbkdf2Sync(Buffer.from(p, 'utf8'), fragBuf, 300000, 32, 'sha256');
  return seal(wk, randomBytes(12), K).toString('base64');
});

// 5. Link check value (same derivation as the page's step 1).
const check = pbkdf2Sync(fragBuf, Buffer.from('sticker', 'utf8'), 300000, 32, 'sha256').toString('base64');

const out = readFileSync(join(here, 'gate.html'), 'utf8')
  .replace('"{{CHECK}}"', JSON.stringify(check))
  .replace('{{WRAPPED}}', JSON.stringify(wrapped))
  .replace('"{{PAYLOAD}}"', JSON.stringify(payload));
writeFileSync(join(root, 'index.html'), out);
console.log('wrote index.html');
console.log('link: https://robinxshielder.github.io/roll/#' + fragment);
