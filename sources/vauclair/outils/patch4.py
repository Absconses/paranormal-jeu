import sys
p = sys.argv[1]
s = open(p, encoding='utf-8').read()
def R(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt: raise SystemExit(f'count {n} != {cnt} for: {old[:90]!r}')
    s = s.replace(old, new)

# lighter blocking load: no stylised characters, WebP textures
R("const MLIST=['w_formal','w_casual','m_casual2','GreenChair_01',", "const MLIST=['GreenChair_01',")
R("i.src=AS+'t/'+k+'.jpg'", "i.src=AS+'t/'+k+'.webp'")
R("c=c||buildChar(LOOK[id],h);c.userData.id=id;", "c=c||buildChar(LOOK[id],h);c.userData.id=id;c.userData.h=h;")
R("if(ch&&ch.userData.talk)ch.userData.talk.reset().play()}",
  "if(ch&&ch.userData.talk){const t=ch.userData.talk.reset();t.play();if(ch.userData.idle)ch.userData.idle.crossFadeTo(t,.4,false)}}")
R("/* ---------- build the library ---------- */", r"""/* ---------- realistic people (Microsoft Rocketbox, MIT) ----------
   Loaded in the background once the building is up; the simple figures stand
   in until each one arrives, and stay if a download fails. */
const RBF={odile:'rb_odile',ines:'rb_ines',maxime:'rb_maxime'};
function buildCharR(G,h){const s=G.scene,grp=new THREE.Group();
  s.traverse(m=>{if(!m.isMesh)return;m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;
    const f=q=>{q.roughness=q.name==='opacity'?.85:.68;q.metalness=0;if(q.name==='opacity'){q.alphaTest=.45;q.transparent=false;q.side=THREE.DoubleSide}if(q.normalMap)q.normalScale.set(.8,.8);return q};
    m.material=Array.isArray(m.material)?m.material.map(f):f(m.material)});
  s.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(s),k=h/(b.max.y-b.min.y);s.scale.multiplyScalar(k);s.position.y-=b.min.y*k;grp.add(s);
  const mix=new THREE.AnimationMixer(s),A=n=>G.animations.find(a=>a.name===n),ic=A('Idle'),tc=A('Talk');
  const idle=ic?mix.clipAction(ic):null,tk=tc?mix.clipAction(tc):null;if(idle){idle.play();idle.time=Math.random()*ic.duration}
  if(tk){tk.setLoop(THREE.LoopOnce);tk.clampWhenFinished=true;mix.addEventListener('finished',e=>{if(e.action===tk&&idle){idle.reset().play();tk.crossFadeTo(idle,.6,false)}})}
  mix.update(.01);Object.assign(grp.userData,{mixer:mix,talk:tk,idle,head:new THREE.Object3D(),real:1});return grp}
function swapChar(id,G){const i=CHARS.findIndex(c=>c.userData.id===id);if(i<0)return;const o=CHARS[i],c=buildCharR(G,o.userData.h||1.7);
  Object.assign(c.userData,{id,ry:o.userData.ry,h:o.userData.h});c.position.copy(o.position);c.rotation.y=o.rotation.y;o.parent.add(c);o.parent.remove(o);CHARS[i]=c;
  if(typeof reshadow==='function')reshadow();window.__people=(window.__people||0)+1}
function loadPeople(){if(!THREE.GLTFLoader)return;const L=new THREE.GLTFLoader();
  for(const id in RBF)L.load(AS+'m/'+RBF[id]+'.glb',g=>{try{swapChar(id,g)}catch(e){console.warn(e)}},undefined,()=>{window.__people=(window.__people||0)+1})}

/* ---------- build the library ---------- */""")
R("requestAnimationFrame(frame);window.__done=1}", "requestAnimationFrame(frame);window.__done=1;loadPeople()}")
R("window.__t={P,", "window.__t={P,CHARS,")
open(p, 'w', encoding='utf-8').write(s)
print('ok')
