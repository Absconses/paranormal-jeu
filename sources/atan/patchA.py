# Atan: real textures, CC0 furniture, realistic people (run after patch1.py on build.py output)
import sys, os
p = sys.argv[1]
s = open(p, encoding='utf-8').read()
def R(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt: raise SystemExit(f'count {n} != {cnt} for: {old[:90]!r}')
    s = s.replace(old, new)
CHAND = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'chand.js'), encoding='utf-8').read().rstrip('\n')

R('<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>',
  '<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>\n<script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js"></script>')
# asset lists: WebP textures + stone; only the furniture this manor uses
R("const TXL=[", "const TXL=['stone_g','stone_n','flag_d','flag_n','flag_r',")
R("'parquet_d','parquet_n','parquet_r',", "")
import re
s = re.sub(r"const MLIST=\[[^\]]*\];", "const MLIST=['GreenChair_01','Chandelier_02','dining_chair_02','potted_plant_04','desk_antique','workbench','cardboard_boxes','tea_set','printer3d','fancy_picture_frame_01'];", s, count=1)
R("i.src=AS+'t/'+k+'.jpg'", "i.src=AS+'t/'+k+'.webp'")

# stone walls: real masonry pattern overlaid on the wall colour, with relief
R("function stoneBase(x,w,h,o={}){const c=o.c||'#5a5650';x.fillStyle=shade(c,-.35);x.fillRect(0,0,w,h);srand(o.s||5);const bh=o.bh||.42;",
  "function stoneBase(x,w,h,o={}){const c=o.c||'#5a5650';x.fillStyle=shade(c,-.35);x.fillRect(0,0,w,h);srand(o.s||5);const bh=o.bh||.42;\n"
  "  if(HASTX){x.fillStyle=shade(c,-.08);x.fillRect(0,0,w,h);x.globalAlpha=.95;x.globalCompositeOperation='overlay';fillT(x,'stone_g',1.9,0,0,w,h,[(o.s||0)*.37,0]);x.globalCompositeOperation='source-over';x.globalAlpha=1;WB={stone:1};\n"
  "    const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,`rgba(0,0,0,${o.top??.55})`);g.addColorStop(.5,'rgba(0,0,0,.05)');g.addColorStop(1,'rgba(0,0,0,.4)');x.fillStyle=g;x.fillRect(0,0,w,h);return}")
R("function wallN(x,w,h,o,fl){", "function wallN(x,w,h,o,fl){if(o.stone){fillT(x,'stone_n',1.9,0,0,w,h);for(const r of fl){x.fillStyle='#8080ff';x.fillRect(r[0]-.02,r[1]-.02,r[2]+.04,r[3]+.04)}return}")

# rooms
R("const hp={paper:'#3d4a3f'", "const hp={fab:1,paper:'#3d4a3f'")
R("const bp={paper:'#5a2f2a'", "const bp={fab:1,paper:'#5a2f2a'")
R("fo:{roughness:.3,metalness:.05}", "fo:{roughness:.3,metalness:.05},ftex:{d:'tiles_d',n:'tiles_n',r:'tiles_r',tile:1.5,rs:.7,tint:'#b8b0a0'}")
R("fo:{roughness:.45}", "fo:{roughness:.45},ftex:{d:'planks_d',n:'planks_n',r:'planks_r',tile:2,rs:.8,tint:'#8a6a52'}")
R("fo:{roughness:.5}", "fo:{roughness:.5},ftex:{d:'flag_d',n:'flag_n',r:'flag_r',tile:2.6,rs:.9,tint:'#8f8a80'}")
R("fo:{roughness:.9}", "fo:{roughness:.9},ftex:{d:'planks_d',n:'planks_n',r:'planks_r',tile:2,rs:1,ns:1.3,tint:'#4e3e30'}")
R("fo:{roughness:.95}", "fo:{roughness:.95},ftex:{d:'flag_d',n:'flag_n',r:'flag_r',tile:2.2,rs:1,tint:'#5e5a54'}")
R("plant(2.5,5.3);", "if(!place('potted_plant_04',2.5,0,5.3,.7,{s:2.6,ob:.05}))plant(2.5,5.3);rug(-1.8,1.8,-2,4.4,rugPaint('#45161a',[[.2,'#c9a55a',.05],[.36,'#c9a55a',.015]]));")
R("pend([0,4.2,1.5]);", "if(!chandelier([0,4.2,1.5]))pend([0,4.2,1.5]);")
R("chair(-8.3,2.75,PI);", "if(!place('dining_chair_02',-8.3,0,2.75,PI,{ob:.08}))chair(-8.3,2.75,PI);rug(-8.8,-5,-2.4,1.2,rugPaint('#2a3350',[[.2,'#8f7a4a',.05]]));")
R("for(const ax of[-8.2,-5.8]){box(.8,.42,.8", "for(const ax of[-8.2,-5.8])if(MODELS.GreenChair_01){place('GreenChair_01',ax,0,-.85,PI,{ob:0});obst(ax-.45,ax+.45,-1.35,-.4)}else{box(.8,.42,.8")
R("function pend(p){", CHAND + "\nfunction pend(p){")

