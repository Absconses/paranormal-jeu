/* ---------- décor réaliste : matériaux PBR Poly Haven (CC0), objets modélisés, pub The Kelpie ---------- */
const PMC={};let ENV=null;
function envMap(){if(ENV!==null)return ENV;try{const es=new THREE.Scene(),c=document.createElement('canvas');c.width=64;c.height=256;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,256);
  g.addColorStop(0,'#2a2018');g.addColorStop(.45,'#8a6440');g.addColorStop(.55,'#3a2a1c');g.addColorStop(1,'#120c08');x.fillStyle=g;x.fillRect(0,0,64,256);
  const bg=new THREE.Mesh(new THREE.SphereGeometry(20,24,12),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),side:THREE.BackSide}));es.add(bg);
  for(const[px,py,pz,s]of[[6,8,2,3],[-7,7,-3,2.5],[2,9,-6,2],[-3,6,8,2]]){const m=new THREE.Mesh(new THREE.SphereGeometry(s,12,8),new THREE.MeshBasicMaterial({color:0xffd9a0}));m.position.set(px,py,pz);es.add(m)}
  const pm=new THREE.PMREMGenerator(renderer);ENV=pm.fromScene(es,.02).texture;pm.dispose()}catch(e){ENV=undefined}return ENV}
function pbr(n,o={}){const key=n+'|'+JSON.stringify(o);if(PMC[key])return PMC[key];
  const t=s=>{const im=TX[n+'_'+s];if(!HASTX||!im)return null;const x=new THREE.Texture(im);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=ANISO;if(s==='d')x.encoding=THREE.sRGBEncoding;x.needsUpdate=true;return x};
  const p={map:t('d'),roughnessMap:t('r'),roughness:o.rough??1,metalness:0,color:new THREE.Color(o.tint||'#ffffff')};
  if(NRM){p.normalMap=t('n');if(p.normalMap)p.normalScale=new THREE.Vector2(o.ns||1,-(o.ns||1))}
  if(!p.map){p.color=new THREE.Color(o.fb||'#5a4030');p.roughness=.8}
  if(o.env){const e=envMap();if(e){p.envMap=e;p.envMapIntensity=o.env}}
  return PMC[key]=new THREE.MeshStandardMaterial(p)}
/* UV en mètres, projection par face : les textures se raccordent d'un bloc à l'autre */
function wuv(g,tile,off){const p=g.attributes.position,n=g.attributes.normal,uv=g.attributes.uv;
  for(let i=0;i<p.count;i++){const ax=Math.abs(n.getX(i)),ay=Math.abs(n.getY(i)),az=Math.abs(n.getZ(i)),X=p.getX(i)+off[0],Y=p.getY(i)+off[1],Z=p.getZ(i)+off[2];
    let u,v;if(ax>=ay&&ax>=az){u=Z*Math.sign(n.getX(i)||1)*-1;v=Y}else if(ay>=az){u=X;v=Z}else{u=X*Math.sign(n.getZ(i)||1);v=Y}uv.setXY(i,u/tile,v/tile)}uv.needsUpdate=true;return g}
function pbox(w,h,d,p,m,tile=1,o={}){const me=new THREE.Mesh(wuv(new THREE.BoxGeometry(w,h,d),tile,p),m);me.position.set(...p);me.castShadow=o.cast!==false;me.receiveShadow=true;(o.parent||W3).add(me);return me}
function lathe(pts,seg=18){return new THREE.LatheGeometry(pts.map(q=>new THREE.Vector2(q[0],q[1])),seg)}
function metal(c,r=.3,env=1){const o={color:new THREE.Color(c),metalness:1,roughness:r},e=envMap();if(e){o.envMap=e;o.envMapIntensity=env}return new THREE.MeshStandardMaterial(o)}
function glassM(o={}){const p={color:new THREE.Color(o.c||'#ffffff'),roughness:o.r??.08,metalness:.1,transparent:true,opacity:o.op??.55,depthWrite:false},e=envMap();if(e){p.envMap=e;p.envMapIntensity=o.env??1.4}return new THREE.MeshStandardMaterial(p)}
function instAdd(geo,m,list,shadow=false){if(!list.length)return null;const im=new THREE.InstancedMesh(geo,m,list.length),o=new THREE.Object3D();
  list.forEach((q,i)=>{o.position.set(q.x,q.y,q.z);o.rotation.set(q.rx||0,q.ry||0,q.rz||0);o.scale.set(q.sx||1,q.sy||1,q.sz||1);o.updateMatrix();im.setMatrixAt(i,o.matrix);if(q.c)im.setColorAt(i,new THREE.Color(q.c))});
  im.castShadow=shadow;im.receiveShadow=true;W3.add(im);return im}
/* bouteilles : profils tournés + étiquettes, en instances */
const BOT={whisky:[[0,0],[.038,0],[.04,.006],[.04,.19],[.036,.214],[.017,.238],[.015,.285],[.017,.29],[.017,.302],[0,.302]],
  wine:[[0,0],[.036,0],[.037,.006],[.037,.2],[.03,.244],[.015,.27],[.014,.318],[.016,.322],[.016,.33],[0,.33]],
  gin:[[0,0],[.046,0],[.047,.006],[.047,.155],[.04,.178],[.018,.2],[.016,.238],[.019,.243],[0,.245]]};
const BOTH={whisky:[.06,.15,.04],wine:[.05,.13,.037],gin:[.04,.11,.047]};
function bottleRow(list){const by={whisky:[],wine:[],gin:[]},lab={whisky:[],wine:[],gin:[]},cap=[];
  for(const b of list){by[b.t].push(b);const[l0,l1,r]=BOTH[b.t];lab[b.t].push({x:b.x,y:b.y+l0+(l1-l0)/2,z:b.z,ry:b.ry||0,c:b.lc});const top=BOT[b.t][BOT[b.t].length-1][1];cap.push({x:b.x,y:b.y+top-.012,z:b.z,c:b.cc||'#2a1a10'})}
  const gm=glassM({op:.93,r:.05,env:.3});
  for(const k in by){instAdd(lathe(BOT[k],14),gm,by[k].map(b=>Object.assign({},b,{c:b.c})));const[l0,l1,r]=BOTH[k];
    instAdd(new THREE.CylinderGeometry(r+.0015,r+.0015,l1-l0,12,1,true,-1.1,2.2),new THREE.MeshStandardMaterial({roughness:.7,side:THREE.DoubleSide}),lab[k])}
  instAdd(new THREE.CylinderGeometry(.018,.018,.026,10),metal('#ffffff',.4,.8),cap)}
const GLASS=[[0,0],[.031,0],[.032,.008],[.04,.125],[.043,.14],[.042,.152],[.04,.152],[.041,.14],[.038,.125],[.03,.01],[0,.01]];
function pints(list){const g=lathe(GLASS,16),full=list.filter(p=>p.beer);instAdd(g,glassM({op:.32,r:.04}),list.map(p=>({x:p.x,y:p.y,z:p.z,rx:p.up?PI:0})));
  instAdd(lathe([[0,.01],[.029,.01],[.037,.12],[0,.12]],14),new THREE.MeshStandardMaterial({roughness:.15,metalness:0,transparent:true,opacity:.92}),full.map(p=>({x:p.x,y:p.y,z:p.z,c:p.beer})));
  instAdd(new THREE.CylinderGeometry(.039,.037,.018,14),new THREE.MeshStandardMaterial({color:new THREE.Color('#efe3c8'),roughness:.9}),full.map(p=>({x:p.x,y:p.y+.128,z:p.z})))}
/* rideaux plissés en tartan */
function tartanCanvas(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#7a1a1e';x.fillRect(0,0,256,256);
  const band=(p,w,col,a)=>{x.globalAlpha=a;x.fillStyle=col;x.fillRect(p,0,w,256);x.fillRect(0,p,256,w)};
  for(const o of[0,128]){band(o+10,34,'#123a26',.75);band(o+52,14,'#0e1a3a',.8);band(o+74,4,'#e0c060',.7);band(o+96,20,'#123a26',.6);band(o+120,3,'#f0ece0',.5)}
  x.globalAlpha=.12;for(let i=0;i<256;i+=2){x.fillStyle=i%4?'#000':'#fff';x.fillRect(0,i,256,1)}x.globalAlpha=1;const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;t.anisotropy=ANISO;return t}
