'use strict';
const fs = require('node:fs');
const path = require('node:path');
const API = 'https://gtm-tool-finder-api.jaizendra.workers.dev';
const DATA = path.join(__dirname, '..', 'data', 'directory.json');

const load = (file = DATA) => JSON.parse(fs.readFileSync(file, 'utf8'));

function findTool(d, key) {
  const k = String(key).trim().toLowerCase();
  return d.tools.find((t) => t.id === k || t.name.toLowerCase() === k) || null;
}

function comparisonsFor(d, key) {
  const t = findTool(d, key);
  if (!t) throw new Error(`unknown sending tool "${key}"; run: node src/cli.js list`);
  return d.comparisons.filter((c) => c.tools.includes(t.id));
}

/** Pairs of sending tools that have a comparison page between them. */
function headToHead(d) {
  return d.comparisons.filter((c) => c.tools.length === 2).map((c) => ({ id: c.id, url: c.url, a: c.tools[0], b: c.tools[1] }));
}

function toMarkdown(d) {
  const rows = d.tools.map((t) => `| ${t.name} | [API review](${t.url}) | ${comparisonsFor(d, t.id).length} |`);
  return [`# Email and outreach sending tools (${d.tools.length})`, '', `Source: ${d.category_page}`, '', '| Tool | Page | Comparisons |', '|---|---|---|', ...rows, ''].join('\n');
}

function toCsv(d) {
  const q = (s) => `"${String(s).replace(/"/g, '""')}"`;
  return ['id,name,api_review_url,comparison_count', ...d.tools.map((t) => [t.id, q(t.name), t.url, comparisonsFor(d, t.id).length].join(','))].join('\n') + '\n';
}

async function get(p) {
  const r = await fetch(API + p, { headers: { 'user-agent': 'gtm-sending-tools-directory/0.1' } });
  if (!r.ok) throw new Error(`API ${r.status} for ${p}`);
  return r.json();
}

async function refresh(file = DATA) {
  const tools = (await get('/tools?kind=tool&category=sending&limit=100')).data;
  const ids = new Set(tools.map((t) => t.id));
  let comps = [];
  for (let off = 0; ; off += 100) {
    const page = await get(`/tools?kind=comparison&limit=100&offset=${off}`);
    comps = comps.concat(page.data);
    if (off + 100 >= page.total) break;
  }
  const d = {
    snapshot: new Date().toISOString().slice(0, 10), source: API, category_page: 'https://www.onegtmlab.dev/tool-directory/sending',
    tools: tools.map((t) => ({ id: t.id, name: t.name, category: 'sending', url: t.url, description: t.description })).sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase())),
    comparisons: comps.map((c) => ({ id: c.id, name: c.name, url: c.url, description: c.description, tools: c.id.split('-vs-').filter((p) => ids.has(p)) })).filter((c) => c.tools.length).sort((a, b) => a.id.localeCompare(b.id)),
  };
  fs.writeFileSync(file, JSON.stringify(d, null, 1));
  return d;
}

module.exports = { load, findTool, comparisonsFor, headToHead, toMarkdown, toCsv, refresh };
