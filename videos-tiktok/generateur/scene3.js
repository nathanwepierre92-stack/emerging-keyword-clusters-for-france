/* ---------- Format rapide : coupe toutes les ~1 s, mouvement permanent ---------- */
function tag(text,x,y,rot,size,col,t){ctx.save();ctx.translate(x,y);ctx.rotate(rot+Math.sin((t||0)*9)*0.06);ctx.font=size+'px Marker';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=size*0.22;ctx.strokeStyle='#0E1612';ctx.strokeText(text,0,0);ctx.fillStyle=col;ctx.fillText(text,0,0);ctx.restore();}
function hensTo(t,p,n,x0,x1,o={}){for(let j=0;j<n;j++){const q=clamp(p*(o.sp||1.6)-j*0.18);if(q<=0&&o.hideStart)continue;if(q>=1&&o.hideEnd)continue;const tx=x1+(o.spread||0)*j,x=x0+(tx-x0)*eOut(q);
  hen(x,GY-4,o.s||0.45,{walking:q<1,walk:x/14,face:tx>x0?1:-1,time:t*(q<1?1:2.2)+j,happy:o.happy});}}
function motes(t,col){ctx.save();for(let i=0;i<26;i++){const x=(i*173+t*(18+i%5*9))%1080,y=520+((i*97)%800)+Math.sin(t*1.6+i)*26;ctx.globalAlpha=0.35+0.3*Math.sin(t*3+i);circ(x,y,3+i%3,col,0);}ctx.restore();}
function eyes(t){if(Math.sin(t*4)>-0.9){circ(112,1216,13,'#FFD84A',0);circ(160,1216,13,'#FFD84A',0);circ(114,1216,5,'#1D2B22',0);circ(162,1216,5,'#1D2B22',0);}}
function ring(x,y,r,t,amp){ctx.save();ctx.translate(x+Math.sin(t*70)*amp,y+Math.cos(t*55)*amp*0.5);ctx.rotate(Math.sin(t*60)*0.12);alarm(r);ctx.restore();
  ctx.save();ctx.strokeStyle=C.red;ctx.lineWidth=9;ctx.lineCap='round';for(const sx of [-1,1])for(let j=0;j<2;j++){const rr=r*(1.45+j*0.3+((t*3)%1)*0.2);ctx.beginPath();ctx.arc(x,y-r*0.3,rr,sx>0?-0.9:Math.PI-0.3+0.6-0.6,sx>0?-0.3:Math.PI+0.9-0.6+0.6);ctx.stroke();}ctx.restore();}
function shakeCoop(t,amp,mode,o){ctx.save();ctx.translate(Math.sin(t*42)*amp,Math.cos(t*37)*amp*0.4);coop2(mode,o);ctx.restore();}
function redRing(t){ctx.save();ctx.setLineDash([24,16]);ctx.lineDashOffset=-t*90;ctx.lineWidth=8;ctx.strokeStyle=C.red;ctx.beginPath();ctx.ellipse(560,1060,165,235,0,0,7);ctx.stroke();ctx.restore();}
function lien(t,st){pop(t,st,null,500,330,-0.02,()=>blackBox('Lien dans la bio',84,760,C.red),0.2);}
function fast(shots){return {shots,draw(t){const N=B.length,DUR=E[N-1]+0.6,st=i=>i?B[i]:0,en=i=>i+1<N?B[i+1]:DUR;let k=0;for(let i=0;i<N;i++)if(t>=B[i])k=i;
  const sh=shots[k],p=clamp((t-st(k))/(en(k)-st(k))),dt=t-st(k),nc=sh.cam.length,ci=Math.min(nc-1,Math.floor(p*nc)),cp=p*nc-ci,c=sh.cam[ci],tc=cp*(en(k)-st(k))/nc;
  ctx.save();if(sh.shake){const a=Math.exp(-dt*6)*24;ctx.translate(Math.sin(dt*90)*a,Math.cos(dt*70)*a);}
  camOn(c[0]+Math.sin(t*1.9)*7,c[1]+Math.cos(t*1.5)*6,(c[2]+(c[3]-c[2])*cp)*(1+(sh.slow?0.03:0.1)*Math.exp(-tc*9)));
  sh.draw(p,t,dt);ctx.restore();
  const g=ctx.createLinearGradient(0,1180,0,1620);g.addColorStop(0,'rgba(10,16,14,0)');g.addColorStop(1,'rgba(10,16,14,0.6)');ctx.fillStyle=g;ctx.fillRect(0,1180,W,740);
  if(sh.over)sh.over(p,t,dt);
  if((k||ci)&&!sh.slow){ctx.fillStyle='rgba(255,253,247,'+(0.3*Math.exp(-tc*16)).toFixed(3)+')';ctx.fillRect(0,0,W,H);}
  words3(t,k,sh.cap,sh.keys,k===0);bar(t,DUR);}};}