let TARTAN=null;
function curtain(w,h,p,ry,folds=6){if(!TARTAN)TARTAN=tartanCanvas();const g=new THREE.PlaneGeometry(w,h,folds*6,1),a=g.attributes.position;
  for(let i=0;i<a.count;i++){const u=(a.getX(i)/w+.5);a.setZ(i,Math.sin(u*folds*TAU)*.035)}g.computeVertexNormals();
  const t=TARTAN.clone();t.needsUpdate=true;t.repeat.set(w/.55,h/.55);const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:t,roughness:.95,side:THREE.DoubleSide}));m.position.set(...p);m.rotation.y=ry;m.castShadow=true;m.receiveShadow=true;W3.add(m);return m}
function nightCanvas(w,h,s){const{c,x}=mk(w,h,120);const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0b1428');g.addColorStop(.55,'#24365a');g.addColorStop(.62,'#3a4a6a');g.addColorStop(1,'#0e1626');x.fillStyle=g;x.fillRect(0,0,w,h);
  srand(s);x.fillStyle='#0a0f1c';x.beginPath();x.moveTo(0,h*.62);for(let i=0;i<=8;i++)x.lineTo(i*w/8,h*(.42+rnd()*.16));x.lineTo(w,h*.62);x.fill();
  x.fillStyle='rgba(150,170,210,.18)';for(let i=0;i<14;i++)x.fillRect(rnd()*w,h*(.66+rnd()*.3),.05+rnd()*.2,.008);
  for(let i=0;i<3;i++){x.fillStyle='rgba(255,200,120,.9)';x.fillRect(rnd()*w,h*(.5+rnd()*.08),.02,.02)}return c}
/* fenêtre à guillotine en retrait, vue de l'intérieur (mur Est ou Ouest) */
function sashWindow(side,u0,u1,v0,v1,s){const wx=side==='E'?6:-6,dir=side==='E'?-1:1,wm=pbr('panel',{tint:'#e8e0d0',rough:.8}),zc=(u0+u1)/2,W=u1-u0,H=v1-v0;
  const gl=new THREE.Mesh(new THREE.PlaneGeometry(W,H),new THREE.MeshBasicMaterial({map:texFrom(nightCanvas(W,H,s)),toneMapped:false,color:0x9aa6bb}));gl.position.set(wx+dir*.01,(v0+v1)/2,zc);gl.rotation.y=dir*PI/2;W3.add(gl);
  const fr=pbr('bartop',{tint:'#efe6d6',rough:.7});
  for(const z of[u0+.03,u1-.03])pbox(.08,H,.06,[wx+dir*.06,(v0+v1)/2,z],fr,.5,{cast:false});
  for(const y of[v0+.03,(v0+v1)/2,v1-.03])pbox(.08,.05,W,[wx+dir*.06,y,zc],fr,.5,{cast:false});
  pbox(.05,H,.03,[wx+dir*.06,(v0+v1)/2,zc],fr,.5,{cast:false});
  pbox(.3,.05,W+.24,[wx+dir*.15,v0-.02,zc],pbr('bartop',{tint:'#8a6a50'}),.6);
  /* embrasure */
  const st=pbr('stucco',{tint:'#d8cdb8'});for(const z of[u0-.05,u1+.05])pbox(.2,H+.1,.1,[wx+dir*.1,(v0+v1)/2,z],st,1,{cast:false});pbox(.2,.1,W+.2,[wx+dir*.1,v1+.05,zc],st,1,{cast:false});
  curtain(.62,v1-v0+.75,[wx+dir*.24,(v0+v1)/2+.2,u0-.22],dir*PI/2,5);curtain(.62,v1-v0+.75,[wx+dir*.24,(v0+v1)/2+.2,u1+.22],dir*PI/2,5);
  cyl(.015,.015,W+1.2,[wx+dir*.27,v1+.58,zc],{color:'#6a4a2a'},8).rotation.x=PI/2}
/* murs : lambris sombre en bas, pierre d'Écosse en haut */
const DADO=1.05;
function wallR(side,u0,u1,v0,v1,o={}){const t=.04,X0=-6,X1=6,Z0=-5,Z1=5,w=u1-u0,cu=(u0+u1)/2;
  const at=(v,h,dep,m,tile)=>{const p=side==='N'?[cu,v+h/2,Z0+dep/2]:side==='S'?[cu,v+h/2,Z1-dep/2]:side==='W'?[X0+dep/2,v+h/2,cu]:[X1-dep/2,v+h/2,cu];
    const b=side==='N'||side==='S'?[w,h,dep]:[dep,h,w];return pbox(b[0],b[1],b[2],p,m,tile,{cast:false})};
  const stone=pbr('stone',{tint:o.tint||'#8a7e70',ns:1.2}),pan=pbr('panel',{tint:'#8a6a52'}),rail=pbr('bartop',{tint:'#7a5a40'});
  const a=Math.max(v0,0),b=Math.min(v1,DADO);if(b>a)at(a,b-a,t,pan,1.05);
  const c=Math.max(v0,DADO),d=v1;if(d>c)at(c,d-c,t,stone,1.8);
  if(v0<=DADO&&v1>=DADO+.06)at(DADO-.01,.07,t+.05,rail,.6);if(v0<=0)at(0,.14,t+.03,pbr('bartop',{tint:'#3a2618'}),.6)}
function pubWalls(){
  wallR('N',-6,6,0,3.2);
  wallR('S',-6,3.9,0,3.2);wallR('S',5.1,6,0,3.2);wallR('S',3.9,5.1,2.3,3.2);
  for(const[a,b]of[[-5,-2.8],[-1.4,1.4],[2.8,5]])wallR('E',a,b,0,3.2);for(const[a,b]of[[-2.8,-1.4],[1.4,2.8]]){wallR('E',a,b,0,1.2);wallR('E',a,b,2.5,3.2)}
  wallR('W',-5,-2.1,0,3.2);wallR('W',-.3,5,0,3.2);
  sashWindow('E',-2.8,-1.4,1.2,2.5,3);sashWindow('E',1.4,2.8,1.2,2.5,8);
  /* porte de sortie */
  const dm=pbr('panel',{tint:'#5a6a4a'}),cs=pbr('bartop',{tint:'#4a3020'});
  pbox(1.2,2.3,.05,[4.5,1.15,5.02],dm,.9);for(const x of[3.86,5.14])pbox(.1,2.4,.2,[x,1.2,4.92],cs,.6);pbox(1.38,.12,.2,[4.5,2.36,4.92],cs,.6);
  const kn=metal('#c9a050',.35);{const k=cyl(.03,.03,.06,[4.0,1.05,4.96],{},10);k.material=kn;k.rotation.x=PI/2}
  cvPlane(.42,.15,400,(x,w,h)=>{x.fillStyle='#1f7a3a';x.fillRect(0,0,w,h);T(x,'SORTIE',w/2,h/2+.005,.09,{c:'#fff',w:700,f:'Arial,sans-serif'})},[4.5,2.55,4.93],PI,true);
}
/* cheminée en pierre, feu animé */
let FIREL=null;
function fireplace(){const z0=-2.1,z1=-.3,zc=(z0+z1)/2,X=-6,dp=.5,st=pbr('stone',{tint:'#a89a88',ns:1.3}),dk=pbr('stone',{tint:'#2c2622'});
  pbox(dp,1.05,.36,[X+dp/2,.525,z0+.18],st,1.6);pbox(dp,1.05,.36,[X+dp/2,.525,z1-.18],st,1.6);pbox(dp,2.15,z1-z0,[X+dp/2,1.05+1.075,zc],st,2.4);
  pbox(.1,1.05,z1-z0-.72,[X+.05,.525,zc],dk,1);for(const z of[z0+.38,z1-.38])pbox(.42,1.05,.04,[X+.25,.525,z],dk,1,{cast:false});
  pbox(.42,.09,z1-z0+.34,[X+dp+.14,1.09,zc],pbr('bartop',{tint:'#6a4630',env:.3}),.8);
  pbox(.55,.05,z1-z0+.3,[X+dp+.27,.025,zc],pbr('stone',{tint:'#8a8076'}),1.2);
  const bark=pbr('bartop',{tint:'#3a2416'});for(const[dz,dy,r]of[[-.1,.12,.2],[.1,.12,-.15],[0,.22,.05]]){const l=cyl(.055,.06,.55,[X+.32,dy,zc+dz],{color:'#3a2618',roughness:1},10);l.material=bark;l.rotation.x=PI/2;l.rotation.y=r}
  const gr=metal('#202020',.6,.2);for(let i=0;i<5;i++)cyl(.008,.008,.35,[X+.45,.06,zc-.28+i*.14],{},6).material=gr;
  const fc=document.createElement('canvas');fc.width=64;fc.height=128;{const x=fc.getContext('2d'),g=x.createRadialGradient(32,110,4,32,80,60);g.addColorStop(0,'rgba(255,240,180,1)');g.addColorStop(.25,'rgba(255,170,60,.9)');g.addColorStop(.6,'rgba(220,70,10,.45)');g.addColorStop(1,'rgba(120,20,0,0)');x.fillStyle=g;x.beginPath();x.moveTo(32,0);x.quadraticCurveTo(64,80,50,128);x.lineTo(14,128);x.quadraticCurveTo(0,80,32,0);x.fill()}
  const ft=new THREE.CanvasTexture(fc),fm=new THREE.MeshBasicMaterial({map:ft,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}),fl=[];
  for(let i=0;i<4;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.3,.5),fm);m.position.set(X+.3+(i%2)*.06,.38,zc-.15+i*.1);m.rotation.y=PI/2+(i-1.5)*.4;W3.add(m);fl.push(m)}
  const emb=new THREE.Mesh(new THREE.PlaneGeometry(.4,.7),new THREE.MeshBasicMaterial({color:0xff5010,transparent:true,opacity:.55,toneMapped:false,blending:THREE.AdditiveBlending,depthWrite:false}));emb.rotation.x=-PI/2;emb.position.set(X+.3,.035,zc);W3.add(emb);
  FIREL=L('int',pl(0xff8a3a,1.3,7,[X+.75,.55,zc]));const t0=performance.now();
  fl[0].onBeforeRender=()=>{const t=(performance.now()-t0)/1000;fl.forEach((m,i)=>{m.scale.y=.85+.25*Math.sin(t*(7+i*1.7)+i)*Math.sin(t*3.1+i*2);m.scale.x=.9+.12*Math.sin(t*5+i)});
    if(FIREL.intensity>0)FIREL.intensity=1.1+.25*Math.sin(t*9)*Math.sin(t*4.3)+.1*Math.sin(t*23)};
  obst(X,X+dp+.55,z0,z1)}
