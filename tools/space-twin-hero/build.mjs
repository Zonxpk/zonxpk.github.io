// Builds the real Space Twin hero into one file: bun --bun build.mjs <output hero.js>
import { build } from 'vite';
import fs from 'fs';
await build({ logLevel: 'warn' });
const css = fs.readFileSync('base.css', 'utf8') + fs.readFileSync('out/hunt.css', 'utf8');
const js = fs.readFileSync('out/hunt.js', 'utf8');
const mark = /(["'`])__HUNT_CSS__\1/;
if (!mark.test(js)) throw new Error('style mark not found');
fs.writeFileSync(process.argv[2], js.replace(mark, () => JSON.stringify(css)));
