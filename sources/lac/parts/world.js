/* ---------- build Glenmorran : pub, rive du loch, salle des fêtes ---------- */
const hsList=[],CH={},CHARS=[],LSET={int:[],ext:[],sal:[]};
let cabDoor,kioskL,waterT=null,buoyL,PUB;
function planks(x,w,h,c,s=3,pw=.18){srand(s);for(let j=0;j<h;j+=pw){let i=-rnd()*1.5;while(i<w){const L=1+rnd()*1.6;x.fillStyle=shade(c,-rnd()*.35);x.fillRect(i,j,L,pw);x.fillStyle='rgba(0,0,0,.4)';x.fillRect(i,j,.012,pw);i+=L}x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,j,w,.01)}}
function frame2(x,X,Y,W,H,paint){shadowBox(x,X-.08,Y-.08,W+.16,H+.16);const fg=x.createLinearGradient(X,Y,X+W,Y+H);fg.addColorStop(0,'#d8b45a');fg.addColorStop(.5,'#7a5a1e');fg.addColorStop(1,'#c9a55a');x.fillStyle=fg;x.fillRect(X-.1,Y-.1,W+.2,H+.2);x.save();x.beginPath();x.rect(X,Y,W,H);x.clip();paint();x.restore()}
function L(set,l){LSET[set].push(l);return l}
function placeNPC(id,x,z,ry){const c=CH[id];c.visible=true;c.position.set(x,0,z);c.rotation.y=ry;c.userData.ry=ry}
function hideNPC(id){CH[id].visible=false}
function ptex(n,rx,ry,srgb){if(!HASTX||!TX[n])return null;const t=new THREE.Texture(TX[n]);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=ANISO;if(srgb)t.encoding=THREE.sRGBEncoding;t.needsUpdate=true;return t}
function cvPlane(w,h,ppm,paint,p,ry,basic){const{c,x}=mk(w,h,ppm);paint(x,w,h,c);const t=texFrom(c);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),basic?new THREE.MeshBasicMaterial({map:t,toneMapped:false}):mat({map:t,roughness:.8}));m.position.set(...p);m.rotation.y=ry||0;W3.add(m);return m}
function pine(x,z,s=1){const tr=cyl(.12*s,.2*s,2*s,[x,s,z],{color:'#2a1e16',roughness:1},7);for(let i=0;i<3;i++){const c=new THREE.Mesh(new THREE.ConeGeometry((1.6-i*.4)*s,(2.4-i*.4)*s,9),mat({color:new THREE.Color(shade('#16281e',(i-1)*.08)),roughness:1}));c.position.set(x,(2+i*1.3)*s,z);c.castShadow=true;W3.add(c)}obst(x-.25,x+.25,z-.25,z+.25)}
function nessieToy(x,y,z,s,ry){const g=new THREE.Group(),m=mat({color:new THREE.Color('#3f8a4a'),roughness:.9});const b=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),m);b.scale.set(1.4,.8,1);g.add(b);
  const n=new THREE.Mesh(new THREE.CylinderGeometry(.018,.03,.13,8),m);n.position.set(.06,.07,0);n.rotation.z=-.4;g.add(n);const h=new THREE.Mesh(new THREE.SphereGeometry(.03,8,6),m);h.position.set(.09,.13,0);h.scale.set(1.4,1,1);g.add(h);
  g.position.set(x,y,z);g.scale.setScalar(s);g.rotation.y=ry;W3.add(g);return g}