/* comptoir, tireuses, arrière-bar */
function pubBar(){const pan=pbr('panel',{tint:'#9a7458'}),top=pbr('bartop',{tint:'#8a5a3a',rough:.75,env:.5}),dk=pbr('bartop',{tint:'#2a1a10'}),brass=metal('#c9a060',.28,1.2),chrome=metal('#e8e8ea',.12,1.3);
  pbox(5,.92,.52,[-1.5,.5,-3.3],pan,.9);pbox(4.94,.1,.46,[-1.5,.05,-3.32],dk,.6);pbox(5.2,.07,.78,[-1.5,.995,-3.28],top,.8);
  {const b=cyl(.035,.035,5.2,[-1.5,.995,-2.89],{},12);b.material=top;b.rotation.z=PI/2}
  {const r=cyl(.022,.022,4.9,[-1.5,.2,-2.88],{},12);r.material=brass;r.rotation.z=PI/2;for(let x=-3.8;x<=.9;x+=1.17){const k=cyl(.012,.012,.14,[x,.2,-2.97],{},8);k.material=brass;k.rotation.x=PI/2}}
  obst(-4,1,-3.62,-2.86);
  /* pompes à bière */
  const clips=[['KELPIE','ALE','#1c4a2e'],['LOCH','STOUT','#1a1a1a'],['HIGHLAND','IPA','#8a3a1a']];
  clips.forEach((c,i)=>{const x=-2.95+i*.36;cyl(.035,.04,.07,[x,1.065,-3.12],{},12).material=chrome;
    const h=new THREE.Mesh(lathe([[0,0],[.012,0],[.014,.04],[.02,.12],[.022,.22],[.018,.27],[.012,.3],[.016,.31],[0,.32]],12),pbr('bartop',{tint:'#e8dcc0',rough:.5,env:.6}));h.position.set(x,1.1,-3.12);h.rotation.x=-.1;h.castShadow=true;W3.add(h);
    cvPlane(.1,.13,600,(q,w,hh)=>{q.fillStyle=c[2];q.fillRect(0,0,w,hh);q.strokeStyle='#d8b860';q.lineWidth=.006;q.strokeRect(.006,.006,w-.012,hh-.012);T(q,c[0],w/2,.045,.017,{c:'#f3e8c8',w:700,max:.09});T(q,c[1],w/2,.085,.03,{c:'#e9c46a',w:700,max:.09})},[x,1.3,-3.095],0)});
  pbox(1.1,.02,.16,[-2.6,1.04,-3.16],metal('#4a4a4c',.35,.4),1);
  /* arrière-bar */
  pbox(5.4,.95,.48,[-1.5,.475,-4.7],pan,.9);pbox(5.5,.05,.52,[-1.5,.975,-4.7],top,.8);
  const mir=new THREE.Mesh(new THREE.PlaneGeometry(5.2,1.55),metal('#1e1812',.1,.5));mir.position.set(-1.5,1.78,-4.93);W3.add(mir);
  for(const x of[-4.15,-2.35,-.65,1.15])pbox(.14,1.75,.14,[x,1.875,-4.86],pan,.9);
  for(const y of[1.42,1.9,2.36])pbox(5.3,.035,.3,[-1.5,y,-4.8],top,.8,{cast:false});
  pbox(5.6,.16,.36,[-1.5,2.83,-4.82],top,.8);pbox(5.7,.05,.42,[-1.5,2.93,-4.79],dk,.8);
  cvPlane(3.6,.13,300,(x,w,h)=>{x.fillStyle='#163322';x.fillRect(0,0,w,h);T(x,'THE KELPIE  ·  FREE HOUSE  ·  1887',w/2,h/2+.005,.085,{c:'#e2c272',w:700,max:3.5})},[-1.5,2.83,-4.635],0);
  /* bouteilles sur les étagères */
  srand(21);const B=[],types=['whisky','whisky','whisky','wine','gin'],gc={whisky:['#5a2a06','#4a1e04','#6e3a0c','#3a1804'],wine:['#081408','#101806','#140604'],gin:['#3a5a68','#2e4a58','#2a4a3e']},lc=['#c8b896','#1a2a3a','#b8a070','#2a1a1a','#a89878','#2a4a2a','#d8d0c0','#6a1a14'];
  for(const y of[.995,1.437,1.917])for(let x=-4.05;x<1.05;){const t=types[(rnd()*types.length)|0];if(rnd()<.08){x+=.12;continue}if(Math.abs(x+2.35)<.12||Math.abs(x+.65)<.12){x+=.1;continue}
    if(y<1){if(x>-3.2&&x<-1.6){x+=.3;continue}}B.push({t,x,y,z:-4.8+(rnd()-.5)*.05,ry:rnd()*.6-.3,c:gc[t][(rnd()*gc[t].length)|0],lc:lc[(rnd()*lc.length)|0],cc:rnd()<.5?'#2a1a10':'#b08040'});x+=BOTH[t][2]*2+.018+rnd()*.03}
  bottleRow(B);
  const P=[];for(let x=-3.15;x<-1.7;x+=.1)for(const z of[-4.62,-4.75])P.push({x,y:1.0,z,up:1});
  for(const[x,b]of[[-3.55,'#b8641e'],[-.1,'#1a0f08'],[.35,'#c88a2a'],[-1.2,'#b8641e']])P.push({x,y:1.03,z:-3.2+(x%2)*.05,beer:b});
  P.push({x:.75,y:.775,z:-.15,beer:'#1a0f08'},{x:3.7,y:.775,z:1.15,beer:'#c88a2a'},{x:3.15,y:.775,z:1.65,beer:'#b8641e'});pints(P);
  for(const[x,z]of[[-3.55,-3.2],[-.1,-3.15],[.35,-3.2],[-1.2,-3.18]])box(.1,.005,.1,[x,1.031,z],{color:'#e8dcc0'},false)}
