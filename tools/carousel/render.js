// Render a carousel spec (JSON) to PNG slides + a contact sheet.
// Usage: node tools/carousel/render.js pieces/<id>/carousel.json [outDir]
// outDir defaults to pieces/<id>/assets/. Writes slide-01.png ... and contact-sheet.png.
const {chromium} = require('playwright');
const fs = require('fs'), path = require('path');
const specPath = path.resolve(process.argv[2] || '');
if (!fs.existsSync(specPath)) { console.error('spec not found: ' + specPath); process.exit(1); }
const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'));
const outDir = path.resolve(process.argv[3] || path.join(path.dirname(specPath), 'assets'));
fs.mkdirSync(outDir, {recursive: true});
const W = spec.width || 1080, H = spec.height || 1350;
// photo / image paths in the spec are relative to the spec file
const abs = p => (!p || /^(https?:|data:|file:)/.test(p)) ? p : 'file://' + path.resolve(path.dirname(specPath), p);
for (const s of spec.slides) {
  if (s.box && s.box.src) s.box.src = abs(s.box.src);
  for (const k of ['top', 'bottom']) if (s[k] && s[k].photo) s[k].photo = abs(s[k].photo);
}
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({viewport: {width: W, height: H}, deviceScaleFactor: 1});
  await p.goto('file://' + path.join(__dirname, 'carousel.html'));
  const files = [];
  for (let i = 0; i < spec.slides.length; i++) {
    await p.evaluate(([sp, i]) => render(sp, i), [spec, i]);
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(150);
    // overflow check: text running past the footer area
    const over = await p.evaluate(() => { const s = document.querySelector('.s'); const f = s.querySelector('.foot'); let bad = false;
      s.querySelectorAll('h1,h2,p,.row,.li,.box,.cols').forEach(e => { if (f && e.getBoundingClientRect().bottom > f.getBoundingClientRect().top - 10 && !e.closest('.foot') && !e.closest('.split')) bad = true; }); return bad; });
    const f = path.join(outDir, `slide-${String(i + 1).padStart(2, '0')}.png`);
    await p.screenshot({path: f, clip: {x: 0, y: 0, width: W, height: H}});
    files.push(f);
    console.log(f + (over ? '   WARNING: text overflows into the footer, cut words (do not shrink)' : ''));
  }
  // contact sheet: all slides in a row (2 rows if > 5), for quick review in Office / chat
  const cols = files.length > 5 ? Math.ceil(files.length / 2) : files.length, rows = Math.ceil(files.length / cols), tw = 360, th = Math.round(tw * H / W), g = 16;
  const html = `<body style="margin:0;background:#ddd;display:grid;grid-template-columns:repeat(${cols},${tw}px);gap:${g}px;padding:${g}px;width:max-content">${files.map(f => `<img src="file://${f}" style="width:${tw}px;height:${th}px;border-radius:8px">`).join('')}</body>`;
  const sw = cols * tw + (cols + 1) * g, sh = rows * th + (rows + 1) * g;
  await p.setViewportSize({width: sw, height: sh});
  await p.setContent(html); await p.waitForTimeout(300);
  await p.screenshot({path: path.join(outDir, 'contact-sheet.png'), clip: {x: 0, y: 0, width: sw, height: sh}});
  console.log(path.join(outDir, 'contact-sheet.png'));
  await b.close();
})();
