import pkg from '/opt/node-tools/node_modules/playwright/index.js'; const { chromium } = pkg;
const b = await chromium.launch({ args: ['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1400, height: 800 } });
p.on('pageerror', e => console.log('PE', e.message)); p.on('console', m => { if (m.type()==='error') console.log('ERR', m.text()); });
await p.goto(`http://localhost:8123/index.html?q=low&intro=0`);
await p.waitForFunction(() => window.__ready, null, { timeout: 60000 });
await p.mouse.move(700,500); await p.waitForTimeout(2500);
await p.screenshot({ path: '/tmp/g_menu.png' });
await p.click('#menu [data-lv="1"]'); await p.evaluate(()=>window.__cam(14,8,40,0));
await p.waitForTimeout(12000);
const st = await p.evaluate(()=>{ const s=window.__view.sim; const c=[0,0]; for(let i=0;i<s.count;i++) if(s.combat.alive[i]) c[s.team[i]]++; return {tick:s.tick, units:c, res:Array.from(s.eco.res), agents: window.__view.agents.length, count:s.count}; });
console.log(JSON.stringify(st));
await p.screenshot({ path: '/tmp/g_play.png' });
// tvinga slut för att se skärmen
await p.evaluate(()=>{ const s=window.__view.sim; s.winner=0; s.endTick=s.tick; });
await p.waitForTimeout(1500); await p.screenshot({ path: '/tmp/g_win.png' });
await b.close();
