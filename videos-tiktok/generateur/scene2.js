/* ---------- Version rétention : accroche immédiate, caméra, mots un par un ---------- */
const YL='#FFC93C';
function camOn(cx,cy,s){cx=clamp(cx,540/s,1080-540/s);cy=Math.min(Math.max(cy,900/s),1920-1020/s);ctx.translate(540,900);ctx.scale(s,s);ctx.translate(-cx,-cy);}
function words(t,i,lines,keys,all){const flat=lines.join(' ').split(' ');const wts=flat.map(w=>w.length+1.5),tot=wts.reduce((a,b)=>a+b,0);
  const t0=B[i],t1=E[i];let acc=0;const tm=flat.map((w,j)=>{const r=t0+(t1-t0)*acc/tot;acc+=wts[j];return r;});
  let j=0;ctx.save();ctx.textBaseline='middle';ctx.textAlign='left';ctx.lineJoin='round';let size=104;ctx.font=size+'px Marker';const mw=Math.max(...lines.map(l=>ctx.measureText(l).width+26*(l.split(' ').length-1)*0.3));if(mw>820){size=Math.floor(size*820/mw);ctx.font=size+'px Marker';}
  lines.forEach((ln,li)=>{const ws=ln.split(' ');const sp=size*0.26,wd=ws.map(w=>ctx.measureText(w).width);let x=490-(wd.reduce((a,b)=>a+b,0)+sp*(ws.length-1))/2;const y=1390+li*118-(lines.length-1)*59;
    ws.forEach((w,k)=>{const st=all?-9:tm[j];if(t>=st){const a=clamp((t-st)/0.12),sc=1+0.28*(1-eOut(a));ctx.save();ctx.translate(x+wd[k]/2,y);ctx.scale(sc,sc);ctx.textAlign='center';
      const key=keys.includes(w.replace(/[.,:!?]/g,''));ctx.lineWidth=size*0.22;ctx.strokeStyle='#0E1612';ctx.strokeText(w,0,0);ctx.fillStyle=key?YL:'#FFFDF7';ctx.fillText(w,0,0);ctx.restore();}
      x+=wd[k]+sp;j++;});});ctx.restore();}
