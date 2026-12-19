const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
const pg=await (await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2})).newPage();
await pg.goto('http://localhost:8123/play/_new.html');await pg.waitForTimeout(900);
await pg.click('#mplay',{force:true});await pg.waitForTimeout(600);await pg.click('#mb',{force:true}).catch(()=>{});
await pg.evaluate(()=>{const S=__g();S.cash=1e12;S.rate=900;S.tut=4;S.tips.tour=1;S.pets.cat=1;S.pets.dog=1;S.pets.bun=1;S.pets.par=1;S.p.forEach((p,i)=>{p.l=3;p.s=10});S.u.regs=5;S.u.exp=1});
await pg.waitForTimeout(20000);
const r=await pg.evaluate(()=>new Promise(res=>{let n=0,t0=performance.now(),mx=0,l=t0;function f(t){n++;mx=Math.max(mx,t-l);l=t;if(t-t0<4000)requestAnimationFrame(f);else res({fps:n*1000/(t-t0),maxgap:mx,ents:__eval('ents.length'),parts:__eval('parts.length')})}requestAnimationFrame(f)}));
console.log(r);
const d=await pg.evaluate(()=>{const t=performance.now();for(let i=0;i<60;i++)__eval('draw(performance.now()/1000)');return (performance.now()-t)/60});
console.log('draw ms',d);
const u=await pg.evaluate(()=>{const t=performance.now();for(let i=0;i<60;i++)__eval('update(.016)');return (performance.now()-t)/60});console.log('update ms',u);
await b.close()})()
