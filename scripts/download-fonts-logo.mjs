// Downloads Dockmann logo + Satoshi/Overpass webfonts for the clone foundation.
import { mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const root = process.cwd();
const fontsDir = `${root}/public/fonts`;
const brandDir = `${root}/public/brand`;
await mkdir(fontsDir, { recursive: true });
await mkdir(brandDir, { recursive: true });

async function dl(url, dest, headers = {}) {
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0', ...headers } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(dest, buf);
  return buf.length;
}

// 1) Dockmann logo
try {
  const n = await dl('https://dockmann-werbeartikel.com/media/bd/3d/14/1770546192/Shop%20Logo%20header.jpg', `${brandDir}/dockmann-logo.jpg`);
  console.log('logo', n, 'bytes');
} catch (e) { console.log('logo FAIL', e.message); }

// 2) Fonts via Fontshare (Satoshi) + Google (Overpass) CSS → parse woff2 → download
const fontCss = [
  { name: 'satoshi', css: 'https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500,700,900&display=swap' },
  { name: 'overpass', css: 'https://fonts.googleapis.com/css2?family=Overpass:wght@300;400;500;600;700;800&display=swap' },
];

const faceBlocks = [];
for (const f of fontCss) {
  try {
    const css = await (await fetch(f.css, { headers: { 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36' } })).text();
    // find all @font-face blocks with woff2
    const faces = css.match(/@font-face\s*{[^}]*}/g) || [];
    for (const face of faces) {
      const urlM = face.match(/url\((https:[^)]+\.woff2)\)/);
      const weightM = face.match(/font-weight:\s*([0-9]+)/);
      const styleM = face.match(/font-style:\s*(\w+)/);
      const famM = face.match(/font-family:\s*['"]?([^'";]+)['"]?/);
      if (!urlM) continue;
      const weight = weightM ? weightM[1] : '400';
      const style = styleM ? styleM[1] : 'normal';
      if (style !== 'normal') continue; // only normal styles
      const fam = (famM ? famM[1] : f.name).trim();
      const fname = `${f.name}-${weight}.woff2`;
      if (!existsSync(`${fontsDir}/${fname}`)) {
        try { const n = await dl(urlM[1], `${fontsDir}/${fname}`); console.log(fname, n); } catch (e) { console.log(fname, 'FAIL', e.message); continue; }
      }
      faceBlocks.push(`@font-face{font-family:'${fam}';font-style:normal;font-weight:${weight};font-display:swap;src:url('/fonts/${fname}') format('woff2');}`);
    }
  } catch (e) { console.log(f.name, 'css FAIL', e.message); }
}
await writeFile(`${fontsDir}/fonts.css`, faceBlocks.join('\n') + '\n');
console.log('Wrote', faceBlocks.length, 'font-face blocks');
