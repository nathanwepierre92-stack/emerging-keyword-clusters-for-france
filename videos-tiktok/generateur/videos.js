const VIDEOS={};
/* Scène "chemin à étapes" : la poule (ou l'œuf) arrive sur chaque rond quand la voix en parle */
function stepScene(t,S){
  if(t<S.start||t>S.end+0.25)return;
  const P=S.P,J=S.J,r=56,cw=S.cardW||400;
  const fade=t>S.end?1-prog(t,S.end,0.25):1;ctx.save();ctx.globalAlpha=fade;
  dots(P,J.d(t));
  const k=J.reached(t);
  P.raw.forEach((p,i)=>{
    pop(t,J.arr[i]-0.08,null,p[0],p[1],0,()=>badge(S.labels[i],r,i%2?C.box:C.terra,S.labelSize));
    const left=p[0]<450,cx=left?p[0]+r+22+cw/2:p[0]-r-22-cw/2;
    pop(t,J.arr[i]+0.12,null,cx,p[1],(i%2?0.025:-0.025),()=>card(cw,S.cards[i].title,S.cards[i].sub,S.cardOpts||{}));
  });
  const d=J.d(t),pt=pointAt(P,d),mv=J.moving(t);
  const face=mv?(pt.dx>=0?1:-1):(k%2?-1:1);
  if(S.traveler==='egg'){ctx.save();ctx.translate(pt.x,pt.y-r-62);ctx.rotate(mv?Math.sin(d/22)*0.35:Math.sin(t*4)*0.05);egg(Math.max(0,k),58);ctx.restore();}
  else hen(pt.x,pt.y-r+6,0.46,{walking:mv,walk:d/20,face,time:t});
  ctx.restore();
}
function mkStep(o){const full=[],idx=[],drop=o.drop||150;o.pts.forEach((p,i)=>{idx.push(full.length);full.push(p);const n=o.pts[i+1];if(n)full.push([p[0]+(n[0]>p[0]?36:-36),p[1]+drop]);});
  const P=makePath(full,24,idx);return Object.assign(o,{P,J:journey(P,o.arr)});}
const CTA=(t,s,y,txt,size)=>pop(t,s,null,450,y,0.02,()=>blackBox(txt,size||88,780,C.red));

/* ---------- 1. Porte : le renard ---------- */
let R2;
VIDEOS.renard={setup(){R2=mkStep({start:B[1],end:B[6]-0.35,pts:[[180,640],[720,910],[180,1180],[720,1440]],arr:[B[2],B[3],B[4],B[5]],drop:140,
  labels:['18h','19h30','21h','22h'],labelSize:34,
  cards:[{title:'La porte se ferme toute seule'},{title:'Tu rentres tard ?',sub:'Pas grave, tout est fermé.'},
         {title:'Le renard fait sa ronde',sub:'Il trouve porte close.'},{title:'Tes poules dorment tranquilles'}]});},
 draw(t){const e1=B[1]-0.3;
  pop(t,0.1,e1,450,330,-0.03,()=>blackBox('Le renard',124));
  pop(t,0.6,e1,450,485,0.01,()=>markerText('attend UN seul oubli.',78));
  pop(t,1.1,e1,320,1330,0,()=>hen(0,0,1.3,{time:t}));
  pop(t,1.9,e1,690,1000,0.1,()=>{ctx.scale(1.3,1.3);fox();});
  pop(t,B[1],B[6]-0.35,450,330,-0.02,()=>blackBox('Avec une porte auto :',80));
  stepScene(t,R2);
  if(t>B[6]-0.1){
    pop(t,B[6],null,450,330,-0.03,()=>blackBox('Porte automatique',100));
    pop(t,B[6]+0.2,null,450,880,0,()=>{ctx.scale(1.25,1.25);coop(eInOut(prog(t,B[6]+0.7,1.0)));});
    pop(t,B[6]+0.4,null,730,520,0,()=>moon(54));
    pop(t,B[6]+1.4,null,450,1215,-0.03,()=>card(660,'À piles, sans câble','Tu règles l\'heure une fois, elle fait le reste.',{center:true,tS:48,sS:36}));
    CTA(t,B[7],1450,'Lien dans la bio');
  }
}};

