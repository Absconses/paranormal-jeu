/* ---------- décor réaliste : matériaux PBR Poly Haven (CC0), objets modélisés : aérodrome, 1979 ---------- */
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
/* ---------- l'avion de prospection : modèle Sketchfab si présent, sinon bimoteur procédural ---------- */
let PLANE=null;
function planeProc(cx,cz){const g=new THREE.Group(),white=mat({color:new THREE.Color('#e9e6de'),roughness:.45,metalness:.25}),grey=mat({color:new THREE.Color('#8a9096'),roughness:.5,metalness:.4}),blue=mat({color:new THREE.Color('#1f3f6e'),roughness:.5,metalness:.2}),dark=mat({color:new THREE.Color('#15171b'),roughness:.3,metalness:.3});
  const add=(geo,m,x,y,z,rx=0,ry=0,rz=0)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=true;o.receiveShadow=true;g.add(o);return o};
  /* fuselage : profil tourné le long de z (nez vers +z) */
  const prof=[[0,-9.4],[.35,-9.2],[.7,-8.4],[1.05,-6.8],[1.3,-4.5],[1.38,-2],[1.4,2],[1.38,4.8],[1.25,6.4],[.95,7.6],[.55,8.3],[0,8.6]];
  const fus=add(new THREE.LatheGeometry(prof.map(q=>new THREE.Vector2(q[0],q[1])),28),white,0,2.05,0,PI/2,0,0);fus.scale.set(1,1,.92);
  /* bande bleue et hublots */
  const strip=add(new THREE.CylinderGeometry(1.405,1.405,12.6,28,1,true,-PI*.62,PI*.24),blue,0,2.05,.6,PI/2,0,0);strip.scale.set(1,1,.92);
  const strip2=strip.clone();strip2.rotation.set(PI/2,0,PI);g.add(strip2);
  for(let i=0;i<9;i++)for(const s of[-1,1])add(new THREE.BoxGeometry(.04,.32,.26),dark,s*1.39,2.32,-4.2+i*1.15);
  /* cockpit */
  for(const s of[-1,1])add(new THREE.BoxGeometry(.5,.34,.04),dark,s*.42,2.72,7.25,-.75,s*.35,0);
  /* porte ouverte (côté gauche) + escalier */
  add(new THREE.BoxGeometry(.06,1.65,.9),mat({color:new THREE.Color('#2a2c30'),roughness:.8}),-1.36,1.75,2.6);
  const door=add(new THREE.BoxGeometry(.05,1.6,.88),white,-1.75,1.75,3.25,0,-1.2,0);
  for(let i=0;i<5;i++)add(new THREE.BoxGeometry(.7,.06,.3),grey,-1.75-i*.02,.2+i*.22,2.6-(4-i)*.0);
  add(new THREE.BoxGeometry(.04,1.2,.04),grey,-2.1,.9,2.25);add(new THREE.BoxGeometry(.04,1.2,.04),grey,-2.1,.9,2.95);
  /* aile haute */
  const wing=new THREE.Shape();wing.moveTo(-11,.5);wing.lineTo(11,.5);wing.lineTo(11,-1.1);wing.lineTo(-11,-1.1);wing.closePath();
  const wg=add(new THREE.BoxGeometry(22,.26,2.3),white,0,3.42,1.2);
  for(const s of[-1,1]){const tip=add(new THREE.BoxGeometry(.3,.28,1.7),white,s*11.1,3.42,1.15);
    /* moteurs */
    const nac=add(new THREE.CylinderGeometry(.42,.36,3.3,18),white,s*3.6,3.05,2,PI/2,0,0);
    add(new THREE.CylinderGeometry(.16,.3,.5,14),grey,s*3.6,3.05,3.85,PI/2,0,0);
    const prop=new THREE.Group();prop.position.set(s*3.6,3.05,4.12);for(let k=0;k<3;k++){const b=new THREE.Mesh(new THREE.BoxGeometry(.14,1.35,.04),dark);b.position.y=.67;const h=new THREE.Group();h.rotation.z=k*TAU/3+s*.4;h.add(b);prop.add(h)}g.add(prop);
    /* train principal */
    add(new THREE.BoxGeometry(.12,1.7,.12),grey,s*1.65,.95,.6);for(const dz of[-.25,.25])add(new THREE.CylinderGeometry(.42,.42,.28,20),dark,s*1.65,.42,.6+dz,0,0,PI/2)}
  /* train avant */
  add(new THREE.BoxGeometry(.1,1.1,.1),grey,0,.8,6.6);add(new THREE.CylinderGeometry(.3,.3,.22,18),dark,0,.3,6.6,0,0,PI/2);
  /* empennage */
  const fin=new THREE.Shape();fin.moveTo(0,0);fin.lineTo(2.6,0);fin.lineTo(1.2,3.2);fin.lineTo(-.4,3.2);fin.closePath();
  const fg=new THREE.ExtrudeGeometry(fin,{depth:.18,bevelEnabled:false});add(fg,white,-.09,2.9,-9.2,0,-PI/2,0).rotation.y=PI/2;
  add(new THREE.BoxGeometry(7.6,.16,1.6),white,0,2.75,-8.4);
  /* immatriculation et logo */
  for(const s of[-1,1]){const{c,x}=mk(3,.5,120);x.fillStyle='#1f3f6e';T(x,'F-BPRO',1.5,.26,.34,{c:'#1f3f6e',w:700,f:'Arial,sans-serif'});const m=new THREE.Mesh(new THREE.PlaneGeometry(3,.5),new THREE.MeshStandardMaterial({map:texFrom(c),transparent:true,roughness:.5}));m.position.set(s*1.3,2.9,-6);m.rotation.y=s*PI/2;g.add(m);
    const{c:c2,x:x2}=mk(4,.5,120);T(x2,'AIR PROSPECTION',2,.26,.3,{c:'#1f3f6e',w:700,f:'Arial,sans-serif'});const m2=new THREE.Mesh(new THREE.PlaneGeometry(4,.5),new THREE.MeshStandardMaterial({map:texFrom(c2),transparent:true,roughness:.5}));m2.position.set(s*1.405,2.9,0);m2.rotation.y=s*PI/2;g.add(m2)}
  g.position.set(cx,0,cz);W3.add(g);return g}
