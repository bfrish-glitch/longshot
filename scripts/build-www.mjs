// Copies the browser game into www/ for the iOS app. The live GitHub Pages game is untouched.
import { cpSync, rmSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const out = 'www';
rmSync(out, { recursive: true, force: true });
mkdirSync(out);
for (const p of ['js', 'vendor', 'fonts', 'icons', 'manifest.webmanifest']) cpSync(p, `${out}/${p}`, { recursive: true });
// index.html as is; the service worker is left out (the app ships every file already)
writeFileSync(`${out}/index.html`, readFileSync('index.html', 'utf8'));
console.log('www/ ready');