/* ---------- 2. Porte : 35 réveils ---------- */
const GC=[C.white,C.cream2,C.terraLight,C.greenLight];
VIDEOS.reveils={draw(t){
  const e1=B[3]-0.3;
  if(t<B[3]){
    pop(t,0.1,B[1]-0.1,450,320,-0.03,()=>blackBox('Debout à 6h',120));
    pop(t,B[1],B[2]+0.5,450,320,-0.03,()=>blackBox('35 réveils',124));
    pop(t,B[2]+0.7,e1,450,320,-0.03,()=>blackBox('0 réveil',124));
    pop(t,0.5,B[2]+0.5,450,470,0.01,()=>markerText('juste pour ouvrir aux poules',66));
    pop(t,B[2]+0.9,e1,450,470,0.01,()=>markerText('elle s\'ouvre toute seule',70));
    const cw=96,ch=124,g=14,x0=450-(7*cw+6*g)/2+cw/2,y0=640,span=Math.max(1.5,E[1]-B[1]-0.4);
    for(let i=0;i<35;i++){const col=i%7,row=Math.floor(i/7);
      const f=prog(t,B[2]+0.2+col*0.05+row*0.06,0.36),sx=Math.abs(Math.cos(Math.PI*f)),flipped=f>0.5;
      pop(t,B[0]+0.4+i*(span+ (B[1]-B[0]-0.4))/35,e1,x0+col*(cw+g),y0+row*(ch+g),0,()=>{ctx.scale(Math.max(sx,0.02),1);
        if(!flipped){rectB(-cw/2,-ch/2,cw,ch,GC[(col+row)%4],6);ctx.save();ctx.translate(0,4);alarm(26);ctx.restore();}
        else{rectB(-cw/2,-ch/2,cw,ch,C.box,6);font('600',34,'Fredoka');ctx.fillStyle=C.boxText;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('Zzz',0,0);}},0.3);}
    pop(t,B[1]+0.6,B[2]+0.5,450,1420,-0.01,()=>markerText('= 5 semaines',74));
  }
  if(t>B[3]-0.1){
    pop(t,B[3],null,450,330,-0.02,()=>blackBox('Et toi, tu dors.',104));
    pop(t,B[3]+0.3,null,265,790,-0.05,()=>{rectB(-165,-200,330,400,C.white);ctx.save();ctx.translate(0,-90);sun(52);ctx.restore();
      font('600',72,'Fredoka');ctx.fillStyle=C.ink;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('6h00',0,40);
      font('500',38,'Fredoka');ctx.fillStyle='#4A5A4F';ctx.fillText('elle s\'ouvre',0,120);});
    pop(t,B[4],null,640,850,0.05,()=>{rectB(-165,-200,330,400,C.cream2);ctx.save();ctx.translate(0,-90);moon(58);ctx.restore();
      font('600',72,'Fredoka');ctx.fillStyle=C.ink;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('18h00',0,40);
      font('500',38,'Fredoka');ctx.fillStyle='#4A5A4F';ctx.fillText('elle se ferme',0,120);});
    pop(t,B[5],null,450,1150,-0.01,()=>markerText('Réglée une seule fois.',72));
    pop(t,B[5]+1.4,null,450,1265,0.01,()=>markerText('À piles, sans câble.',72));
    CTA(t,B[6],1430,'Lien dans la bio');
  }
}};

/* ---------- 3. Poules : moins d'œufs en hiver ---------- */
let H2;
VIDEOS.hiver={setup(){H2=mkStep({start:B[1],end:B[5]-0.35,pts:[[180,650],[720,990],[180,1330]],arr:[B[2],B[3],B[4]],drop:185,
  labels:['1','2','3'],labelSize:46,cardOpts:{tS:42,sS:33},
  cards:[{title:'Les jours raccourcissent',sub:'Il lui faut environ 14 h de lumière pour bien pondre.'},
         {title:'La mue',sub:'Elle refait ses plumes, son énergie part là.'},
         {title:'Le froid',sub:'Elle garde ses forces pour rester au chaud.'}]});},
 draw(t){const e1=B[1]-0.3;
  if(t<B[1]+0.3){snow(t,clamp(t/0.6)*(t>e1?1-prog(t,e1,0.3):1));
    pop(t,0.1,e1,450,320,-0.03,()=>blackBox('Moins d\'œufs',118));
    pop(t,0.6,e1,450,470,0.01,()=>markerText('en hiver ? C\'est normal.',74));
    pop(t,1.0,e1,450,1280,0,()=>hen(0,0,1.35,{time:t}));}
  pop(t,B[1],B[5]-0.35,450,310,-0.02,()=>blackBox('3 raisons',96));
  stepScene(t,H2);
  if(t>B[5]-0.1){
    pop(t,B[5],null,450,330,-0.03,()=>blackBox('Pas de panique',104));
    pop(t,B[5]+0.4,null,450,480,0.01,()=>markerText('ça repart au printemps.',74));
    pop(t,B[5]+0.6,null,700,650,0,()=>{ctx.rotate(t*0.4);sun(62);});
    pop(t,B[5]+0.9,null,420,1130,0,()=>hen(0,0,1.15,{time:t,happy:true}));
    CTA(t,B[6],1330,'Abonne-toi',100);
    pop(t,B[6]+0.4,null,450,1460,0.01,()=>markerText('pour + d\'astuces poules',58));
  }
}};

