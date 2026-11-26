'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { execFileSync } = require('node:child_process');
const path = require('node:path');
const dir = require('../src/directory');
const d = dir.load();

test('twelve sending tools under the sending category page', () => {
  assert.strictEqual(d.tools.length, 12);
  for (const t of d.tools) assert.match(t.url, /^https:\/\/www\.onegtmlab\.dev\/tool-directory\/sending\//);
});
test('comparisons reference known tools', () => {
  const ids = new Set(d.tools.map((t) => t.id));
  assert.strictEqual(d.comparisons.length, 23);
  for (const c of d.comparisons) { assert.ok(c.tools.length >= 1); c.tools.forEach((x) => assert.ok(ids.has(x))); }
});
test('find and compare', () => {
  assert.strictEqual(dir.findTool(d, 'Smartlead').id, 'smartlead');
  assert.ok(dir.comparisonsFor(d, 'smartlead').every((c) => c.id.includes('smartlead')));
  assert.throws(() => dir.comparisonsFor(d, 'nope'), /unknown sending tool/);
});
test('head to head only has pairs of sending tools', () => {
  const p = dir.headToHead(d);
  assert.strictEqual(p.length, 7);
  p.forEach((x) => assert.notStrictEqual(x.a, x.b));
});
test('exports', () => {
  assert.match(dir.toMarkdown(d), /# Email and outreach sending tools \(12\)/);
  assert.strictEqual(dir.toCsv(d).trim().split('\n').length, 13);
});
test('cli list', () => {
  const out = execFileSync('node', [path.join(__dirname, '../src/cli.js'), 'list']).toString();
  assert.strictEqual(out.trim().split('\n').length, 12);
});
