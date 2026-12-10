// Playwright snippet (run via the Playwright MCP run_code tool, filename=tools/sv/check.js).
// For each spot in tools/sv/candidates.json, loads keyless Street View at each road candidate until it lands on
// Google's own imagery ("!2e0" in the "View on Google Maps" link; user photo spheres are "!2e10"), then posts
// {pano id, pano position} to tools/sv/receive.py. Handles a batch per call; re-run until "left" is 0.
async (page) => {
  const BATCH = 200, WORKERS = 3, MAX_TRIES = 6;
  const STREET = /^\d|\b(St|Ave|Rd|Dr|Blvd|Hwy|Way|Pl|Ln|Pkwy|Ct|Sq|Ter|Cir|Loop|Pike|Trail|Road|Street|Avenue|Drive|Boulevard|Highway|Plaza|Pier|Bridge|Route|Parkway|Promenade|Mall|Walk|Square)\b|\b(US|I|SR|CA|NV|AZ|UT|CO|WY|FL|TX)-\d/;
  const spots = await (await page.request.get('http://localhost:8765/tools/sv/spots.json')).json();
  const roads = await page.request.get('http://localhost:8765/tools/sv/candidates.json').then(r => r.ok() ? r.json() : {}).catch(() => ({}));
  const cands = Object.fromEntries(spots.map(s => [`${s.page}#${s.i}`, { ...s, cands: (roads[`${s.page}#${s.i}`] || {}).cands || [] }]));
  const done = await (await page.request.get('http://localhost:8766/results')).json();
  const todo = Object.keys(cands).filter(k => !(k in done));
  const batch = todo.slice(0, BATCH);

  async function probe(p, lat, lng) {
    await p.setContent(`<iframe width="400" height="300" src="https://maps.google.com/maps?q=&layer=c&cbll=${lat},${lng}&cbp=11,0,0,0,0&output=svembed"></iframe>`);
    for (let t = 0; t < 20; t++) {
      await p.waitForTimeout(400);
      const f = p.frames().find(x => x.url().includes('/maps/embed'));
      if (!f) continue;
      const r = await f.evaluate(() => ({ a: [...document.querySelectorAll('a')].map(a => a.href).find(h => h.includes('/maps/@')) || '', t: document.body.innerText })).catch(() => ({ a: '' }));
      if (r.a) return r;
    }
    return { a: '', t: '' };
  }

  async function worker(p) {
    while (batch.length) {
      const key = batch.shift();
      const spot = cands[key];
      let res = { none: true, tried: 0 };
      // road points first, then a ring around the landmark (25-90 m, 8 directions) as a fallback
      const ring = [];
      for (const r of [20, 45, 80, 140, 250]) for (let k = 0; k < 8; k++) {
        const a = k * Math.PI / 4;
        ring.push({ lat: spot.lat + r * Math.cos(a) / 110540, lng: spot.lng + r * Math.sin(a) / (111320 * Math.cos(spot.lat * Math.PI / 180)), hw: 'ring', d: r });
      }
      for (const c of [...spot.cands.slice(0, MAX_TRIES), ...ring]) {
        res.tried++;
        const { a, t } = await probe(p, c.lat, c.lng);
        const m = a.match(/@([-\d.]+),([-\d.]+),.*?!1s([^!]+)!2e(\d+)/);
        // Google's own imagery (!2e0) also includes indoor business tours; street panoramas carry an address label
        const label = (t.split(/\r?\n/).map(x => x.trim()).filter(Boolean)[0] || '');
        if (m && m[4] === '0' && STREET.test(label)) { res = { pano: m[3], lat: +m[1], lng: +m[2], road: c.hw, d: c.d, label, tried: res.tried }; break; }
      }
      await page.request.post('http://localhost:8766/results', { data: { [key]: res } });
    }
  }

  const pages = [];
  for (let i = 0; i < WORKERS; i++) {
    const p = await page.context().newPage();
    await p.goto('http://localhost:8765/tools/serve.py').catch(() => {});
    pages.push(p);
  }
  await Promise.all(pages.map(worker));
  for (const p of pages) await p.close();
  const after = await (await page.request.get('http://localhost:8766/results')).json();
  const vals = Object.values(after);
  return { checked: Object.keys(after).length, official: vals.filter(v => v.pano).length, none: vals.filter(v => v.none).length, left: Object.keys(cands).length - Object.keys(after).length };
}
