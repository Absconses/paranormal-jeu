import sys
p = sys.argv[1]
s = open(p, encoding='utf-8').read()

def R(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt:
        raise SystemExit(f'count {n} != {cnt} for: {old[:90]!r}')
    s = s.replace(old, new)

# ---- flat-rect recording (posters, windows) + wallBase memo
R("function shadowBox(x,X,Y,W,H){",
  "let FLAT=null,WB=null;\nfunction shadowBox(x,X,Y,W,H){if(FLAT)FLAT.push([X,Y,W,H]);")
R("function archWindow(x,X,Y,W,H,o={}){",
  "function archWindow(x,X,Y,W,H,o={}){if(FLAT)FLAT.push([X-.12,Y-.12,W+.24,H+.24]);")
R("function rectWindow(x,X,Y,W,H,o={}){",
  "function rectWindow(x,X,Y,W,H,o={}){if(FLAT)FLAT.push([X-.12,Y-.12,W+.24,H+.24]);")
R("function wallBase(x,w,h,o){\n  const p=o.paper;",
  "function wallBase(x,w,h,o){WB=o;\n  const p=o.paper;")
# wallpaper: real embossed fabric print instead of painted diamonds when textures loaded
R("x.fillStyle='rgba(0,0,0,.07)';for(let i=.15;i<w;i+=.32)",
  "if(HASTX&&o.fab){x.globalAlpha=.55;x.globalCompositeOperation='overlay';fillT(x,'fabric_g',FABT,0,0,w,h);x.globalCompositeOperation='source-over';x.globalAlpha=1}else if(HASTX){x.globalAlpha=.35;x.globalCompositeOperation='overlay';fillT(x,'plaster_g',1.5,0,0,w,h);x.globalCompositeOperation='source-over';x.globalAlpha=1}else{x.fillStyle='rgba(0,0,0,.07)';for(let i=.15;i<w;i+=.32)")
R("x.lineTo(i-.045,j);x.fill()}\n  const d=o.dado??1",
  "x.lineTo(i-.045,j);x.fill()}}\n  const d=o.dado??1")
R("if(d>0){x.fillStyle=wd;x.fillRect(0,h-d,w,d);",
  "if(d>0){x.fillStyle=wd;x.fillRect(0,h-d,w,d);if(HASTX){x.globalCompositeOperation='overlay';fillT(x,'wood_g',1.1,0,h-d,w,d);x.globalCompositeOperation='source-over'}")

# ---- wood: real walnut grain tinted to the requested colour, with its normal map
R("function woodCanvas(col,s=3){",
  "const WOODN={};\nfunction woodCanvas(col,s=3){if(HASTX){const{c,x}=mk(1,1,512),off=[(s*.37)%1,(s*.61)%1];x.fillStyle=col;x.fillRect(0,0,1,1);x.globalCompositeOperation='overlay';fillT(x,'wood_g',1,0,0,1,1,off);x.globalCompositeOperation='source-over';\n  if(NRM)c._n=WOODN[s]||(WOODN[s]=(()=>{const n=mk(1,1,256);fillT(n.x,'wood_n',1,0,0,1,1,off);return n.c})());return c}\n  ")

# ---- texture system (after mat())
R("function mat(o){return new THREE.MeshStandardMaterial(Object.assign({roughness:.9,metalness:0},o))}",
r"""const NTC=new Map();function NT(c){let t=NTC.get(c);if(!t){t=new THREE.CanvasTexture(c);t.anisotropy=ANISO;NTC.set(c,t)}return t}
function mat(o){if(o.map&&o.map.image&&o.map.image._n&&!o.normalMap){o.normalMap=NT(o.map.image._n);o.normalScale=new THREE.Vector2(.7,.7)}return new THREE.MeshStandardMaterial(Object.assign({roughness:.9,metalness:0},o))}

/* ---------- real CC0 textures & models (Poly Haven, Quaternius) ----------
   Loaded from ./assets/ before the world is built; if anything is missing the
   procedural canvas painting above is used instead, so the game always runs. */
const AS='assets/',TX={},MODELS={};let HASTX=false;const NRM=!LOW,FABT=1.4;
const TXL=['tiles_d','tiles_n','tiles_r','parquet_d','parquet_n','parquet_r','planks_d','planks_n','planks_r','carpet_d','carpet_n','wood_g','wood_n','fabric_n','fabric_g','plaster_n','plaster_g','ceil_n','book_d','book_n'];
const MLIST=['GreenChair_01','ClassicConsole_01','Chandelier_02','dining_chair_02','marble_bust_01','fancy_picture_frame_01','SchoolChair_01','potted_plant_04','standing_chalkboard_01'];
function loadAssets(onp){let n=0;const tot=TXL.length+MLIST.length,tick=()=>{n++;if(onp)onp(n/tot)};
  const tp=Promise.all(TXL.map(k=>new Promise(r=>{const i=new Image();i.onload=()=>{TX[k]=i;tick();r()};i.onerror=()=>{tick();r()};i.src=AS+'t/'+k+'.jpg'}))).then(()=>{HASTX=TXL.every(k=>TX[k])});
  let mp=Promise.resolve();if(THREE.GLTFLoader){const L=new THREE.GLTFLoader();mp=Promise.all(MLIST.map(k=>new Promise(r=>L.load(AS+'m/'+k+'.glb',g=>{MODELS[k]=g;tick();r()},undefined,()=>{tick();r()}))))}
  return Promise.race([Promise.all([tp,mp]),wait(25000)])}
function pat(x,n,tile,off){const i=TX[n],p=x.createPattern(i,'repeat'),k=tile/i.width;p.setTransform(new DOMMatrix([k,0,0,k,off?off[0]:0,off?off[1]:0]));return p}
function fillT(x,n,tile,X,Y,W,H,off){x.fillStyle=pat(x,n,tile,off);x.fillRect(X,Y,W,H)}
function bev(x,X,Y,W,H,b){x.fillStyle='rgb(128,186,232)';x.fillRect(X,Y,W,b);x.fillStyle='rgb(128,70,232)';x.fillRect(X,Y+H-b,W,b);x.fillStyle='rgb(70,128,232)';x.fillRect(X,Y,b,H);x.fillStyle='rgb(186,128,232)';x.fillRect(X+W-b,Y,b,H)}
function wallN(x,w,h,o,fl){const d=o.dado??1,F=(X,Y,W,H)=>{x.fillStyle='#8080ff';x.fillRect(X,Y,W,H)};
  fillT(x,o.fab?'fabric_n':'plaster_n',o.fab?FABT:1.5,0,0,w,h);
  if(d>0){fillT(x,'wood_n',1.1,0,h-d,w,d);for(let i=.08;i<w-.3;i+=.9)bev(x,i+.06,h-d+.12,.76,d-.36,.035);bev(x,0,h-d-.06,w,.07,.025)}
  F(0,h-.14,w,.14);bev(x,0,h-.14,w,.14,.025);F(0,0,w,.205);bev(x,0,0,w,.17,.035);for(const r of fl)F(r[0]-.02,r[1]-.02,r[2]+.04,r[3]+.04)}
function rug(x0,x1,z0,z1,paint,o={}){if(!HASTX)return;const w=x1-x0,d=z1-z0,c=mk(w,d,110);paint(c.x,w,d);const mo={map:texFrom(c),roughness:1};
  if(NRM){const n=mk(w,d,90);fillT(n.x,'carpet_n',.5,0,0,w,d);mo.normalMap=new THREE.CanvasTexture(n.c);mo.normalScale=new THREE.Vector2(.6,.6)}
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat(mo));m.position.set((x0+x1)/2,o.y||.006,(z0+z1)/2);m.rotation.x=-PI/2;m.receiveShadow=true;W3.add(m);return m}
function rugPaint(base,lines){return(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);x.globalAlpha=.55;x.globalCompositeOperation='overlay';fillT(x,'carpet_d',.5,0,0,w,h);x.globalCompositeOperation='source-over';x.globalAlpha=1;
  for(const[k,c,lw]of lines){x.strokeStyle=c;x.lineWidth=lw;x.strokeRect(k,k,w-2*k,h-2*k)}const g=x.createRadialGradient(w/2,h/2,.1,w/2,h/2,Math.max(w,h)*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.35)');x.fillStyle=g;x.fillRect(0,0,w,h)}}
function place(n,x,y,z,ry,o={}){const g=MODELS[n];if(!g)return null;const s=g.scene.clone();s.traverse(m=>{if(m.isMesh){m.castShadow=o.cast!==false;m.receiveShadow=true;const ms=Array.isArray(m.material)?m.material:[m.material];for(const q of ms)for(const k of['map','normalMap','roughnessMap','metalnessMap'])if(q[k])q[k].anisotropy=ANISO}});
  if(o.s)s.scale.setScalar(o.s);s.position.set(x,y,z);s.rotation.y=ry||0;W3.add(s);s.updateMatrixWorld(true);
  if(o.ob){const b=new THREE.Box3().setFromObject(s),k=o.ob===true?0:o.ob;obst(b.min.x+k,b.max.x-k,b.min.z+k,b.max.z-k)}return s}
function mbox(n){const g=MODELS[n];return g?new THREE.Box3().setFromObject(g.scene):null}""")

# ---- walls: add a normal map (fabric / plaster relief, moulded wood panels)
R("function wall(x0,z0,x1,z1,H,paint,holes=[],ppm=150){const len=Math.hypot(x1-x0,z1-z0),c=mk(len,H,ppm);paint(c.x,len,H);",
  "function wall(x0,z0,x1,z1,H,paint,holes=[],ppm=150){const len=Math.hypot(x1-x0,z1-z0),c=mk(len,H,ppm);WB=null;FLAT=[];paint(c.x,len,H);const wb=WB,fl=FLAT;FLAT=null;")
R("const t=texFrom(c);t.repeat.set(1/len,1/H);const m=new THREE.Mesh(new THREE.ShapeGeometry(s),mat({map:t}));",
  "const t=texFrom(c);t.repeat.set(1/len,1/H);const wo={map:t};if(wb&&HASTX&&NRM){const n=mk(len,H,Math.min(ppm,100));wallN(n.x,len,H,wb,fl);wo.normalMap=NT(n.c);wo.normalScale=new THREE.Vector2(.85,.85)}const m=new THREE.Mesh(new THREE.ShapeGeometry(s),mat(wo));")

# ---- slabs: tiled PBR floors, normal-mapped ceilings
R("function slab(x0,x1,z0,z1,y,paint,up,ppm,o={}){const w=x1-x0,d=z1-z0,c=mk(w,d,ppm);paint(c.x,w,d);const t=texFrom(c);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat(Object.assign({map:t},o)));",
  "function slab(x0,x1,z0,z1,y,paint,up,ppm,o={}){const w=x1-x0,d=z1-z0;o=Object.assign({},o);const tx=o.tex,np=o.np;delete o.tex;delete o.np;let mo;\n"
  "  if(tx&&HASTX){const T=(n,srgb)=>{const t=new THREE.Texture(TX[n]);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(w/tx.tile,d/tx.tile);t.anisotropy=ANISO;if(srgb)t.encoding=THREE.sRGBEncoding;t.needsUpdate=true;return t};\n"
  "    mo=Object.assign({map:T(tx.d,1)},o);mo.roughness=tx.rs??1;if(tx.r)mo.roughnessMap=T(tx.r);if(tx.n&&NRM){mo.normalMap=T(tx.n);mo.normalScale=new THREE.Vector2(tx.ns||1,tx.ns||1)}if(tx.tint)mo.color=new THREE.Color(tx.tint)}\n"
  "  else{const c=mk(w,d,ppm);paint(c.x,w,d);mo=Object.assign({map:texFrom(c)},o);if(np&&HASTX&&NRM){const n=mk(w,d,Math.min(ppm,60));np(n.x,w,d);mo.normalMap=NT(n.c)}}\n"
  "  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat(mo));")
R("slab(x0,x1,z0,z1,0,P.floor,true,P.fppm||90,P.fo||{roughness:.55});slab(x0,x1,z0,z1,H,P.ceil,false,50);",
  "slab(x0,x1,z0,z1,0,P.floor,true,P.fppm||90,Object.assign({},P.fo||{roughness:.55},{tex:P.ftex}));slab(x0,x1,z0,z1,H,P.ceil,false,50,{np:CEILN});")
R("const E=.06;", "const E=.06;const CEILN=(x,w,h)=>fillT(x,'ceil_n',1.6,0,0,w,h);")

# ---- books: cloth grain + gilt bands on the spines
R("mk2(BOOKM,BOOKC,mat({roughness:.7}))", "mk2(BOOKM,BOOKC,mat(bookMat()))")
R("function flushInstanced(){",
  "function bookMat(){if(!HASTX)return{roughness:.7};const{c,x}=mk(1,1,512);fillT(x,'book_d',1,0,0,1,1);x.fillStyle='rgba(255,240,205,.95)';for(const y of[.085,.125,.865,.9])x.fillRect(0,y,1,y===.125||y===.865?.008:.022);x.fillStyle='rgba(0,0,0,.22)';x.fillRect(0,0,1,.04);x.fillRect(0,.96,1,.04);\n"
  "  const o={map:texFrom(c),roughness:.62};if(NRM){const n=mk(1,1,256);fillT(n.x,'book_n',.5,0,0,1,1);o.normalMap=NT(n.c);o.normalScale=new THREE.Vector2(.8,.8)}return o}\n"
  "function flushInstanced(){")

open(p, 'w', encoding='utf-8').write(s)
print('ok')
