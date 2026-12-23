const {chromium}=require('playwright');
(async()=>{const [dir,spec]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+dir+'/stage.html');await p.evaluate(async()=>{await document.fonts.load('100px Marker');await document.fonts.load('600 40px Fredoka');await document.fonts.load('400 40px Fredoka');});
const fs=require('fs');for(const item of spec.split(',')){const [n,t]=item.split(':');const bi=JSON.parse(fs.readFileSync(`${dir}/out/${n}.beats.json`));await p.evaluate(([n,t,b,e])=>{setBeats(n,b,e);render(n,+t);},[n,t,bi.B,bi.E]);
 const el=await p.$('#c');await el.screenshot({path:`${dir}/still-${n}-${t}.png`});}
console.log('errors',errs);await b.close();})();
