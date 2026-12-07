// node render.js jobs.json  -> renderiza páginas locais em PNG/JPG
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const jobs = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  const b = await chromium.launch();
  for (const j of jobs) {
    const ctx = await b.newContext({ viewport: { width: j.w, height: j.h }, deviceScaleFactor: j.dsf || 1 });
    const p = await ctx.newPage();
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.route(/^https?:\/\/(?!localhost)/, r => r.abort());
    await p.goto('file://' + path.resolve(j.url) + (j.hash || ''));
    await p.evaluate(() => { document.querySelectorAll('.rv').forEach(e => e.classList.add('on')); const pv = document.querySelector('.pv'); if (pv && !window.__keepPv) pv.style.display = 'none'; });
    await p.evaluate(() => document.fonts && document.fonts.ready);
    await p.waitForTimeout(j.wait || 500);
    const opt = { path: j.out, fullPage: !!j.full, omitBackground: !!j.clear };
    if (j.out.endsWith('.jpg')) { opt.type = 'jpeg'; opt.quality = j.q || 92; }
    await p.screenshot(opt);
    const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    console.log(path.basename(j.out), ov ? 'OVERFLOW ' + ov : '', errs.length ? 'ERR ' + errs.join(' | ') : '');
    await ctx.close();
  }
  await b.close();
})();
