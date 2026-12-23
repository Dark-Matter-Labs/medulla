const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');
const FILES = [
  '2026/index.html', '2026/twelve-nights/index.html',
  'styles/2026.css', 'styles/twelve-nights.css', 'scripts/2026.js',
];

for (const file of FILES) {
  test(`${file} only points at local files that exist`, () => {
    const refs = read(file).match(/\/(?:assets|styles|scripts|2026)\/[\w./-]+\.\w+/g);
    assert.ok(refs.length > 0);
    const missing = [...new Set(refs)].filter((ref) => !fs.existsSync(path.join(ROOT, ref)));
    assert.deepEqual(missing, []);
  });
}

test('2026 pages use absolute paths, so /2026 works without a trailing slash', () => {
  for (const file of FILES.slice(0, 2)) {
    const relative = [...read(file).matchAll(/\s(?:src|href)="(?!\/|#|https:|mailto:)([^"]*)"/g)].map((m) => m[1]);
    assert.deepEqual(relative, []);
  }
});

test('netlify publishes the 2026 folder', () => {
  assert.match(read('netlify.toml'), /cp -R [^\n]*\b2026\b[^\n]*_site\//);
});

test('every field the Twelve nights card sends is declared for Netlify', () => {
  const form = read('2026/twelve-nights/index.html').match(/<form name="twelve-nights" data-netlify="true"[\s\S]*?<\/form>/)[0];
  const declared = [...form.matchAll(/<(?:input|textarea) name="([^"]+)"/g)].map((m) => m[1]).sort();
  const sent = read('scripts/twelve-nights.js').match(/new URLSearchParams\(\{([\s\S]*?)\n    \}\)/)[1];
  const keys = [...sent.matchAll(/^ {6}'?([\w-]+)'?:/gm)].map((m) => m[1]).filter((k) => k !== 'form-name').sort();
  assert.deepEqual(keys, declared);
});
