/* ---------- build the manor ---------- */
const hsList=[],CH={},CHARS=[],LSET={ext:[],int:[],att:[],cav:[]};
const VANW=1.02;let gateL,gateR,carG,vanG,burDoor,labDoor,drape,pivot,bobM,crystal,sparkS,sparkL,arcs=[],beams=[],laserL,bulbM,teaG,fireL,dust,labLights=[];
const MX=10.5,MZ=-1;
function stoneBase(x,w,h,o={}){const c=o.c||'#5a5650';x.fillStyle=shade(c,-.35);x.fillRect(0,0,w,h);srand(o.s||5);const bh=o.bh||.42;
  for(let j=0;j<h/bh+1;j++){let i=-(j%2)*.4-rnd()*.2;while(i<w){const bw=.55+rnd()*.55;x.fillStyle=shade(c,(rnd()-.55)*.3);x.fillRect(i+.012,j*bh+.012,bw-.024,bh-.024);i+=bw}}
  const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,`rgba(0,0,0,${o.top??.55})`);g.addColorStop(.5,'rgba(0,0,0,.05)');g.addColorStop(1,'rgba(0,0,0,.4)');x.fillStyle=g;x.fillRect(0,0,w,h)}
function vitrail(x,X,Y,W,H,o={}){const path=()=>{x.beginPath();x.moveTo(X,Y+H);x.lineTo(X,Y+W*.7);x.quadraticCurveTo(X,Y+W*.12,X+W/2,Y);x.quadraticCurveTo(X+W,Y+W*.12,X+W,Y+W*.7);x.lineTo(X+W,Y+H);x.closePath()};
  x.save();path();x.lineWidth=.22;x.strokeStyle=o.frame||'#2b2824';x.stroke();x.clip();srand(o.s||3);
  const cols=o.lit?['#e2573f','#f0b62a','#3a86d0','#48a868','#a55fd0','#f3e6b0','#f0b62a']:['#141c2c','#1a2436','#16202c','#1c1a2c','#202a3c'];const n=4,pw=W/n,phh=.5;
  for(let i=0;i<n;i++)for(let j=0;j<H/phh;j++){x.fillStyle=cols[(rnd()*cols.length)|0];x.fillRect(X+i*pw,Y+j*phh,pw+.01,phh+.01)}
  if(o.lit){const g=x.createRadialGradient(X+W/2,Y+H*.6,.1,X+W/2,Y+H*.6,H*.7);g.addColorStop(0,'rgba(255,240,200,.35)');g.addColorStop(1,'rgba(0,0,0,.35)');x.fillStyle=g;x.fillRect(X,Y,W,H)}
  if(o.broken){x.fillStyle=o.lit?'#fff3cf':'#05070b';x.beginPath();const bx=X+W*.5,by=Y+H*.74;x.moveTo(bx-.3,by-.25);x.lineTo(bx+.1,by-.38);x.lineTo(bx+.34,by-.05);x.lineTo(bx+.18,by+.3);x.lineTo(bx-.22,by+.26);x.lineTo(bx-.38,by+.02);x.closePath();x.fill()}
  x.strokeStyle='#0c0a08';x.lineWidth=.035;for(let i=1;i<n;i++){x.beginPath();x.moveTo(X+i*pw,Y);x.lineTo(X+i*pw,Y+H);x.stroke()}for(let j=1;j<H/phh;j++){x.beginPath();x.moveTo(X,Y+j*phh);x.lineTo(X+W,Y+j*phh);x.stroke()}x.restore()}
function hedgePaint(x,w,h){x.fillStyle='#05080a';x.fillRect(0,0,w,h);srand(21);for(let i=0;i<w*14;i++){const px=rnd()*w,py=h-rnd()*rnd()*h*1.0,r=.25+rnd()*.6;x.fillStyle=`rgba(${14+rnd()*14|0},${24+rnd()*20|0},${18+rnd()*10|0},.8)`;x.beginPath();x.ellipse(px,py,r,r*.7,0,0,TAU);x.fill()}
  x.strokeStyle='#020304';for(let i=0;i<w/2.2;i++){const tx=rnd()*w;x.lineWidth=.08+rnd()*.12;x.beginPath();x.moveTo(tx,h);x.bezierCurveTo(tx+rnd()-.5,h*.6,tx+rnd()-.5,h*.3,tx+rnd()*2-1,0);x.stroke()}}
function planks(x,w,h,c,s=3,pw=.18){srand(s);for(let j=0;j<h;j+=pw){let i=-rnd()*1.5;while(i<w){const L=1+rnd()*1.6;x.fillStyle=shade(c,-rnd()*.35);x.fillRect(i,j,L,pw);x.fillStyle='rgba(0,0,0,.4)';x.fillRect(i,j,.012,pw);i+=L}x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,j,w,.01)}}
function frame2(x,X,Y,W,H,paint){shadowBox(x,X-.08,Y-.08,W+.16,H+.16);const fg=x.createLinearGradient(X,Y,X+W,Y+H);fg.addColorStop(0,'#d8b45a');fg.addColorStop(.5,'#7a5a1e');fg.addColorStop(1,'#c9a55a');x.fillStyle=fg;x.fillRect(X-.1,Y-.1,W+.2,H+.2);x.save();x.beginPath();x.rect(X,Y,W,H);x.clip();paint();x.restore()}
function L(set,l){LSET[set].push(l);return l}
function grp(...ms){const g=new THREE.Group();for(const m of ms){W3.remove(m);g.add(m)}W3.add(g);return g}
/* vraies peintures du domaine public (Art Institute of Chicago, CC0) dans le cadre Poly Haven ; image chargée après coup */
function hang(n,x,y,z,ry,W,H,o={}){const g=MODELS.fancy_picture_frame_01;if(!g)return null;const rot=H>W,L=rot?H:W,S=rot?W:H,s=g.scene.clone();
  const A=(L*.894)/(S*.862),cw=512,ch=Math.round(cw/A),c=document.createElement('canvas');c.width=cw;c.height=ch;const cx=c.getContext('2d');cx.fillStyle='#1c1612';cx.fillRect(0,0,cw,ch);
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.flipY=false;t.anisotropy=ANISO;const pm=new THREE.MeshStandardMaterial({map:t,roughness:.62,metalness:0,emissive:0xffffff,emissiveMap:t,emissiveIntensity:o.em==null?.22:o.em});
  s.traverse(m=>{if(m.isMesh){m.castShadow=false;m.receiveShadow=true;if(/canvas/.test(m.material.name))m.material=pm}});
  const i=new Image();i.onload=()=>{const uw=rot?ch:cw,uh=rot?cw:ch,k=Math.max(uw/i.width,uh/i.height),sw=uw/k,sh=uh/k;cx.save();if(rot){cx.translate(cw/2,ch/2);cx.rotate(PI/2);cx.translate(-uw/2,-uh/2)}
    cx.drawImage(i,(i.width-sw)/2,(i.height-sh)*(o.fy==null?.3:o.fy),sw,sh,0,0,uw,uh);cx.restore();t.needsUpdate=true};i.src=AS+'p/'+n+'.webp';
  s.scale.set(L/.603,S/.464,Math.min(2.6,S/.464));s.position.set(x,y,z);s.rotation.set(0,ry||0,rot?PI/2:0);W3.add(s);s.updateMatrixWorld(true);return s}
function placeNPC(id,x,z,ry){const c=CH[id];c.visible=true;c.position.set(x,0,z);c.rotation.y=ry;c.userData.ry=ry}
function hideNPC(id){CH[id].visible=false}

