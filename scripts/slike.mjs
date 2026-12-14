/* Preuzima slobodne fotografije s Wikimedia Commonsa iz static/img/foto/izvori.json,
   reže ih na 16:9 i kompresuje (ImageMagick) u <id>-1200.jpg i <id>-640.jpg.
   Pokreće se u GitHub akciji (.github/workflows/slike.yml). Lokalno: node scripts/slike.mjs */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const DIR = 'static/img/foto';
const izvori = JSON.parse(fs.readFileSync(path.join(DIR, 'izvori.json'), 'utf8'));
const im = (() => { try { execFileSync('magick', ['-version']); return 'magick'; } catch { return 'convert'; } })();
const UA = 'UzvicnikFotoBot/1.0 (https://uzvicnik.com; slobodne fotografije s Wikimedia Commonsa)';

for (const [id, f] of Object.entries(izvori)) {
  if (id.startsWith('_')) continue;
  const out = s => path.join(DIR, `${id}-${s}.jpg`);
  if (fs.existsSync(out(1200)) && fs.existsSync(out(640))) { console.log('postoji', id); continue; }
  const url = 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(f.datoteka.replace(/ /g, '_')) + '?width=1920';
  const r = await fetch(url, { headers: { 'User-Agent': UA }, redirect: 'follow' });
  if (!r.ok) throw new Error(`${id}: HTTP ${r.status}`);
  const tmp = path.join(DIR, `.${id}.src`);
  fs.writeFileSync(tmp, Buffer.from(await r.arrayBuffer()));
  for (const [w, h, q] of [[1200, 675, 72], [640, 360, 70]]) {
    execFileSync(im, [tmp, '-auto-orient', '-resize', `${w}x${h}^`, '-gravity', f.sredina || 'center', '-extent', `${w}x${h}`,
      '-strip', '-interlace', 'JPEG', '-sampling-factor', '4:2:0', '-quality', String(q), out(w)]);
  }
  fs.unlinkSync(tmp);
  console.log('gotovo', id, fs.statSync(out(1200)).size, fs.statSync(out(640)).size);
}