function buildPub(){
  if(MODELS.painted_wooden_chair_02&&!MODELS.painted_wooden_chair_02._t){MODELS.painted_wooden_chair_02._t=1;MODELS.painted_wooden_chair_02.scene.traverse(m=>{if(m.isMesh){m.material=m.material.clone();m.material.color.set('#5a3e2a')}})}
  pubWalls();fireplace();pubBar();
  const beam=pbr('bartop',{tint:'#4a3020'});for(let z=-4;z<5;z+=2)pbox(12,.22,.2,[0,3.09,z],beam,1,{cast:false});
  /* tabourets, tables, chaises */
  for(const x of[-3.5,-2.6,-.35,.55])place('bar_chair_round_01',x,0,-2.55,(x*1.7)%1,{s:1});
  for(const[tx,tz]of[[-3.3,3.4],[3.4,1.4],[.6,-.4]]){place('round_wooden_table_01',tx,0,tz,0,{s:.76});obst(tx-.5,tx+.5,tz-.5,tz+.5);
    for(const a of(tz>3?[PI*.5,PI,PI*1.5]:[0,2.1,4.2])){const cx=tx+Math.sin(a)*.82,cz=tz+Math.cos(a)*.82;if(!place('painted_wooden_chair_02',cx,0,cz,a+PI))chair(cx,cz,a+PI);obst(cx-.22,cx+.22,cz-.22,cz+.22)}}
  /* banquette en cuir le long du mur sud */
  {const lt=pbr('leather',{tint:'#8a4a2a',rough:.9,env:.25}),pn=pbr('panel',{tint:'#7a5a42'});pbox(4.6,.42,.55,[-3.5,.21,4.66],pn,.9);pbox(4.6,.1,.58,[-3.5,.47,4.65],lt,.8);
    const bk=pbox(4.6,.55,.12,[-3.5,.82,4.86],lt,.8);bk.rotation.x=-.12;obst(-5.8,-1.2,4.35,5)}
  /* tonneaux, mange-debout */
  place('wine_barrel_01',5.25,0,-4.35,.4,{s:1,ob:.02});place('wine_barrel_01',4.45,0,-4.45,1.2,{s:1,ob:.02});
  place('wine_barrel_01',5.25,0,-.1,.0,{s:1.05,ob:.02});place('wooden_stool_02',4.55,0,.35,.4,{s:1.25});place('wooden_stool_02',4.6,0,-.6,-.3,{s:1.25});obst(4.35,4.8,.15,.6);obst(4.4,4.8,-.8,-.4);
  /* cheminée : pendule, lanterne */
  place('mantel_clock_01',-5.37,1.135,-1.05,PI/2,{s:.9});place('wooden_lantern_01',-5.36,1.135,-1.85,.3,{s:.8});place('wooden_lantern_01',-5.36,1.135,-.55,-.4,{s:.7});
  place('vintage_oil_lamp',-3.5,.775,3.25,0,{s:.75,cast:false});
  /* tableaux */
  hang('inness_marine',-4.4,1.55,4.94,PI,.78,.6,{fy:.5,em:.4})||place('fancy_picture_frame_01',-4.4,1.55,4.94,PI,{s:1.3,cast:false});hang('homer_herring',-2.2,1.55,4.94,PI,.78,.6,{fy:.5,em:.4})||place('fancy_picture_frame_01',-2.2,1.55,4.94,PI,{s:1.3,cast:false});
  /* carte postale encadrée (indice) */
  pbox(.04,.5,.66,[-5.92,1.42,1],pbr('bartop',{tint:'#5a3a22'}),.5,{cast:false});
  cvPlane(.58,.42,500,(x,w,h)=>{x.fillStyle='#d9cfa8';x.fillRect(0,0,w,h);x.fillStyle='#4a6a7a';x.fillRect(0,h*.5,w,h*.5);x.fillStyle='#2f6a3a';x.beginPath();x.moveTo(.27,h*.72);x.quadraticCurveTo(.26,h*.32,.33,h*.22);x.lineTo(.37,h*.27);x.quadraticCurveTo(.31,h*.38,.31,h*.72);x.fill();T(x,'Glenmorran · porte de Nessie',w/2,.05,.035,{c:'#3a2a1a',max:.54})},[-5.895,1.42,1],PI/2);
  /* affiche de la conférence (indice) */
  cvPlane(.9,1.25,400,(x,w,h)=>{x.fillStyle='#f3efe2';x.fillRect(0,0,w,h);x.fillStyle='#2a6a3a';x.fillRect(0,0,w,.3);T(x,'NESSIE EST DE RETOUR !',w/2,.15,.06,{c:'#fff',w:700,max:.84});
    x.save();x.translate(w/2,.65);x.fillStyle='#2a3236';x.fillRect(-.38,-.25,.76,.4);x.fillStyle='#111';x.beginPath();x.moveTo(-.05,.12);x.quadraticCurveTo(-.06,-.1,.02,-.17);x.quadraticCurveTo(.08,-.2,.1,-.16);x.lineTo(.02,-.13);x.quadraticCurveTo(-.01,0,.02,.12);x.fill();x.restore();
    T(x,'Conférence de presse du provost',w/2,.98,.045,{c:'#222',w:700,max:.84});T(x,'avec le Dr Lenoir · ce soir 18 h',w/2,1.06,.04,{c:'#222',max:.84});T(x,'salle des fêtes',w/2,1.14,.04,{c:'#2a6a3a',w:700})},[2.95,1.62,4.925],PI);
  poster('affiche',2.95,1.62,4.92,PI,.9,1.25);
  /* télévision sur console murale */
  pbox(.9,.05,.5,[4.4,1.78,-4.73],pbr('bartop',{tint:'#4a3020'}),.6);for(const x of[4.05,4.75])pbox(.04,.3,.04,[x,1.62,-4.9],metal('#222',.5,.3),.3,{cast:false});
  const tv=place('Television_01',4.4,1.805,-4.68,0,{s:1.15});
  {const{c,x}=mk(.86,.5,500);const ph=document.createElement('canvas');ph.width=430;ph.height=250;drawPhoto(ph);x.drawImage(ph,0,0,.86,.5);x.fillStyle='#b8322a';x.fillRect(0,.4,.86,.1);T(x,'GLENMORRAN : NESSIE SERAIT DE RETOUR',.43,.45,.04,{c:'#fff',w:700,f:'Arial,sans-serif',max:.82});
    const m=new THREE.Mesh(new THREE.PlaneGeometry(.42,.3),new THREE.MeshBasicMaterial({map:texFrom(c),toneMapped:false}));m.name='tvscreen';W3.add(m);
    if(tv){const b=new THREE.Box3().setFromObject(tv);m.position.set(b.min.x+(b.max.x-b.min.x)*.4,b.min.y+(b.max.y-b.min.y)*.52,b.max.z+.004)}else m.position.set(4.4,2.1,-4.45);L('int',pl(0x9fb4c8,.35,4,[4.4,2.1,-4.0]))}
  /* suspensions laiton et verre opalin */
  const op=new THREE.MeshStandardMaterial({color:0xfff0d8,emissive:0xffb060,emissiveIntensity:.45,roughness:.4,side:THREE.DoubleSide}),br=metal('#b08850',.3,1);
  for(const[lx,lz]of[[-2.6,0.4],[2.6,0.6],[-1.5,-3]]){cyl(.006,.006,.75,[lx,2.82,lz],{},5).material=br;cyl(.04,.05,.06,[lx,2.45,lz],{},12).material=br;
    const s=new THREE.Mesh(lathe([[.03,0],[.06,-.03],[.15,-.12],[.2,-.2],[.205,-.215]],20),op);s.position.set(lx,2.45,lz);W3.add(s);L('int',pl(0xffc07a,.75,7,[lx,2.1,lz]))}
  L('int',spotDown(0xffc98a,.9,[-1.5,3,-3],1.1));
}
/* ===================== rive du loch : conifères, barques, réverbères, rochers, collines ===================== */
const TREES=[];
function branchCanvas(seed){const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d');srand(seed);const G=['#1b3320','#24402a','#163019','#2e4c2e','#1f3a24','#355434'];
  const needles=(x0,y0,x1,y1,len,n)=>{for(let i=0;i<n;i++){const t=i/n,px=x0+(x1-x0)*t,py=y0+(y1-y0)*t,a=Math.atan2(y1-y0,x1-x0),l=len*(1-t*.5)*(.7+rnd()*.5);x.strokeStyle=G[(rnd()*G.length)|0];x.lineWidth=1.4;
    for(const s of[-1,1]){const b=a+s*(.9+rnd()*.5);x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(b)*l,py+Math.sin(b)*l);x.stroke()}}};
  x.strokeStyle='#3a2a1c';x.lineWidth=4;x.beginPath();x.moveTo(0,64);x.quadraticCurveTo(130,58,250,66);x.stroke();
  for(let px=14;px<235;px+=13+rnd()*6){const k=1-px/260;for(const s of[-1,1]){const L=(26+rnd()*22)*k+8,a=s*(.5+rnd()*.35),ex=px+Math.cos(a)*L*1.1,ey=64+Math.sin(a)*L;x.strokeStyle='#3a2a1c';x.lineWidth=1.6;x.beginPath();x.moveTo(px,64);x.lineTo(ex,ey);x.stroke();needles(px,64,ex,ey,9,16)}}
  needles(0,64,250,66,11,70);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=ANISO;return t}