const W1=[[480,1010,1.2,1.3],[560,1100,1.9,2.05]],WIDE=[[480,1040,1.2,1.32]],BOX=[[480,1040,1.2,1.26],[560,960,2.4,2.7]],EYE=[[500,1100,1.75,1.95],[150,1200,2.6,2.95]];
VIDEOS.f_reveil=fast([
 {cam:W1,cap:['DIMANCHE.','6 H DU MATIN.'],keys:['DIMANCHE','6','H'],draw(p,t){sky('morning',t);shakeCoop(t,5,'morning',{shut:true});motes(t,'#FFFDF7');},over(p,t){ring(250,560,105,t,10);tag('DRIIIING',640,470,0.08,92,C.red,t);}},
 {cam:[[560,1110,1.9,2.1],[500,1050,1.4,1.5]],cap:['Tes poules veulent','SORTIR. MAINTENANT.'],keys:['SORTIR','MAINTENANT'],draw(p,t){sky('morning',t);shakeCoop(t,9,'morning',{shut:true});
   if(Math.sin(t*14)>0)tag('TOC',400,1000,-0.2,70,YL,t);else tag('TOC',720,1090,0.2,70,YL,t);}},
 {cam:WIDE,shake:1,cap:['Donc TU te lèves.','TOUS les matins.'],keys:['TU','TOUS'],draw(p,t){sky('morning',t);shakeCoop(t,6,'morning',{shut:true});},over(p,t){ctx.fillStyle='rgba(10,16,14,0.5)';ctx.fillRect(0,0,W,H);ring(500,760,210+Math.sin(t*20)*12,t,16);}},
 {cam:BOX,shake:1,cap:['OU ALORS…','une porte AUTOMATIQUE'],keys:['AUTOMATIQUE'],draw(p,t){sky('sunrise',t);coop2('sunrise',{auto:true,closed:1});motes(t,'#FFF3C4');}},
 {cam:[[560,1080,1.75,1.55],[450,1090,1.25,1.4]],cap:["Elle s'ouvre TOUTE SEULE","à l'heure que TU règles"],keys:['TOUTE','SEULE','TU'],draw(p,t){sky('sunrise',t);coop2('sunrise',{auto:true,closed:1-eInOut(clamp(p/0.28))});hensTo(t,clamp((p-0.25)/0.75),3,560,150,{hideStart:1,spread:140,happy:1,s:0.5});motes(t,'#FFF3C4');}},
 {cam:[[420,1150,1.5,1.75]],cap:['Et toi ?','TU DORS.'],keys:['TU','DORS'],draw(p,t){sky('sunrise',t);coop2('sunrise',{auto:true,closed:0});hensTo(t,1,3,560,150,{spread:140,happy:1,s:0.5});motes(t,'#FFF3C4');},
   over(p,t){for(let j=0;j<3;j++){const q=(t*0.9+j*0.33)%1;ctx.globalAlpha=1-q;tag('Z',620+q*170+j*20,760-q*260,0.15,70+q*70,'#FFFDF7',0);}ctx.globalAlpha=1;}},
 {cam:WIDE,cap:['Le lien est','dans la BIO'],keys:['BIO'],draw(p,t){sky('sunrise',t);coop2('sunrise',{auto:true,closed:0});hensTo(t,1,3,560,150,{spread:140,happy:1,s:0.5});motes(t,'#FFF3C4');},over(p,t){lien(t,B[6]);}}]);