function buildPlane(cx,cz){let p=null;if(MODELS.nord262){p=place('nord262',cx,0,cz,PI/2,{});}if(p){PLANE=p;
    obst(cx-1.3,cx+1.3,cz-9.6,cz+9.4);for(const s of[-1,1])obst(cx+s*3.6-.45,cx+s*3.6+.45,cz+.4,cz+3.2);return p}
  p=planeProc(cx,cz);PLANE=p;
  obst(cx-1.45,cx+1.45,cz-8.5,cz+8.2);for(const s of[-1,1]){obst(cx+s*1.65-.3,cx+s*1.65+.3,cz+.2,cz+1)}obst(cx-.25,cx+.25,cz+6.3,cz+6.9);obst(cx-2.3,cx-1.4,cz+2.1,cz+3.1);obst(cx-3.8,cx+3.8,cz-9.4,cz-7.5);return p}
/* la boîte noire du renifleur, posée sur un chariot à côté de l'avion pour la révision */
function blackBox(x,y,z,ry){const g=new THREE.Group(),bm=mat({color:new THREE.Color('#141518'),roughness:.55,metalness:.4});const b=new THREE.Mesh(new THREE.BoxGeometry(.7,.42,.5),bm);b.castShadow=true;g.add(b);
  const{c,x:cx}=mk(.4,.12,500);cx.fillStyle='#b8322a';cx.fillRect(0,0,.4,.12);T(cx,'SECRET DÉFENSE',.2,.04,.032,{c:'#fff',w:700,f:'Arial,sans-serif'});T(cx,'NE PAS OUVRIR',.2,.09,.026,{c:'#fff',w:700,f:'Arial,sans-serif'});
  const lab=new THREE.Mesh(new THREE.PlaneGeometry(.4,.12),mat({map:texFrom(c),roughness:.6}));lab.position.set(0,.05,.252);g.add(lab);
  const seal=new THREE.Mesh(new THREE.SphereGeometry(.022,10,8),mat({color:new THREE.Color('#8a8a90'),metalness:.8,roughness:.3}));seal.position.set(.3,.15,.26);g.add(seal);
  for(const s of[-1,1]){const h=new THREE.Mesh(new THREE.TorusGeometry(.06,.012,6,12,PI),metal('#9aa0a6',.4,.5));h.position.set(s*.36,.08,0);h.rotation.set(0,PI/2,0);g.add(h)}
  g.position.set(x,y,z);g.rotation.y=ry;W3.add(g);return g}