function stoneFace(w,h,o={}){const{c,x}=mk(w,h,40);x.fillStyle=o.base||'#4a4844';x.fillRect(0,0,w,h);srand(o.s||5);
  for(let y=0,r=0;y<h;y+=.28,r++)for(let i=-(r%2)*.3;i<w;i+=.45+rnd()*.25){x.fillStyle=shade(o.base||'#4a4844',(rnd()-.5)*.35);x.fillRect(i+.02,y+.02,.42,.24)}
  for(const wd of o.win||[]){x.fillStyle='#2a1a10';x.fillRect(wd[0]-.06,wd[1]-.06,wd[2]+.12,wd[3]+.12);x.fillStyle=wd[4]||'#e8b060';x.fillRect(wd[0],wd[1],wd[2],wd[3]);x.fillStyle='#2a1a10';x.fillRect(wd[0]+wd[2]/2-.03,wd[1],.06,wd[3]);x.fillRect(wd[0],wd[1]+wd[3]/2-.03,wd[2],.06)}
  if(o.door){const[dx,dw,dh]=o.door;x.fillStyle='#2a1a10';x.fillRect(dx-.08,h-dh-.08,dw+.16,dh+.08);x.fillStyle='#3e2716';x.fillRect(dx,h-dh,dw,dh)}
  if(o.sign){x.fillStyle='#1c3a2a';x.fillRect(o.sign[1]-1.6,.35,3.2,.6);x.strokeStyle='#c9a55a';x.lineWidth=.05;x.strokeRect(o.sign[1]-1.6,.35,3.2,.6);T(x,o.sign[0],o.sign[1],.66,.3,{c:'#e9d9a8',w:700,max:3})}
  return new THREE.MeshStandardMaterial({map:texFrom(c),roughness:.95})}
function shell(x0,x1,z0,z1,h,f){const e=.18,W=x1-x0+2*e,D=z1-z0+2*e,roof=new THREE.MeshStandardMaterial({color:0x22262a,roughness:.9});
  const m=new THREE.Mesh(new THREE.BoxGeometry(W,h+e,D),[stoneFace(D,h+e,f.E||{}),stoneFace(D,h+e,f.W||{}),roof,roof,stoneFace(W,h+e,f.S||{}),stoneFace(W,h+e,f.N||{})]);
  m.position.set((x0+x1)/2,(h+e)/2,(z0+z1)/2);m.castShadow=true;W3.add(m);return m}
