const { chromium } = require('playwright');const [,,url,pre]=process.argv;
(async()=>{const b=await chromium.launch();
for (const [w,h,mob,n] of [[390,844,1,'m'],[1440,900,0,'d'],[844,390,1,'l']]){
 const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:mob?2:1,isMobile:!!mob,hasTouch:!!mob});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route(/^https?:\/\//,r=>r.abort());
 await p.goto('file://'+url);await p.evaluate(()=>document.querySelectorAll('img').forEach(i=>i.loading='eager'));await p.waitForTimeout(400);await p.evaluate(()=>{document.querySelectorAll('.rv').forEach(e=>e.classList.add('on'))});await p.waitForTimeout(900);
 await p.screenshot({path:pre+'_'+n+'.png'}); if(n!=='l') await p.screenshot({path:pre+'_'+n+'_full.png',fullPage:true});
 console.log(n,'sw',await p.evaluate(()=>document.documentElement.scrollWidth),errs.join('|'));await c.close()}
await b.close()})();
