const W=1080,H=1920;
const C={bg:'#F6F1E5',line:'#E6DBC4',ink:'#1D2B22',white:'#FFFDF7',box:'#24382B',boxText:'#F6F1E5',terra:'#C65D32',terraDeep:'#9C4420',terraLight:'#EBC6B0',greenLight:'#CDDAC8',cream2:'#EDE5D2',red:'#D92B2B',ochre:'#E8A33D',henBody:'#FFFDF7',henWing:'#C65D32',comb:'#D92B2B',wood:'#D9A066',woodLine:'#B27E45',roof:'#8B5A2B'};
const cv=document.getElementById('c'), ctx=cv.getContext('2d');
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const prog=(t,s,d)=>clamp((t-s)/d);
const eOut=p=>1-Math.pow(1-p,3);
const eBack=p=>{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(p-1,3)+c1*Math.pow(p-1,2);};
const eInOut=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;

function background(){
  ctx.fillStyle=C.bg;ctx.fillRect(0,0,W,H);
  ctx.strokeStyle=C.line;ctx.lineWidth=3;
  for(let y=-60;y<H+100;y+=150){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y+26);ctx.stroke();}
}
function line(x1,y1,x2,y2){ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();}
function poly(pts,fill,lw=7){ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.lineWidth=lw;ctx.strokeStyle=C.ink;ctx.lineJoin='round';ctx.stroke();}
function circ(x,y,r,fill,lw=7){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);if(fill){ctx.fillStyle=fill;ctx.fill();}if(lw){ctx.lineWidth=lw;ctx.strokeStyle=C.ink;ctx.stroke();}}
function ell(x,y,rx,ry,fill,lw=7){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(fill){ctx.fillStyle=fill;ctx.fill();}if(lw){ctx.lineWidth=lw;ctx.strokeStyle=C.ink;ctx.stroke();}}
function rectB(x,y,w,h,fill,lw=7){ctx.fillStyle=fill;ctx.fillRect(x,y,w,h);ctx.lineWidth=lw;ctx.strokeStyle=C.ink;ctx.lineJoin='miter';ctx.strokeRect(x,y,w,h);}
function font(w,size,fam){ctx.font=`${w} ${size}px ${fam}`;}
function fit(text,fam,w,size,maxW){font(w,size,fam);while(ctx.measureText(text).width>maxW&&size>20){size-=2;font(w,size,fam);}return size;}
function wrap(text,maxW){const ws=text.split(' '),out=[];let cur='';for(const w of ws){const tt=cur?cur+' '+w:w;if(ctx.measureText(tt).width>maxW&&cur){out.push(cur);cur=w;}else cur=tt;}if(cur)out.push(cur);return out;}

/* Apparition "pop" + sortie rapide */
function pop(t,start,end,x,y,rot,fn,dur=0.45){
  if(t<start)return; if(end!=null&&t>end+0.25)return;
  let p=eBack(prog(t,start,dur)),a=clamp((t-start)/0.14),s=0.55+0.45*p;
  if(end!=null&&t>end){const q=prog(t,end,0.25);a*=1-q;s*=1-0.12*q;}
  ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.rotate(rot||0);ctx.scale(s,s);fn();ctx.restore();
}
function markerText(text,size,maxW=820,color=C.ink){fit(text,'Marker','normal',size,maxW);ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,0,0);}
function blackBox(text,size,maxW=780,bg){const s=fit(text,'Marker','normal',size,maxW);const w=ctx.measureText(text).width,h=s*1.22,px=s*0.32;
  ctx.fillStyle=bg||C.box;ctx.fillRect(-w/2-px,-h/2-px*0.35,w+2*px,h+px*0.7);ctx.fillStyle=C.boxText;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,0,s*0.06);}
