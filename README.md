# gtm-sending-tools-directory

Offline index of the **12 cold-email and outreach sending tools** reviewed in the OneGTMLab tool directory
(Smartlead, Instantly, lemlist, Outreach, Salesloft and others), with the **23 comparison pages** that involve them.
The category overview is at [onegtmlab.dev/tool-directory/sending](https://www.onegtmlab.dev/tool-directory/sending).
Node.js 18+, no dependencies.

```bash
node src/cli.js list
node src/cli.js compare smartlead      # every comparison page that involves Smartlead
node src/cli.js pairs                  # sending tool vs sending tool pages only
node src/cli.js export csv             # or md, json
node src/cli.js refresh                # re-pull data/ from the free GTM Tool Finder API
```

Data is a snapshot (27 Nov 2026) of the free, key-less [GTM Tool Finder API](https://gtm-tool-finder-api.jaizendra.workers.dev);
`data/directory.json` and `data/tools.csv` hold ids, names and URLs. The review and comparison pages carry the detail.

## The 12 tools

| Tool | Page | Comparison pages |
|---|---|---|
| EmailBison | [API review](https://www.onegtmlab.dev/tool-directory/sending/emailbison) | 3 |
| Instantly | [API review](https://www.onegtmlab.dev/tool-directory/sending/instantly-ai) | 0 |
| lemlist | [API review](https://www.onegtmlab.dev/tool-directory/sending/lemlist) | 2 |
| OutFlo AI | [API review](https://www.onegtmlab.dev/tool-directory/sending/outflo) | 4 |
| Outreach | [API review](https://www.onegtmlab.dev/tool-directory/sending/outreach) | 2 |
| PlusVibe | [API review](https://www.onegtmlab.dev/tool-directory/sending/plusvibe) | 3 |
| QuickMail | [API review](https://www.onegtmlab.dev/tool-directory/sending/quickmail) | 2 |
| Reply.io | [API review](https://www.onegtmlab.dev/tool-directory/sending/reply-io) | 0 |
| Saleshandy | [API review](https://www.onegtmlab.dev/tool-directory/sending/saleshandy) | 2 |
| Salesloft | [API review](https://www.onegtmlab.dev/tool-directory/sending/salesloft) | 2 |
| Smartlead | [API review](https://www.onegtmlab.dev/tool-directory/sending/smartlead) | 8 |
| Woodpecker | [API review](https://www.onegtmlab.dev/tool-directory/sending/woodpecker) | 2 |

## Test

```bash
npm test      # node --test, 6 tests
```

## Licence

MIT. Made by [OneGTMLab](https://www.onegtmlab.dev), GTM engineering for B2B teams.
