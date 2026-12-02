import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { fileURLToPath } from 'node:url';
test('local HTTP server serves UI and API, refuses write operations and private files', async (t) => {
  const p = spawn(
    process.execPath,
    [fileURLToPath(new URL('../server/index.js', import.meta.url))],
    { env: { ...process.env, PORT: '4189' }, stdio: ['ignore', 'pipe', 'pipe'] },
  );
  t.after(async () => {
    if (p.exitCode === null) {
      p.kill();
      await once(p, 'exit');
    }
  });
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(Error('server did not start')), 6000);
    p.stdout.on('data', (b) => {
      if (b.toString().includes('listening')) {
        clearTimeout(timer);
        resolve();
      }
    });
    p.once('exit', () => {
      clearTimeout(timer);
      reject(Error('server exited'));
    });
  });
  const base = 'http://127.0.0.1:4189';
  const page = await fetch(base);
  assert.equal(page.status, 200);
  assert.match(await page.text(), /Gaja Wanshaya/);
  const asset = await fetch(base + '/assets/images/hero.webp');
  assert.equal(asset.status, 200);
  assert.equal(asset.headers.get('content-type'), 'image/webp');
  const resp = await fetch(base + '/api/catalog?type=places');
  assert.equal(resp.status, 200);
  assert.equal((await resp.json()).count, 6);
  assert.equal((await fetch(base + '/api/catalog', { method: 'POST' })).status, 405);
  assert.equal((await fetch(base + '/server/index.js')).status, 404);
  assert.equal((await fetch(base + '/.git/config')).status, 404);
});