function spruce(x,z,s=1){TREES.push([x,z,s]);obst(x-.3,x+.3,z-.3,z+.3)}
function flushTrees(){if(!TREES.length)return;srand(77);const cards=[],trunks=[],tips=[],o=new THREE.Object3D();o.rotation.order='YZX';
  for(const[x,z,s]of TREES){const H=(7.5+rnd()*2.5)*s,R=2.1*s;trunks.push({x,y:H*.45,z,sx:s,sy:H*.9,sz:s});tips.push({x,y:H-.1*s,z,sx:s*.7,sy:s*1.2,sz:s*.7,c:'#4a6a4a'});
    for(let y=1.4*s;y<H;y+=.28*s){const f=(y-1.4*s)/(H-1.4*s),L=Math.max(.35*s,R*Math.pow(1-f,.85)*(.85+rnd()*.3)),n=f>.8?4:7,a0=rnd()*TAU;
      for(let i=0;i<n;i++){const v=.55+rnd()*.45;cards.push({x,y,z,ry:a0+i*TAU/n+rnd()*.3,rz:-.25-rnd()*.35-f*.2,rx:(rnd()-.5)*1.2,sx:L,sy:L*.55,sz:1,c:new THREE.Color(v,v*1.02,v)})}}}
  const cg=new THREE.PlaneGeometry(1,1);cg.translate(.5,0,0);
  const cm=new THREE.MeshStandardMaterial({map:branchCanvas(5),alphaTest:.45,side:THREE.DoubleSide,roughness:.95});
  const im=new THREE.InstancedMesh(cg,cm,cards.length);cards.forEach((q,i)=>{o.position.set(q.x,q.y,q.z);o.rotation.set(q.rx,q.ry,q.rz);o.scale.set(q.sx,q.sy,1);o.updateMatrix();im.setMatrixAt(i,o.matrix);im.setColorAt(i,q.c)});im.castShadow=true;im.receiveShadow=true;W3.add(im);
  const tg=new THREE.CylinderGeometry(.05,.2,1,9);instAdd(tg,pbr('bark',{tint:'#8a7a6a'}),trunks,true);
  instAdd(new THREE.ConeGeometry(.25,.9,7),new THREE.MeshStandardMaterial({roughness:1}),tips)}
/* barque en bois, coque bordée */
function rowboat(x,z,ry,paint,seed){if(MODELS.rowboat){srand(seed);const m=place('rowboat',x,-.06,z,ry+(seed%2?PI:0),{s:.92});m.rotation.z=(rnd()-.5)*.06;return m}
  const g=new THREE.Group(),L=3,B=1.15,D=.42,NU=24,NV=14,pos=[],uv=[],idx=[];
  const w=u=>u<.42?B/2*Math.sqrt(Math.max(0,1-Math.pow((u-.42)/.62,2))):B/2*Math.max(0,1-Math.pow((u-.42)/.58,1.7)),top=u=>.48+.12*Math.pow(Math.max(0,u-.4)/.6,2)+.03*Math.pow((.4-Math.min(u,.4))/.4,2),dep=u=>D*(1-.35*Math.pow((u-.45)*2,2));
  for(let i=0;i<=NU;i++){const u=i/NU;for(let j=0;j<=NV;j++){const v=j/NV,ph=(v-.5)*PI,hw=Math.max(w(u),.008);pos.push(u*L-L/2,top(u)-dep(u)*Math.pow(Math.cos(ph),.55),hw*Math.sin(ph));uv.push(u*2.4,v*1.4)}}
  for(let i=0;i<NU;i++)for(let j=0;j<NV;j++){const a=i*(NV+1)+j,b=a+NV+1;idx.push(a,b,a+1,b,b+1,a+1)}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
  const pm=new THREE.MeshStandardMaterial({color:new THREE.Color(paint),roughness:.75,normalMap:pbr('wplank').normalMap||null});const out=new THREE.Mesh(geo,pm),inn=new THREE.Mesh(geo,pbr('wplank',{tint:'#9a8470'}));inn.material=inn.material.clone();inn.material.side=THREE.BackSide;out.castShadow=true;out.receiveShadow=inn.receiveShadow=true;g.add(out,inn);
  {const sw=w(0),sh=new THREE.Shape();sh.moveTo(-sw,top(0));for(let j=0;j<=NV;j++){const ph=(j/NV-.5)*PI;sh.lineTo(sw*Math.sin(ph),top(0)-dep(0)*Math.pow(Math.cos(ph),.55))}
    const tr=new THREE.Mesh(new THREE.ShapeGeometry(sh),pm.clone());tr.material.side=THREE.DoubleSide;tr.rotation.y=PI/2;tr.position.x=-L/2;g.add(tr)}
  const wd=pbr('wplank',{tint:'#b09070'});for(const u of[.3,.62]){const t=new THREE.Mesh(new THREE.BoxGeometry(.2,.04,w(u)*2-.04),wd);t.position.set(u*L-L/2,top(u)-.14,0);t.castShadow=true;g.add(t)}
  const rim=new THREE.Mesh(new THREE.BoxGeometry(.05,.05,.05),wd);rim.position.set(L/2-.04,top(1)-.02,0);g.add(rim);
  srand(seed);if(rnd()<.8)for(const s of[-1,1]){const oar=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,2.3,6),wd);oar.rotation.z=PI/2;oar.rotation.y=s*.08;oar.position.set(.1,top(.5)-.2,s*.18);g.add(oar);const bl=new THREE.Mesh(new THREE.BoxGeometry(.5,.012,.13),wd);bl.position.set(1.15,top(.5)-.2,s*.2);g.add(bl)}
  g.position.set(x,-.08,z);g.rotation.y=ry;g.rotation.z=(rnd()-.5)*.06;W3.add(g);return g}
/* réverbère en fonte avec lanterne */
function lampPost(x,z){if(MODELS.street_lamp){const m=place('street_lamp',x,0,z,PI/4,{s:1.05});m.traverse(o=>{if(o.isMesh){const q=o.material;if(q.transparent||/Glass/.test(q.name)){o.material=new THREE.MeshStandardMaterial({color:0xffe2a8,emissive:0xffc470,emissiveIntensity:1.3,transparent:true,opacity:.9,side:THREE.DoubleSide});o.castShadow=false}else if(/Flame/.test(q.name))o.material=new THREE.MeshBasicMaterial({color:0xfff0c0})}});return}
  const ir=metal('#1c1e22',.55,.3);const p=new THREE.Mesh(lathe([[0,0],[.16,0],[.16,.06],[.11,.12],[.1,.5],[.07,.58],[.05,.62],[.045,2.85],[.07,2.9],[.07,2.95],[0,2.95]],10),ir);p.position.set(x,0,z);p.castShadow=true;W3.add(p);
  const gl=new THREE.Mesh(new THREE.CylinderGeometry(.16,.11,.36,4,1,true),new THREE.MeshStandardMaterial({color:0xffe2a8,emissive:0xffc470,emissiveIntensity:1.3,transparent:true,opacity:.9,side:THREE.DoubleSide}));gl.position.set(x,3.15,z);gl.rotation.y=PI/4;W3.add(gl);
  const rf=new THREE.Mesh(new THREE.ConeGeometry(.24,.22,4),ir);rf.position.set(x,3.44,z);rf.rotation.y=PI/4;W3.add(rf);const bs=new THREE.Mesh(new THREE.CylinderGeometry(.12,.07,.06,4),ir);bs.position.set(x,2.96,z);bs.rotation.y=PI/4;W3.add(bs);
  for(let i=0;i<4;i++){const a=i*PI/2+PI/4,b=new THREE.Mesh(new THREE.BoxGeometry(.015,.38,.015),ir);b.position.set(x+Math.cos(a)*.135,3.15,z+Math.sin(a)*.135);W3.add(b)}
  const k=new THREE.Mesh(new THREE.SphereGeometry(.03,8,6),ir);k.position.set(x,3.57,z);W3.add(k)}
