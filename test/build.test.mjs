// Checks the built extensions and web tool. Run: python3 tools/build.py && node --test
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = path.resolve(import.meta.dirname, '..');
const HOME = 'https://fontedeletra.com/fontes-de-letras/fontes-para-instagram/';
const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), 'utf8');

for (const b of ['edge', 'firefox']) {
  test(`${b} manifest`, () => {
    const m = JSON.parse(read('extension', b, 'manifest.json'));
    assert.equal(m.manifest_version, 3);
    assert.equal(m.version, '1.0.0');
    assert.deepEqual(m.permissions, []);
    assert.equal(m.host_permissions, undefined);
    assert.equal(m.content_scripts, undefined);
    assert.equal(m.homepage_url, HOME);
    assert.ok(m.name.length <= 45, 'name <= 45');
    assert.ok(m.description.length <= 132, `description ${m.description.length} <= 132`);
    assert.ok(!/fonte ?de ?letra/i.test(m.name + m.description), 'no brand in name/description');
    for (const s of Object.values(m.icons)) assert.ok(fs.existsSync(path.join(ROOT, 'extension', b, s)));
    if (b === 'firefox') {
      assert.equal(m.browser_specific_settings.gecko.id, 'fontes-para-bio@nbkdevs');
      assert.deepEqual(m.browser_specific_settings.gecko.data_collection_permissions, { required: ['none'] });
    }
  });
  test(`${b}: no site mention in code, no remote code`, () => {
    const dir = path.join(ROOT, 'extension', b);
    for (const f of fs.readdirSync(dir).filter((f) => /\.(js|html|css)$/.test(f))) {
      const s = read('extension', b, f);
      assert.ok(!/fontedeletra/i.test(s), `${f} mentions the site`);
      assert.ok(!/https?:\/\//.test(s.replace(/http:\/\/www\.w3\.org[^"']*/g, '')), `${f} has a remote URL`);
      assert.ok(!/\beval\(|new Function/.test(s), `${f} uses eval`);
    }
    const html = read('extension', b, 'popup.html');
    for (const src of html.matchAll(/src="([^"]+)"/g)) assert.ok(fs.existsSync(path.join(dir, src[1])), src[1]);
    assert.ok(!/<script>/.test(html), 'no inline script');
  });
}

test('core behaviour in the built bundle', () => {
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(read('web', 'styles-data.js') + read('web', 'core.js') + '\nthis.core = createCore(FDL_DATA);', ctx);
  const c = ctx.core;
  assert.equal(c.stylize('Ana', 'cursiva-negrito'), '𝓐𝓷𝓪');
  assert.equal(c.countChars('𝓐𝓷𝓪').utf16, 6);
  assert.equal(c.normalize('꧁𝓐𝓷𝓪꧂', { stripSymbols: true }), 'Ana');
  assert.equal(c.allStyles('x').length, 20);
});
