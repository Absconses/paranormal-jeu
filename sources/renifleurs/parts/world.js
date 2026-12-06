/* ---------- build l'aérodrome (1979) : hangar, bureau de Pétrolia, salle d'essais ---------- */
const hsList=[],CH={},CHARS=[],LSET={han:[],bur:[],sal:[]};
let LOCKER=null,TVS=null;
function L(set,l){LSET[set].push(l);return l}
function placeNPC(id,x,z,ry){const c=CH[id];c.visible=true;c.position.set(x,0,z);c.rotation.y=ry;c.userData.ry=ry}
function hideNPC(id){CH[id].visible=false}
function ptex(n,rx,ry,srgb){if(!HASTX||!TX[n])return null;const t=new THREE.Texture(TX[n]);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=ANISO;if(srgb)t.encoding=THREE.sRGBEncoding;t.needsUpdate=true;return t}
function cvPlane(w,h,ppm,paint,p,ry,basic){const{c,x}=mk(w,h,ppm);paint(x,w,h,c);const t=texFrom(c);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),basic?new THREE.MeshBasicMaterial({map:t,toneMapped:false}):mat({map:t,roughness:.8}));m.position.set(...p);m.rotation.y=ry||0;W3.add(m);return m}
function sign(w,h,txt,p,ry,o={}){return cvPlane(w,h,220,(x,W,H)=>{x.fillStyle=o.bg||'#1f3f6e';x.fillRect(0,0,W,H);x.strokeStyle=o.fg||'#f3efe2';x.lineWidth=.03;x.strokeRect(.04,.04,W-.08,H-.08);T(x,txt,W/2,H/2+.01,o.size||H*.45,{c:o.fg||'#f3efe2',w:700,f:'Arial,sans-serif',max:W-.16})},p,ry,o.basic)}
function frameDoc(w,h,p,ry,paint){const fr=mat({color:new THREE.Color('#8a6a2a'),roughness:.4,metalness:.5});const g=new THREE.Mesh(new THREE.BoxGeometry(w+.08,h+.08,.03),fr);g.position.set(...p);g.rotation.y=ry;W3.add(g);
  const pp=[p[0]+Math.sin(ry)*.018,p[1],p[2]+Math.cos(ry)*.018];return cvPlane(w,h,500,paint,pp,ry)}
/* murs pleins texturés (PBR) */
function pwall(x0,z0,x1,z1,h,m,tile,y0=0){const len=Math.hypot(x1-x0,z1-z0),cx=(x0+x1)/2,cz=(z0+z1)/2,ry=Math.atan2(-(z1-z0),x1-x0);const me=new THREE.Mesh(new THREE.PlaneGeometry(len,h),m.clone());
  const uv=me.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*len/tile,uv.getY(i)*h/tile);uv.needsUpdate=true;me.position.set(cx,y0+h/2,cz);me.rotation.y=ry;me.receiveShadow=true;W3.add(me);return me}