/* rochers et fougères : on pioche un élément d'un lot Poly Haven */
/* vraies peintures du domaine public (Art Institute of Chicago, CC0) dans le cadre Poly Haven ; image chargée après coup */
function poster(n,x,y,z,ry,W,H,o={}){const i=new Image();i.onload=()=>{const t=new THREE.Texture(i);t.encoding=THREE.sRGBEncoding;t.anisotropy=ANISO;t.needsUpdate=true;const m=new THREE.Mesh(new THREE.PlaneGeometry(W,H),new THREE.MeshStandardMaterial({map:t,roughness:.85,emissive:0xffffff,emissiveMap:t,emissiveIntensity:o.em==null?.18:o.em}));m.position.set(x,y,z);m.rotation.y=ry||0;W3.add(m)};i.src=AS+'p/'+n+'.webp'}
function hang(n,x,y,z,ry,W,H,o={}){const g=MODELS.fancy_picture_frame_01;if(!g)return null;const rot=H>W,L=rot?H:W,S=rot?W:H,s=g.scene.clone();
  const A=(L*.894)/(S*.862),cw=512,ch=Math.round(cw/A),c=document.createElement('canvas');c.width=cw;c.height=ch;const cx=c.getContext('2d');cx.fillStyle='#1c1612';cx.fillRect(0,0,cw,ch);
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.flipY=false;t.anisotropy=ANISO;const pm=new THREE.MeshStandardMaterial({map:t,roughness:.62,metalness:0,emissive:0xffffff,emissiveMap:t,emissiveIntensity:o.em==null?.22:o.em});
  s.traverse(m=>{if(m.isMesh){m.castShadow=false;m.receiveShadow=true;if(/canvas/.test(m.material.name))m.material=pm}});
  const i=new Image();i.onload=()=>{const uw=rot?ch:cw,uh=rot?cw:ch,k=Math.max(uw/i.width,uh/i.height),sw=uw/k,sh=uh/k;cx.save();if(rot){cx.translate(cw/2,ch/2);cx.rotate(PI/2);cx.translate(-uw/2,-uh/2)}
    cx.drawImage(i,(i.width-sw)/2,(i.height-sh)*(o.fy==null?.3:o.fy),sw,sh,0,0,uw,uh);cx.restore();t.needsUpdate=true};i.src=AS+'p/'+n+'.webp';
  s.scale.set(L/.603,S/.464,Math.min(2.6,S/.464));s.position.set(x,y,z);s.rotation.set(0,ry||0,rot?PI/2:0);W3.add(s);s.updateMatrixWorld(true);return s}
function placeK(n,i,x,y,z,ry,s){const g=MODELS[n];if(!g)return null;const kids=g.scene.children;const c=kids[i%kids.length].clone();c.position.set(0,0,0);c.rotation.set(0,ry,0);c.scale.multiplyScalar(s);
  const w=new THREE.Group();w.add(c);w.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(c);c.position.set(-(b.min.x+b.max.x)/2,-b.min.y,-(b.min.z+b.max.z)/2);w.position.set(x,y,z);
  c.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});W3.add(w);return w}
/* collines de la rive d'en face */
function hills(){const g=new THREE.PlaneGeometry(320,70,80,14);g.rotateX(-PI/2);const a=g.attributes.position;srand(9);const ph=[rnd()*9,rnd()*9,rnd()*9];
  for(let i=0;i<a.count;i++){const x=a.getX(i),zl=a.getZ(i),t=(zl+35)/70,ridge=Math.sin(x*.018+ph[0])*9+Math.sin(x*.047+ph[1])*5+Math.sin(x*.11+ph[2])*2;a.setY(i,Math.max(0,(ridge+22)*Math.pow(t,.7))-.3)}
  g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:0x1e2a22,roughness:1}));m.position.set(0,-.25,112);W3.add(m);
  const g2=g.clone();const m2=new THREE.Mesh(g2,m.material);m2.rotation.y=-PI/2;m2.position.set(-95,-.25,40);W3.add(m2);const m3=m2.clone();m3.position.x=95;m3.rotation.y=PI/2;W3.add(m3)}
/* ===================== façades en pierre, fenêtres éclairées, toit d'ardoise ===================== */
function shell3d(x0,x1,z0,z1,h,f){const e=.18,H=h+e,W=x1-x0+2*e,D=z1-z0+2*e,cx=(x0+x1)/2,cz=(z0+z1)/2;
  const st=pbr('stone',{tint:f.tint||'#9a8e80',ns:1.2});const m=new THREE.Mesh(wuv(new THREE.BoxGeometry(W,H,D),2.2,[cx,H/2,cz]),st);m.position.set(cx,H/2,cz);m.castShadow=true;m.receiveShadow=true;W3.add(m);
  /* face -> repère : origine à gauche vue de dehors, axe u, normale sortante */
  const F={S:{o:[x0-e,z1+e],u:[1,0],n:[0,1]},N:{o:[x1+e,z0-e],u:[-1,0],n:[0,-1]},E:{o:[x1+e,z1+e],u:[0,-1],n:[1,0]},W:{o:[x0-e,z0-e],u:[0,1],n:[-1,0]}};
  const grp=(k,u,y,out)=>{const q=F[k],g=new THREE.Group();g.position.set(q.o[0]+q.u[0]*u+q.n[0]*out,y,q.o[1]+q.u[1]*u+q.n[1]*out);g.rotation.y=Math.atan2(q.n[0],q.n[1]);W3.add(g);return g};
  const cream=pbr('bartop',{tint:'#ece4d4',rough:.7}),sill=pbr('stone',{tint:'#b8b0a4'}),glow=new THREE.MeshBasicMaterial({color:new THREE.Color(f.glow||'#b8783a'),toneMapped:false});
  for(const k in F){const o=f[k];if(!o)continue;
    for(const[u,Y,w,hh]of o.win||[]){const g=grp(k,u+w/2,H-Y-hh/2,0);const gl=new THREE.Mesh(new THREE.PlaneGeometry(w,hh),glow);gl.position.z=.002;g.add(gl);
      const fr=(bw,bh,x,y)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(bw,bh,.07),cream);b.position.set(x,y,.02);b.castShadow=true;g.add(b)};
      fr(.07,hh,-w/2,0);fr(.07,hh,w/2,0);fr(w,.07,0,hh/2);fr(w,.07,0,-hh/2);fr(w,.045,0,0);fr(.04,hh,0,0);
      const s=new THREE.Mesh(new THREE.BoxGeometry(w+.24,.08,.16),sill);s.position.set(0,-hh/2-.06,.06);g.add(s);const l=new THREE.Mesh(new THREE.BoxGeometry(w+.2,.14,.05),sill);l.position.set(0,hh/2+.09,.02);g.add(l)}
    if(o.door){const[u,w,dh]=o.door,g=grp(k,u+w/2,dh/2,0);const d=new THREE.Mesh(new THREE.PlaneGeometry(w,dh),pbr('panel',{tint:f.door||'#3f5a40'}));d.position.z=.003;g.add(d);
      for(const s of[-1,1]){const b=new THREE.Mesh(new THREE.BoxGeometry(.1,dh+.1,.08),cream);b.position.set(s*(w/2+.05),.05,.03);g.add(b)}const t=new THREE.Mesh(new THREE.BoxGeometry(w+.3,.12,.09),cream);t.position.set(0,dh/2+.1,.03);g.add(t);
      const fl=new THREE.Mesh(new THREE.PlaneGeometry(w*.8,.35),glow);fl.position.set(0,dh/2-.22,.005);g.add(fl);const st2=new THREE.Mesh(new THREE.BoxGeometry(w+.4,.1,.4),sill);st2.position.set(0,-dh/2+.05,.2);g.add(st2)}
    if(o.sign){const g=grp(k,o.sign[1],H-.65,.04);const sw=Math.min(3.4,o.sign[0].length*.22+.6);
      const c=document.createElement('canvas');c.width=512;c.height=96;const x=c.getContext('2d');x.fillStyle='#163322';x.fillRect(0,0,512,96);x.strokeStyle='#c9a55a';x.lineWidth=6;x.strokeRect(6,6,500,84);x.fillStyle='#e9d39a';x.font='bold 54px Georgia,serif';x.textAlign='center';x.textBaseline='middle';x.fillText(o.sign[0],256,50,480);
      const b=new THREE.Mesh(new THREE.BoxGeometry(sw,sw*96/512,.06),[cream,cream,cream,cream,new THREE.MeshStandardMaterial({map:texFrom(c),roughness:.5}),cream]);g.add(b);
      if(f.lamp)L('ext',pl(0xffc98a,.6,6,[g.position.x+F[k].n[0]*.8,H-.2,g.position.z+F[k].n[1]*.8]))}}
  /* toit à deux pans, faîtage selon le grand côté */
  const along=W>=D,span=(along?D:W)+.5,len=(along?W:D)+.5,a=f.pitch||.55,half=span/2,rise=half*Math.tan(a),sl=half/Math.cos(a),rm=pbr('stone',{tint:'#3e4248',ns:.6});
  for(const s of[-1,1]){const r=new THREE.Mesh(wuv(new THREE.BoxGeometry(along?len:sl,.12,along?sl:len),.9,[0,0,0]),rm);r.castShadow=true;r.receiveShadow=true;
    if(along){r.position.set(cx,H+rise/2+.02,cz+s*half/2);r.rotation.x=s*a}else{r.position.set(cx+s*half/2,H+rise/2+.02,cz);r.rotation.z=-s*a}W3.add(r)}
  for(const s of[-1,1]){const sh=new THREE.Shape();sh.moveTo(-half+.25,0);sh.lineTo(half-.25,0);sh.lineTo(0,rise-.05);sh.lineTo(-half+.25,0);const g=wuv(new THREE.ShapeGeometry(sh),2.2,[0,H,0]);const t=new THREE.Mesh(g,st);t.material=st;
    if(along){t.rotation.y=s*PI/2;t.position.set(cx+s*(W/2),H,cz)}else{t.position.set(cx,H,cz+s*(D/2));if(s<0)t.rotation.y=PI}t.castShadow=true;W3.add(t)}
  if(f.chim){const[px,pz]=f.chim;pbox(.7,rise+1.6,.9,[px,H+(rise+1.6)/2-.3,pz],st,2.2);for(const dz of[-.18,.18])cyl(.09,.09,.35,[px,H+rise+1.45,pz+dz],{color:'#8a5a3a',roughness:.9},10)}
}
/* ===================== retouches rive : berge, banc public, herbe sauvage, dragon gonflable ===================== */
function bank(){const g=new THREE.PlaneGeometry(80,1.6,40,4);g.rotateX(-PI/2);const a=g.attributes.position;srand(41);
  for(let i=0;i<a.count;i++){const z=a.getZ(i),t=(z+.8)/1.6;a.setY(i,.015-t*.5+(t>0&&t<1?(rnd()-.5)*.06:0))}g.computeVertexNormals();
  const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,a.getX(i)/2.5,a.getZ(i)/2.5);
  const m=new THREE.Mesh(g,pbr('mud',{tint:'#6a5a48'}));m.position.set(0,0,30.6);m.receiveShadow=true;W3.add(m)}