function card(w,title,sub,o={}){
  const tS=o.tS||44,sS=o.sS||34,pad=o.pad||26;
  font('600',tS,'Fredoka');const tl=wrap(title,w-2*pad);
  font('400',sS,'Fredoka');const sl=sub?wrap(sub,w-2*pad):[];
  const h=pad*2+tl.length*tS*1.15+(sl.length?10+sl.length*sS*1.28:0);
  rectB(-w/2,-h/2,w,h,o.bg||C.white);
  let y=-h/2+pad;ctx.textAlign=o.center?'center':'left';ctx.textBaseline='top';const x=o.center?0:-w/2+pad;
  font('600',tS,'Fredoka');ctx.fillStyle=C.ink;for(const l of tl){ctx.fillText(l,x,y);y+=tS*1.15;}
  if(sl.length){y+=10;font('400',sS,'Fredoka');ctx.fillStyle='#4A5A4F';for(const l of sl){ctx.fillText(l,x,y);y+=sS*1.28;}}
  return h;
}
function badge(label,r=56,fill=C.terra,size){circ(0,0,r,fill,7);const s=fit(label,'Fredoka','600',size||r*0.66,r*1.55);ctx.fillStyle=(fill===C.terra||fill===C.box||fill===C.ink)?C.boxText:C.ink;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,0,s*0.04);}

/* Chemin en pointillés */
function makePath(pts,steps=30,stIdx){
  const out=[];
  for(let i=0;i<pts.length-1;i++){const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2;
    for(let k=0;k<steps;k++){const u=k/steps,u2=u*u,u3=u2*u;const f=j=>0.5*((2*p1[j])+(-p0[j]+p2[j])*u+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*u2+(-p0[j]+3*p1[j]-3*p2[j]+p3[j])*u3);out.push([f(0),f(1)]);}}
  out.push(pts[pts.length-1]);
  const L=[0];for(let i=1;i<out.length;i++)L.push(L[i-1]+Math.hypot(out[i][0]-out[i-1][0],out[i][1]-out[i-1][1]));
  const idx=stIdx||pts.map((_,i)=>i);return {pts:out,L,total:L[L.length-1],stations:idx.map(i=>L[i*steps]),raw:idx.map(i=>pts[i])};
}
function pointAt(P,d){d=clamp(d,0,P.total);let i=1;while(i<P.L.length-1&&P.L[i]<d)i++;const a=P.pts[i-1],b=P.pts[i],seg=P.L[i]-P.L[i-1]||1,u=(d-P.L[i-1])/seg;return {x:a[0]+(b[0]-a[0])*u,y:a[1]+(b[1]-a[1])*u,dx:b[0]-a[0]};}
function dots(P,d,gap=36,r=8){ctx.fillStyle=C.ink;for(let s=0;s<=d;s+=gap){const p=pointAt(P,s);ctx.beginPath();ctx.arc(p.x,p.y,r,0,Math.PI*2);ctx.fill();}}
/* Avance par étapes : arrivée à chaque rond, pause, puis départ */
function journey(P,arr){
  const n=P.stations.length,tr=[];for(let i=0;i<n-1;i++)tr.push(Math.min(1.0,(arr[i+1]-arr[i])*0.4));
  return {arr,d(t){if(t<=arr[0])return 0;for(let i=0;i<n-1;i++){const dep=arr[i+1]-tr[i];if(t<dep)return P.stations[i];if(t<arr[i+1]){const u=eInOut((t-dep)/tr[i]);return P.stations[i]+(P.stations[i+1]-P.stations[i])*u;}}return P.total;},
    moving(t){for(let i=0;i<n-1;i++){if(t>=arr[i+1]-tr[i]&&t<arr[i+1])return true;}return false;},
    reached(t){let k=-1;for(let i=0;i<n;i++)if(t>=arr[i])k=i;return k;}};
}

