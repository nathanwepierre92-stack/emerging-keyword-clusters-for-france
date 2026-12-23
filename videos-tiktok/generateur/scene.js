/* ---------- Scène dessinée : avant / après la porte automatique ---------- */
const SK={night:{sky:['#0C151C','#1D3128'],ground:'#12211A',bush:'#0A1510',wood:'#6E5439',wl:'#4F3B28',roof:'#3B2817'},
  morning:{sky:['#B7C4C5','#E7E3D4'],ground:'#6E8A62',bush:'#4E6A49',wood:'#D9A066',wl:'#B27E45',roof:'#8B5A2B'},
  dusk:{sky:['#463450','#C65D32','#EFB25E'],ground:'#374C36',bush:'#25362A',wood:'#C98F58',wl:'#A06F3C',roof:'#74481F'},
  sunrise:{sky:['#F2C685','#F6F1E5'],ground:'#86A86A',bush:'#5E8452',wood:'#D9A066',wl:'#B27E45',roof:'#8B5A2B'}};
function sky(mode,t){const K=SK[mode],g=ctx.createLinearGradient(0,0,0,1380);K.sky.forEach((c,i)=>g.addColorStop(i/(K.sky.length-1),c));ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  if(mode==='night'){for(let i=0;i<60;i++){const x=(i*197)%1080,y=(i*331)%1100,r=1.5+(i%3);ctx.globalAlpha=0.45+0.4*Math.sin(t*2+i);circ(x,y,r,'#F3EBD0',0);}ctx.globalAlpha=1;
    ctx.save();ctx.translate(840,560);ctx.rotate(-0.4);moon(58,'#F1E7C4');ctx.restore();}
  if(mode==='dusk'){circ(840,1300,150,'#F8D694',0);}
  if(mode==='sunrise'){ctx.save();ctx.translate(840,1250);ctx.rotate(t*0.15);ctx.strokeStyle='#F8DC9B';ctx.lineWidth=10;ctx.lineCap='round';for(let i=0;i<12;i++){const a=i*Math.PI/6;line(Math.cos(a)*190,Math.sin(a)*190,Math.cos(a)*250,Math.sin(a)*250);}ctx.restore();circ(840,1250,150,'#FBE4A8',0);}
  ctx.fillStyle=K.ground;ctx.beginPath();ctx.moveTo(0,1330);ctx.quadraticCurveTo(540,1290,1080,1345);ctx.lineTo(1080,1920);ctx.lineTo(0,1920);ctx.closePath();ctx.fill();
  for(const [x,y,r] of [[-30,1150,110],[60,1250,120],[170,1290,80],[120,1170,85]])circ(x,y,r,K.bush,0);}
function coop2(mode,o){const K=SK[mode];ctx.save();ctx.translate(560,1232);ctx.scale(2.1,2.1);ctx.lineJoin='round';
  rectB(-170,-220,340,260,K.wood);ctx.strokeStyle=K.wl;ctx.lineWidth=3;for(let y=-180;y<40;y+=40)line(-166,y,166,y);rectB(-170,-220,340,260,'rgba(0,0,0,0)');
  poly([[-212,-205],[0,-360],[212,-205]],K.roof);
  rectB(-62,-140,124,180,o.light?'#F2B95A':'#170F09');
  ctx.save();ctx.beginPath();ctx.rect(-58,-136,116,172);ctx.clip();
  if(o.hensIn){ctx.strokeStyle='#8B5A2B';ctx.lineWidth=7;line(-58,-38,58,-38);hen(-22,-40,0.27,{time:o.t,face:1});hen(30,36,0.3,{time:o.t+1,face:-1});}
  if(o.auto){const py=-136-172*(1-o.closed);ctx.fillStyle='#222';ctx.fillRect(-58,py,116,172);ctx.strokeStyle='#454545';ctx.lineWidth=4;line(-30,py+20,-30,py+150);line(30,py+20,30,py+150);}
  ctx.restore();
  if(o.auto){rectB(-66,-144,132,188,'rgba(0,0,0,0)',8);rectB(-76,-186,152,50,'#141414',6);ctx.fillStyle='#B9CFA6';ctx.fillRect(-60,-174,48,26);
    ctx.fillStyle=C.red;ctx.beginPath();ctx.arc(10,-161,7,0,7);ctx.fill();ctx.fillStyle='#4F7BD9';ctx.beginPath();ctx.arc(34,-161,7,0,7);ctx.fill();ctx.fillStyle='#DDD';ctx.beginPath();ctx.arc(56,-161,7,0,7);ctx.fill();}
  else{ctx.save();ctx.translate(0,o.shut?178:0);rectB(-62,-318,124,172,'#B98850');ctx.strokeStyle='#8A6234';ctx.lineWidth=3;line(-20,-314,-20,-150);line(22,-314,22,-150);
    ctx.strokeStyle=C.ink;ctx.lineWidth=4;line(0,-318,0,-342);circ(0,-346,6,'#555',3);ctx.restore();}
  poly([[-52,40],[52,40],[74,60],[-74,60]],K.roof,6);ctx.restore();}
