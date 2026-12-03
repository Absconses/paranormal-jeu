import sys
p = sys.argv[1]
s = open(p, encoding='utf-8').read()

def R(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt:
        raise SystemExit(f'count {n} != {cnt} for: {old[:90]!r}')
    s = s.replace(old, new)

# wall coverings: embossed fabric in hall, corridor, reading room; plaster in the office
R("const hp={paper:'#8a6a45'};", "const hp={paper:'#8a6a45',fab:1};")
R("const cp={paper:'#5e5a4c',wood:'#3b2416',trim:'#8f8672',dado:.95};", "const cp={paper:'#5e5a4c',wood:'#3b2416',trim:'#8f8672',dado:.95,fab:1};")
R("const sp={paper:'#4a4a52',wood:'#2e1d12',trim:'#8a8273'}", "const sp={paper:'#4a4a52',wood:'#2e1d12',trim:'#8a8273',fab:1}")

# floors
R("    fo:{roughness:.28,metalness:.05}\n",
  "    fo:{roughness:.28,metalness:.05},ftex:{d:'tiles_d',n:'tiles_n',r:'tiles_r',tile:2.4,rs:.7}\n")
R("ceil(x,w,h){x.fillStyle='#3a3530';x.fillRect(0,0,w,h)},fo:{roughness:.42}",
  "ceil(x,w,h){x.fillStyle='#3a3530';x.fillRect(0,0,w,h)},fo:{roughness:.42},ftex:{d:'parquet_d',n:'parquet_n',r:'parquet_r',tile:1.6,rs:.75,tint:'#c9b6a0'}")
R("},fo:{roughness:.95}\n  },{E:[{a:1.6,b:2.7,h:2.2}]});",
  "},fo:{roughness:.95},ftex:{d:'carpet_d',n:'carpet_n',tile:1,ns:.7,tint:'#b9c4d0'}\n  },{E:[{a:1.6,b:2.7,h:2.2}]});")
R("x.fillRect(0,1.91,w,.04)},true,100,{roughness:.6});",
  "x.fillRect(0,1.91,w,.04)},true,100,{roughness:.6,tex:{d:'planks_d',n:'planks_n',r:'planks_r',tile:2,rs:.85,tint:'#8a6a52'}});\n"
  "  rug(-10.2,-6,-2.65,-1.35,rugPaint('#4a1518',[[.1,'#c9a55a',.04]]));")
R("slab(-10.2,-6,-3.4,-.6,3,(x,w,h)=>{x.fillStyle='#6f6a5c';x.fillRect(0,0,w,h)},false,40);",
  "slab(-10.2,-6,-3.4,-.6,3,(x,w,h)=>{x.fillStyle='#6f6a5c';x.fillRect(0,0,w,h)},false,40,{np:CEILN});")
# rugs
R("  walk(-6,6,-6,6);\n", "  walk(-6,6,-6,6);\n  rug(-2.6,2.6,-1.6,2.6,rugPaint('#5a1a1f',[[.2,'#c9a55a',.06],[.4,'#c9a55a',.02]]));\n")
R("  walk(-19.2,-10.2,-8,4);\n", "  walk(-19.2,-10.2,-8,4);\n  rug(-17,-13.8,-3.8,-.2,rugPaint('#2a3350',[[.2,'#8f7a4a',.05],[.32,'#8f7a4a',.015]]));\n")

# corridor: real gilt frame replaces the middle painted one on each wall
R("const frames=(x,w,h,s)=>{srand(s);for(let i=0;i<3;i++){const fx=.55+i*1.3,fy=h-2.05+rnd()*.15,fw=.6,fh=.75;",
  "const frames=(x,w,h,s)=>{srand(s);for(let i=0;i<3;i++){const fx=.55+i*1.3,fy=h-2.05+rnd()*.15,fw=.6,fh=.75;if(i===1&&MODELS.fancy_picture_frame_01)continue;")
R("  casing(-10.2,-3.4,-.6,3,.3,'#2e1d12');\n",
  "  casing(-10.2,-3.4,-.6,3,.3,'#2e1d12');\n  place('fancy_picture_frame_01',-8.05,1.55,-3.4,0,{s:1.3});place('fancy_picture_frame_01',-8.15,1.6,-.6,PI,{s:1.3});\n")

# hall: chandeliers, plants, waiting corner, chalkboard
R("  pend([-2.5,4.4,-1]);pend([2.5,4.4,1.5]);",
  "  for(const p of[[-2.5,4.4,-1],[2.5,4.4,1.5]])if(!chandelier(p))pend(p);")
R("  plant(5.3,5.3);plant(-5.3,5.4);plant(5.3,-5.3);",
  "  for(const[a,b]of[[5.3,5.3],[-5.3,5.4],[5.3,-5.3]])if(!place('potted_plant_04',a,0,b,a*b,{s:2.6,ob:.05}))plant(a,b);\n"
  "  place('ClassicConsole_01',0,0,5.63,PI,{ob:0});place('GreenChair_01',-1.3,0,5.25,PI-.25,{ob:.06});place('GreenChair_01',1.3,0,5.25,PI+.25,{ob:.06});\n"
  "  if(place('standing_chalkboard_01',4.25,0,-3.05,-PI/2+.55,{ob:.05}))chalkText(4.25,-3.05,-PI/2+.55);")
# reading room + office chairs, bust
R("for(const[cx,cz,ry]of[[-14.75,-2.6,-PI/2],[-14.75,-1.4,-PI/2],[-16.45,-2,PI/2]])chair(cx,cz,ry);",
  "for(const[cx,cz,ry]of[[-14.75,-2.6,-PI/2],[-14.75,-1.4,-PI/2],[-16.45,-2,PI/2]])if(!place('dining_chair_02',cx,0,cz,ry,{ob:.08}))chair(cx,cz,ry);\n"
  "  if(MODELS.marble_bust_01){box(.44,1.02,.44,[-12.4,.51,3.1],{color:'#cfc8b8',roughness:.45});box(.52,.06,.52,[-12.4,1.05,3.1],{color:'#d9d2c2',roughness:.4});box(.52,.08,.52,[-12.4,.04,3.1],{color:'#bdb5a3',roughness:.5});place('marble_bust_01',-12.4,1.08,3.1,PI+.35);obst(-12.66,-12.14,2.84,3.36)}")
R("chair(-8.7,2.75,PI);", "if(!place('SchoolChair_01',-8.7,0,2.75,PI+.15,{ob:.06}))chair(-8.7,2.75,PI);place('potted_plant_04',-9.7,0,5.3,1,{s:2.6,ob:.05});")

# helpers
R("function pend(p){",
  "function chandelier(p){if(!MODELS.Chandelier_02)return false;const top=p[1]-.55,c=place('Chandelier_02',p[0],top-.91*1.5,p[2],.3,{s:1.5,cast:false});\n"
  "  c.traverse(m=>{if(m.isMesh){const q=m.material=m.material.clone();if(/shade|lamp|glass|fabric/i.test(q.name+m.name)||(q.color&&q.color.r>.6&&q.color.g>.6)){q.emissive=new THREE.Color(0xffc37a);q.emissiveIntensity=.55;if(q.map)q.emissiveMap=q.map}}});\n"
  "  const cord=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,.56,6),mat({color:new THREE.Color('#6b5a35'),metalness:.6,roughness:.4}));cord.position.set(p[0],p[1]-.28,p[2]);W3.add(cord);\n"
  "  const rose=new THREE.Mesh(new THREE.CylinderGeometry(.09,.06,.05,16),mat({color:new THREE.Color('#8a7444'),metalness:.6,roughness:.4}));rose.position.set(p[0],p[1]-.025,p[2]);W3.add(rose);return true}\n"
  "function chalkText(x,z,ry){const c=document.createElement('canvas');c.width=512;c.height=720;const g=c.getContext('2d');g.fillStyle='rgba(0,0,0,0)';g.fillRect(0,0,512,720);g.fillStyle='rgba(240,238,228,.88)';g.textAlign='center';\n"
  "  const L=[['Ce soir','bold 64px \"Special Elite\",Georgia,serif',110],['NOCTURNE','bold 84px Georgia,serif',215],['jusqu’à 21 h 30','46px Georgia,serif',300],['~','60px Georgia,serif',375],['Club lecture','44px Georgia,serif',455],['jeudi · salle du','40px Georgia,serif',525],['fonds ancien','40px Georgia,serif',580]];\n"
  "  for(const[t,f,y]of L){g.font=f;g.fillText(t,256,y)}g.fillStyle='rgba(240,238,228,.12)';srand(9);for(let i=0;i<90;i++)g.fillRect(rnd()*512,rnd()*720,rnd()*40,2);\n"
  "  const m=new THREE.Mesh(new THREE.PlaneGeometry(.62,.87),new THREE.MeshStandardMaterial({map:texFrom(c),transparent:true,roughness:1,depthWrite:false}));const gp=new THREE.Group();gp.position.set(x,0,z);gp.rotation.y=ry;m.position.set(0,.98,.18);m.rotation.x=-.24;gp.add(m);W3.add(gp)}\n"
  "function pend(p){")

# boot: wait for assets (with progress on the start button) before building the world
R("function start(data){buildWorld();",
  "async function start(data){const b=$('#bStart'),lbl=b.textContent;b.disabled=true;b.textContent='Chargement des décors… 0 %';\n"
  "  try{await loadAssets(f=>{b.textContent='Chargement des décors… '+Math.round(f*100)+' %'})}catch(e){}b.disabled=false;b.textContent=lbl;\n"
  "  buildWorld();")
R('<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>',
  '<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>\n<script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js"></script>')
R("resize();hud();requestAnimationFrame(frame)}","resize();hud();requestAnimationFrame(frame);window.__done=1}")
open(p, 'w', encoding='utf-8').write(s)
print('ok')