/* La mascotte : une poule blanche et terracotta */
function hen(x,y,s,o={}){
  const walk=o.walk||0,face=o.face||1;ctx.save();ctx.translate(x,y);ctx.scale(s*face,s);ctx.lineJoin='round';ctx.lineCap='round';
  const bob=o.walking?-Math.abs(Math.sin(walk))*9:Math.sin((o.time||0)*3)*2.5,la=o.walking?Math.sin(walk)*0.5:0;
  for(const [ox,a] of [[-24,la],[24,-la]]){ctx.save();ctx.translate(ox,-78+bob);ctx.rotate(a);
    ctx.strokeStyle=C.ink;ctx.lineWidth=17;line(0,0,0,72);line(0,72,24,74);
    ctx.strokeStyle=C.ochre;ctx.lineWidth=8;line(0,0,0,72);line(0,72,24,74);ctx.restore();}
  ctx.translate(0,bob);
  poly([[-55,-140],[-140,-285],[-104,-265],[-92,-236],[-62,-268],[-40,-250],[-18,-190]],C.henWing,8);
  ell(0,-160,108,86,C.henBody,8);
  ctx.beginPath();ctx.moveTo(-58,-172);ctx.quadraticCurveTo(-4,-100,58,-162);ctx.quadraticCurveTo(6,-150,-58,-172);ctx.closePath();ctx.fillStyle=C.henWing;ctx.fill();ctx.lineWidth=6;ctx.strokeStyle=C.ink;ctx.stroke();
  for(const [cx,cy,r] of [[58,-294,17],[82,-304,19],[106,-292,16]])circ(cx,cy,r,C.comb,6);
  circ(82,-250,52,C.henBody,8);
  ell(126,-220,12,17,C.comb,6);
  poly([[126,-262],[166,-247],[126,-232]],C.ochre,6);
  if(o.happy){ctx.lineWidth=7;ctx.strokeStyle=C.ink;ctx.beginPath();ctx.arc(100,-258,11,Math.PI*1.1,Math.PI*1.9);ctx.stroke();
    ctx.globalAlpha*=0.45;circ(84,-226,13,'#F08AA0',0);ctx.globalAlpha/=0.45;}
  else{circ(102,-260,9,C.ink,0);circ(105,-263,3.2,'#fff',0);}
  ctx.restore();
}
function fox(){
  poly([[-88,-30],[-66,-128],[-22,-60]],'#E9772E');poly([[88,-30],[66,-128],[22,-60]],'#E9772E');
  poly([[-110,-50],[110,-50],[0,96]],'#E9772E');poly([[-60,4],[60,4],[0,96]],'#FFF',6);
  circ(0,86,14,C.ink,0);
  ctx.lineWidth=8;ctx.strokeStyle=C.ink;ctx.lineCap='round';line(-56,-14,-26,-6);line(56,-14,26,-6);
}
function sun(r){ctx.lineWidth=7;ctx.strokeStyle=C.ink;ctx.lineCap='round';for(let i=0;i<8;i++){const a=i*Math.PI/4;line(Math.cos(a)*r*1.3,Math.sin(a)*r*1.3,Math.cos(a)*r*1.7,Math.sin(a)*r*1.7);}circ(0,0,r,C.ochre,7);}
function moon(r,fill=C.ochre){ctx.beginPath();ctx.arc(0,0,r,-Math.PI/2,Math.PI/2,true);ctx.quadraticCurveTo(-r*0.62,0,0,-r);ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.lineWidth=7;ctx.strokeStyle=C.ink;ctx.lineJoin='round';ctx.stroke();}
function alarm(r){ctx.lineWidth=r*0.14;ctx.strokeStyle=C.ink;ctx.lineCap='round';
  for(const sx of [-1,1]){ctx.save();ctx.translate(sx*r*0.66,-r*0.74);ctx.rotate(sx*0.6);ctx.beginPath();ctx.arc(0,0,r*0.32,Math.PI,0);ctx.closePath();ctx.fillStyle=C.ink;ctx.fill();ctx.restore();}
  line(-r*0.6,r*0.8,-r*0.8,r*1.05);line(r*0.6,r*0.8,r*0.8,r*1.05);
  circ(0,0,r,'#fff',r*0.14);ctx.lineWidth=r*0.13;line(0,0,0,-r*0.6);line(0,0,r*0.42,r*0.1);}
