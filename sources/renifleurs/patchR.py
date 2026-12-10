# Renifleur: real textures, CC0 props, realistic people (run after patch1.py on build.py output)
import sys, re
p = sys.argv[1]
s = open(p, encoding='utf-8').read()
def R(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt: raise SystemExit(f'count {n} != {cnt} for: {old[:90]!r}')
    s = s.replace(old, new)
R('<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>',
  '<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>\n<script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js"></script>')
R("const TXL=[", "const TXL=['stone_d','stone_n','stone_r','corr_d','corr_n','corr_r','beton_d','beton_n','beton_r','platre_d','platre_n','platre_r','lambris_d','lambris_n','lambris_r',")
s = re.sub(r"const MLIST=\[[^\]]*\];", "const MLIST=['metal_office_desk','drawer_cabinet','metal_tool_chest','metal_toolbox','steel_frame_shelves_01','Barrel_01','metal_jerrycan','old_military_compressor','ladder_sectioned_01','hanging_industrial_lamp','cassette_player','retro_multimeter','office_notepads','desk_lamp_arm_01','mid_century_lounge_chair','ArmChair_01','wooden_crate_01','korean_fire_extinguisher_01','standing_chalkboard_01','power_box_01','tool_cart','hand_truck','tire_pump','nord262'];", s, count=1)
R("i.src=AS+'t/'+k+'.jpg'", "i.src=AS+'t/'+k+'.webp'")
R("for(const c of CHARS){if(!c.visible)continue;", "for(const c of CHARS)if(c.visible&&c.userData.mixer)c.userData.mixer.update(dt);\n  for(const c of CHARS){if(!c.visible)continue;")
R("async function talk(id){const n=NPC[id];openPanel(n);",
  "async function talk(id){const n=NPC[id];openPanel(n);{const ch=CH[id];if(ch&&ch.userData.talk){const t=ch.userData.talk.reset();t.play();if(ch.userData.idle)ch.userData.idle.crossFadeTo(t,.4,false)}}")
R("function placeNPC(id,x,z,ry){", r"""const RBF={josiane:'rb_josiane',marc:'rb_marc',enzo:'rb_enzo',directeur:'rb_directeur',avocat:'rb_avocat',comte:'rb_comte'},RBH={josiane:1.66,marc:1.78,enzo:1.72,directeur:1.76,avocat:1.75,comte:1.8};
function buildCharR(G,h){const s=G.scene,grp=new THREE.Group();
  s.traverse(m=>{if(!m.isMesh)return;m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;
    const f=q=>{q.roughness=q.name==='opacity'?.85:.68;q.metalness=0;if(q.name==='opacity'){q.alphaTest=.45;q.transparent=false;q.side=THREE.DoubleSide}if(q.normalMap)q.normalScale.set(.8,.8);return q};
    m.material=Array.isArray(m.material)?m.material.map(f):f(m.material)});
  s.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(s),k=h/(b.max.y-b.min.y);s.scale.multiplyScalar(k);s.position.y-=b.min.y*k;grp.add(s);
  const mix=new THREE.AnimationMixer(s),A=n=>G.animations.find(a=>a.name===n),ic=A('Idle'),tc=A('Talk');
  const idle=ic?mix.clipAction(ic):null,tk=tc?mix.clipAction(tc):null;if(idle){idle.play();idle.time=Math.random()*ic.duration}
  if(tk){tk.setLoop(THREE.LoopOnce);tk.clampWhenFinished=true;mix.addEventListener('finished',e=>{if(e.action===tk&&idle){idle.reset().play();tk.crossFadeTo(idle,.6,false)}})}
  mix.update(.01);Object.assign(grp.userData,{mixer:mix,talk:tk,idle,head:new THREE.Object3D(),real:1});return grp}
function swapChar(id,G){const o=CH[id];if(!o)return;const c=buildCharR(G,RBH[id]||1.7),i=CHARS.indexOf(o);
  Object.assign(c.userData,{id,ry:o.userData.ry});c.position.copy(o.position);c.rotation.y=o.rotation.y;c.visible=o.visible;
  o.parent.add(c);o.parent.remove(o);CH[id]=c;if(i>=0)CHARS[i]=c;
  if(typeof reshadow==='function')reshadow();window.__people=(window.__people||0)+1}
function loadPeople(){if(!THREE.GLTFLoader)return;const L=new THREE.GLTFLoader();
  for(const id in RBF)L.load(AS+'m/'+RBF[id]+'.glb',g=>{try{swapChar(id,g)}catch(e){console.warn(e);window.__people=(window.__people||0)+1}},undefined,()=>{window.__people=(window.__people||0)+1})}
function placeNPC(id,x,z,ry){""")
R("function start(data){buildWorld();",
  "async function start(data){const b=$('#bStart'),note=document.createElement('div');note.id='loadNote';note.style.cssText='margin-top:8px;font-size:13px;opacity:.8;text-align:center';note.textContent='Chargement de l’aérodrome… 0 %';b.after(note);\n"
  "  try{await loadAssets(f=>{note.textContent='Chargement de l’aérodrome… '+Math.round(f*100)+' %'})}catch(e){}note.remove();\n"
  "  buildWorld();")
R("resize();hud();requestAnimationFrame(frame)}", "resize();hud();requestAnimationFrame(frame);window.__done=1;loadPeople()}")
R("$('#bStart').onclick=()=>{", "$('#bStart').onclick=()=>{if(!window.__done)return;")
R("window.__t={P,", "window.__t={P,CHARS,")
open(p, 'w', encoding='utf-8').write(s)
print('ok')
