'use strict';
const test = require('node:test');
const assert = require('node:assert');
const releases = require('../web/changelog.js');
const L = require('../web/i18n.js');

test("this version has its What's new entry, in both languages", () => {
  assert.strictEqual(releases[0].version, require('../package.json').version);
  assert.ok(releases.length >= 4);
  for (const r of releases) {
    assert.match(r.date, /^\d{4}-\d\d-\d\d$/);
    for (const [kind, en, tr] of r.changes) assert.ok(L.t('news.' + kind) !== 'news.' + kind && en && tr);
  }
});
