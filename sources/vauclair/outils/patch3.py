import sys
p = sys.argv[1]
s = open(p, encoding='utf-8').read()

def R(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt:
        raise SystemExit(f'count {n} != {cnt} for: {old[:90]!r}')
    s = s.replace(old, new)

R("const MLIST=['GreenChair_01',", "const MLIST=['w_formal','w_casual','m_casual2','GreenChair_01',")

# animated characters (Quaternius CC0), recoloured to match each NPC's look, with fallback
R("/* ---------- build the library ---------- */",
r"""/* ---------- animated characters (Quaternius, CC0) ---------- */
const CHM={odile:'w_formal',ines:'w_casual',maxime:'m_casual2'},SLV={odile:'#7a2335',ines:'#d9a21b',maxime:'#4d5a36'};
const LIN=c=>new THREE.Color(c).convertSRGBToLinear();
function smoothN(geo){const p=geo.attributes.position,n=geo.attributes.normal;if(!n)return;const M=new Map(),K=i=>Math.round(p.getX(i)*1e4)+','+Math.round(p.getY(i)*1e4)+','+Math.round(p.getZ(i)*1e4);
  for(let i=0;i<p.count;i++){const k=K(i);let a=M.get(k);if(!a)M.set(k,a=[0,0,0]);a[0]+=n.getX(i);a[1]+=n.getY(i);a[2]+=n.getZ(i)}
  for(let i=0;i<p.count;i++){const a=M.get(K(i)),l=Math.hypot(a[0],a[1],a[2])||1;n.setXYZ(i,a[0]/l,a[1]/l,a[2]/l)}n.needsUpdate=true}
function sleeves(m,skin,top){const g=m.geometry,P=g.attributes.position;g.computeBoundingBox();const b=g.boundingBox,ex=[b.max.x-b.min.x,b.max.y-b.min.y,b.max.z-b.min.z],ax=ex.indexOf(Math.max(...ex)),c=(b.max.getComponent(ax)+b.min.getComponent(ax))/2,h=ex[ax]/2;
  const GC=i=>ax===0?P.getX(i):ax===1?P.getY(i):P.getZ(i),col=new Float32Array(P.count*3),k=[top.r/skin.r,top.g/skin.g,top.b/skin.b];for(let i=0;i<P.count;i++){const a=Math.abs(GC(i)-c)/h,sl=a>.2&&a<.76;col[i*3]=sl?k[0]:1;col[i*3+1]=sl?k[1]:1;col[i*3+2]=sl?k[2]:1}
  g.setAttribute('color',new THREE.BufferAttribute(col,3));m.material.vertexColors=true}
function charColours(id,p){
  if(id==='odile')return{Head:{Skin:p.skin,Red:p.hairC,Brown:'#3a2a20'},Feet:{Red:p.shoes,Skin:p.legs},Body:{Skin:p.skin,LimeGreen:p.top,Gold:p.scarf},Legs:{Skin:p.legs,LimeGreen:p.skirt}};
  if(id==='ines')return{Head:{Skin:p.skin,Hair_Brown:p.hairC,Hair_Blond:p.hairC,Brown:'#1a120c'},Body:{Skin:p.skin,White:p.top},Legs:{Orange:p.pants,Skin:p.skin},Feet:{Grey:p.shoes,Skin:p.skin}};
  return{Head:{Skin:p.skin,Skin_Darker:shade(p.skin,-.12),Hair:p.hairC,Eyebrows:'#4a3220'},Body:{Skin:p.skin,LightBrown:p.top},Legs:{LightBlue:p.pants},Feet:{Red_Dark:p.shoes}}}
function buildCharM(id,p,h){const G=MODELS[CHM[id]];if(!G)return null;p=Object.assign({},p,{sleeve:SLV[id]});const s=G.scene,cols=charColours(id,p),grp=new THREE.Group();
  s.traverse(m=>{if(!m.isMesh)return;m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;smoothN(m.geometry);
    const part=(m.parent&&/Head|Feet|Body|Legs/.exec(m.parent.name+' '+m.name)||[''])[0]||(/Head|Feet|Body|Legs/.exec(m.name)||[''])[0];
    const set=cols[part]||{};const one=q=>{q=q.clone();q.roughness=.75;q.metalness=0;const c=set[q.name];if(c)q.color.copy(LIN(c));return q};m.material=Array.isArray(m.material)?m.material.map(one):one(m.material);
    if(part==='Body'&&p.sleeve&&m.material.name==='Skin')sleeves(m,LIN(p.skin),LIN(p.sleeve))});
  const k=h/1.87;s.scale.multiplyScalar(k);grp.add(s);
  const mix=new THREE.AnimationMixer(s),idle=G.animations.find(a=>a.name===(id==='odile'?'Idle_Neutral':'Idle'))||G.animations[0];if(idle){const a=mix.clipAction(idle);a.play();a.time=Math.random()*idle.duration}
  const talk=G.animations.find(a=>a.name==='Interact');grp.userData.mixer=mix;grp.userData.talk=talk?mix.clipAction(talk):null;if(grp.userData.talk){grp.userData.talk.setLoop(THREE.LoopOnce);grp.userData.talk.clampWhenFinished=false}
  mix.update(.01);grp.updateMatrixWorld(true);
  const head=s.getObjectByName('Head');const HM=[];s.traverse(m=>{if(m.isSkinnedMesh&&/Head/.test((m.parent?m.parent.name:'')+' '+m.name))HM.push(m)});
  const pts=(m,f)=>{const ms=Array.isArray(m.material)?m.material:[m.material],g=m.geometry,o=[],v=new THREE.Vector3(),gs=g.groups.length?g.groups:[{start:0,count:g.index?g.index.count:g.attributes.position.count,materialIndex:0}];
    for(const r of gs){if(!f(ms[r.materialIndex].name))continue;for(let i=r.start;i<r.start+r.count;i+=2){m.boneTransform(g.index?g.index.getX(i):i,v);o.push(v.clone().applyMatrix4(m.matrixWorld))}}return o};
  const hw=new THREE.Vector3();head.getWorldPosition(hw);let E=hw.clone().add(new THREE.Vector3(0,.09,.09)),FZ=E.z+.02,TOP=E.y+.12,BK=E.z-.2;
  if(HM.length){const ey=[].concat(...HM.map(m=>pts(m,n=>/^(Eye|Brown)$/.test(n)))),all=[].concat(...HM.map(m=>pts(m,()=>true)));if(ey.length){E=ey.reduce((a,b)=>a.add(b),new THREE.Vector3()).multiplyScalar(1/ey.length)}
    let fz=-1e9,ty=-1e9,bz=1e9;for(const q of all){if(Math.abs(q.y-E.y)<.03&&Math.abs(q.x-E.x)<.05)fz=Math.max(fz,q.z);ty=Math.max(ty,q.y);if(q.y>E.y)bz=Math.min(bz,q.z)}if(fz>-1e8)FZ=fz;if(ty>-1e8)TOP=ty;if(bz<1e8)BK=bz}
  const acc=new THREE.Group();acc.position.copy(E);grp.add(acc);const add=(geo,c,x,y,z,o={})=>{const q=mat({color:LIN(c),roughness:o.r??.6,metalness:o.m||0});const m=new THREE.Mesh(geo,q);m.position.set(x,y,z);m.castShadow=true;acc.add(m);return m};
  const fz=FZ-E.z+.012,tp=TOP-E.y,bk=BK-E.z,R=Math.max(.09,(tp+(fz-bk))/2*.55);
  if(p.glasses){const gm=p.glasses==='round';for(const sg of[-1,1]){const r=add(new THREE.TorusGeometry(.024,.0035,6,gm?20:4),'#1b140f',sg*.033,0,fz,{r:.35});if(!gm)r.rotation.z=PI/4}add(new THREE.BoxGeometry(.02,.004,.004),'#1b140f',0,.004,fz+.001);for(const sg of[-1,1]){const t=add(new THREE.BoxGeometry(.004,.004,fz-bk-.04),'#1b140f',sg*.056,.004,(fz+bk)/2+.02)}}
  if(p.hair==='bun'){add(new THREE.SphereGeometry(.048,14,10),p.hairC,0,tp-.02,bk+.03)}
  if(p.hair==='beanie'){const cy=tp-R*.78,cz=(fz+bk)/2-.012;const b=add(new THREE.SphereGeometry(R*1.06,20,12,0,TAU,0,PI*.55),p.hat,0,cy,cz,{r:.95});b.rotation.x=-.18;const bd=add(new THREE.TorusGeometry(R*1.02,.017,8,24),shade(p.hat,-.2),0,cy+.012,cz-.004,{r:.95});bd.rotation.x=PI/2-.18}
  if(p.hair==='curly'){srand(5);const cz=(fz+bk)/2-.02;for(let i=0;i<24;i++){const a=rnd()*TAU,el=rnd()*1.25-.15,z=Math.cos(a)*Math.cos(el)*R,x=Math.sin(a)*Math.cos(el)*R*1.05,y=Math.sin(el)*R+tp-R*.95;if(z>R*.45&&y<tp-.02)continue;add(new THREE.SphereGeometry(.036,8,6),p.hairC,x,y,z+cz,{r:.95})}}
  head.attach(acc);
  if(p.lanyard||p.scarf){const ch=s.getObjectByName('Chest')||head,cp=new THREE.Vector3(E.x,E.y-.2,FZ-.05),g2=new THREE.Group();g2.position.copy(cp);grp.add(g2);
    if(p.lanyard){const sm=mat({color:LIN('#c0392b'),roughness:.8});for(const sg of[-1,1]){const st=new THREE.Mesh(new THREE.BoxGeometry(.012,.2,.004),sm);st.position.set(sg*.04,-.06,.02);st.rotation.z=-sg*.3;st.rotation.x=-.2;g2.add(st)}const card=new THREE.Mesh(new THREE.BoxGeometry(.055,.08,.006),mat({color:LIN('#f0f0f0'),roughness:.5}));card.position.set(0,-.19,.05);g2.add(card)}
    if(p.scarf){const t=new THREE.Mesh(new THREE.TorusGeometry(.07,.026,8,18),mat({color:LIN(p.scarf),roughness:.9}));t.rotation.x=PI/2;t.position.set(0,.06,-.05);t.castShadow=true;g2.add(t)}
    ch.attach(g2)}
  if(p.phone){const w=s.getObjectByName('WristR')||s.getObjectByName('Wrist.R');if(w){const wp=new THREE.Vector3();w.getWorldPosition(wp);const ph=new THREE.Mesh(new THREE.BoxGeometry(.075,.14,.01),mat({color:LIN('#16181d'),emissive:LIN('#5a86c8'),emissiveIntensity:.8,roughness:.3}));ph.position.copy(wp).add(new THREE.Vector3(0,-.07,.05));grp.add(ph);w.attach(ph)}}
  grp.userData.head=new THREE.Object3D();return grp}

/* ---------- build the library ---------- */""")

R("{const c=buildChar(LOOK[id],h);", "{let c=null;try{c=buildCharM(id,LOOK[id],h)}catch(e){console.warn(e)}c=c||buildChar(LOOK[id],h);c.userData.id=id;")
R("  for(const c of CHARS){const dx=P.x-c.position.x","  for(const c of CHARS)if(c.userData.mixer)c.userData.mixer.update(dt);\n  for(const c of CHARS){const dx=P.x-c.position.x")
R("async function talk(id){const n=NPC[id];openPanel(n);","async function talk(id){const n=NPC[id];openPanel(n);{const ch=CHARS.find(c=>c.userData.id===id);if(ch&&ch.userData.talk)ch.userData.talk.reset().play()}")
open(p, 'w', encoding='utf-8').write(s)
print('ok')