function parkBench(x,z,ry){const g=new THREE.Group(),ir=metal('#1a1c1e',.6,.3),wd=pbr('bartop',{tint:'#9a7050',rough:.85});
  const sh=new THREE.Shape();sh.moveTo(-.28,0);sh.lineTo(-.22,0);sh.quadraticCurveTo(-.18,.25,-.2,.42);sh.lineTo(.2,.42);sh.quadraticCurveTo(.2,.2,.26,0);sh.lineTo(.32,0);sh.quadraticCurveTo(.26,.25,.27,.46);
  sh.lineTo(.3,.62);sh.quadraticCurveTo(.32,.7,.24,.7);sh.lineTo(-.05,.68);sh.lineTo(-.06,.62);sh.lineTo(.2,.62);sh.lineTo(.2,.48);sh.lineTo(-.24,.48);sh.lineTo(-.32,.95);sh.quadraticCurveTo(-.36,.99,-.38,.94);sh.lineTo(-.29,.46);sh.quadraticCurveTo(-.26,.25,-.28,0);
  const eg=new THREE.ExtrudeGeometry(sh,{depth:.04,bevelEnabled:true,bevelSize:.008,bevelThickness:.008,bevelSegments:1});
  for(const s of[-.78,.74]){const e=new THREE.Mesh(eg,ir);e.rotation.y=-PI/2;e.position.set(s,0,0);e.castShadow=true;g.add(e)}
  for(let i=0;i<4;i++){const sl=new THREE.Mesh(new THREE.BoxGeometry(1.7,.035,.085),wd);sl.position.set(0,.47,.17-i*.11);sl.castShadow=true;g.add(sl)}
  for(let i=0;i<3;i++){const sl=new THREE.Mesh(new THREE.BoxGeometry(1.7,.085,.03),wd);const t=i/2;sl.position.set(0,.6+i*.12,-.26-t*.06);sl.rotation.x=-.2;sl.castShadow=true;g.add(sl)}
  g.position.set(x,0,z);g.rotation.y=ry;W3.add(g);obst(x-.85,x+.85,z-.4,z+.4);return g}
function wildGrass(x0,x1,z0,z1,n,avoid){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');srand(13);
  const G=['#7a8a4a','#8a9450','#a09a5c','#6a7a42','#b0a468','#c0b078','#7e9048','#94a058','#8a7a52'];
  for(let i=0;i<54;i++){const bx=6+rnd()*116,h=30+rnd()*96,lean=(rnd()-.5)*50;x.strokeStyle=G[(rnd()*G.length)|0];x.lineWidth=1.5+rnd()*2;x.beginPath();x.moveTo(bx,128);x.quadraticCurveTo(bx+lean*.3,128-h*.6,bx+lean,128-h);x.stroke()}
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;const m=new THREE.MeshStandardMaterial({map:t,alphaTest:.4,side:THREE.DoubleSide,roughness:1});
  const pg=new THREE.PlaneGeometry(1,1);pg.translate(0,.5,0);srand(57);const L=[];
  while(L.length<n){const px=x0+rnd()*(x1-x0),pz=z0+rnd()*(z1-z0);if(avoid&&avoid(px,pz))continue;const s=.1+Math.pow(rnd(),1.6)*.5,v=.85+rnd()*.45,t=rnd(),w=.7+rnd()*1.1,c=t<.22?new THREE.Color(v*1.1,v*.98,v*.7):t<.36?new THREE.Color(v*.95,v*.82,v*.62):t<.5?new THREE.Color(v*.8,v,v*.7):new THREE.Color(v*.95,v,v*.85);L.push({x:px,z:pz,s,w,ry:rnd()*PI,tx:(rnd()-.5)*.25,tz:(rnd()-.5)*.25,c});if(rnd()<.35&&L.length<n)for(let j=0;j<2&&L.length<n;j++)L.push({x:px+(rnd()-.5)*.6,z:pz+(rnd()-.5)*.6,s:s*(.6+rnd()*.5),w:w*(.7+rnd()*.5),ry:rnd()*PI,tx:(rnd()-.5)*.25,tz:(rnd()-.5)*.25,c:c.clone().multiplyScalar(.85+rnd()*.3)})}
  for(const off of[0,PI/2]){const im=new THREE.InstancedMesh(pg,m,L.length),o=new THREE.Object3D();L.forEach((q,i)=>{o.position.set(q.x,0,q.z);o.rotation.set(q.tx,q.ry+off,q.tz);o.scale.set(q.s*1.3*q.w,q.s,q.s);o.updateMatrix();im.setMatrixAt(i,o.matrix);im.setColorAt(i,q.c)});im.receiveShadow=true;W3.add(im)}}
