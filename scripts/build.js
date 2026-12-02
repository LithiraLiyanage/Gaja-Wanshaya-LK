import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root = fileURLToPath(new URL('..', import.meta.url));
const dist = path.join(root, 'dist');
await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
for (const entry of ['index.html', 'src', 'assets'])
  await cp(path.join(root, entry), path.join(dist, entry), { recursive: true });
await writeFile(path.join(dist, '.nojekyll'), '');
console.log('Static deployment built in dist/ (relative paths; GitHub Pages/Vercel ready).');
