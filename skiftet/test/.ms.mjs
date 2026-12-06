import pkg from '/opt/node-tools/node_modules/playwright/index.js'; const { chromium } = pkg;
const out='/mnt/project-files/rts/v2/bilder/';
const b = await chromium.launch({ args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const errs=[];
for (let i=0;i<7;i++) {
  const pg = await b.newPage({ viewport:{width:1280,height:720} }); pg.on('pageerror',e=>errs.push(i+':'+e.message));
  await pg.goto(`http://localhost:8123/index.html?start=1&camp=${i}&intro=0`); await pg.waitForFunction(()=>window.__ready); await pg.mouse.move(640,360); await pg.waitForTimeout(1500);
  await pg.screenshot({path:out+`20-uppdrag-${i+1}-inledning.png`});
  await pg.click('#briefgo'); 
  const key = ['A','B','C','D'];
  await pg.evaluate(()=>{ window.__bot(1,1); const s=window.__view.sim; const m=[...Array(1)]; for(let k=0;k<20*60*(window.__view.camp===2?5.6:window.__view.camp===3?3.4:window.__view.camp===6?3.2:window.__view.camp===4?3:3.5);k++) s.step(); window.__cam(4,6,40,0.6); });
  await pg.waitForTimeout(3500); await pg.screenshot({path:out+`21-uppdrag-${i+1}-spel.png`});
  console.log(i+1, await pg.evaluate(()=>[document.getElementById('goal').textContent, window.__view.sim.winner, window.__view.sim.skifte.stage]));
  await pg.close();
}
console.log(errs); await b.close();