function buildWorld(){
  W3.add(new THREE.HemisphereLight(0xdfe4ee,0x1a1612,.25));
  /* ===================== le hangar ===================== */
  slab(-15,15,-12,12,0,(x,w,h)=>{x.fillStyle='#6a6a66';x.fillRect(0,0,w,h)},true,10,{tex:{d:'beton_d',n:'beton_n',r:'beton_r',tile:4,rs:1,tint:'#d0ccc4'},roughness:1});
  /* lignes de peinture au sol */
  for(const zz of[-11,10.6])box(28,.005,.12,[0,.004,zz],{color:'#c9a530',roughness:.8},false);for(const xx of[-6.5,6.5])box(.12,.005,22,[xx,.004,0],{color:'#c9a530',roughness:.8},false);
  walk(-15,15,-12,12);
  {const cm=pbr('corr',{tint:'#9aa49c',rough:.7,fb:'#7a847c'});pwall(-15,12,-15,-12,9,cm,2.4);pwall(15,-12,15,12,9,cm,2.4);pwall(15,12,-15,12,9,cm,2.4);
    /* grande porte coulissante au nord */
    const dm=pbr('corr',{tint:'#7a8a8e',rough:.6,fb:'#6a7a7e'});pwall(-15,-12,15,-12,9,dm,2);for(let i=-3;i<=3;i++)box(.18,8.6,.15,[i*4.3,4.3,-11.9],{color:'#3a4044',metalness:.6,roughness:.5});box(30,.3,.3,[0,8.7,-11.85],{color:'#3a4044',metalness:.6,roughness:.5});
    slab(-15,15,-12,12,9,(x,w,h)=>{x.fillStyle='#2a2c2e';x.fillRect(0,0,w,h)},false,6);
    /* charpente métallique */
    const tm=metal('#4a5054',.6,.3);for(let z=-10;z<=10;z+=5){const b=new THREE.Mesh(new THREE.BoxGeometry(30,.4,.2),tm);b.position.set(0,8.6,z);W3.add(b);for(let k=-6;k<=6;k++){const d=new THREE.Mesh(new THREE.BoxGeometry(.08,1.6,.08),tm);d.position.set(k*2.2,7.9,z);d.rotation.z=(k%2?.6:-.6);W3.add(d)}const lo=new THREE.Mesh(new THREE.BoxGeometry(30,.2,.15),tm);lo.position.set(0,7.1,z);W3.add(lo)}
    /* fenêtres hautes */
    for(const s of[-1,1])for(let z=-9;z<=9;z+=4.5){const g=new THREE.Mesh(new THREE.PlaneGeometry(3,1.2),new THREE.MeshBasicMaterial({color:0x9fb4c8,toneMapped:false}));g.position.set(s*14.97,7.2,z);g.rotation.y=-s*PI/2;W3.add(g)}}
  buildPlane(0,-1.5);
  blackBox(-3.2,.95,3.4,.3);
  if(!place('tool_cart',-3.2,0,3.4,.3,{s:1,ob:.02}))box(.9,.9,.6,[-3.2,.45,3.4],{color:'#8a2a22'});
  /* coin atelier, mur ouest */
  if(!place('metal_office_desk',-12.6,0,6.2,PI/2,{ob:.02}))box(1.5,.75,.8,[-12.6,.37,6.2],{color:'#5a6a6a'});
  {const{c,x}=mk(.36,.26,500);x.fillStyle='#2f5a3a';x.fillRect(0,0,.36,.26);x.fillStyle='#e9e2c8';x.fillRect(.03,.03,.3,.2);T(x,'CARNET DE VOLS',.18,.08,.03,{c:'#2f5a3a',w:700,f:'Arial,sans-serif'});T(x,'AIR PROSPECTION',.18,.13,.022,{c:'#2f5a3a',f:'Arial,sans-serif'});const m=new THREE.Mesh(new THREE.PlaneGeometry(.36,.26),mat({map:texFrom(c),roughness:.8}));m.rotation.x=-PI/2;m.rotation.z=.3;m.position.set(-12.5,.77,6.5);W3.add(m)}
  rotaryPhone(-12.6,.76,5.6,PI/2+.3,'#2a2a2c');place('desk_lamp_arm_01',-12.9,.76,7,PI/2,{cast:false});
  place('mid_century_lounge_chair',-11.4,0,6.4,-PI/2,{ob:.05});
  /* carte murale des gisements */
  frameDoc(2.4,1.6,[-14.95,2.2,1],PI/2,(x,w,h)=>{x.fillStyle='#e8e2cc';x.fillRect(0,0,w,h);T(x,'GISEMENTS D’HYDROCARBURES CONNUS · 1975',w/2,.09,.06,{c:'#1c3a5a',w:700,max:2.2});
    x.fillStyle='#d8d0b0';x.strokeStyle='#5a6a7a';x.lineWidth=.008;x.beginPath();const F=[[.7,.25],[1.05,.2],[1.3,.32],[1.55,.3],[1.75,.45],[1.7,.7],[1.75,.95],[1.6,1.25],[1.5,1.45],[1.15,1.5],[.85,1.42],[.65,1.2],[.7,.95],[.45,.75],[.25,.6],[.45,.5]];x.moveTo(F[0][0],F[0][1]);F.forEach(p=>x.lineTo(p[0],p[1]));x.closePath();x.fill();x.stroke();
    for(const[px,py,l]of[[.82,1.38,'Lacq'],[.78,1.18,'Parentis'],[1.2,.55,'Bassin parisien']]){x.fillStyle='#b8322a';x.beginPath();x.arc(px,py,.025,0,TAU);x.fill();T(x,l,px+.05,py,.04,{c:'#222',a:'left'})}T(x,'Institut français du pétrole',w-.3,h-.06,.035,{c:'#555',a:'right'})});
  /* établi et outillage */
  if(!place('metal_tool_chest',-14.4,0,-4,PI/2,{ob:.02}))box(.6,1,1.2,[-14.4,.5,-4],{color:'#8a2a22'});
  place('metal_toolbox',-13.6,0,-6.4,1.2,{ob:.02});place('old_military_compressor',-13.4,0,-8.6,PI/2,{ob:.05});place('Barrel_01',-14.2,0,-10.8,0,{ob:.05});place('Barrel_01',-13.3,0,-11.1,1,{ob:.05});
  place('metal_jerrycan',-12.6,0,-10.9,.4,{ob:.02});place('ladder_sectioned_01',-8.8,0,-11.6,0,{ob:.02});place('hand_truck',9.2,0,-11.2,.2,{ob:.02});place('tire_pump',-11.8,0,-3.2,.7,{cast:false});
  place('steel_frame_shelves_01',14.4,0,3.5,-PI/2,{ob:.02});place('steel_frame_shelves_01',14.4,0,1.2,-PI/2,{ob:.02});
  place('wooden_crate_01',12.4,0,-6.8,.3,{ob:.03});place('wooden_crate_01',12.6,.68,-6.8,.1,{cast:false});place('wooden_crate_01',11.3,0,-7.4,-.2,{ob:.03});
  place('korean_fire_extinguisher_01',14.8,0,8.4,-PI/2,{ob:.02});place('power_box_01',14.92,1.4,6.2,-PI/2,{cast:false});
  /* l'armoire du technicien */
  LOCKER=steelLocker(13.9,-9.2,-PI/2,'E. BELLINI · PRIVÉ');obst(13.6,14.4,-9.8,-8.6);
  /* tableau de service */
  if(!place('standing_chalkboard_01',8.6,0,10.2,PI,{ob:.05}))box(1.2,1.6,.1,[8.6,1,10.2],{color:'#2a3a2a'});
  cvPlane(1.1,.9,300,(x,w,h)=>{x.fillStyle='rgba(0,0,0,0)';x.clearRect(0,0,w,h);T(x,'Mardi 15 mai',w/2,.08,.07,{c:'#f3efe2',f:'"Comic Sans MS",cursive'});T(x,'18 h : démonstration',w/2,.22,.06,{c:'#f3efe2',f:'"Comic Sans MS",cursive'});T(x,'salle d’essais',w/2,.32,.055,{c:'#f3efe2',f:'"Comic Sans MS",cursive'});T(x,'puis signature avenant n° 4',w/2,.46,.05,{c:'#f3efe2',f:'"Comic Sans MS",cursive'});T(x,'(200 MF)',w/2,.56,.05,{c:'#e9c46a',f:'"Comic Sans MS",cursive'});T(x,'Vol demain : zone',w/2,.72,.05,{c:'#f3efe2',f:'"Comic Sans MS",cursive'});T(x,'fixée par M. le comte',w/2,.81,.05,{c:'#f3efe2',f:'"Comic Sans MS",cursive'})},[8.6,1.35,10.12],PI);
  /* porte vers les bureaux */
  box(1.3,2.3,.08,[10.6,1.15,11.93],{color:'#3a4a5a',roughness:.5,metalness:.3},false);box(.05,.2,.08,[10.15,1.1,11.86],{color:'#c8ccd0',metalness:.8,roughness:.3},false);
  sign(1.9,.4,'BUREAUX PÉTROLIA ↑',[10.6,2.65,11.9],PI,{bg:'#b8322a'});
  sign(2.6,.5,'AÉRODROME · HANGAR 3',[-8,6.2,11.9],PI,{bg:'#1f3f6e'});
  /* lampes industrielles */
  for(const[lx,lz]of[[-7,-6],[7,-6],[-7,5],[7,5],[0,9]]){if(!place('hanging_industrial_lamp',lx,6.2,lz,0,{cast:false}))cyl(.05,.4,.3,[lx,6.3,lz],{color:'#2a3a2a'});cyl(.01,.01,2.4,[lx,7.5,lz],{color:'#222'},4);L('han',pl(0xffe6c0,1.25,18,[lx,5.6,lz]))}
  L('han',spotDown(0xfff0d8,.9,[-2,8.5,1],.9));
  /* ===================== le bureau de Pétrolia ===================== */
  {const x0=-14,x1=-4,z0=18,z1=28,H=2.9;
    slab(x0,x1,z0,z1,0,(x,w,h)=>{x.fillStyle='#a8582a';x.fillRect(0,0,w,h)},true,10,{tex:{d:'carpet_d',n:'carpet_n',tile:1.6,rs:1,tint:'#f0a060'},roughness:1});
    slab(x0,x1,z0,z1,H,(x,w,h)=>{x.fillStyle='#e6e0d2';x.fillRect(0,0,w,h);x.strokeStyle='rgba(0,0,0,.12)';x.lineWidth=.02;for(let i=0;i<w;i+=.6){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke()}for(let j=0;j<h;j+=.6){x.beginPath();x.moveTo(0,j);x.lineTo(w,j);x.stroke()}},false,30);
    walk(x0,x1,z0,z1);
    const pm=pbr('lambris',{tint:'#c89a6a',rough:.7,fb:'#7a5a3a'}),wm=pbr('platre',{tint:'#e6d2ae',fb:'#d8ccb4'});
    for(const[a,b,c,d]of[[x0,z1,x0,z0],[x0,z0,x1,z0],[x1,z0,x1,z1],[x1,z1,x0,z1]]){pwall(a,b,c,d,1.1,pm,1.2);pwall(a,b,c,d,H-1.1,wm,2,1.1)}
    /* baie vitrée sur le hangar (mur sud) */
    {const g=new THREE.Mesh(new THREE.PlaneGeometry(5,1.2),new THREE.MeshBasicMaterial({map:texFrom((()=>{const{c,x}=mk(5,1.2,60);const gr=x.createLinearGradient(0,0,0,1.2);gr.addColorStop(0,'#c8d4de');gr.addColorStop(1,'#8a9aa6');x.fillStyle=gr;x.fillRect(0,0,5,1.2);x.fillStyle='#2a3036';x.fillRect(.8,.55,3.6,.3);x.fillRect(2.2,.4,.6,.6);return c})()),toneMapped:false}));g.position.set(-9,1.75,27.95);g.rotation.y=PI;W3.add(g);for(const dx of[-2.5,0,2.5])box(.08,1.3,.08,[-9+dx,1.75,27.94],{color:'#2a2c30'},false)}
    if(!place('metal_office_desk',-9,0,20.6,0,{ob:.02}))box(1.6,.75,.8,[-9,.37,20.6],{color:'#5a4a3a'});
    if(!place('ArmChair_01',-9,0,19.4,0,{ob:.05}))box(.7,.9,.7,[-9,.45,19.4],{color:'#3a2a1a'});
    {const{c,x}=mk(.32,.24,500);x.fillStyle='#d8c89a';x.fillRect(0,0,.32,.24);x.fillStyle='#f4f1e6';x.fillRect(.02,.02,.28,.2);T(x,'CONTRAT N° 3',.16,.06,.03,{c:'#3a2a10',w:700});T(x,'Avenant n° 4',.16,.11,.024,{c:'#7a2e12'});paperLines(x,.04,.14,.24,4,'rgba(40,40,40,.5)',.02);const m=new THREE.Mesh(new THREE.PlaneGeometry(.32,.24),mat({map:texFrom(c),roughness:.9}));m.rotation.x=-PI/2;m.position.set(-9,.775,20.85);W3.add(m)}
    rotaryPhone(-8.3,.76,20.5,.4,'#c8a878');place('office_notepads',-9.6,.76,20.6,.2,{cast:false});
    /* classeur, mur ouest */
    if(!place('drawer_cabinet',-13.6,0,21.6,PI/2,{ob:.02}))box(.6,1.3,.5,[-13.6,.65,21.6],{color:'#8a8e8a'});
    /* télex, coin nord-est */
    telex(-4.7,18.7,-PI/4);
    cvPlane(.5,.6,400,(x,w,h)=>{x.fillStyle='#f3efe2';x.fillRect(0,0,w,h);T(x,'TELEX 1977',w/2,.06,.035,{c:'#222',w:700,f:'Courier New,monospace'});['DETECTION URANIUM','ZONE BREST','CLASSEMENT SECRET','DEFENSE IMMEDIAT','ACCORD MATIGNON'].forEach((l,i)=>T(x,l,w/2,.16+i*.08,.035,{c:'#222',f:'Courier New,monospace',max:.46}))},[-4.03,1.7,19.6],-PI/2);
    /* lettre encadrée, mur est */
    frameDoc(.42,.56,[-4.03,1.65,23],-PI/2,(x,w,h)=>{x.fillStyle='#f6f2e6';x.fillRect(0,0,w,h);T(x,'ARMAND DELORME',w/2,.05,.028,{c:'#1c2a4a',w:700});T(x,'ancien président du Conseil',w/2,.085,.018,{c:'#555'});paperLines(x,.05,.14,.32,12,'rgba(40,40,40,.5)',.024);T(x,'A. Delorme',w-.1,h-.05,.025,{c:'#1c2a4a',f:'cursive'})});
    /* table de réunion et dossier technique */
    box(2,.06,1,[-11.4,.74,25.6],{map:texFrom(woodCanvas('#5a3a22',6)),roughness:.45});for(const[dx,dz]of[[-.9,-.42],[.9,-.42],[-.9,.42],[.9,.42]])box(.06,.72,.06,[-11.4+dx,.36,25.6+dz],{color:'#2a1a10'});obst(-12.4,-10.4,25.1,26.1);
    {const{c,x}=mk(.3,.4,500);x.fillStyle='#5a2a1a';x.fillRect(0,0,.3,.4);T(x,'DÉTECTEUR À',.15,.12,.026,{c:'#e9c46a',w:700});T(x,'RÉSONANCE',.15,.16,.026,{c:'#e9c46a',w:700});T(x,'GRAVIFIQUE',.15,.2,.026,{c:'#e9c46a',w:700});T(x,'confidentiel',.15,.3,.02,{c:'#e9c46a'});const m=new THREE.Mesh(new THREE.PlaneGeometry(.3,.4),mat({map:texFrom(c),roughness:.6}));m.rotation.x=-PI/2;m.rotation.z=-.2;m.position.set(-11.6,.775,25.5);W3.add(m)}
    for(const dz of[-.85,.85])place('mid_century_lounge_chair',-11.4,0,25.6+dz,dz>0?PI:0,{cast:false});
    /* porte vers la salle d'essais */
    box(.08,2.2,1.1,[-4.04,1.1,26.6],{color:'#5a3a22',roughness:.5},false);sign(1.4,.32,'SALLE D’ESSAIS →',[-4.05,2.45,26.6],-PI/2,{bg:'#1c2a1c'});
    for(const[lx,lz]of[[-11,21],[-7,21],[-11,25.5],[-7,25.5]]){box(1.2,.04,.3,[lx,H-.03,lz],{color:'#ffffff',emissive:new THREE.Color('#fff4e0'),emissiveIntensity:.8},false)}
    for(const[lx,lz]of[[-11,21],[-7,21],[-9,25.5]])L('bur',pl(0xfff0dc,.75,10,[lx,2.6,lz]));L('bur',spotDown(0xfff0d8,.5,[-9,2.8,20.6],.9))}
  /* ===================== la salle d'essais ===================== */
  {const x0=28,x1=42,z0=-6,z1=8,H=3.6;
    slab(x0,x1,z0,z1,0,(x,w,h)=>{x.fillStyle='#8a8a84';x.fillRect(0,0,w,h)},true,10,{tex:{d:'tiles_d',n:'tiles_n',r:'tiles_r',tile:1.2,rs:.8,tint:'#c8c4b8'},roughness:.6});
    slab(x0,x1,z0,z1,H,(x,w,h)=>{x.fillStyle='#d8d6ce';x.fillRect(0,0,w,h)},false,20);walk(x0,x1,z0,z1);
    const wm=pbr('platre',{tint:'#d6dccf',fb:'#c8ccc0'}),lm=pbr('platre',{tint:'#7f9484',rough:.6,fb:'#5a6a5a'});
    for(const[a,b,c,d]of[[x0,z1,x0,z0],[x0,z0,x1,z0],[x1,z0,x1,z1],[x1,z1,x0,z1]]){pwall(a,b,c,d,1.2,lm,1.2);pwall(a,b,c,d,H-1.2,wm,2,1.2)}
    /* muret de parpaings */
    pbox(5,1.5,.22,[36.5,.75,-2.4],pbr('stone',{tint:'#a8a49c',fb:'#8a867e'}),1.2);obst(34,39,-2.55,-2.25);
    box(1,.05,.6,[36.5,.72,-3.6],{color:'#5a5a5a',metalness:.4,roughness:.5});for(const[dx,dz]of[[-.45,-.25],[.45,-.25],[-.45,.25],[.45,.25]])box(.04,.7,.04,[36.5+dx,.35,-3.6+dz],{color:'#3a3a3a'});obst(35.9,37.1,-3.95,-3.25);
    {const r=box(.3,.006,.03,[36.5,.75,-3.6],{color:'#c8ccd0',metalness:.9,roughness:.3},false)}
    /* la « sonde » de cuivre sur trépied */
    {const cu=metal('#b87333',.35,.8);const s=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.6,20),cu);s.rotation.x=PI/2;s.position.set(36.5,1.3,-1.4);s.castShadow=true;W3.add(s);
      const cone=new THREE.Mesh(new THREE.ConeGeometry(.12,.25,20),cu);cone.rotation.x=-PI/2;cone.position.set(36.5,1.3,-1.82);W3.add(cone);
      for(let k=0;k<3;k++){const l=cyl(.012,.012,1.35,[36.5+Math.cos(k*2.1)*.22,.62,-1.4+Math.sin(k*2.1)*.22],{color:'#222'},6);l.rotation.set(Math.sin(k*2.1)*.17,0,-Math.cos(k*2.1)*.17)}obst(36.2,36.8,-1.7,-1.1);
      const cab=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(36.5,1.2,-1.1),new THREE.Vector3(37.4,.02,-1.2),new THREE.Vector3(39.4,.02,-1.6),new THREE.Vector3(39.8,.5,-1.9)]),20,.012,5),mat({color:new THREE.Color('#111')}));W3.add(cab)}
    /* console et téléviseur */
    crtConsole(39.8,-1.9,-.35);obst(39.1,40.5,-2.4,-1.4);
    TVS=new THREE.Mesh(new THREE.PlaneGeometry(.74,.55),new THREE.MeshBasicMaterial({map:texFrom(screenCanvas2('mire')),toneMapped:false}));TVS.position.set(39.8+Math.sin(-.35)*.29,1.27,-1.9+Math.cos(-.35)*.29);TVS.rotation.y=-.35;W3.add(TVS);L('sal',pl(0x9ab8ff,.35,4,[39.6,1.3,-1.2]));
    place('cassette_player',40.2,.9,-1.95,-.35,{cast:false});place('retro_multimeter',39.3,.9,-1.8,-.2,{cast:false});
    /* établi avec la règle */
    box(.8,.06,2,[28.5,.85,0],{map:texFrom(woodCanvas('#6a4a2e',4)),roughness:.6});for(const dz of[-.9,.9])box(.7,.82,.06,[28.5,.41,dz],{color:'#3a3a3a'});obst(28,28.95,-1.05,1.05);
    box(.03,.004,.3,[28.6,.885,.3],{color:'#d0d4d8',metalness:.9,roughness:.25},false);place('metal_toolbox',28.5,.88,-.5,PI/2,{cast:false});
    /* fauteuils pour les invités */
    for(const fx of[34,35.5,37,38.5]){if(!place('ArmChair_01',fx,0,3.4,PI,{ob:.08}))box(.7,.8,.7,[fx,.4,3.4],{color:'#3a2a1a'})}
    /* panneau d'avertissement */
    sign(2.2,.4,'ESSAI EN COURS · SILENCE',[35,2.6,-5.95],0,{bg:'#b8322a'});
    sign(1.8,.36,'PÉTROLIA · SALLE D’ESSAIS',[29.5,2.6,7.95],PI,{bg:'#1f3f6e'});
    place('steel_frame_shelves_01',41.6,0,4.5,-PI/2,{ob:.02});place('korean_fire_extinguisher_01',28.2,0,6.8,PI/2,{ob:.02});
    for(const[lx,lz]of[[32,-3],[37,-3],[41,-3],[32,3],[37,3],[41,3]])box(1.3,.05,.22,[lx,H-.03,lz],{color:'#ffffff',emissive:new THREE.Color('#f4f8ff'),emissiveIntensity:.9},false);
    for(const[lx,lz]of[[32,-2],[37,-2],[32,4],[39,4]])L('sal',pl(0xf0f4ff,.7,11,[lx,3.2,lz]));L('sal',spotDown(0xfff4e0,.8,[36.5,3.5,-1.5],.9))}
  /* ===== personnages ===== */
  for(const[id,h]of[['josiane',1.66],['marc',1.78],['enzo',1.72],['directeur',1.76],['avocat',1.75],['comte',1.8]]){const c=buildChar(LOOK[id],h);c.visible=false;W3.add(c);CH[id]=c;CHARS.push(c);c.userData.id=id}
  flushInstanced();
  /* ===== points d'intérêt ===== */
  const H=(id,k,l,p,z,o)=>hsList.push(Object.assign({id,k,l,p,z,reach:2.8},o));
  H('avion','look','Regarder l’avion de prospection',[-1.7,2,1.1],'hangar',{reach:4.5});
  H('boite','look','Examiner la boîte noire',[-3.2,1.25,3.4],'hangar',{reach:3});
  H('carlingue','look','Inspecter le ventre de l’avion',[0,1.1,-1],'hangar',{reach:3.4});
  H('carnet','look','Feuilleter le carnet de vols',[-12.5,.85,6.5],'hangar',{reach:2.8});
  H('carte','look','Étudier la carte murale',[-14.9,2.2,1],'hangar',{reach:3.6});
  H('panneau','look','Lire le tableau de service',[8.6,1.4,10.1],'hangar',{reach:3.2});
  H('armoire','act','Ouvrir l’armoire du technicien',[13.6,1.2,-9.2],'hangar',{reach:2.8,when:()=>!S.f.armOuverte||!has('bandes')});
  H('sortie','act','Monter aux bureaux de Pétrolia',[10.6,1.2,11.9],'hangar',{reach:3,when:()=>ph()==='hangar'});
  for(const[id,l]of[['josiane','Parler à Josiane'],['marc','Parler à Marc Dumesnil'],['enzo','Parler à Enzo Bellini'],['directeur','Parler à Bernard Rouvier'],['avocat','Parler à Maître Vasseur'],['comte','Parler au comte de Montferrand']])H(id,'talk',l,[0,1.5,0],'*',{reach:3.2,npc:id,when:()=>!S.f.speech});
  H('contrat','look','Lire le contrat',[-9,.85,20.85],'bureau',{reach:2.8});
  H('classeur','look','Fouiller le classeur',[-13.5,1.1,21.6],'bureau',{reach:2.8});
  H('telex','look','Lire le télex',[-4.4,1.4,19.2],'bureau',{reach:3});
  H('lettre','look','Lire la lettre encadrée',[-4.05,1.65,23],'bureau',{reach:3});
  H('rapport','look','Ouvrir le dossier technique',[-11.6,.85,25.5],'bureau',{reach:2.8});
  H('chemin','act','Descendre à la salle d’essais',[-4.1,1.2,26.6],'bureau',{reach:3,when:()=>ph()==='bureau'});
  H('fauteuils','act','S’asseoir pour la démonstration',[36.2,.9,3.4],'salle',{reach:5,when:()=>ph()==='salle'&&!S.f.speech});
  H('ecran','look','Examiner l’écran de contrôle',[39.7,1.3,-1.6],'salle',{reach:3.4});
  H('console','look','Regarder derrière la console',[40.3,.6,-1.6],'salle',{reach:2.6});
  H('mur','look','Examiner le mur d’essai',[36.5,1.5,-2.3],'salle',{reach:3.4});
  H('regle','look','Regarder l’établi',[28.6,1,.2],'salle',{reach:2.8});
  const sc=document.createElement('canvas');sc.width=sc.height=64;{const x=sc.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,30);g.addColorStop(0,'rgba(255,225,160,1)');g.addColorStop(.25,'rgba(255,207,122,.75)');g.addColorStop(1,'rgba(255,207,122,0)');x.fillStyle=g;x.fillRect(0,0,64,64)}
  const stx=new THREE.CanvasTexture(sc);for(const h of hsList){h.v=new THREE.Vector3(...h.p);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:stx,transparent:true,depthWrite:false,fog:false}));s.position.copy(h.v);s.scale.setScalar(.14);W3.add(s);h.sp=s}
}