/* téléphone à cadran procédural */
function rotaryPhone(x,y,z,ry,col='#1a1a1c'){const g=new THREE.Group(),m=mat({color:new THREE.Color(col),roughness:.35,metalness:.1});
  const b=new THREE.Mesh(new THREE.BoxGeometry(.2,.08,.22),m);b.position.y=.04;g.add(b);const t=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.01,20),mat({color:new THREE.Color('#d8d4c8'),roughness:.5}));t.position.set(0,.085,.03);t.rotation.x=-.35;g.add(t);
  const h=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.2,8),m);h.rotation.z=PI/2;h.position.set(0,.1,-.06);g.add(h);
  g.position.set(x,y,z);g.rotation.y=ry;g.traverse(o=>{if(o.isMesh)o.castShadow=true});W3.add(g);return g}
/* télex */
function telex(x,z,ry){const g=new THREE.Group(),m=mat({color:new THREE.Color('#c8c2b0'),roughness:.6});const b=new THREE.Mesh(new THREE.BoxGeometry(.8,.75,.6),m);b.position.y=.375;g.add(b);
  const top=new THREE.Mesh(new THREE.BoxGeometry(.7,.18,.5),m);top.position.set(0,.84,-.02);g.add(top);
  const p=new THREE.Mesh(new THREE.PlaneGeometry(.22,.5),mat({color:new THREE.Color('#f3efe2'),roughness:.9,side:THREE.DoubleSide}));p.position.set(0,1.1,-.12);g.add(p);
  const k=new THREE.Mesh(new THREE.BoxGeometry(.6,.04,.2),mat({color:new THREE.Color('#2a2a2a'),roughness:.5}));k.position.set(0,.78,.2);k.rotation.x=.25;g.add(k);
  g.position.set(x,0,z);g.rotation.y=ry;g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});W3.add(g);obst(x-.45,x+.45,z-.35,z+.35);return g}
/* armoire métallique grise */
function steelLocker(x,z,ry,label){const g=new THREE.Group(),m=mat({color:new THREE.Color('#7d8580'),roughness:.55,metalness:.45});const b=new THREE.Mesh(new THREE.BoxGeometry(1,1.95,.5),m);b.position.y=.975;g.add(b);
  const dm=mat({color:new THREE.Color('#858d88'),roughness:.5,metalness:.45});const dl=new THREE.Group();dl.position.set(-.49,0,.255);const d=new THREE.Mesh(new THREE.BoxGeometry(.48,1.85,.02),dm);d.position.set(.24,.975,0);dl.add(d);g.add(dl);
  const d2=new THREE.Mesh(new THREE.BoxGeometry(.48,1.85,.02),dm);d2.position.set(.245,.975,.255);g.add(d2);
  for(let i=0;i<5;i++)for(const dx of[-.24,.245]){const v=new THREE.Mesh(new THREE.BoxGeometry(.25,.012,.005),mat({color:new THREE.Color('#2a2e2c')}));v.position.set(dx,1.6+i*.03,.268);g.add(v)}
  const hd=new THREE.Mesh(new THREE.BoxGeometry(.02,.14,.03),metal('#c8ccd0',.3,.6));hd.position.set(-.02,1,.28);g.add(hd);
  if(label){const{c,x:cx}=mk(.3,.08,500);cx.fillStyle='#f4f1e6';cx.fillRect(0,0,.3,.08);T(cx,label,.15,.04,.03,{c:'#222',w:700,f:'Arial,sans-serif',max:.28});const l=new THREE.Mesh(new THREE.PlaneGeometry(.3,.08),mat({map:texFrom(c)}));l.position.set(-.24,1.45,.267);g.add(l)}
  /* contenu, visible porte ouverte */
  const sh=mat({color:new THREE.Color('#5a605c'),roughness:.6,metalness:.4});for(const y of[.6,1.1,1.5]){const s=new THREE.Mesh(new THREE.BoxGeometry(.94,.02,.45),sh);s.position.set(0,y,0);g.add(s)}
  for(let i=0;i<14;i++){const k=new THREE.Mesh(new THREE.BoxGeometry(.035,.19,.11),mat({color:new THREE.Color(i%3?'#1a1a1c':'#2a2a30'),roughness:.5}));k.position.set(-.42+i*.06,1.21,0);g.add(k);const k2=k.clone();k2.position.y=1.61;g.add(k2)}
  g.position.set(x,0,z);g.rotation.y=ry;g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});W3.add(g);g.userData.door=dl;return g}