function buildWorld(){
  const wood=texFrom(woodCanvas('#5a3a22',4)),dwood=texFrom(woodCanvas('#3e2716',8));
  W3.add(new THREE.HemisphereLight(0xcfd8ff,0x1a1612,.2));
  /* ===== extérieur : route, mur d'enceinte, jardin, façade ===== */
  slab(-12,15,6,24,0,(x,w,h)=>{x.fillStyle='#161d15';x.fillRect(0,0,w,h);srand(8);for(let i=0;i<5000;i++){x.fillStyle=`rgba(${20+rnd()*30|0},${34+rnd()*36|0},${18+rnd()*20|0},.5)`;x.fillRect(rnd()*w,rnd()*10,.05+rnd()*.12,.04+rnd()*.3)}
    x.fillStyle='#2a2a2c';x.fillRect(0,12.2,w,5.8);x.fillStyle='#3a3833';x.fillRect(0,10.4,w,1.8);for(let i=0;i<2600;i++){x.fillStyle=`rgba(${rnd()<.5?0:150},${rnd()<.5?0:150},${rnd()<.5?0:150},.07)`;x.fillRect(rnd()*w,10.4+rnd()*7.6,.05,.05)}
    x.fillStyle='rgba(220,220,200,.5)';for(let i=.5;i<w;i+=3)x.fillRect(i,15.1,1.5,.12);
    x.fillStyle='#4b473f';x.fillRect(10.8,0,2.4,10.4);for(let i=0;i<1800;i++){x.fillStyle=`rgba(${rnd()<.5?20:170},${rnd()<.5?20:160},${rnd()<.5?20:140},.12)`;x.fillRect(10.8+rnd()*2.4,rnd()*10.4,.05,.05)}
    x.fillStyle='#6d6c64';x.fillRect(1.8,2.8,4.9,4.4);x.fillStyle='#0b0e11';x.fillRect(2,3,4.5,4);x.strokeStyle='rgba(120,130,130,.35)';x.lineWidth=.02;for(let i=0;i<9;i++){x.beginPath();x.moveTo(2+rnd()*4.5,3+rnd()*4);x.lineTo(2+rnd()*4.5,3+rnd()*4);x.stroke()}
    x.fillStyle='rgba(90,70,30,.5)';for(let i=0;i<60;i++)x.fillRect(2+rnd()*4.4,3+rnd()*3.9,.1,.06)},true,40,{roughness:.95});
  walk(-12,15,16,24);walk(-12,15,6,16);walk(-1.25,1.25,15.5,16.5,0,0);
  wall(15,24,-12,24,6,hedgePaint,[],40);wall(-12,24,-12,6,6,hedgePaint,[],40);wall(15,6,15,24,6,hedgePaint,[],40);
  const encl=(x,w,h)=>{stoneBase(x,w,h,{c:'#4e4a44',s:14,top:.2});x.fillStyle='#22201c';x.fillRect(0,0,w,.14);srand(31);for(let i=0;i<w*7;i++){const px=rnd()*w;x.fillStyle=['#2f5a3a','#6a4a22','#3a6a5a'][i%3];x.beginPath();x.moveTo(px,.14);x.lineTo(px+.03,-.02);x.lineTo(px+.07,.14);x.fill()}};
  wall(-12,16,15,16,3.2,encl,[{a:10.4,b:13.6,h:3.2}],60);wall(15,16,-12,16,3.2,encl,[{a:13.4,b:16.6,h:3.2}],60);
  box(27,.12,.3,[1.5,3.26,16],{color:'#2a2824'},false);
  for(const s of[-1,1]){box(.62,3.8,.62,[s*1.92,1.9,16],{color:'#3a3733'});box(.78,.14,.78,[s*1.92,3.86,16],{color:'#3a3732'},false);
    const lb=new THREE.Mesh(new THREE.SphereGeometry(.14,12,8),new THREE.MeshBasicMaterial({color:0xffe2a8}));lb.position.set(s*1.92,4.1,16);W3.add(lb);L('ext',pl(0xffc070,.6,9,[s*1.92,3.6,17.1]))}
  box(.15,.24,.05,[1.92,1.42,16.33],{color:'#b9b9b4',metalness:.5,roughness:.4},false);{const b=new THREE.Mesh(new THREE.CircleGeometry(.022,12),new THREE.MeshBasicMaterial({color:0x7fd0ff}));b.position.set(1.92,1.37,16.357);W3.add(b)}
  {const c=document.createElement('canvas');c.width=256;c.height=512;const x=c.getContext('2d');x.strokeStyle='#0d0d0f';x.lineWidth=9;for(let i=0;i<8;i++){x.beginPath();x.moveTo(16+i*32,40);x.lineTo(16+i*32,512);x.stroke();x.beginPath();x.moveTo(16+i*32,40);x.lineTo(16+i*32-8,14);x.lineTo(16+i*32+8,14);x.closePath();x.fillStyle='#0d0d0f';x.fill()}x.lineWidth=14;for(const y of[70,300,500]){x.beginPath();x.moveTo(0,y);x.lineTo(256,y);x.stroke()}x.lineWidth=7;x.beginPath();x.arc(128,190,70,0,TAU);x.stroke();x.font='bold 90px Georgia';x.fillStyle='#0d0d0f';x.textAlign='center';x.fillText('A',128,222);
    const t=new THREE.CanvasTexture(c),gm=new THREE.MeshStandardMaterial({map:t,alphaTest:.4,side:THREE.DoubleSide,roughness:.6,metalness:.4,color:0x9a9a9a});
    const leaf=s=>{const g=new THREE.Group(),m=new THREE.Mesh(new THREE.PlaneGeometry(1.6,3),gm);m.position.set(s*.8,1.5,0);g.add(m);g.position.set(-s*1.6,0,16);W3.add(g);return g};gateL=leaf(1);gateR=leaf(-1)}
  BLOCK.push({r:[-1.7,1.7,15.45,16.55],on:()=>!S.f.gate});
  /* voiture */
  {const b=box(4.1,.62,1.7,[0,.62,0],{color:'#4a5560',roughness:.35,metalness:.5}),cb=box(2.3,.55,1.5,[-.2,1.18,0],{color:'#11161c',roughness:.2,metalness:.6}),ws=[];
    for(const[wx,wz]of[[-1.3,.86],[1.3,.86],[-1.3,-.86],[1.3,-.86]]){const w=cyl(.33,.33,.2,[wx,.33,wz],{color:'#0c0c0c'},14);w.rotation.x=PI/2;ws.push(w)}
    const h1=new THREE.Mesh(new THREE.SphereGeometry(.06,8,6),new THREE.MeshBasicMaterial({color:0x8a8674}));h1.position.set(2.05,.7,.55);const h2=h1.clone();h2.position.z=-.55;const r1=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),new THREE.MeshBasicMaterial({color:0xb01818}));r1.position.set(-2.06,.75,.6);const r2=r1.clone();r2.position.z=-.6;
    carG=grp(b,cb,...ws);carG.add(h1,h2,r1,r2);carG.position.set(-6,0,17.55)}
  obst(-8.3,-3.7,16.5,18.6);
  /* camionnette de Paul */
  {const b=box(4.6,1.7,1.9,[0,1.15,0],{color:'#8f8f8a',roughness:.6}),cab=box(1.2,.7,1.8,[1.75,1.5,0],{color:'#10161c',roughness:.2}),ws=[];for(const[wx,wz]of[[-1.4,.95],[1.5,.95],[-1.4,-.95],[1.5,-.95]]){const w=cyl(.36,.36,.2,[wx,.36,wz],{color:'#0c0c0c'},14);w.rotation.x=PI/2;ws.push(w)}
    const{c,x}=mk(4.6,1.7,90);x.fillStyle='#a9a9a4';x.fillRect(0,0,4.6,1.7);x.fillStyle='#b8322a';x.fillRect(0,1.1,4.6,.22);T(x,'TÉLÉ VAL-DE-BRUME',2,.55,.34,{c:'#1d2a4a',w:700,f:'Arial,sans-serif',max:3.4});T(x,'l’info en direct',2,.92,.18,{c:'#b8322a',f:'Arial,sans-serif'});
    const sd=new THREE.Mesh(new THREE.PlaneGeometry(4.6,1.7),mat({map:texFrom(c)}));sd.position.set(0,1.15,-.96);sd.rotation.y=PI;const dish=cyl(.45,.08,.18,[-1.2,2.07,0],{color:'#cfcfcf'},16);
    vanG=grp(b,cab,dish,...ws);vanG.add(sd);vanG.visible=false;dish.userData.keep=1;
    {const{c,x}=mk(2.4,.7,120);x.fillStyle='rgba(246,244,238,.96)';x.fillRect(0,0,2.4,.7);x.fillStyle='#b8322a';x.fillRect(0,.54,2.4,.07);T(x,'TÉLÉ VAL-DE-BRUME',1.2,.24,.23,{c:'#1d2a4a',w:700,f:'Arial,sans-serif',max:2.2});T(x,'l’info en direct',1.2,.44,.13,{c:'#b8322a',f:'Arial,sans-serif'});
      const tm=mat({map:texFrom(c),roughness:.5});for(const s of[1,-1]){const m=new THREE.Mesh(new THREE.PlaneGeometry(2.4,.7),tm);m.position.set(-1.1,1.3,s*VANW);m.rotation.y=s>0?0:PI;m.userData.keep=1;m.visible=false;vanG.add(m)}}}
  /* jardin */
  for(const[hx,hz,hw,hd,hh]of[[-9.5,14.6,4,1.3,2.2],[-3.6,12.6,1.4,3.6,2.6],[5.2,14.4,5.5,1.4,2.4],[12.5,11.5,3,2.4,2.8],[3.6,9.2,1.2,2,1.9],[-10.5,7.2,2.4,1.6,2.3]]){srand(hx*7+hz|0);
    for(let i=0;i<7;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.9,8,6),mat({color:new THREE.Color(shade('#15281a',(rnd()-.5)*.4)),roughness:1}));m.scale.set(hw/2*(.5+rnd()*.5),hh/2*(.7+rnd()*.5),hd/2*(.6+rnd()*.6));m.position.set(hx+(rnd()-.5)*hw*.6,hh*.42,hz+(rnd()-.5)*hd*.5);W3.add(m)}obst(hx-hw/2,hx+hw/2,hz-hd/2,hz+hd/2)}
  obst(-10.2,-5.3,8.8,13.2);
  for(const[tx,tz]of[[-2.6,8.4],[11,8],[7.5,12.2]]){const t=cyl(.1,.22,4.5,[tx,2.25,tz],{color:'#14100c',roughness:1},7);t.rotation.z=.08;for(let i=0;i<4;i++){const b=cyl(.02,.07,1.8,[tx+Math.cos(i*1.9)*.6,3.6+i*.3,tz+Math.sin(i*1.9)*.6],{color:'#14100c'},5);b.rotation.set(Math.sin(i*1.9)*.9,0,-Math.cos(i*1.9)*.9)}obst(tx-.22,tx+.22,tz-.22,tz+.22)}
  box(1.6,.42,.5,[9.1,.21,6.5],{color:'#6a665e'});obst(8.3,9.9,6.2,6.75);
  /* façade */
  {const m=wall(-12,6,15,6,10.5,(x,w,h)=>{stoneBase(x,w,h,{c:'#2b2926',s:19,bh:.5,top:.75});
      for(const u of[2.6,6.2]){x.fillStyle='#191715';x.fillRect(u-.12,h-3.22,1.64,2.44);const g=x.createLinearGradient(0,h-3.1,0,h-.9);g.addColorStop(0,'#f5c06a');g.addColorStop(1,'#b8742a');x.fillStyle=g;x.fillRect(u,h-3.1,1.4,2.2);x.fillStyle='#191715';x.fillRect(u+.67,h-3.1,.06,2.2);x.fillRect(u,h-2.1,1.4,.06);x.fillStyle='rgba(90,20,24,.75)';x.fillRect(u,h-3.1,.3,2.2);x.fillRect(u+1.1,h-3.1,.3,2.2)}
      for(const u of[1.5,4.4,7.4,10.5,13.2]){x.fillStyle='#0d0f14';x.fillRect(u,h-7,1.2,1.9);x.fillStyle='#191715';x.fillRect(u+.57,h-7,.06,1.9)}
      door(x,11.2,h-2.6,1.6,2.6,{wood:'#2e1d12'});x.fillStyle='#f0b86a';x.beginPath();x.arc(12,h-2.72,.8,PI,0);x.fill();x.strokeStyle='#191715';x.lineWidth=.05;for(let i=1;i<5;i++){x.beginPath();x.moveTo(12,h-2.72);x.lineTo(12+Math.cos(PI+i*PI/5)*.8,h-2.72+Math.sin(PI+i*PI/5)*.8);x.stroke()}
      x.fillStyle='#c9a55a';x.fillRect(13.05,h-1.75,.5,.28);T(x,'ATAN',13.3,h-1.61,.13,{c:'#2a1c10',w:700});
      for(const u of[15,18.9,22.1,25.3,26.9])if(u<27){x.fillStyle='#1f1d1b';x.fillRect(u,h-7.5,.5,7.5)}
      vitrail(x,17,h-6.4,1.8,5.2,{lit:1,s:4});vitrail(x,20.2,h-6.4,1.8,5.2,{lit:1,s:7,broken:1});vitrail(x,23.4,h-6.4,1.8,5.2,{lit:1,s:9});
      x.fillStyle='#121110';x.beginPath();x.moveTo(15,h-7.6);x.lineTo(21,h-10.4);x.lineTo(27,h-7.6);x.closePath();x.fill()},[],60);
    m.material.emissive=new THREE.Color(0xffffff);m.material.emissiveMap=m.material.map;m.material.emissiveIntensity=.55}
  L('ext',pl(0xffb060,.9,8,[0,3.2,7.2]));L('ext',pl(0xffd9a0,.8,9,[9.1,3,7.4]));
  {const m=L('ext',new THREE.DirectionalLight(0x8fa8ff,.28));m.position.set(-8,14,22);W3.add(m)}
  /* ===== hall ===== */
  const hp={paper:'#3d4a3f',wood:'#2e1d12',trim:'#8f8672',dado:1.1};
  room(-3,3,-4,6,4.2,{
    N(x,w,h){wallBase(x,w,h,hp);door(x,.45,h-2.3,1.2,2.3,{wood:'#2a1c12',sign:'CAVE'});door(x,4.35,h-2.3,1.2,2.3,{wood:'#4a3220',sign:'COMBLES'});corners(x,w,h)},
    E(x,w,h){wallBase(x,w,h,hp);frame2(x,1.2,h-2.9,1,1.3,()=>{x.fillStyle='#27301f';x.fillRect(1.2,h-2.9,1,1.3);x.fillStyle='#6e7a5a';x.beginPath();x.moveTo(1.2,h-1.9);x.lineTo(1.6,h-2.4);x.lineTo(1.9,h-2.1);x.lineTo(2.2,h-2.5);x.lineTo(2.2,h-1.6);x.lineTo(1.2,h-1.6);x.fill()});
      x.fillStyle='#c9a55a';x.fillRect(4.3,h-3.2,1,.24);T(x,'LABORATOIRE',4.8,h-3.08,.1,{c:'#2a1c10',w:700,max:.95});frame2(x,7.4,h-2.9,1.1,1.4,()=>{x.fillStyle='#2a2630';x.fillRect(7.4,h-2.9,1.1,1.4);x.fillStyle='#8a7a5a';x.beginPath();x.arc(7.95,h-2.3,.25,0,TAU);x.fill();x.fillRect(7.65,h-2.05,.6,.6)});corners(x,w,h)},
    S(x,w,h){wallBase(x,w,h,hp);door(x,2.2,h-2.6,1.6,2.6,{wood:'#2e1d12'});x.fillStyle='#0b0f18';x.beginPath();x.arc(3,h-2.72,.8,PI,0);x.fill();corners(x,w,h)},
    W(x,w,h){wallBase(x,w,h,hp);x.fillStyle='#c9a55a';x.fillRect(4.9,h-2.82,.8,.24);T(x,'BUREAU',5.3,h-2.7,.1,{c:'#2a1c10',w:700});frame2(x,1.4,h-3,1.3,1.6,()=>{x.fillStyle='#30261e';x.fillRect(1.4,h-3,1.3,1.6);const k=1.3/.28;x.translate(1.4-.11*k,h-3+.05);x.scale(k,k);drawPerson(x,LOOK.pere)});frame2(x,7.6,h-2.8,1.2,1,()=>{x.fillStyle='#1f2a36';x.fillRect(7.6,h-2.8,1.2,1);x.fillStyle='#3d4a3f';x.fillRect(7.6,h-2.2,1.2,.4)});corners(x,w,h)},
    floor(x,w,h){const s=.75;srand(5);for(let i=0;i<w/s;i++)for(let j=0;j<h/s+1;j++){const d=(i+j)%2,v=rnd()*.08;x.fillStyle=d?shade('#1e1a17',v):shade('#a99f88',-v);x.fillRect(i*s,j*s,s,s)}x.fillStyle='#45161a';x.fillRect(1.2,2,3.6,6.4);x.strokeStyle='#c9a55a';x.lineWidth=.06;x.strokeRect(1.4,2.2,3.2,6)},
    ceil(x,w,h){x.fillStyle='#2e2a25';x.fillRect(0,0,w,h);x.strokeStyle='rgba(0,0,0,.6)';x.lineWidth=.16;for(let j=0;j<=h;j+=1.6){x.beginPath();x.moveTo(0,j);x.lineTo(w,j);x.stroke()}},fo:{roughness:.3,metalness:.05}
  },{W:[{a:4.6,b:6,h:2.3}],E:[{a:4,b:5.6,h:2.6}]});
  walk(-3,3,-4,6);walk(-3.6,-2.4,0,1.4,0,PR-.05);walk(2.4,3.6,0,1.6,0,PR-.05);
  casing(-3,0,1.4,2.3,.3,'#2e1d12');casing(3,0,1.6,2.6,.3,'#2e1d12');
  burDoor=box(.08,2.3,1.4,[-3,1.15,.7],{map:wood});labDoor=box(.08,2.6,1.6,[3,1.3,.8],{map:dwood});
  BLOCK.push({r:[-3.7,-2.3,-.3,1.7],on:()=>ph()==='bureau'||ph()==='interview'});BLOCK.push({r:[2.3,3.7,-.3,1.9],on:()=>ph()!=='labo'&&ph()!=='course'});
  box(.55,2.3,.4,[0,1.15,-3.75],{map:dwood});{const{c,x}=mk(.5,.5,200);x.fillStyle='#2a1c12';x.fillRect(0,0,.5,.5);clock(x,.25,.25,.2,6,10);const f=new THREE.Mesh(new THREE.PlaneGeometry(.5,.5),mat({map:texFrom(c)}));f.position.set(0,1.85,-3.54);W3.add(f)}obst(-.3,.3,-4,-3.5);
  box(1.3,.05,.4,[-2.7,.85,4.2],{map:dwood}).rotation.y=PI/2;obst(-3,-2.5,3.5,4.9);plant(2.5,5.3);
  pend([0,4.2,1.5]);L('int',spotDown(0xffc98a,1.5,[0,3.1,1.5]));L('int',pl(0xffb870,.4,8,[0,3.6,-2]));
  hang('bierstadt_brook',3,2.25,-2.3,-PI/2,1.24,1.54,{fy:.5});hang('regnault_woman',3,2.2,3.95,-PI/2,1.34,1.64);hang('gerard_tortoni',-3,2.2,3.95,PI/2,1.54,1.84);hang('rousseau_pool',-3,2.3,-2.2,PI/2,1.44,1.24,{fy:.5});
  hang('forbes_fullerton',-7,2.45,-4,0,1.54,1.64);hang('inness_catskill',-3,2.15,-2.2,-PI/2,1.44,1.14,{fy:.5});
  /* ===== bureau ===== */
  const bp={paper:'#5a2f2a',wood:'#2e1d12',trim:'#8f8672',dado:1};
  BUR=room(-11,-3,-4,4,3.4,{
    N(x,w,h){wallBase(x,w,h,bp);x.fillStyle='#3a3632';x.fillRect(2.8,h-1.45,2.4,1.45);x.fillStyle='#0a0808';x.fillRect(3.2,h-1.05,1.6,1.05);const g=x.createRadialGradient(4,h-.2,.05,4,h-.3,.8);g.addColorStop(0,'#ffd27a');g.addColorStop(.4,'#e0661a');g.addColorStop(1,'rgba(120,20,0,0)');x.fillStyle=g;x.fillRect(3.2,h-1.05,1.6,1.05);x.fillStyle='#57524c';x.fillRect(2.65,h-1.6,2.7,.18);
      frame2(x,3.35,h-3.15,1.3,1.4,()=>{x.fillStyle='#2a221c';x.fillRect(3.35,h-3.15,1.3,1.4);const k=1.3/.28;x.translate(3.35-.11*k,h-3.15+.05);x.scale(k,k);drawPerson(x,LOOK.pere)});x.fillStyle='#c9a55a';x.fillRect(3.6,h-1.72,.8,.1);corners(x,w,h)},
    E(x,w,h){wallBase(x,w,h,bp);frame2(x,1.2,h-2.6,1.2,.9,()=>{x.fillStyle='#1f2a36';x.fillRect(1.2,h-2.6,1.2,.9);x.fillStyle='#55605a';x.fillRect(1.2,h-2.05,1.2,.35)});x.fillStyle='#c9a55a';x.fillRect(4.35,h-2.82,.7,.22);T(x,'HALL',4.7,h-2.71,.1,{c:'#2a1c10',w:700});corners(x,w,h)},
    S(x,w,h){wallBase(x,w,h,bp);rectWindow(x,1.1,h-2.8,1.3,1.8,{s:3,low:'#1a2028'});curtain(x,.75,h-3.05,.42,2.5,'#3a1418');curtain(x,2.33,h-3.05,.42,2.5,'#3a1418');
      frame2(x,4.6,h-2.7,1.6,.9,()=>{x.fillStyle='#e9e0c8';x.fillRect(4.6,h-2.7,1.6,.9);T(x,'DIPLÔME',5.4,h-2.5,.11,{c:'#333',w:700});T(x,'de Maître en Lithothérapie',5.4,h-2.3,.08,{c:'#333',max:1.5});T(x,'Institut Libre du Cristal · par correspondance',5.4,h-2.12,.055,{c:'#666',max:1.5});x.fillStyle='#b8322a';x.beginPath();x.arc(5.95,h-1.93,.07,0,TAU);x.fill()});corners(x,w,h)},
    W(x,w,h){wallBase(x,w,h,bp);corners(x,w,h)},
    floor(x,w,h){planks(x,w,h,'#4a2e1c',9);x.fillStyle='#2a3350';x.fillRect(2.2,1.6,3.8,3.6);x.strokeStyle='#8f7a4a';x.lineWidth=.05;x.strokeRect(2.4,1.8,3.4,3.2)},
    ceil(x,w,h){x.fillStyle='#3a342c';x.fillRect(0,0,w,h)},fo:{roughness:.45}
  },{E:[{a:4,b:5.4,h:2.3}]});
  walk(-11,-3,-4,4);
  shelvesOn(BUR,'W',.4,4,{labels:['DROIT CIVIL','DROIT PÉNAL','ROMANS POLICIERS','ROMANS POLICIERS'],seed:51,h:3,wood:'#3a2416'});
  box(2.7,.16,.5,[-7,1.5,-3.78],{color:'#57524c'});fireL=L('int',pl(0xff8a3a,1.1,7,[-7,.7,-3.2]));
  /* secrétaire */
  const DSK=place('desk_antique',-8.3,0,3.5,PI/2,{s:1.04});obst(-9.45,-7.15,3,4);
  if(!DSK){box(1.9,.5,.2,[-8.3,1.08,3.86],{map:wood});box(1.9,.06,.8,[-8.3,.8,3.5],{map:dwood,roughness:.45});box(1.8,.74,.72,[-8.3,.4,3.52],{map:wood});{const{c,x}=mk(1.8,.74,200);x.drawImage(woodCanvas('#5a3a22',6),0,0,1.8,.74);x.strokeStyle='rgba(0,0,0,.5)';x.lineWidth=.015;for(let i=0;i<3;i++)for(let j=0;j<2;j++){x.strokeRect(.06+i*.58,.06+j*.34,.52,.28);x.fillStyle='#c9a55a';x.beginPath();x.arc(.32+i*.58,.2+j*.34,.025,0,TAU);x.fill()}const f=new THREE.Mesh(new THREE.PlaneGeometry(1.8,.74),mat({map:texFrom(c)}));f.position.set(-8.3,.4,3.155);f.rotation.y=PI;W3.add(f)}}
  srand(4);for(let i=0;i<7;i++){const p=box(.21,.004,.3,[-8.75+rnd()*.5,.835+i*.004,3.4+rnd()*.15],{color:i%3?'#efe9da':'#f6d9d2'},false);p.rotation.y=(rnd()-.5)*.7}
  bankerLamp([-7.65,.83,3.6]);chair(-8.3,2.75,PI);obst(-8.6,-8,2.5,3);
  /* fauteuils, table basse, thé */
  for(const ax of[-8.2,-5.8]){box(.8,.42,.8,[ax,.21,-.9],{color:'#4a1c20'});box(.8,.6,.16,[ax,.72,-.5],{color:'#4a1c20'});box(.14,.25,.8,[ax-.4,.54,-.9],{color:'#3a1418'});box(.14,.25,.8,[ax+.4,.54,-.9],{color:'#3a1418'});obst(ax-.45,ax+.45,-1.35,-.4)}
  box(1,.05,.6,[-7,.45,-1.7],{map:dwood,roughness:.4});for(const[a,b]of[[-.42,-.22],[.42,-.22],[-.42,.22],[.42,.22]])box(.05,.44,.05,[-7+a,.22,-1.7+b],{map:dwood});obst(-7.55,-6.45,-2.05,-1.35);
  {const tm=place('tea_set',-7,.475,-1.7,.35);if(tm){teaG=tm;teaG.visible=false}else{const tr=box(.5,.02,.32,[-7,.485,-1.7],{color:'#b9b9b4',metalness:.7,roughness:.3},false),tp=cyl(.07,.08,.12,[-7.1,.56,-1.7],{color:'#f1f1ec',roughness:.3},12),c1=cyl(.035,.03,.05,[-6.88,.52,-1.62],{color:'#f1f1ec'},10),c2=cyl(.035,.03,.05,[-6.86,.52,-1.78],{color:'#f1f1ec'},10),bs=cyl(.06,.06,.015,[-6.98,.5,-1.56],{color:'#c99a5a'},10);teaG=grp(tr,tp,c1,c2,bs);teaG.visible=false}}
  /* cartons */
  if(!place('cardboard_boxes',-4.1,0,-3.5,PI))for(const[cx,cy,cz,r]of[[-3.75,.25,-3.4,.1],[-4.45,.25,-3.42,-.15],[-4.05,.75,-3.4,.3]]){const b=box(.6,.5,.5,[cx,cy,cz],{color:'#a98558',roughness:.9});b.rotation.y=r;const t=box(.61,.01,.07,[cx,cy+.25,cz],{color:'#d9cfa8'},false);t.rotation.y=r}obst(-4.85,-3.35,-4,-3);
  L('int',pl(0xffc98a,.55,7,[-7,2.9,.5]));
  /* ===== laboratoire (ancienne chapelle) ===== */
  const st={c:'#5c5852'};
  room(3,15,-8,6,7,{
    N(x,w,h){stoneBase(x,w,h,Object.assign({s:3},st));for(const X of[1.6,5.1,8.6])vitrail(x,X,.9,1.8,3.9,{s:X*3|0});
      srand(8);for(let i=0;i<9;i++){const tx=1.2+i*.55,ty=h-2.15;x.strokeStyle='#1a1612';x.lineWidth=.03;x.beginPath();x.moveTo(tx,ty);x.lineTo(tx,ty+.35+rnd()*.2);x.stroke();x.fillStyle='#3a3836';if(i%3===0)x.fillRect(tx-.08,ty+.3,.16,.12);else if(i%3===1){x.beginPath();x.arc(tx,ty+.45,.07,0,TAU);x.fill()}else x.fillRect(tx-.02,ty+.3,.12,.05)}corners(x,w,h,.6)},
    E(x,w,h){stoneBase(x,w,h,Object.assign({s:6},st));vitrail(x,5.6,.6,2.8,4.6,{s:15});x.fillStyle='#2a2622';x.fillRect(4.8,h-1.2,4.4,1.2);x.fillStyle='#3a3632';x.fillRect(4.6,h-1.3,4.8,.14);corners(x,w,h,.6)},
    S(x,w,h){stoneBase(x,w,h,Object.assign({s:9},st));vitrail(x,1.8,.9,1.8,3.9,{s:4});vitrail(x,5,.9,1.8,3.9,{s:7,broken:1});vitrail(x,8.2,.9,1.8,3.9,{s:9});corners(x,w,h,.6)},
    W(x,w,h){stoneBase(x,w,h,Object.assign({s:12},st));x.fillStyle='#c9a55a';x.fillRect(4.85,h-3.2,.7,.22);T(x,'HALL',5.2,h-3.09,.1,{c:'#2a1c10',w:700});corners(x,w,h,.6)},
    floor(x,w,h){srand(11);const s=.9;for(let i=0;i<w/s;i++)for(let j=0;j<h/s+1;j++){x.fillStyle=shade('#4a4742',(rnd()-.5)*.25);x.fillRect(i*s+.012,j*s+.012,s-.024,s-.024)}x.strokeStyle='rgba(201,165,90,.5)';x.lineWidth=.05;x.beginPath();x.arc(7.5,7,2.6,0,TAU);x.stroke();x.lineWidth=.02;for(let i=0;i<12;i++){const a=i/12*TAU;x.beginPath();x.moveTo(7.5+Math.cos(a)*2.3,7+Math.sin(a)*2.3);x.lineTo(7.5+Math.cos(a)*2.6,7+Math.sin(a)*2.6);x.stroke()}},
    ceil(x,w,h){x.fillStyle='#1c1814';x.fillRect(0,0,w,h);x.strokeStyle='#0c0a08';x.lineWidth=.2;for(let i=0;i<=w;i+=1.5){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke()}},fo:{roughness:.5}
  },{W:[{a:4.4,b:6,h:2.6}]});
  walk(3,15,-8,6);
  for(let z=-6.5;z<6;z+=2.5)box(12,.3,.26,[9,6.7,z],{map:dwood},false);
  /* établi + prototypes + pile patate */
  if(MODELS.workbench){for(const bx of[5.64,8.16]){const wb=place('workbench',bx,0,-7.62,-PI/2);wb.scale.z=1.12}}else{box(5.6,.08,.85,[6.9,.9,-7.5],{map:dwood,roughness:.5});for(const ex of[4.2,6.9,9.6])box(.1,.86,.75,[ex,.43,-7.5],{map:wood});}obst(4.05,9.75,-8,-7.05);
  for(let i=0;i<4;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(.16+i*.02,.014,6,20),mat({color:new THREE.Color('#8a8a8a'),metalness:.8,roughness:.3}));t.position.set(6.4+i*.55,1.14+i%2*.04,-7.55);t.rotation.y=i*.4;W3.add(t);cyl(.015,.05,.2,[6.4+i*.55,1.04,-7.55],{color:'#3a3836'},8);box(.05,.03,.03,[6.4+i*.55+.16,1.14,-7.55],{color:i%2?'#b8322a':'#2a6fb0'},false)}
  if(!place('printer3d',9.05,.94,-7.6,PI/2+.2,{s:1.15})){box(.5,.5,.45,[9.1,1.19,-7.55],{color:'#22252a',roughness:.4});box(.4,.02,.35,[9.1,1.1,-7.55],{color:'#d9d9d9'},false);}
  for(let i=0;i<3;i++){const p=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),mat({color:new THREE.Color('#9a7a4a'),roughness:.95}));p.scale.set(1.35,.9,1);p.position.set(4.55+i*.2,1,-7.42);p.castShadow=true;W3.add(p);const l=new THREE.Mesh(new THREE.SphereGeometry(.055,10,8),mat({color:new THREE.Color('#e8d040'),roughness:.6}));l.scale.set(1.3,1,1);l.position.set(4.6+i*.2,.99,-7.65);W3.add(l);
    box(.008,.09,.008,[4.5+i*.2,1.07,-7.42],{color:'#b87333',metalness:.8},false);box(.008,.09,.008,[4.6+i*.2,1.07,-7.42],{color:'#b9b9b4',metalness:.8},false)}
  cyl(.03,.04,.06,[5.35,.97,-7.5],{color:'#3a3836'},10);bulbM=new THREE.Mesh(new THREE.SphereGeometry(.045,12,10),new THREE.MeshBasicMaterial({color:0xffe9a0}));bulbM.position.set(5.35,1.05,-7.5);W3.add(bulbM);L('int',pl(0xffd98a,.5,3.5,[5.35,1.3,-7.3]));
  /* caisse du cristal */
  {const{c,x}=mk(.8,.7,200);x.drawImage(woodCanvas('#8a6a45',7),0,0,.8,.7);x.strokeStyle='rgba(0,0,0,.5)';x.lineWidth=.03;x.strokeRect(.03,.03,.74,.64);x.fillStyle='#f1f1ec';x.fillRect(.2,.2,.42,.26);T(x,'Kristallglas',.41,.27,.055,{c:'#222',w:700,f:'Arial,sans-serif'});T(x,'Dekoration · 19,90 €',.41,.36,.04,{c:'#222',f:'Arial,sans-serif',max:.4});T(x,'ZERBRECHLICH',.41,.56,.05,{c:'#b8322a',w:700,f:'Arial,sans-serif'});
    const t=texFrom(c);box(.8,.7,.8,[13.9,.35,3.6],{map:t});obst(13.5,14.3,3.2,4)}
  /* interrupteur + gaines */
  box(.03,.2,.13,[3.03,1.4,3],{color:'#e9e9e4',roughness:.4},false);box(.04,.07,.04,[3.06,1.43,3],{color:'#222'},false);
  box(.035,5.5,.05,[3.025,4.25,3],{color:'#57534c',roughness:.95},false);box(.03,.04,4.2,[3.025,.2,5.1-2.1+3-2.1],{color:'#d9d9d4'},false);box(.03,1.2,.04,[3.025,.8,3],{color:'#d9d9d4'},false);
  /* la machine */
  pivot=new THREE.Group();pivot.position.set(MX,7,MZ);W3.add(pivot);
  {const cb=new THREE.Mesh(new THREE.CylinderGeometry(.013,.013,5.2,6),mat({color:new THREE.Color('#0c0c0e'),roughness:.9}));cb.position.y=-2.6;pivot.add(cb);
    bobM=new THREE.Mesh(new THREE.SphereGeometry(.32,32,20),mat({color:new THREE.Color('#c9ccd2'),metalness:.95,roughness:.18}));bobM.position.y=-5.5;bobM.castShadow=true;pivot.add(bobM);
    const tip=new THREE.Mesh(new THREE.ConeGeometry(.05,.16,10),mat({color:new THREE.Color('#b08d4a'),metalness:.8,roughness:.3}));tip.position.y=-5.88;tip.rotation.x=PI;pivot.add(tip);
    const nut=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.06,6),mat({color:new THREE.Color('#b08d4a'),metalness:.8,roughness:.3}));nut.position.y=-5.17;pivot.add(nut);
    const sc=document.createElement('canvas');sc.width=sc.height=128;const x=sc.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,'rgba(220,240,255,1)');g.addColorStop(.3,'rgba(90,150,255,.7)');g.addColorStop(1,'rgba(40,80,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);
    sparkS=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(sc),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));sparkS.position.y=-5.5;sparkS.scale.setScalar(1.5);sparkS.visible=false;pivot.add(sparkS);
    for(let i=0;i<5;i++){const a=new THREE.Mesh(new THREE.BoxGeometry(.012,.5,.012),new THREE.MeshBasicMaterial({color:0x9fc8ff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));a.position.y=-5.5;a.visible=false;pivot.add(a);arcs.push(a)}
    sparkL=new THREE.PointLight(0x5a90ff,0,9,1.4);sparkL.position.y=-5.5;pivot.add(sparkL);LSET.int.push(sparkL)}
  crystal=new THREE.Mesh(new THREE.OctahedronGeometry(.4,0),mat({color:new THREE.Color('#cfeaff'),transparent:true,opacity:.62,roughness:.05,metalness:.2,emissive:new THREE.Color('#3a6a9a'),emissiveIntensity:.15}));crystal.scale.y=1.2;crystal.position.set(MX,.48,MZ);crystal.castShadow=true;W3.add(crystal);
  BLOCK.push({r:[MX-.75,MX+.75,MZ-.75,MZ+.75],on:()=>true});
  [[0xff3030,PI/2],[0x30ff50,PI/2+TAU/3],[0x4a70ff,PI/2+2*TAU/3]].forEach(([col,a],i)=>{const lx=MX+Math.cos(a)*2.4,lz=MZ+Math.sin(a)*2.4;cyl(.02,.02,1.05,[lx,.525,lz],{color:'#1a1a1c'},8);for(let k=0;k<3;k++){const lg=cyl(.012,.012,.7,[lx+Math.cos(k*2.1)*.16,.33,lz+Math.sin(k*2.1)*.16],{color:'#1a1a1c'},6);lg.rotation.set(Math.sin(k*2.1)*.5,0,-Math.cos(k*2.1)*.5)}
    const gun=box(.09,.11,.42,[lx,1.1,lz],{color:'#2a2c30',metalness:.6,roughness:.4});gun.lookAt(MX,.55,MZ);obst(lx-.18,lx+.18,lz-.18,lz+.18);
    const from=new THREE.Vector3(lx,1.1,lz),to=new THREE.Vector3(MX,.55,MZ),dir=to.clone().sub(from),len=dir.length();const bm=new THREE.Mesh(new THREE.CylinderGeometry(.009,.009,len,6),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
    bm.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir.normalize());bm.position.copy(from).add(to).multiplyScalar(.5);bm.visible=false;W3.add(bm);beams.push(bm)});
  drape=new THREE.Mesh(new THREE.ConeGeometry(3.25,5.6,28,6,true),mat({color:new THREE.Color('#4a0a10'),roughness:.85,side:THREE.DoubleSide}));drape.position.set(MX,2.8,MZ);drape.castShadow=true;W3.add(drape);
  {const rp=new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,1.4,6),new THREE.MeshBasicMaterial({color:0x1a1210}));rp.position.set(MX,6.3,MZ);W3.add(rp);drape.userData.rope=rp}
  BLOCK.push({r:[MX-3.1,MX+3.1,MZ-3.1,MZ+3.1],on:()=>!S.f.devoile});
  L('int',pl(0xffc98a,.9,11,[6.5,3.4,-5]));L('int',pl(0xffb870,.8,10,[5.5,3.2,3.5]));L('int',pl(0x6f8ad8,.7,12,[12.5,4.5,-1]));
  {const s=L('int',spotDown(0xfff0d8,1.3,[MX,6.6,MZ],.55));s.distance=16}
  {const n=LOW?120:320,pos=new Float32Array(n*3);for(let i=0;i<n;i++){pos[i*3]=3.4+Math.random()*11;pos[i*3+1]=.3+Math.random()*6;pos[i*3+2]=-7.6+Math.random()*13}const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.BufferAttribute(pos,3));dust=new THREE.Points(ge,new THREE.PointsMaterial({color:0xbfd0ff,size:.013,transparent:true,opacity:.35,depthWrite:false}));W3.add(dust)}
  /* ===== combles ===== */
  const ap=(x,w,h)=>{planks(x,w,h,'#3a2a1c',23,.22);corners(x,w,h,.7)};
  room(30,42,-8,6,2.7,{N:ap,E:ap,W:ap,S(x,w,h){ap(x,w,h);door(x,10.4,h-2,1,2,{wood:'#4a3220',sign:'ESCALIER'})},
    floor(x,w,h){planks(x,w,h,'#4a3a28',31,.24);x.fillStyle='rgba(180,170,150,.1)';srand(3);for(let i=0;i<900;i++)x.fillRect(rnd()*w,rnd()*h,.08,.04);x.fillStyle='#050505';x.beginPath();x.arc(7.5,7,.05,0,TAU);x.fill()},
    ceil(x,w,h){planks(x,w,h,'#2a1e14',37,.3)},fo:{roughness:.9}});
  walk(30,42,-8,6);
  for(const bz of[-5,-1,3])box(12,.22,.22,[36,2.5,bz],{map:dwood},false);for(const[px,pz]of[[33,-5],[39,-5],[39,3],[34.5,3]]){box(.2,2.7,.2,[px,1.35,pz],{map:dwood});obst(px-.1,px+.1,pz-.1,pz+.1)}
  {const K=(a,b,col,r=.013)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A),m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,d.length(),6),mat({color:new THREE.Color(col),roughness:.8}));m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());m.position.copy(A).add(B).multiplyScalar(.5);W3.add(m)};
    K([37.5,0,-1],[37.5,2.3,-1],'#0c0c0e');K([37.5,2.3,-1],[33.5,2.36,-1.13],'#0c0c0e');K([33.5,2.36,-1.13],[30.14,2.36,-1.13],'#e07a1a');K([30.14,2.36,-1.13],[30.14,2.3,3],'#e07a1a');K([30.14,2.3,3],[30.14,0,3],'#e07a1a');
    const pu=cyl(.07,.07,.05,[37.5,2.32,-1],{color:'#f1f1ec',roughness:.3},14);pu.rotation.x=PI/2;box(.09,.05,.05,[33.5,2.36,-1.13],{color:'#f1f1ec'},false);box(.14,.06,.06,[33.5,2.36,-1.13],{color:'#1a1a1c'},false).scale.set(.5,1.05,1.05);
    box(.02,.5,.3,[30.02,.25,3],{color:'#e9e6dc',roughness:1},false)}
  for(const[tx,tz,ts]of[[40.5,-6.5,1],[40.8,4.6,.8],[31.2,-6.8,.9],[36,5.2,.7]]){box(1*ts,.6*ts,.6*ts,[tx,.3*ts,tz],{color:'#4a3a2a',roughness:.9});obst(tx-.5*ts,tx+.5*ts,tz-.3*ts,tz+.3*ts)}
  L('att',pl(0x8fa8ff,1.1,14,[36,2.2,1]));L('att',pl(0xffc98a,.8,8,[31.5,2,4.5]));L('att',pl(0x9fb0ff,.7,9,[39,2.2,-4]));
  /* ===== cave ===== */
  const cs={c:'#4a4640',bh:.36};
  room(-40,-32,-4,4,2.6,{N(x,w,h){stoneBase(x,w,h,Object.assign({s:41},cs));for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.fillStyle='#1a1410';x.fillRect(4.2+i*.42,h-1.9+j*.42,.38,.38);x.fillStyle='#2a3a2a';x.beginPath();x.arc(4.39+i*.42,h-1.71+j*.42,.11,0,TAU);x.fill()}corners(x,w,h,.7)},
    E(x,w,h){stoneBase(x,w,h,Object.assign({s:43},cs));corners(x,w,h,.7)},W(x,w,h){stoneBase(x,w,h,Object.assign({s:45},cs));corners(x,w,h,.7)},
    S(x,w,h){stoneBase(x,w,h,Object.assign({s:47},cs));door(x,.6,h-2,1,2,{wood:'#2a1c12',sign:'ESCALIER'});corners(x,w,h,.7)},
    floor(x,w,h){x.fillStyle='#2a2622';x.fillRect(0,0,w,h);srand(2);for(let i=0;i<2500;i++){x.fillStyle=`rgba(${rnd()<.5?0:120},${rnd()<.5?0:110},${rnd()<.5?0:100},.08)`;x.fillRect(rnd()*w,rnd()*h,.06,.06)}},
    ceil(x,w,h){stoneBase(x,w,h,Object.assign({s:49},cs))},fo:{roughness:.95}});
  walk(-40,-32,-4,4);
  {const g=new THREE.Group(),wm=mat({map:texFrom(woodCanvas('#8a6a45',3))}),cm=mat({color:new THREE.Color('#0c0c0e'),roughness:.85});for(const s of[-1,1]){const f=new THREE.Mesh(new THREE.CylinderGeometry(.6,.6,.06,24),wm);f.position.y=s*.33;f.castShadow=true;g.add(f)}
    const d=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,.6,20),cm);g.add(d);g.rotation.x=PI/2;g.rotation.z=.3;g.position.set(-38,.6,-2.6);W3.add(g);obst(-38.7,-37.3,-3.1,-2.1);
    const{c,x}=mk(.3,.2,400);x.fillStyle='#f1f1ec';x.fillRect(0,0,.3,.2);T(x,'CÂBLE ÉLECTRIQUE',.15,.045,.026,{c:'#222',w:700,f:'Arial,sans-serif'});T(x,'souple · cuivre 2,5 mm²',.15,.09,.022,{c:'#222',f:'Arial,sans-serif'});T(x,'gaine textile noire · 50 m',.15,.13,.022,{c:'#222',f:'Arial,sans-serif'});const lb=new THREE.Mesh(new THREE.PlaneGeometry(.3,.2),mat({map:texFrom(c)}));lb.position.set(-37.9,.75,-2.2);lb.rotation.y=.3;W3.add(lb)}
  {const{c,x}=mk(.7,.9,200);x.fillStyle='#8a8a84';x.fillRect(0,0,.7,.9);x.fillStyle='#55554f';x.fillRect(.04,.04,.62,.82);for(let i=0;i<4;i++)for(let j=0;j<2;j++){x.fillStyle='#e9e6dc';x.beginPath();x.arc(.14+i*.14,.2+j*.2,.045,0,TAU);x.fill()}x.fillStyle='#f1f1ec';x.fillRect(.12,.58,.2,.22);x.fillStyle='#222';x.fillRect(.19,.62,.06,.1);x.fillStyle='#f5e27a';x.fillRect(.36,.62,.24,.1);T(x,'LABO',.48,.67,.06,{c:'#222',w:700,f:'Comic Sans MS,cursive'});
    box(.12,.9,.7,[-32.07,1.5,-1],{map:texFrom(c)},false)}
  for(const[bx,bz]of[[-39.3,2.5],[-39.2,1.4]]){const b=cyl(.38,.38,1,[bx,.5,bz],{map:texFrom(woodCanvas('#5a3a22',6))},14);obst(bx-.38,bx+.38,bz-.38,bz+.38)}
  L('cav',pl(0xffc98a,1.1,9,[-36,2.1,0]));{const b=new THREE.Mesh(new THREE.SphereGeometry(.06,10,8),new THREE.MeshBasicMaterial({color:0xffe9c0}));b.position.set(-36,2.25,0);W3.add(b)}
  /* ===== personnages ===== */
  for(const[id,h]of[['igor',1.58],['atan',1.76],['paul',1.8],['kevin',1.74]]){const c=buildChar(LOOK[id],h);c.visible=false;W3.add(c);CH[id]=c;CHARS.push(c);c.userData.id=id}
  CH.igor.userData.head.position.z=.05;CH.igor.rotation.x=0;
  {const cam=new THREE.Mesh(new THREE.BoxGeometry(.16,.2,.42),mat({color:new THREE.Color('#1a1a1c'),roughness:.5}));cam.position.set(.22,1.52,.08);CH.kevin.add(cam);const ln=new THREE.Mesh(new THREE.CylinderGeometry(.06,.07,.14,12),mat({color:new THREE.Color('#0c0c0e'),metalness:.5,roughness:.3}));ln.rotation.x=PI/2;ln.position.set(.22,1.52,.35);CH.kevin.add(ln)}
  flushInstanced();
  /* ===== points d'intérêt ===== */
  const H=(id,k,l,p,z,o)=>hsList.push(Object.assign({id,k,l,p,z,reach:2.8},o));
  const ext=()=>ph()==='ext';
  H('interphone','act','Utiliser l’interphone',[1.92,1.42,16.36],'rue',{reach:3,when:()=>ext()&&!S.f.gate&&!S.f.interDone});
  H('serrure','act','Crocheter la serrure du portail',[0,1.2,16.05],'rue',{reach:3,when:()=>ext()&&!S.f.gate});
  H('mur','act','Escalader le mur',[6.5,2.6,16.05],'rue',{reach:4,when:()=>ext()&&!S.f.gate&&!S.f.dedans});
  H('voiture','act','Attendre près de la voiture',[-6,1.3,17.9],'rue',{reach:3.6,when:()=>ext()&&!S.f.invite});
  H('explorer','look','Explorer le jardin',[-4.6,1,10.6],'jardin',{reach:4,when:()=>ext()&&!S.f.invite});
  H('vitrail','look','Regarder par le vitrail cassé',[9.1,2.2,6.06],'jardin',{reach:3.6,when:ext});
  H('porte','act','Aller à la porte du manoir',[0,1.4,6.06],'jardin',{reach:3.4,when:ext});
  H('horloge','look','Regarder l’horloge',[0,1.85,-3.5],'hall',{reach:4});
  H('cave','act','Porte de la cave',[-1.95,1.3,-3.94],'hall',{reach:3});H('combles','act','Escalier des combles',[1.95,1.3,-3.94],'hall',{reach:3});
  H('papiers','act','Fouiller les papiers du secrétaire',[-8.6,.9,3.45],'bureau',{reach:2.6,when:()=>!has('factures')&&(S.f.papiersRate||0)<2});
  H('tiroirs','look','Fouiller les tiroirs',[-7.75,.45,3.14],'bureau',{reach:2.6});
  H('portrait','look','Observer le tableau',wp(BUR,'N',4,2.3),'bureau',{reach:4.2});H('biblio','look','Regarder les livres',[-10.6,1.5,-.4],'bureau',{reach:3});
  H('cartons','look','Examiner les cartons scellés',[-4.05,.8,-3.3],'bureau',{reach:2.8});
  H('the','look','Boire le thé et attendre',[-7,.6,-1.7],'bureau',{reach:2.6,when:()=>ph()==='bureau'&&!!S.f.igorBack});
  H('igor','talk','Parler à Igor',[0,1.4,0],'*',{reach:3.2,npc:'igor'});H('atan','talk','Parler au Pr. Atan',[0,1.55,0],'*',{reach:3.4,npc:'atan'});H('paul','talk','Parler à Paul Newsman',[0,1.6,0],'*',{reach:3.2,npc:'paul'});
  H('pile','act','Manipuler la pile patate',[5,1.05,-7.5],'labo',{reach:2.8});H('etabli','look','Examiner l’établi',[7.3,1.15,-7.5],'labo',{reach:2.8});
  H('machine','act','Faire une expérience sur la machine',[MX,1.1,MZ],'labo',{reach:4.2,when:()=>ph()==='course'});
  H('inter','look','Examiner l’interrupteur',[3.06,1.4,3],'labo',{reach:2.6,when:()=>!!S.f.devoile});
  H('interOff','act','Couper l’interrupteur',[3.06,1.15,3],'labo',{reach:2.4,when:()=>ph()==='course'&&!has('interrupteur')});
  H('caisse','look','Examiner la caisse',[13.9,.8,3.6],'labo',{reach:2.8,when:()=>!!S.f.devoile});
  H('attache','look','Examiner l’attache du câble',[37.5,1.3,-1],'combles',{reach:3});H('jonction','look','Examiner le raccord',[33.5,2.3,-1.13],'combles',{reach:3});H('descente','look','Suivre le câble jusqu’au mur',[30.2,1,3],'combles',{reach:3});
  H('retourA','act','Redescendre dans le hall',[40.9,1.3,5.94],'combles',{reach:3});
  H('bobine','look','Examiner la bobine',[-38,.8,-2.4],'cave',{reach:3});H('tableau','act','Examiner le tableau électrique',[-32.14,1.5,-1],'cave',{reach:3,when:()=>!has('coupure')});
  H('retourC','act','Remonter dans le hall',[-38.9,1.3,3.94],'cave',{reach:3});
  const sc=document.createElement('canvas');sc.width=sc.height=64;{const x=sc.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,30);g.addColorStop(0,'rgba(255,225,160,1)');g.addColorStop(.25,'rgba(255,207,122,.75)');g.addColorStop(1,'rgba(255,207,122,0)');x.fillStyle=g;x.fillRect(0,0,64,64)}
  const stx=new THREE.CanvasTexture(sc);for(const h of hsList){h.v=new THREE.Vector3(...h.p);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:stx,transparent:true,depthWrite:false,fog:false}));s.position.copy(h.v);s.scale.setScalar(.14);W3.add(s);h.sp=s}
}
