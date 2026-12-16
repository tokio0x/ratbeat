// Records the promo video headlessly: needs `npm i playwright-core` and a Chromium
// (`npx playwright install chromium`), with `node tools/serve.mjs` running.
// The video is saved to promo/promo.webm; convert it with ffmpeg (see README).
import { chromium } from 'playwright-core';
const b = await chromium.launch({ channel: 'chromium', headless: true,
  args: ['--autoplay-policy=no-user-gesture-required', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
p.on('pageerror', e => console.log('pageerror:', e.message));
await p.goto('http://127.0.0.1:8797/promo');
await p.waitForTimeout(1500);
console.log('saved:', await p.evaluate(() => window.__promo.run(true)));
await b.close();