function foxSide(x,y,s,o={}){const ph=o.walk||0,mv=o.walking,face=o.face||1;ctx.save();ctx.translate(x,y);ctx.scale(s*face,s);ctx.lineJoin='round';ctx.lineCap='round';
  const bob=mv?-Math.abs(Math.sin(ph))*6:Math.sin((o.time||0)*5)*(o.sniff?5:1.5),OR='#E07A2F';
  for(const [lx,a] of [[-80,1],[-55,-1],[60,-1],[85,1]]){ctx.save();ctx.translate(lx,-72+bob);ctx.rotate(mv?Math.sin(ph)*0.5*a:0);ctx.strokeStyle=C.ink;ctx.lineWidth=22;line(0,0,0,70);ctx.strokeStyle='#4A2A14';ctx.lineWidth=12;line(0,0,0,70);ctx.restore();}
  ctx.translate(0,bob);
  ctx.save();ctx.translate(-110,-110);ctx.rotate(-0.5+Math.sin((o.time||0)*3)*0.08);ell(-70,0,85,30,OR,6);ell(-128,0,30,20,'#FFF',6);ctx.restore();
  ell(0,-102,125,52,OR,7);
  const hd=o.sniff?10:0;ctx.translate(0,hd);
  poly([[92,-150],[118,-212],[142,-166],[166,-208],[184,-150],[246,-108],[176,-78],[104,-92]],OR,7);
  poly([[176,-78],[246,-108],[196,-112],[150,-98]],'#FFF',5);circ(244,-108,10,C.ink,0);
  if(o.glow){circ(170,-138,8,'#FFD84A',0);}else circ(170,-138,7,C.ink,0);
  ctx.restore();}
function feather(x,y,r,c){ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.scale(1.8,1.8);ctx.beginPath();ctx.moveTo(0,-26);ctx.quadraticCurveTo(16,0,0,26);ctx.quadraticCurveTo(-16,0,0,-26);ctx.fillStyle=c;ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=C.ink;ctx.stroke();line(0,-20,0,34);ctx.restore();}
function cap(t,a,b,box,bg,mark,mcol,delay){pop(t,a,b-0.28,500,250,-0.02,()=>blackBox(box,104,800,bg));
  if(mark)pop(t,a+(delay||0.5),b-0.28,500,378,0.01,()=>{fit(mark,'Marker','normal',66,840);ctx.lineWidth=12;ctx.strokeStyle=mcol==='#F6F1E5'?'rgba(10,16,14,0.75)':'rgba(246,241,229,0.8)';ctx.lineJoin='round';ctx.textAlign='center';ctx.textBaseline='middle';ctx.strokeText(mark,0,0);ctx.fillStyle=mcol;ctx.fillText(mark,0,0);});}