VIDEOS.f_instinct=fast([
 {cam:[[400,1120,1.55,1.7],[480,1040,1.2,1.3]],cap:['Tes poules rentrent','SEULES le soir.','Tu sais POURQUOI ?'],keys:['SEULES','POURQUOI'],draw(p,t){sky('dusk',t);coop2('dusk',{auto:true,closed:0,light:true});hensTo(t,(p*2.2+0.25)%1.3,4,-60,560,{hideEnd:1,hideStart:1,sp:1.5});motes(t,'#FFE2A8');}},
 {cam:[[300,1180,2.2,2.6]],shake:1,cap:['La nuit, une poule','ne voit presque RIEN.'],keys:['RIEN'],draw(p,t){sky('night',t);coop2('night',{auto:true,closed:0,light:true});hen(250+Math.sin(t*6)*14,GY-4,0.6,{time:t*3,face:Math.sin(t*3)>0?1:-1});
   ctx.fillStyle='rgba(5,9,12,'+(0.25+0.3*p)+')';ctx.fillRect(-200,0,1500,1920);tag('?',250,1090+Math.sin(t*8)*10,0.1,120,YL,t);}},
 {cam:[[480,1040,1.25,1.4],[540,1110,1.9,2.05]],cap:['Dès que le soleil BAISSE','elle file se PERCHER.'],keys:['BAISSE','PERCHER'],draw(p,t){sky('dusk',t);coop2('dusk',{auto:true,closed:0,light:true});hensTo(t,p,3,-80,560,{hideEnd:1,sp:2.1});motes(t,'#FFE2A8');}},
 {cam:EYE,shake:1,cap:['Le problème ?','Elle ne FERME pas','la porte.'],keys:['FERME'],draw(p,t){sky('night',t);coop2('night',{light:true,hensIn:true,t});eyes(t);redRing(t);}},
 {cam:[[230,1190,2.5,2.0]],cap:['Le RENARD, lui,','voit TRÈS BIEN la nuit.'],keys:['RENARD','TRÈS','BIEN'],draw(p,t){sky('night',t);coop2('night',{light:true,hensIn:true,t});const x=-60+p*330;foxSide(x,GY,1.0,{walking:true,walk:x/20,time:t,glow:true});}},
 {cam:[[480,1040,1.25,1.4],[560,1040,1.9,2.15]],cap:["D'où la porte AUTOMATIQUE :",'elle se ferme','TOUTE SEULE.'],keys:['AUTOMATIQUE','TOUTE','SEULE'],draw(p,t){sky('dusk',t);coop2('dusk',{auto:true,closed:eInOut(clamp((p-0.3)/0.3)),light:true});hensTo(t,clamp(p/0.3),2,200,560,{hideEnd:1,sp:1.4});motes(t,'#FFE2A8');}},
 {cam:[[440,1060,1.5,1.35]],shake:1,cap:['Le renard reste DEHORS.','Lien dans la BIO'],keys:['DEHORS','BIO'],draw(p,t){sky('night',t);coop2('night',{auto:true,closed:1});const mv=p>0.35,x=mv?190-eInOut((p-0.35)/0.65)*620:190;foxSide(x,GY,1.0,{walking:mv,walk:x/20,time:t,glow:true,sniff:!mv,face:mv?-1:1});},over(p,t){lien(t,B[6]+0.9);}}]);
