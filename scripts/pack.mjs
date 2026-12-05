// Empaquette les deux extensions en zip (à transmettre tels quels : « Charger l'extension décompressée » après extraction) :
//   dist/extension      -> dist/rg-system-theme-<version>.zip         (thème complet + actualisation + notifications)
//   dist/extension-lite -> dist/rg-system-actualisation-<version>.zip (sans habillage : cadran d'actualisation + notifications)
//   npm run build && npm run pack
import { readFileSync, existsSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const { version } = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'));
const targets = [
  ['extension', `rg-system-theme-${version}.zip`],
  ['extension-lite', `rg-system-actualisation-${version}.zip`],
];
for (const [dir, name] of targets) {
  const src = path.join(root, 'dist', dir);
  const zip = path.join(root, 'dist', name);
  if (!existsSync(path.join(src, 'manifest.json'))) { console.error(`dist/${dir} absent : lancer « npm run build » d'abord.`); process.exit(1); }
  rmSync(zip, { force: true });
  if (process.platform === 'win32') {
    execFileSync('powershell', ['-NoProfile', '-Command', `Compress-Archive -Path '${src}\*' -DestinationPath '${zip}' -Force`], { stdio: 'inherit' });
  } else {
    execFileSync('zip', ['-r', zip, '.'], { cwd: src, stdio: 'inherit' });
  }
  console.log('OK  ' + path.relative(root, zip));
}
