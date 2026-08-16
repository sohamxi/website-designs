const { chromium } = require('/Users/smac/.npm/_npx/9833c18b2d85bc59/node_modules/playwright');
(async () => {
  const b = await chromium.launch({executablePath:'/Users/smac/Library/Caches/ms-playwright/chromium-1234/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'});
  const out = {};
  for (const [tag, W, H, ps] of [['d',1440,900,[0.30,0.45,0.60,0.72]], ['m',390,844,[0.45,0.60,0.75]]]) {
    const ctx = await b.newContext({ viewport:{width:W,height:H}, deviceScaleFactor:1 });
    const p = await ctx.newPage();
    let bytes=0, reqs=0;
    p.on('response', async r => { reqs++; try{ const h=r.headers(); bytes += parseInt(h['content-length']||'0',10)||0; }catch(e){} });
    const errs=[]; p.on('console', m=>{ if(m.type()==='error') errs.push(m.text()); });
    await p.goto('http://localhost:3777/', { waitUntil:'load', timeout:20000 });
    // full scroll pass
    await p.evaluate(async () => { const s=document.documentElement.scrollHeight; for(let y=0;y<s;y+=300){window.scrollTo(0,y); await new Promise(r=>setTimeout(r,12));} window.scrollTo(0,s); });
    await p.waitForTimeout(700);
    out[tag+'_bytes']=bytes; out[tag+'_reqs']=reqs; out[tag+'_errors']=errs;
    const geo = await p.evaluate(() => { const e=document.getElementById('t-dusk'); const r=e.getBoundingClientRect(); return {top:r.top+window.scrollY, h:r.height, docH:document.documentElement.scrollHeight}; });
    out[tag+'_geo']=geo;
    for (const pv of ps) {
      const sy = Math.round(geo.top - (H - pv*(H+geo.h)));
      await p.evaluate(y=>window.scrollTo(0,y), sy);
      await p.waitForTimeout(450);
      await p.screenshot({ path:`/tmp/r3v/${tag}-p${String(pv).replace('.','')}.png` });
      out[`${tag}_p${pv}_scrollY`]=sy;
      out[`${tag}_p${pv}_bandTopY`]=Math.round(H-pv*(H+geo.h));
    }
    await ctx.close();
  }
  console.log(JSON.stringify(out,null,1));
  await b.close();
})().catch(e=>{console.error('ERR',e.message);process.exit(1)});
