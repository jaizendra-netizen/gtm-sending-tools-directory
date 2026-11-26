#!/usr/bin/env node
'use strict';
const dir = require('./directory');

async function main(argv) {
  const [cmd, arg] = argv;
  if (cmd === 'refresh') { const d = await dir.refresh(); console.log(`refreshed: ${d.tools.length} tools, ${d.comparisons.length} comparisons`); return 0; }
  const d = dir.load();
  switch (cmd) {
    case 'list': d.tools.forEach((t) => console.log(t.id.padEnd(14), t.url)); return 0;
    case 'compare': dir.comparisonsFor(d, arg || '').forEach((c) => console.log(c.name.padEnd(28), c.url)); return 0;
    case 'pairs': dir.headToHead(d).forEach((p) => console.log(p.a.padEnd(14), p.b.padEnd(14), p.url)); return 0;
    case 'export': process.stdout.write(arg === 'csv' ? dir.toCsv(d) : arg === 'json' ? JSON.stringify(d, null, 1) + '\n' : dir.toMarkdown(d)); return 0;
    default:
      console.log('usage: node src/cli.js list | compare <tool> | pairs | export [md|csv|json] | refresh');
      return cmd ? 2 : 0;
  }
}
main(process.argv.slice(2)).then((c) => { process.exitCode = c; }, (e) => { console.error('error: ' + e.message); process.exitCode = 1; });