/* ---------- 4. Poules : 25 h pour un œuf ---------- */
let E2;
VIDEOS.oeuf={setup(){E2=mkStep({start:B[1],end:B[6]-0.35,pts:[[180,650],[720,920],[180,1190],[720,1450]],arr:[B[2],B[3],B[4],B[5]],drop:140,
  labels:['0 h','+3 h','+1 h','+20 h'],labelSize:30,traveler:'egg',
  cards:[{title:'Le jaune se détache',sub:'C\'est le début de l\'œuf.'},{title:'Le blanc s\'enroule autour'},
         {title:'Les membranes se forment'},{title:'La coquille durcit',sub:'L\'étape la plus longue.'}]});},
 draw(t){const e1=B[1]-0.3;
  pop(t,0.1,e1,450,320,-0.03,()=>blackBox('25 heures',124));
  pop(t,0.6,e1,450,470,0.01,()=>markerText('pour fabriquer UN œuf.',76));
  pop(t,1.1,e1,560,930,0,()=>{ctx.rotate(Math.sin(t*3)*0.08);egg(3,190);});
  pop(t,1.7,e1,300,1420,0,()=>hen(0,0,1.0,{time:t}));
  pop(t,B[1],B[6]-0.35,450,310,-0.02,()=>blackBox('Le trajet d\'un œuf',86));
  stepScene(t,E2);
  if(t>B[6]-0.1){
    pop(t,B[6],null,450,330,-0.03,()=>blackBox('Donc :',110));
    pop(t,B[6]+0.5,null,450,480,0.01,()=>markerText('1 œuf par jour, maximum.',74));
    pop(t,B[6]+0.8,null,330,1100,0,()=>hen(0,0,1.1,{time:t,happy:true}));
    pop(t,B[6]+1.1,null,640,1040,0.1,()=>egg(3,100));
    CTA(t,B[7],1320,'Abonne-toi',100);
    pop(t,B[7]+0.4,null,450,1450,0.01,()=>markerText('pour + d\'astuces poules',58));
  }
}};

/* ---------- 5. Poules : 5 signes qu'elle va bien ---------- */
const SIGNS=['Elle prend des bains de poussière','Elle gratte et picore toute la journée','Sa crête est bien colorée','Elle caquette après la ponte','Ses yeux sont vifs et brillants'];
VIDEOS.heureuse={draw(t){const e1=B[1]-0.3;
  pop(t,0.1,e1,450,330,-0.03,()=>blackBox('Ta poule va bien',104));
  pop(t,0.6,e1,450,480,0.01,()=>markerText('si elle fait ces 5 choses',70));
  pop(t,1.0,e1,450,1300,0,()=>hen(0,0,1.35,{time:t,happy:true}));
  const e2=B[6]-0.35;
  if(t>B[1]-0.1&&t<e2+0.3){
    pop(t,B[1],e2,450,320,-0.02,()=>blackBox('5 signes',100));
    SIGNS.forEach((s,i)=>{const y=580+i*190;
      pop(t,B[1+i],e2,140,y,0,()=>badge(String(i+1),52,i%2?C.box:C.terra,44));
      pop(t,B[1+i]+0.12,e2,540,y,(i%2?0.015:-0.015),()=>card(640,s,null,{tS:42}));});
  }
  if(t>B[6]-0.1){
    pop(t,B[6],null,450,360,-0.03,()=>blackBox('Et la tienne ?',112));
    pop(t,B[6]+0.3,null,450,1180,0,()=>hen(0,0,1.3,{time:t,happy:true}));
    CTA(t,B[6]+1.6,1400,'Dis-le en commentaire',76);
  }
}};