const CR='#F6F1E5',GY=1322;
VIDEOS.avantapres={draw(t){
  const N=B.length,end=i=>i+1<N?B[i+1]:1e9,u=i=>clamp((t-B[i])/(end(i)<1e8?end(i)-B[i]:E[i]-B[i]+0.8));
  let k=0;for(let i=0;i<N;i++)if(t>=B[i])k=i;
  if(k<=1){sky('night',t);coop2('night',{light:true,hensIn:true,t});
    if(k===0){if(t>0.5&&Math.sin(t*2.2)>-0.85){circ(118,1218,8,'#FFD84A',0);circ(154,1218,8,'#FFD84A',0);}
      cap(t,0.05,end(0),'Il est 21 h',C.terra,'tu as oublié de fermer.',CR,1.0);}
    else{const p=eOut(clamp(u(1)/0.8)),x=-340+p*500;foxSide(x,GY,1.0,{walking:p<1,walk:x/22,time:t,glow:true});
      cap(t,B[1],end(1),'Le renard',C.terra,'lui, n\'oublie jamais.',CR,0.5);}}
  else if(k===2){sky('morning',t);coop2('morning',{light:false});
    [[330,1345,0.5,'#FFFDF7'],[420,1372,-0.9,C.terra],[250,1380,1.3,'#FFFDF7'],[500,1350,0.2,C.terra]].forEach(f=>feather(f[0],f[1],f[2],f[3]));
    const p=u(2);feather(380+Math.sin(t*2.4)*40,900+p*330,Math.sin(t*2)*0.8,'#FFFDF7');feather(600+Math.sin(t*2+2)*36,820+p*300,Math.cos(t*2)*0.8,C.terra);
    cap(t,B[2],end(2),'Le matin…',C.box,'il ne reste que des plumes.',C.ink,0.5);}
  else if(k===3||k===4){sky('dusk',t);const p=k===4?u(4):0,cl=k===4?eInOut(clamp((p-0.55)/0.3)):0;
    coop2('dusk',{auto:true,closed:cl,light:true});
    if(k===3){const q=clamp((t-B[3]-0.9)/0.4);if(q>0){ctx.save();ctx.globalAlpha=q;ctx.setLineDash([26,18]);ctx.lineDashOffset=-t*60;ctx.lineWidth=10;ctx.strokeStyle=CR;ctx.beginPath();ctx.ellipse(560,1075,215,310,0,0,7);ctx.stroke();ctx.restore();}
      cap(t,B[3],end(3),'La solution ?',C.terra,'une porte automatique.',CR,1.0);}
    else{[0,1].forEach(j=>{const q=clamp(p/0.5-j*0.22),x=40+q*440;if(q<1)hen(x,GY-4,0.42,{walking:true,walk:x/16,face:1,time:t});});
      cap(t,B[4],end(4),'Elle se ferme',C.terra,'toute seule, à l\'heure choisie.',CR,0.5);}}
  else if(k===5){sky('night',t);coop2('night',{auto:true,closed:1});const p=u(5);let x,mv,face=1,sn=false;
    if(p<0.38){x=-340+eOut(p/0.38)*500;mv=true;}else if(p<0.62){x=160;mv=false;sn=true;}else{x=160-eInOut((p-0.62)/0.38)*560;mv=true;face=-1;}
    foxSide(x,GY,1.0,{walking:mv,walk:x/22,time:t,glow:true,sniff:sn,face});
    const tr=B[5]+(end(5)-B[5])*0.5;pop(t,B[5],tr-0.2,500,250,-0.02,()=>blackBox('Le renard revient',96,800,C.terra));
    pop(t,tr,end(5)-0.28,500,290,-0.05,()=>blackBox('RATÉ.',170,800,C.red));}
  else{sky('sunrise',t);const p=k===6?u(6):1,op=eInOut(clamp(p/0.4));coop2('sunrise',{auto:true,closed:1-op,light:false});
    const q=clamp((p-0.3)/0.6),x=520-eOut(q)*270;if(q>0)hen(x,GY-2,0.6,{walking:q<1&&k===6,walk:x/16,face:-1,time:t,happy:true});
    if(k===6)cap(t,B[6],end(6),'Le matin',C.box,'elle s\'ouvre toute seule.',C.ink,0.5);
    else{pop(t,B[7],null,500,250,-0.02,()=>blackBox('Lien dans la bio',104,800,C.red));}}
}};