function buildWorld(){
  const wood=texFrom(woodCanvas('#5a3a22',4)),dwood=texFrom(woodCanvas('#3e2716',8)),bwood=texFrom(woodCanvas('#6a4a2e',5));
  W3.add(new THREE.HemisphereLight(0xcfd8ff,0x1a1612,.22));
  /* ===================== le pub The Kelpie ===================== */
  PUB=room(-6,6,-5,5,3.2,{floor(x,w,h){planks(x,w,h,'#4a2e1c',9)},ceil(x,w,h){x.fillStyle='#4e4436';x.fillRect(0,0,w,h)},fo:{roughness:.7},ftex:{d:'planks_d',n:'planks_n',r:'planks_r',tile:2,rs:1,tint:'#5e4232'}});
  walk(-6,6,-5,5);
  shell3d(-6,6,-5,5,3.2,{chim:[-5.9,-1.2],lamp:1,S:{s:3,win:[[1.6,1.1,1.6,1.1],[6,1.1,1.6,1.1]],door:[10.1,1.2,2.3],sign:['THE KELPIE',5.5]},E:{s:4,win:[[3,1.1,1.3,1.1],[6.6,1.1,1.3,1.1]]},W:{s:6},N:{s:7}});
  for(let i=0;i<5;i++)nessieToy(.0+(i%3)*.16,1.13+(i>2?.1:0),-3.35+(i>2?.05:0)-(i%2)*.08,1,-.4+i*.3);
  {const{c,x}=mk(.4,.3,300);x.fillStyle='#a98558';x.fillRect(0,0,.4,.3);x.fillStyle='#f1f1ec';x.fillRect(.06,.06,.22,.13);paperLines(x,.08,.08,.18,4,'rgba(40,40,40,.6)',.025);box(.4,.3,.3,[.75,1.22,-3.3],{map:texFrom(c)})}
  {const{c,x}=mk(.42,.3,500);x.fillStyle='#f6f2e6';x.fillRect(0,0,.42,.3);T(x,'LE COURRIER DU LOCH',.21,.03,.028,{c:'#111',w:700});x.fillStyle='#111';x.fillRect(.02,.05,.38,.003);T(x,'Nessie serait de retour',.21,.075,.03,{c:'#111',w:700,max:.38});const ph=document.createElement('canvas');ph.width=160;ph.height=100;drawPhoto(ph);x.drawImage(ph,.03,.1,.17,.11);paperLines(x,.22,.1,.17,7,'rgba(40,40,40,.55)',.015);paperLines(x,.03,.23,.36,4,'rgba(40,40,40,.55)',.015);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(.42,.3),mat({map:texFrom(c),roughness:.9}));m.rotation.x=-PI/2;m.rotation.z=.4;m.position.set(.6,.775,-.4);W3.add(m)}
  place('dartboard',-5.95,1.75,-3.2,PI/2,{cast:false});
  buildPub();
  /* ===================== la rive du loch ===================== */
  slab(-40,40,10,29.6,0,(x,w,h)=>{x.fillStyle='#24301c';x.fillRect(0,0,w,h)},true,8,{tex:{d:'grass_d',n:'grass_n',r:'grass_r',tile:3,rs:1,tint:'#8e9a6c'},roughness:1});
  slab(-40,40,27.6,29.8,.015,(x,w,h)=>{x.fillStyle='#2a241c';x.fillRect(0,0,w,h)},true,8,{tex:{d:'mud_d',n:'mud_n',r:'mud_r',tile:2.5,rs:1,tint:'#7a6a58'},roughness:1});
  slab(-40,28,5.3,10,0,(x,w,h)=>{x.fillStyle='#1c1d20';x.fillRect(0,0,w,h)},true,20,{tex:{d:'cale_d',n:'cale_n',r:'cale_r',tile:3,rs:1,tint:'#5a5854'},roughness:1});
  walk(-16,16,10,29.3);walk(4.3,5.7,27,37.4,.12,.12);walk(-5.4,-2.6,22,31,.1,.1);
  { /* eau */ const{c,x}=mk(4,4,64);x.fillStyle='rgb(128,128,255)';x.fillRect(0,0,4,4);srand(7);for(let i=0;i<500;i++){const px=rnd()*4,py=rnd()*4,r=.05+rnd()*.25;const g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,`rgb(${110+rnd()*40|0},${110+rnd()*40|0},255)`);g.addColorStop(1,'rgba(128,128,255,0)');x.fillStyle=g;x.fillRect(px-r,py-r,2*r,2*r)}
    waterT=new THREE.CanvasTexture(c);waterT.wrapS=waterT.wrapT=THREE.RepeatWrapping;waterT.repeat.set(30,18);
    const w=new THREE.Mesh(new THREE.PlaneGeometry(200,110),new THREE.MeshStandardMaterial({color:0x16222a,roughness:.12,metalness:.55,normalMap:waterT,normalScale:new THREE.Vector2(.35,.35)}));w.rotation.x=-PI/2;w.position.set(0,-.22,84);W3.add(w)}
  for(const[tx,tz,s]of[[-15,11,1.1],[-13.5,19.5,.9],[-15.2,24.5,1.2],[15,16,1],[14.6,21,1.15],[15.4,26.5,.9],[-7,10.6,.8],[13,19.5,1],[-18,14,1.3],[18,12,1.2],[-20,22,1.4],[19,24,1.1],[-24,16,1.5],[23,18,1.4],[-21,11.5,1.2],[-27,21,1.3],[-30,13,1.4],[22,13,1.25],[27,22,1.3],[30,15,1.5],[-17.5,27,1],[17.8,28,1.1]])spruce(tx,tz,s);flushTrees();hills();
  {srand(31);bank();const RK=[[-15,30.4,1.2],[-12.5,30.7,.9],[-9.5,30.3,1.1],[-7,30.6,.8],[2.2,30.5,.9],[14.5,30.4,1.2],[16.5,30,1.4],[-16.5,28.6,1],[13.8,23.5,.7],[-8.5,12.2,.6]];RK.forEach((r,i)=>placeK('rock_moss_set_01',i,r[0],r[1]>29.5?-.42:-.12,r[1],rnd()*TAU,r[2]*.5));
   wildGrass(-24,24,10.4,29.4,LOW?800:2200,(x,z)=>(Math.abs(x-5)<.9&&z>26)||(x>-15.2&&x<-9.8&&z>12.3&&z<17.2)||(x>8.6&&x<11.4&&z>12.8&&z<15.3)||(x>-6&&x<-2&&z>22));
   [[-14.4,11.6],[-13,19.8],[14.4,16.6],[15,21.6],[-6.4,11.2],[12.4,19.2],[-9.6,17.4],[8.4,13.4],[11.6,12.6],[-15.6,24],[16,26]].forEach((f,i)=>placeK('fern_02',i,f[0],0,f[1],rnd()*TAU,1.1+rnd()*.5));
   place('tree_stump_01',-11.2,0,21.5,1,{s:1});place('tree_stump_01',13.2,0,22.8,2.4,{s:.8})}
  /* cale */
  {const len=11.2,m=new THREE.Mesh(new THREE.BoxGeometry(3,.2,len),mat(Object.assign({color:new THREE.Color('#8a8a84'),roughness:1},ptex('cale_d',1.5,5,1)?{map:ptex('cale_d',1.5,5,1),normalMap:ptex('cale_n',1.5,5),roughnessMap:ptex('cale_r',1.5,5),color:new THREE.Color('#b0b0a8')}:{})));m.position.set(-4,-.42,28.5);m.rotation.x=Math.atan(.62/len);m.receiveShadow=true;W3.add(m)}
  /* ponton */
  pbox(1.4,.08,10.4,[5,.03,32.2],pbr('wplank',{tint:'#9a8a78'}),1.2);for(let z=28;z<38;z+=2)for(const s of[-1,1])cyl(.07,.07,1.6,[5+s*.72,-.4,z],{map:dwood},8);
  place('lifebuoy',5.78,.55,36.6,PI/2,{cast:false});
  cvPlane(.5,.3,400,(x,w,h)=>{x.fillStyle='#e9e2d0';x.fillRect(0,0,w,h);x.strokeStyle='#2a4a6a';x.lineWidth=.015;x.strokeRect(.01,.01,w-.02,h-.02);T(x,'Bouée de balisage',.25,.08,.04,{c:'#2a4a6a',w:700});T(x,'hauteur hors de l’eau',.25,.15,.035,{c:'#222'});T(x,'1 m',.25,.23,.07,{c:'#b8322a',w:700})},[5,.75,37.3],PI);box(.08,.55,.08,[5,.27,37.34],{map:dwood});
  if(!place('ocean_buoy',2,-.22,45,0,{s:.55}))cyl(.4,.5,1,[2,.28,45],{color:'#d9a520'},14);buoyL=L('ext',pl(0xffd040,0,10,[2,1.3,45]));
  /* roseaux */
  {const n=LOW?60:140,im=new THREE.InstancedMesh(new THREE.CylinderGeometry(.008,.014,1,4),mat({color:new THREE.Color('#8a7a4a'),roughness:1}),n),o=new THREE.Object3D();srand(12);for(let i=0;i<n;i++){const h=.9+rnd()*.9;o.position.set(8.6+rnd()*4.8,h/2-.1,28.4+rnd()*1.6);o.rotation.set((rnd()-.5)*.3,0,(rnd()-.5)*.3);o.scale.set(1,h,1);o.updateMatrix();im.setMatrixAt(i,o.matrix)}W3.add(im)}
  /* barques */
  [[8.6,25.2,.2,'#2a5a8a'],[10.8,25.6,-.1,'#e8e2d0'],[12.6,26,.15,'#3a6a4a'],[9.4,27.2,-.2,'#9a2a1a'],[11.8,27.6,.05,'#2a5a8a']].forEach((q,i)=>rowboat(q[0],q[1],q[2]+PI/2,q[3],i+3));
  obst(7.9,13.3,24.2,28.6);
  /* kiosque de Nadia */
  {const kw=pbr('wplank',{tint:'#a08c74'}),rfm=pbr('corr',{tint:'#7a6a5a'});pbox(2.4,2.6,.1,[10,1.3,13],kw);pbox(.1,2.6,2,[8.8,1.3,14],kw);pbox(.1,2.6,2,[11.2,1.3,14],kw);pbox(2.7,.1,2.4,[10,2.65,14.1],rfm,1.2).rotation.x=-.08;pbox(2.4,1.05,.12,[10,.52,15],kw);box(2.5,.05,.4,[10,1.07,15],{map:dwood});
    cvPlane(2.2,.4,200,(x,w,h)=>{x.fillStyle='#2a5a8a';x.fillRect(0,0,w,h);T(x,'NADIA · LOCATION DE BARQUES',w/2,h/2,.16,{c:'#f3efe2',w:700,f:'Arial,sans-serif',max:2.1})},[10,2.35,15.08],0);
    cvPlane(.9,.5,300,(x,w,h)=>{x.fillStyle='#f3efe2';x.fillRect(0,0,w,h);T(x,'FERMÉ',w/2,.12,.1,{c:'#b8322a',w:700,f:'Arial,sans-serif'});T(x,'par arrêté municipal',w/2,.25,.06,{c:'#222'});T(x,'jusqu’au 30 novembre',w/2,.35,.06,{c:'#222'})},[10.6,.62,15.07],0);
    obst(8.8,11.2,12.9,15.1);kioskL=L('ext',pl(0xffc98a,.9,6,[10,2,14.2]));place('wooden_crate_01',12,0,14.4,.3,{ob:.02});place('wooden_crate_01',12.1,.34,14.4,-.2,{cast:false})}
  /* panneau de l'arrêté */
  for(const px of[-1.65,-.35])box(.08,1.9,.08,[px,.95,17],{map:dwood});
  cvPlane(1.4,1,300,(x,w,h)=>{x.fillStyle='#1c2a3a';x.fillRect(0,0,w,h);x.fillStyle='#f3efe2';x.fillRect(.08,.08,w-.16,h-.16);T(x,'COMMUNE DE GLENMORRAN',w/2,.16,.06,{c:'#1c2a3a',w:700});T(x,'ARRÊTÉ MUNICIPAL n° 2026-41',w/2,.26,.065,{c:'#b8322a',w:700,max:1.2});paperLines(x,.15,.36,1.1,8,'rgba(30,30,30,.55)',.045);T(x,'Fait le 2 novembre · Le provost, D. Lamont',w/2,.82,.04,{c:'#222',max:1.2})},[-1,1.45,16.95],PI);
  obst(-1.8,-.2,16.9,17.1);
  /* cabanon de la base nautique */
  {const cw=pbr('wplank',{tint:'#8a7a66'});pbox(5,2.6,.12,[-12.5,1.3,12.5],cw);pbox(5,2.6,.12,[-12.5,1.3,17],cw);pbox(.12,2.6,4.5,[-15,1.3,14.75],cw);
    pbox(.12,2.6,1.9,[-10,1.3,13.4],cw);pbox(.12,2.6,1.4,[-10,1.3,16.3],cw);pbox(.12,.5,1.3,[-10,2.35,15],cw);pbox(5.4,.12,5,[-12.5,2.7,14.75],pbr('corr',{tint:'#6a6258'}),1.2).rotation.z=.06;
    const dg=new THREE.Group(),d=new THREE.Mesh(new THREE.BoxGeometry(.06,2.1,1.2),mat({map:texFrom(woodCanvas('#3e3022',2))}));d.position.set(0,1.05,.6);d.castShadow=true;dg.add(d);dg.position.set(-10,0,14.4);W3.add(dg);cabDoor=dg;
    cvPlane(2.6,.45,200,(x,w,h)=>{x.fillStyle='#e9e2d0';x.fillRect(0,0,w,h);T(x,'BASE NAUTIQUE MUNICIPALE',w/2,h/2,.15,{c:'#1c2a3a',w:700,f:'Arial,sans-serif',max:2.4})},[-9.93,2.25,14.75],PI/2);
    deflatedDragon(-12.2,14.8);shedClutter();
    obst(-15,-10,12.4,17.1)}
  if(!place('wooden_picnic_table',-7.5,0,22.5,.2,{ob:.05}))box(2,.75,1.4,[-7.5,.37,22.5],{map:bwood});
  parkBench(1.6,25.8,0);
  for(const[lx,lz]of[[-2.2,12],[6.8,20.5],[-6,26]]){lampPost(lx,lz);L('ext',pl(0xffc98a,.8,10,[lx,3,lz]));obst(lx-.08,lx+.08,lz-.08,lz+.08)}
  /* chemin balisé vers la salle des fêtes */
  {const pm=mat({color:new THREE.Color('#1a1c20'),metalness:.5,roughness:.4}),gm=new THREE.MeshBasicMaterial({color:0xffd27a});
    for(let i=0;i<6;i++){const lx=2.4+i*2.2,lz=11.2;const p=new THREE.Mesh(new THREE.CylinderGeometry(.03,.04,.9,6),pm);p.position.set(lx,.45,lz);W3.add(p);const g=new THREE.Mesh(new THREE.SphereGeometry(.09,10,8),gm);g.position.set(lx,.95,lz);W3.add(g)}
    /* portique d'entrée du chemin, bien en vue à l'arrivée sur la rive */
    const AX=5.2,AZ=11.6;for(const s of[-1,1]){cyl(.09,.1,3.4,[AX,1.7,AZ+s*1.2],{color:'#2a4a2a',roughness:.6},10);const g=new THREE.Mesh(new THREE.SphereGeometry(.16,12,10),gm);g.position.set(AX,3.5,AZ+s*1.2);W3.add(g);obst(AX-.12,AX+.12,AZ+s*1.2-.12,AZ+s*1.2+.12)}
    const sg=(ry,dx)=>cvPlane(2.6,1,220,(x,w,h)=>{x.fillStyle='#2a4a2a';x.fillRect(0,0,w,h);x.strokeStyle='#e9c46a';x.lineWidth=.05;x.strokeRect(.05,.05,w-.1,h-.1);T(x,'SALLE DES FÊTES',w/2,.4,.3,{c:'#fff3c8',w:700,f:'Arial,sans-serif',max:2.4});T(x,'conférence du provost · 18 h  →',w/2,.75,.15,{c:'#e9c46a',w:700,f:'Arial,sans-serif',max:2.4})},[AX+dx,2.75,AZ],ry,true);
    sg(-PI/2,-.06);sg(PI/2,.06);
    L('ext',pl(0xffd27a,1.6,10,[3.8,2.6,11.6]))}
  {const m=L('ext',new THREE.DirectionalLight(0x9fb2d8,.32));m.position.set(-10,20,40);W3.add(m)}
  L('ext',new THREE.HemisphereLight(0x6a7a96,0x1a1a14,.35));
  /* ===================== la salle des fêtes ===================== */
  const sp={paper:'#b8a57a',wood:'#5a3a22',trim:'#e9e2d0',dado:1.2};
  room(30,44,-8,8,4.5,{
    N(x,w,h){wallBase(x,w,h,sp);corners(x,w,h,.4)},
    E(x,w,h){wallBase(x,w,h,sp);for(const u of[2.5,7,11.5])rectWindow(x,u,h-3.4,1.4,1.8,{s:u*5|0,low:'#2a3a50'});corners(x,w,h,.4)},
    S(x,w,h){wallBase(x,w,h,sp);door(x,6.2,h-2.4,1.6,2.4,{wood:'#4a3220'});corners(x,w,h,.4)},
    W(x,w,h){wallBase(x,w,h,sp);for(const u of[2.5,7,11.5])rectWindow(x,u,h-3.4,1.4,1.8,{s:u*7|0,low:'#2a3a50'});corners(x,w,h,.4)},
    floor(x,w,h){planks(x,w,h,'#7a5a3a',21)},ceil(x,w,h){x.fillStyle='#d9d4c8';x.fillRect(0,0,w,h)},fo:{roughness:.5},ftex:{d:'parquet_d',n:'parquet_n',r:'parquet_r',tile:2,rs:.7,tint:'#c8b8a0'}});
  walk(30,44,-8,8);
  shell3d(30,44,-8,8,4.5,{tint:'#a8a49c',glow:'#c8b48a',door:'#5a3a2a',lamp:1,S:{s:8,base:'#6a6258',win:[[2,1.4,1.4,1.6],[10.6,1.4,1.4,1.6]],door:[6.3,1.6,2.4],sign:['SALLE DES FÊTES',7.2]},W:{s:9,base:'#6a6258'},E:{s:10,base:'#6a6258'},N:{s:11,base:'#6a6258'}});
  /* écran */
  box(3.7,2.3,.06,[37,2.75,-7.95],{color:'#111'},false);
  {const c=document.createElement('canvas');c.width=680;c.height=420;drawPhoto(c);const m=new THREE.Mesh(new THREE.PlaneGeometry(3.5,2.16),new THREE.MeshBasicMaterial({map:texFrom(c),toneMapped:false}));m.position.set(37,2.75,-7.91);W3.add(m);L('sal',pl(0xaab8c8,.5,7,[37,2.6,-6.6]))}
  /* pupitre, table officielle */
  box(.75,1.15,.5,[37,.58,-5.9],{map:dwood,roughness:.5});cvPlane(.6,.35,300,(x,w,h)=>{x.fillStyle='#2a6a3a';x.fillRect(0,0,w,h);T(x,'GLENMORRAN',w/2,h/2,.07,{c:'#f3efe2',w:700})},[37,.75,-5.64],0);
  cyl(.008,.008,.35,[37,1.33,-5.85],{color:'#111'},6);cyl(.025,.02,.06,[37,1.52,-5.82],{color:'#222'},10);obst(36.6,37.4,-6.15,-5.65);
  if(!place('dining_table',34,0,-6.6,0,{s:.85,ob:.05}))box(2,.75,1,[34,.37,-6.6],{map:wood});
  for(const cx of[33.4,34.6])place('plastic_monobloc_chair_01',cx,0,-7.3,0,{cast:false});
  /* kakemono */
  box(.04,2.3,.04,[40.8,1.15,-7.3],{color:'#888'},false);
  cvPlane(1,2.2,200,(x,w,h)=>{x.fillStyle='#1c3a2a';x.fillRect(0,0,w,h);T(x,'FESTIVAL',w/2,.25,.13,{c:'#e9c46a',w:700});T(x,'DE NESSIE',w/2,.42,.12,{c:'#e9c46a',w:700});x.fillStyle='#3f8a4a';x.beginPath();x.moveTo(.4,1.4);x.quadraticCurveTo(.38,.8,.55,.65);x.quadraticCurveTo(.7,.6,.72,.72);x.lineTo(.58,.75);x.quadraticCurveTo(.5,1,.55,1.4);x.fill();
    x.fillStyle='#2a5a8a';x.fillRect(0,1.35,w,.2);T(x,'12 · 13 · 14 décembre',w/2,1.72,.07,{c:'#f3efe2',w:700});T(x,'Glenmorran, le loch aux légendes',w/2,1.85,.045,{c:'#f3efe2',max:.9});T(x,'Imprimerie des Highlands · 05/11',w/2,2.12,.03,{c:'#aaa'})},[40.8,1.3,-7.25],0);
  poster('kakemono',40.8,1.3,-7.244,0,1,2.2);
  /* rangées de chaises */
  for(const z of[-2.8,-1.6,-.4,.8,2]){for(const cx of[32.4,33.2,34,34.8,35.6,38.4,39.2,40,40.8,41.6])if(!place('plastic_monobloc_chair_01',cx,0,z,PI,{cast:false}))chair(cx,z,PI);obst(32,36,z-.32,z+.3);obst(38,42,z-.32,z+.3)}
  /* table de presse, buffet */
  if(!place('dining_table',33.4,0,6,0,{s:.75,ob:.05}))box(1.8,.75,.9,[33.4,.37,6],{map:wood});for(let i=0;i<4;i++)box(.3,.03,.4,[32.8+i*.4,.68+(i%2)*.03,6],{color:'#eef6ee'},false);
  for(const[tx,tz]of[[31.2,7.1],[31.5,5.4]]){for(let k=0;k<3;k++){const l=cyl(.012,.012,1.5,[tx+Math.cos(k*2.1)*.25,.7,tz+Math.sin(k*2.1)*.25],{color:'#222'},5);l.rotation.set(Math.sin(k*2.1)*.3,0,-Math.cos(k*2.1)*.3)}box(.22,.2,.42,[tx,1.5,tz],{color:'#1a1a1c',roughness:.5})}
  if(!place('dining_table',42.6,0,1.8,PI/2,{s:.85,ob:.05}))box(1,.75,2,[42.6,.37,1.8],{map:wood});
  for(let i=0;i<10;i++)cyl(.04,.04,.03,[42.4+(i%2)*.3,.76,1.1+i*.15],{color:'#3f8a4a'},10);for(let i=0;i<3;i++)cyl(.04,.04,.3,[42.75,.88,2.4+i*.12],{color:'#c9a55a',roughness:.2},10);
  /* fanions */
  {const cols=['#b8322a','#2a5a8a','#e9c46a','#3f8a4a','#f3efe2'];for(const z of[-4,0,4]){for(let i=0;i<24;i++){const t=new THREE.Mesh(new THREE.ConeGeometry(.12,.25,3),new THREE.MeshStandardMaterial({color:cols[i%5],roughness:.9}));t.rotation.x=PI;t.position.set(30.5+i*.55,4.1-Math.sin(i/23*PI)*.5,z);W3.add(t)}}}
  for(const[lx,lz]of[[33,-3],[41,-3],[33,4],[41,4]])L('sal',pl(0xfff2dd,.7,11,[lx,4,lz]));L('sal',spotDown(0xfff0d8,1.4,[37,4.3,-5.6],.8));
  /* ===== personnages ===== */
  for(const[id,h]of[['marcel',1.74],['jojo',1.7],['nadia',1.66],['lea',1.64],['lenoir',1.72],['maire',1.78]]){const c=buildChar(LOOK[id],h);c.visible=false;W3.add(c);CH[id]=c;CHARS.push(c);c.userData.id=id}
  flushInstanced();
  /* ===== points d'intérêt ===== */
  const H=(id,k,l,p,z,o)=>hsList.push(Object.assign({id,k,l,p,z,reach:2.8},o));
  H('telebar','look','Regarder la télé',[4.4,2.25,-4.85],'bar',{reach:4.5});
  H('affiche','look','Lire l’affiche',[3.2,1.6,4.93],'bar',{reach:3.2});
  H('comptoir','look','Examiner le comptoir',[.4,1.2,-3.3],'bar',{reach:2.8});
  H('carte','look','Regarder la carte postale',[-5.93,1.4,1],'bar',{reach:3});
  H('journal','look','Lire le journal',[.6,.85,-.4],'bar',{reach:2.6});
  H('sortie','act','Sortir vers le loch',[4.5,1.2,4.93],'bar',{reach:3,when:()=>ph()==='bar'});
  for(const[id,l]of[['marcel','Parler à Angus'],['jojo','Parler à Hamish'],['nadia','Parler à Nadia'],['lea','Parler à Kirsty'],['lenoir','Parler au Dr Lenoir'],['maire','Parler au provost']])H(id,'talk',l,[0,1.5,0],'*',{reach:3.2,npc:id,when:()=>!S.f.speech});
  H('arrete','look','Lire le panneau d’affichage',[-1,1.45,16.9],'berge',{reach:3.4});
  H('cale','look','Examiner la cale de mise à l’eau',[-4,.3,26],'berge',{reach:3.4});
  H('roseaux','look','Fouiller les roseaux',[10.5,.6,28.6],'berge',{reach:3.2});
  H('barques','look','Regarder les barques',[10.6,.6,26.4],'berge',{reach:3.4});
  H('bouee','act','Comparer la bouée avec la photo',[5,1.2,37.1],'berge',{reach:3});
  H('cabanon','act','Entrer dans le cabanon',[-9.9,1.3,15],'berge',{reach:3,when:()=>!S.f.cabOuvert||!has('cabanon')});
  H('chemin','act','Prendre le chemin de la salle des fêtes',[5.1,1.6,11.6],'berge',{reach:4.2,when:()=>ph()==='berge'});
  for(const[id,cx]of[['chaisesG',34],['chaisesD',40]])H(id,'act','S’asseoir pour la conférence',[cx,.95,2],'salle',{reach:7,when:()=>ph()==='salle'&&!S.f.speech});
  H('ecran','look','Examiner la photo sur l’écran',[37,2.7,-7.85],'salle',{reach:9});
  H('buffet','look','Regarder le buffet',[42.6,1,1.8],'salle',{reach:2.8});
  H('kakemono','look','Lire la bannière',[40.8,1.6,-7.2],'salle',{reach:3.4});
  const sc=document.createElement('canvas');sc.width=sc.height=64;{const x=sc.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,30);g.addColorStop(0,'rgba(255,225,160,1)');g.addColorStop(.25,'rgba(255,207,122,.75)');g.addColorStop(1,'rgba(255,207,122,0)');x.fillStyle=g;x.fillRect(0,0,64,64)}
  const stx=new THREE.CanvasTexture(sc);for(const h of hsList){h.v=new THREE.Vector3(...h.p);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:stx,transparent:true,depthWrite:false,fog:false}));s.position.copy(h.v);s.scale.setScalar(.14);W3.add(s);h.sp=s}
}