function coop(closed){
  ctx.lineJoin='round';rectB(-170,-220,340,260,C.wood);
  ctx.strokeStyle=C.woodLine;ctx.lineWidth=3;for(let y=-180;y<40;y+=40)line(-166,y,166,y);
  rectB(-170,-220,340,260,'rgba(0,0,0,0)');
  poly([[-212,-205],[0,-360],[212,-205]],C.roof);
  rectB(-62,-140,124,180,'#3B2A1C');
  ctx.save();ctx.beginPath();ctx.rect(-58,-136,116,172);ctx.clip();
  const py=-136-172*(1-closed);ctx.fillStyle='#2A2A2A';ctx.fillRect(-58,py,116,172);ctx.strokeStyle='#4A4A4A';ctx.lineWidth=4;line(-30,py+20,-30,py+150);line(30,py+20,30,py+150);ctx.restore();
  rectB(-74,-182,148,48,'#141414',6);ctx.fillStyle='#B9CFA6';ctx.fillRect(-58,-170,46,24);
  ctx.fillStyle=C.comb;ctx.beginPath();ctx.arc(10,-158,7,0,7);ctx.fill();ctx.fillStyle='#4F7BD9';ctx.beginPath();ctx.arc(34,-158,7,0,7);ctx.fill();
  ctx.fillStyle=C.roof;ctx.fillRect(-50,40,100,14);ctx.lineWidth=5;ctx.strokeStyle=C.ink;ctx.strokeRect(-50,40,100,14);
}
function eggPath(w,h){ctx.beginPath();ctx.moveTo(0,-h);ctx.bezierCurveTo(w*0.75,-h,w,-h*0.1,w,h*0.25);ctx.bezierCurveTo(w,h*0.8,w*0.55,h,0,h);ctx.bezierCurveTo(-w*0.55,h,-w,h*0.8,-w,h*0.25);ctx.bezierCurveTo(-w,-h*0.1,-w*0.75,-h,0,-h);ctx.closePath();}
function egg(stage,h){
  const w=h*0.78;
  if(stage>=3){eggPath(w,h);ctx.fillStyle='#EBCB9E';ctx.fill();ctx.lineWidth=7;ctx.strokeStyle=C.ink;ctx.stroke();
    ctx.globalAlpha*=0.5;ell(-w*0.35,-h*0.35,w*0.15,h*0.22,'#fff',0);ctx.globalAlpha/=0.5;return;}
  if(stage>=1){eggPath(w,h);ctx.fillStyle='rgba(255,255,255,0.82)';ctx.fill();ctx.lineWidth=stage>=2?7:4;ctx.strokeStyle=stage>=2?C.ink:'rgba(22,22,22,0.45)';if(stage<2)ctx.setLineDash([10,10]);ctx.stroke();ctx.setLineDash([]);}
  circ(0,h*0.12,h*0.42,C.ochre,6);ctx.globalAlpha*=0.55;circ(-h*0.13,-h*0.02,h*0.1,'#fff',0);ctx.globalAlpha/=0.55;
}
function snow(t,a){ctx.save();ctx.globalAlpha=a;for(let i=0;i<46;i++){const x=(i*173)%900+40+Math.sin(t*1.3+i)*18,y=((t*150+i*263)%2050)-80,r=6+(i%4)*3;circ(x,y,r,'#B9CFDB',0);}ctx.restore();}
let B=[],E=[];
function setBeats(name,b,e){B=b;E=e;if(VIDEOS[name].setup)VIDEOS[name].setup();}
function render(name,t){background();VIDEOS[name].draw(t);}