/* téléviseur cathodique sur console */
function crtConsole(x,z,ry){const g=new THREE.Group(),m=mat({color:new THREE.Color('#5a5e62'),roughness:.5,metalness:.5});const b=new THREE.Mesh(new THREE.BoxGeometry(1.3,.9,.6),m);b.position.y=.45;g.add(b);
  const panel=new THREE.Mesh(new THREE.PlaneGeometry(1.2,.35),mat({map:texFrom((()=>{const{c,x}=mk(1.2,.35,300);x.fillStyle='#3a3e42';x.fillRect(0,0,1.2,.35);for(let i=0;i<6;i++){x.fillStyle='#e9e2c8';x.beginPath();x.arc(.12+i*.19,.13,.055,0,TAU);x.fill();x.strokeStyle='#222';x.lineWidth=.008;x.beginPath();x.moveTo(.12+i*.19,.13);x.lineTo(.12+i*.19+.04*Math.cos(i),.13-.04*Math.sin(i+1));x.stroke()}for(let i=0;i<10;i++){x.fillStyle=i%3?'#2a2a2a':'#b8322a';x.fillRect(.08+i*.11,.26,.05,.05)}return c})()),roughness:.6}));panel.position.set(0,.68,.301);g.add(panel);
  const tv=new THREE.Mesh(new THREE.BoxGeometry(.9,.68,.6),mat({color:new THREE.Color('#2a2420'),roughness:.4}));tv.position.set(0,1.25,-.02);g.add(tv);
  g.position.set(x,0,z);g.rotation.y=ry;g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});W3.add(g);return g}
function screenCanvas2(mode){const c=document.createElement('canvas');c.width=320;c.height=240;const x=c.getContext('2d');
  if(mode==='mire'){const cols=['#e9e9e9','#e9e93a','#3ae9e9','#3ae93a','#e93ae9','#e93a3a','#3a3ae9'];cols.forEach((k,i)=>{x.fillStyle=k;x.fillRect(i*320/7,0,320/7+1,170)});x.fillStyle='#111';x.fillRect(0,170,320,70);x.fillStyle='#fff';x.font='bold 22px monospace';x.textAlign='center';x.fillText('RÉSONANCE · CANAL 3',160,212)}
  else{x.fillStyle='#08140c';x.fillRect(0,0,320,240);x.strokeStyle='rgba(80,255,140,.35)';for(let i=0;i<12;i++){x.beginPath();x.moveTo(0,i*20);x.lineTo(320,i*20);x.stroke()}x.fillStyle='#7aff9a';x.fillRect(70,112,180,16);for(let i=0;i<10;i++)x.fillRect(80+i*17,104,2,8)}
  const id=x.getImageData(0,0,320,240),d=id.data;for(let i=0;i<d.length;i+=4){const n=(Math.random()-.5)*30;d[i]+=n;d[i+1]+=n;d[i+2]+=n}x.putImageData(id,0,0);return c}