VIDEOS.f_weekend=fast([
 {cam:W1,cap:['Tu pars en WEEK-END.','QUI ouvre à tes poules ?'],keys:['WEEK-END','QUI'],draw(p,t){sky('morning',t);shakeCoop(t,8,'morning',{shut:true});if(Math.sin(t*14)>0)tag('TOC',400,1000,-0.2,70,YL,t);else tag('TOC',720,1090,0.2,70,YL,t);},over(p,t){tag('?',760,520+Math.sin(t*7)*18,0.15,230,C.red,t);}},
 {cam:EYE,shake:1,cap:['Et QUI ferme','le SOIR ?'],keys:['QUI','SOIR'],draw(p,t){sky('night',t);coop2('night',{light:true,hensIn:true,t});eyes(t);redRing(t);}},
 {cam:BOX,shake:1,cap:['Pas le voisin.','LA PORTE.'],keys:['LA','PORTE'],draw(p,t){sky('sunrise',t);coop2('sunrise',{auto:true,closed:1});motes(t,'#FFF3C4');}},
 {cam:[[480,1040,1.2,1.38]],cap:["MATIN : elle s'ouvre.",'SOIR : elle se ferme.'],keys:['MATIN','SOIR'],draw(p,t){const c=(p*2)%1,day=c<0.5,q=(c%0.5)/0.5;sky(day?'sunrise':'night',t);
   coop2(day?'sunrise':'night',{auto:true,closed:day?1-eInOut(clamp(q/0.3)):1,light:false});if(day)hensTo(t,clamp(q*1.4-0.2),3,560,150,{hideStart:1,spread:140,happy:1,s:0.5});else{const x=-340+q*420;foxSide(x,GY,1.0,{walking:true,walk:x/20,time:t,glow:true});}}},
 {cam:[[560,930,2.7,3.0],[560,1040,1.7,1.85]],cap:['TOUTE SEULE. Sur PILES.','Sans électricité','au jardin.'],keys:['TOUTE','SEULE','PILES'],draw(p,t){sky('sunrise',t);coop2('sunrise',{auto:true,closed:Math.sin(p*9)>0?1:0.05});motes(t,'#FFF3C4');}},
 {cam:[[420,1130,1.45,1.7]],cap:["De l'eau, du grain…",'elle fait le RESTE.'],keys:['RESTE'],draw(p,t){sky('sunrise',t);coop2('sunrise',{auto:true,closed:0});hensTo(t,clamp(p*1.5),3,560,150,{hideStart:1,spread:140,happy:1,s:0.5});motes(t,'#FFF3C4');}},
 {cam:WIDE,cap:['Le lien est','dans la BIO'],keys:['BIO'],draw(p,t){sky('sunrise',t);coop2('sunrise',{auto:true,closed:0});hensTo(t,1,3,560,150,{spread:140,happy:1,s:0.5});motes(t,'#FFF3C4');},over(p,t){lien(t,B[6]);}}]);

function words3(t,i,capLines,keys,all){const flat=capLines.join(' ').replace(/ ([?:!])/g,'\u00A0$1').split(' ');const wts=flat.map(w=>w.length+1.5),tot=wts.reduce((a,b)=>a+b,0);
  const t0=B[i],t1=E[i];let acc=0;const tm=flat.map((w,j)=>{const r=t0+(t1-t0)*acc/tot;acc+=wts[j];return r;});
  ctx.save();ctx.textBaseline='middle';ctx.lineJoin='round';const size=98,sp=size*0.27,lh=size*1.16;ctx.font=size+'px Marker';
  const rows=[];let cur=[],cw=0;flat.forEach((w,j)=>{const wd=ctx.measureText(w).width;if(cur.length&&cw+sp+wd>830){rows.push(cur);cur=[];cw=0;}cw+=(cur.length?sp:0)+wd;cur.push([w,wd,j]);});rows.push(cur);
  rows.forEach((row,li)=>{const rw=row.reduce((a,b)=>a+b[1],0)+sp*(row.length-1);let x=490-rw/2;const y=1400+(li-(rows.length-1)/2)*lh;
    row.forEach(([w,wd,j])=>{const st=all?-9:tm[j];if(t>=st){const a=clamp((t-st)/0.1),sc=1+0.35*(1-eOut(a));ctx.save();ctx.translate(x+wd/2,y);ctx.scale(sc,sc);ctx.textAlign='center';
      const key=keys.includes(w.replace(/[.,:!?…\u00A0]/g,''));ctx.lineWidth=size*0.24;ctx.strokeStyle='#0E1612';ctx.strokeText(w,0,0);ctx.fillStyle=key?YL:'#FFFDF7';ctx.fillText(w,0,0);ctx.restore();}x+=wd+sp;});});ctx.restore();}
