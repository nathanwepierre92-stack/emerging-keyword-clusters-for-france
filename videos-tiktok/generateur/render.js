const {chromium}=require('playwright');const {spawn}=require('child_process');const fs=require('fs');
(async()=>{const [dir,name]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+dir+'/stage.html');await p.evaluate(async()=>{await document.fonts.load('100px Marker');await document.fonts.load('600 40px Fredoka');await document.fonts.load('400 40px Fredoka');await document.fonts.load('500 40px Fredoka');});
const info=JSON.parse(fs.readFileSync(`${dir}/out/${name}.beats.json`));await p.evaluate(([n,b,e])=>setBeats(n,b,e),[name,info.B,info.E]);
const fps=30,N=Math.round(info.dur*fps);
const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','17','-preset','medium','-r','30',`${dir}/out/${name}.silent.mp4`],{stdio:['pipe','inherit','inherit']});
for(let i=0;i<N;i++){const b64=await p.evaluate(([n,t])=>{render(n,t);return document.getElementById('c').toDataURL('image/jpeg',0.95).slice(23);},[name,i/fps]);
 if(!ff.stdin.write(Buffer.from(b64,'base64')))await new Promise(r=>ff.stdin.once('drain',r));}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log(name,'frames',N);})();
