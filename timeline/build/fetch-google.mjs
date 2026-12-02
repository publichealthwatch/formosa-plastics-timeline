// Pulls every sheet listed in google.config.mjs into its filepath, as CSV with every cell exactly as typed.
//   node build/fetch-google.mjs
// On GitHub (the Sync from Google Sheet workflow) the sheet id comes from the SHEET_ID secret instead,
// so it never appears in the public repo or its logs; google.config.mjs is not published.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const config = process.env.SHEET_ID
  ? [{ id: process.env.SHEET_ID.trim(), gid: '0', filepath: 'data/sheet1.csv' }]
  : (await import('../google.config.mjs')).default;

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
let failed = 0;
for (const { id, gid, filepath } of config) {
  if (gid == null) { console.error(`skip ${filepath}: only sheets (with a gid) are supported`); failed++; continue; }
  const url = `https://docs.google.com/spreadsheets/d/${id}/export?format=csv&id=${id}&gid=${gid}`;
  const res = await fetch(url, { redirect: 'follow' });
  const text = await res.text();
  if (!res.ok || /^\s*<!doctype html/i.test(text)) {
    console.error(`failed ${filepath}: ${res.status}. Is the sheet shared as "Anyone with the link can view"?`); failed++; continue;
  }
  const out = path.join(ROOT, filepath);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, text);
  console.log(`wrote ${filepath} (${text.split('\n').length} lines)`);
}
process.exit(failed ? 1 : 0);