# realistic people (Microsoft Rocketbox, MIT), loaded after the manor is built
R("CH.kevin.add(cam);", "cam.userData.keep=1;CH.kevin.add(cam);")
R("ln.position.set(.22,1.52,.35);CH.kevin.add(ln)", "ln.position.set(.22,1.52,.35);ln.userData.keep=1;CH.kevin.add(ln)")
R("for(const c of CHARS){if(!c.visible)continue;", "for(const c of CHARS)if(c.visible&&c.userData.mixer)c.userData.mixer.update(dt);\n  for(const c of CHARS){if(!c.visible)continue;")
R("async function talk(id){const n=NPC[id];openPanel(n);",
  "async function talk(id){const n=NPC[id];openPanel(n);{const ch=CH[id];if(ch&&ch.userData.talk){const t=ch.userData.talk.reset();t.play();if(ch.userData.idle)ch.userData.idle.crossFadeTo(t,.4,false)}}")
R("function placeNPC(id,x,z,ry){", r"""const RBF={igor:'rb_igor',atan:'rb_atan',paul:'rb_paul',kevin:'rb_kevin'},RBH={igor:1.58,atan:1.76,paul:1.8,kevin:1.74};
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
  for(const k of o.children.filter(q=>q.userData.keep))c.add(k);o.parent.add(c);o.parent.remove(o);CH[id]=c;if(i>=0)CHARS[i]=c;
  if(typeof reshadow==='function')reshadow();window.__people=(window.__people||0)+1}
function loadPeople(){if(!THREE.GLTFLoader)return;const L=new THREE.GLTFLoader();
  for(const id in RBF)L.load(AS+'m/'+RBF[id]+'.glb',g=>{try{swapChar(id,g)}catch(e){console.warn(e);window.__people=(window.__people||0)+1}},undefined,()=>{window.__people=(window.__people||0)+1})}
/* vrais véhicules (Sketchfab, comrade1280, CC BY 4.0) : remplacent les blocs de la voiture et de la camionnette */
function swapVehicle(G,g,keep){for(const k of [...G.children])if(!keep.includes(k))G.remove(k);const s=g.scene;
  s.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true;const q=m.material;if(q.map)q.map.anisotropy=ANISO;if(q.transparent){q.depthWrite=false;m.castShadow=false}}});for(const k of keep)k.visible=true;G.add(s);if(typeof reshadow==='function')reshadow();window.__veh=(window.__veh||0)+1}
function loadVehicles(){if(!THREE.GLTFLoader)return;const L=new THREE.GLTFLoader();
  L.load(AS+'m/car_wagon.glb',g=>{try{swapVehicle(carG,g,[])}catch(e){console.warn(e)}});
  L.load(AS+'m/van_tele.glb',g=>{try{swapVehicle(vanG,g,vanG.children.filter(k=>k.userData.keep))}catch(e){console.warn(e)}})}
function placeNPC(id,x,z,ry){""")

# boot: load the light decor first (progress shown under the start button), then build
R("function start(data){buildWorld();",
  "async function start(data){const b=$('#bStart'),note=document.createElement('div');note.id='loadNote';note.style.cssText='margin-top:8px;font-size:13px;opacity:.8;text-align:center';note.textContent='Chargement du manoir… 0 %';b.after(note);\n"
  "  try{await loadAssets(f=>{note.textContent='Chargement du manoir… '+Math.round(f*100)+' %'})}catch(e){}note.remove();\n"
  "  buildWorld();")
R("resize();hud();requestAnimationFrame(frame)}", "resize();hud();requestAnimationFrame(frame);window.__done=1;loadPeople();loadVehicles()}")
R("$('#bStart').onclick=()=>{", "$('#bStart').onclick=()=>{if(!window.__done)return;")
R("window.__t={P,", "window.__t={P,CHARS,get carG(){return carG},get vanG(){return vanG},get teaG(){return teaG},")
open(p, 'w', encoding='utf-8').write(s)
print('ok')