function bar(t,dur){ctx.save();ctx.globalAlpha=0.35;ctx.fillStyle='#FFFDF7';ctx.fillRect(90,206,820,10);ctx.globalAlpha=1;ctx.fillStyle=C.red;ctx.fillRect(90,206,820*clamp(t/dur),10);ctx.restore();}
VIDEOS.avantapres2={draw(t){
  const N=B.length,DUR=E[N-1]+0.9,end=i=>i+1<N?B[i+1]:DUR,u=i=>clamp((t-(i?B[i]:0))/(end(i)-(i?B[i]:0)));
  let k=0;for(let i=0;i<N;i++)if(t>=B[i])k=i;
  ctx.save();
  if(k===0){const p=u(0),x=40+p*230,close=t<1.15;
    if(close)camOn(x+175,GY-135,2.5+t*0.25);else camOn(480,1010,1.18+p*0.12);
    sky('night',t);coop2('night',{light:true,hensIn:true,t});foxSide(x,GY,1.0,{walking:true,walk:x/22,time:t,glow:true});}
  else if(k===1){const p=u(1);camOn(500,1100,1.75+p*0.25);sky('night',t);coop2('night',{light:true,hensIn:true,t});
    foxSide(270+eOut(clamp(p/0.4))*40,GY,1.0,{walking:p<0.4,walk:p*30,time:t,glow:true,sniff:true});
    ctx.save();ctx.setLineDash([24,16]);ctx.lineDashOffset=-t*70;ctx.lineWidth=8;ctx.strokeStyle=C.red;ctx.beginPath();ctx.ellipse(560,1060,165,235,0,0,7);ctx.stroke();ctx.restore();}
  else if(k===2){const p=u(2);camOn(470,1160,1.2+p*0.2);sky('morning',t);coop2('morning',{light:false});
    [[330,1345,0.5,'#FFFDF7'],[420,1372,-0.9,C.terra],[250,1380,1.3,'#FFFDF7'],[500,1350,0.2,C.terra]].forEach(f=>feather(f[0],f[1],f[2],f[3]));
    feather(380+Math.sin(t*2.4)*40,880+p*380,Math.sin(t*2)*0.8,'#FFFDF7');feather(600+Math.sin(t*2+2)*36,800+p*340,Math.cos(t*2)*0.8,C.terra);}
  else if(k===3){const p=u(3),cl=eInOut(clamp((p-0.42)/0.3)),zoom=p>0.42;
    if(zoom)camOn(560,1040,1.85+(p-0.42)*0.4);else camOn(480,1040,1.2+p*0.2);
    sky('dusk',t);coop2('dusk',{auto:true,closed:cl,light:true});
    [0,1].forEach(j=>{const q=clamp(p/0.38-j*0.22),x=60+q*430;if(q<1)hen(x,GY-4,0.42,{walking:true,walk:x/16,face:1,time:t});});}
  else if(k===4){const p=u(4),x=-340+eOut(p)*520;camOn(470,1030,1.2+p*0.15);sky('night',t);coop2('night',{auto:true,closed:1});
    foxSide(x,GY,1.0,{walking:p<0.95,walk:x/22,time:t,glow:true});}
  else if(k===5){const p=u(5),dt=t-B[5],sh=Math.exp(-dt*7)*22;ctx.translate(Math.sin(dt*90)*sh,Math.cos(dt*70)*sh);
    camOn(440,1060,1.55-0.1*p);sky('night',t);coop2('night',{auto:true,closed:1});let x=180,mv=false,face=1;
    if(p>0.45){x=180-eInOut((p-0.45)/0.55)*600;mv=true;face=-1;}
    foxSide(x,GY,1.0,{walking:mv,walk:x/22,time:t,glow:true,sniff:!mv,face});}
  else{const p=k===6?u(6):1,op=eInOut(clamp(p/0.35));camOn(480,1040,1.2+(k===6?p*0.12:0.12+u(7)*0.1));sky('sunrise',t);coop2('sunrise',{auto:true,closed:1-op,light:false});
    const q=clamp((p-0.25)/0.6),x=520-eOut(q)*250;if(q>0)hen(x,GY-2,0.6,{walking:q<1&&k===6,walk:x/16,face:-1,time:t,happy:true});}
  ctx.restore();
  // dégradé sombre sous le texte pour la lisibilité
  const g=ctx.createLinearGradient(0,1180,0,1620);g.addColorStop(0,'rgba(10,16,14,0)');g.addColorStop(1,'rgba(10,16,14,0.55)');ctx.fillStyle=g;ctx.fillRect(0,1180,W,740);
  const T=[[['CE RENARD va entrer','dans TON poulailler'],['RENARD','TON']],[['Tu as OUBLIÉ de fermer.','Une seule fois.'],['OUBLIÉ']],[['Le matin : plus','que des PLUMES.'],['PLUMES']],
    [['Avec une porte','AUTOMATIQUE elle se','ferme TOUTE SEULE.'],['AUTOMATIQUE','TOUTE','SEULE']],[['Le MÊME renard','revient…'],['MÊME']],[[' '],[]],
    [['Le matin elle s\'ouvre','TOUTE SEULE.'],['TOUTE','SEULE']],[['Et toi, CE SOIR,','tu as fermé ?'],['CE','SOIR']]];
  if(k===5){const dt=t-B[5];pop(t,B[5],end(5)-0.1,500,1380,-0.05,()=>blackBox('RATÉ !',190,820,C.red),0.14);}
  else words(t,k,T[k][0],T[k][1],k===0);
  if(k===7)pop(t,B[7]+0.5,null,500,330,-0.02,()=>blackBox('Lien dans la bio',84,760,C.red));
  bar(t,DUR);
}};