/* le dragon gonflable dégonflé, replié dans le cabanon */
function deflatedDragon(cx,cz){const g=new THREE.Group();
  const pvc=(c,vc)=>{const p={color:new THREE.Color(c),roughness:.62,metalness:0,clearcoat:.12,clearcoatRoughness:.6,vertexColors:!!vc},e=envMap();if(e){p.envMap=e;p.envMapIntensity=.12}return new THREE.MeshPhysicalMaterial(p)};
  const green=pvc('#22402a'),belly=pvc('#5a6236'),greenV=pvc('#22402a',1),bellyV=pvc('#5a6236',1),yel=pvc('#e8c020');
  const lump=(r,sx,sy,sz,x,y,z,seed,m=greenV)=>{const geo=new THREE.SphereGeometry(r,40,28),a=geo.attributes.position;srand(seed);const k=[rnd()*9,rnd()*9,rnd()*9];
    for(let i=0;i<a.count;i++){const vx=a.getX(i),vy=a.getY(i),vz=a.getZ(i),f=1+.13*Math.sin(vx*11+k[0])*Math.sin(vz*9+k[1])+.07*Math.sin(vy*17+vx*7+k[2])+.05*Math.abs(Math.sin((vx+vz)*23));a.setXYZ(i,vx*f,Math.max(vy*f,-r*.15),vz*f)}
    geo.computeVertexNormals();{const cl=new Float32Array(a.count*3);for(let i=0;i<a.count;i++){const vx=a.getX(i),vy=a.getY(i),vz=a.getZ(i),low=Math.max(0,Math.min(1,(-vy/r+.25)*1.6)),n=.5+.5*Math.sin(vx*23+k[0]*3)*Math.sin(vz*19+k[1]*2)*Math.sin(vy*15+k[2]),dust=n>.78?(n-.78)*2.2:0,v=1-low*.55-dust*.5;cl[i*3]=v+dust*.25;cl[i*3+1]=v+dust*.12;cl[i*3+2]=v*.92}geo.setAttribute('color',new THREE.BufferAttribute(cl,3))}const me=new THREE.Mesh(geo,m);me.scale.set(sx,sy,sz);me.position.set(x,y,z);me.castShadow=true;me.receiveShadow=true;g.add(me);return me};
  lump(.6,1.5,.42,1.1,0,.05,0,3);lump(.5,1.3,.5,1,-.55,.12,.25,7);lump(.45,1.2,.38,1.1,.55,.18,-.2,11,bellyV);lump(.35,1.3,.45,.9,-.2,.33,-.05,17);
  /* cou affaissé qui retombe sur le tas */
  const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(.2,.25,0),new THREE.Vector3(.55,.42,.15),new THREE.Vector3(.9,.38,.3),new THREE.Vector3(1.15,.22,.42),new THREE.Vector3(1.3,.14,.5)]);
  const tg=new THREE.TubeGeometry(curve,40,.13,14,false),ta=tg.attributes.position;for(let i=0;i<ta.count;i++){const y=ta.getY(i);ta.setY(i,y+.025*Math.sin(ta.getX(i)*40))}tg.computeVertexNormals();
  const neck=new THREE.Mesh(tg,green);neck.scale.set(1,.7,.9);neck.castShadow=true;g.add(neck);
  for(let i=1;i<9;i++){const p=curve.getPoint(i/9),sp=new THREE.Mesh(new THREE.ConeGeometry(.05,.14,6),yel);sp.position.set(p.x,p.y*.7+.08,p.z*.9);sp.rotation.z=-.5+i*.06;sp.scale.z=.4;g.add(sp)}
  /* la tête (celle de la photo) */
  const h=new THREE.Group();h.position.set(1.45,.15,.5);h.rotation.set(.5,-.5,-.15);g.add(h);
  const sk=new THREE.Mesh(new THREE.SphereGeometry(.22,20,16),green);sk.scale.set(1.25,.9,1);h.add(sk);
  const sn=new THREE.Mesh(new THREE.SphereGeometry(.15,18,14),green);sn.scale.set(1.5,.75,.95);sn.position.set(.22,-.05,0);h.add(sn);
  const mo=new THREE.Mesh(new THREE.TorusGeometry(.11,.012,6,20,PI),new THREE.MeshStandardMaterial({color:0x1a1a1a,roughness:.5}));mo.position.set(.3,-.09,0);mo.rotation.set(PI/2,0,-PI/2);mo.scale.set(1,1.4,1);h.add(mo);
  for(const s of[-1,1]){const ew=new THREE.Mesh(new THREE.SphereGeometry(.075,16,12),pvc('#f4f2ea'));ew.position.set(.1,.11,s*.12);ew.scale.set(.7,1,1);h.add(ew);
    const pu=new THREE.Mesh(new THREE.SphereGeometry(.036,12,10),pvc('#111111'));pu.position.set(.15,.12,s*.125);h.add(pu);
    const no=new THREE.Mesh(new THREE.SphereGeometry(.018,8,6),new THREE.MeshStandardMaterial({color:0x10200f}));no.position.set(.44,.0,s*.05);h.add(no);
    const ho=new THREE.Mesh(new THREE.ConeGeometry(.04,.16,8),yel);ho.position.set(-.08,.2,s*.09);ho.rotation.set(s*.3,0,.6);h.add(ho)}
  /* étiquette cousue, valve, compresseur, tuyau, lest, corde */
  const lab=cvPlane(.22,.13,600,(x,w,hh)=>{x.fillStyle='#f4f2ea';x.fillRect(0,0,w,hh);x.fillStyle='#d0261c';x.fillRect(0,0,w,.035);T(x,'AufblasWelt',w/2,.018,.022,{c:'#fff',w:700,f:'Arial,sans-serif'});T(x,'Mietgegenstand',w/2,.055,.016,{c:'#222',f:'Arial,sans-serif'});T(x,'Glenmorran · 30.11.',w/2,.08,.016,{c:'#222',f:'Arial,sans-serif'});T(x,'Rückgabe',w/2,.105,.014,{c:'#555',f:'Arial,sans-serif'})},[0,0,0],0);
  W3.remove(lab);lab.position.set(.45,.36,.52);lab.rotation.set(-.5,.3,0);g.add(lab);
  const vl=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.04,12),pvc('#e8e4d8'));vl.position.set(-.9,.3,.3);vl.rotation.z=.6;g.add(vl);
  const cp=new THREE.Group();cp.position.set(-1.6,0,-.9);g.add(cp);const red=new THREE.MeshStandardMaterial({color:0xb8261c,roughness:.45,metalness:.2});
  const body=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,.5,18),red);body.rotation.z=PI/2;body.position.y=.24;cp.add(body);
  const bx=new THREE.Mesh(new THREE.BoxGeometry(.3,.18,.26),metal('#333',.5,.3));bx.position.y=.5;cp.add(bx);const hd2=new THREE.Mesh(new THREE.TorusGeometry(.1,.015,6,16,PI),metal('#222',.4,.3));hd2.position.y=.62;cp.add(hd2);
  for(const s of[-1,1]){const wh=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,.04,14),new THREE.MeshStandardMaterial({color:0x111111}));wh.rotation.x=PI/2;wh.position.set(.2,.07,s*.17);cp.add(wh)}
  const hose=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-1.35,.25,-.9),new THREE.Vector3(-1.2,.03,-.4),new THREE.Vector3(-1.1,.05,0),new THREE.Vector3(-.92,.28,.28)]),24,.025,8),new THREE.MeshStandardMaterial({color:0x222222,roughness:.6}));g.add(hose);
  const burl=pbr('bartop',{tint:'#c8b080',rough:1});for(const[sx,sz,r]of[[1.05,-.95,.3],[1.45,-.8,-.4]]){const sb=new THREE.Mesh(new THREE.SphereGeometry(.25,14,10),burl);sb.scale.set(1.3,.55,.85);sb.position.set(sx,.13,sz);sb.rotation.y=r;sb.castShadow=true;g.add(sb)}
  const rp=new THREE.MeshStandardMaterial({color:0xc8b48a,roughness:1});for(let i=0;i<4;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(.2,.025,6,24),rp);t.rotation.x=PI/2;t.position.set(-1.6,.03+i*.045,.2);g.add(t)}
  g.position.set(cx,0,cz);g.rotation.y=PI*.5;W3.add(g);return g}
function shedClutter(){const or=new THREE.MeshStandardMaterial({color:0xe8601c,roughness:.7});
  for(let i=0;i<3;i++){const j=new THREE.Mesh(new THREE.BoxGeometry(.4,.55,.12),or);j.position.set(-14.85,1.5,13.4+i*.5);j.rotation.y=PI/2;j.castShadow=true;W3.add(j);const st=new THREE.Mesh(new THREE.BoxGeometry(.42,.05,.13),new THREE.MeshStandardMaterial({color:0x222222}));st.position.set(-14.85,1.42,13.4+i*.5);st.rotation.y=PI/2;W3.add(st)}
  const wd=pbr('bartop',{tint:'#b08a60'});for(let i=0;i<3;i++){const p=new THREE.Group(),sh=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,1.6,8),wd);sh.position.y=.8;p.add(sh);const bl=new THREE.Mesh(new THREE.BoxGeometry(.15,.4,.02),wd);bl.position.y=.2;p.add(bl);p.position.set(-12.2+i*.25,.0,16.85);p.rotation.x=-.12;W3.add(p)}}
