/* ---------- player ---------- */
const P={x:2.5,z:10.2,yaw:.5,pitch:0,bob:0};let tgt=null,zone='hangar',target=null;
/*@INPUT@*/
function turnTo(p){const dx=p[0]-P.x,dy=p[1]-1.62,dz=p[2]-P.z;tgt={yaw:Math.atan2(-dx,-dz),pitch:Math.atan2(dy,Math.hypot(dx,dz))}}
function refreshHS(){for(const h of hsList){let on=(!h.when||!!h.when());
    if(h.npc){const c=CH[h.npc];on=on&&c.visible;if(c.visible){h.p[0]=c.position.x;h.p[2]=c.position.z;h.v.set(h.p[0],h.p[1],h.p[2]);h.sp.position.set(h.p[0],h.p[1]+.42,h.p[2]);h.z=zoneOf(h.p[0],h.p[2])}}
    h.on=on;h.sp.visible=on&&!(S.seen[h.id]&&h.k==='look')}}
function findTarget(){let best=null,bs=1e9;const fx=-Math.sin(P.yaw)*Math.cos(P.pitch),fy=Math.sin(P.pitch),fz=-Math.cos(P.yaw)*Math.cos(P.pitch);
  for(const h of hsList){if(!h.on||h.z!==zone)continue;const dx=h.v.x-P.x,dy=h.v.y-1.62,dz=h.v.z-P.z,d=Math.hypot(dx,dy,dz);if(d>h.reach)continue;
    const dot=(dx*fx+dy*fy+dz*fz)/d,ang=Math.acos(Math.max(-1,Math.min(1,dot))),lim=Math.min(.6,.16+.42/d);if(ang<lim&&ang+d*.03<bs){bs=ang+d*.03;best=h}}return best}
async function interact(){if(busy()||!target)return;const h=target;S.seen[h.id]=1;refreshHS();turnTo(h.p);sfx('blip');hideHint();
  if(h.k==='talk')return talk(h.id);if(ACT[h.id])return ACT[h.id]();return look(h.id)}

/* ---------- the world follows the story ---------- */
function refreshWorld(){const p=ph(),f=S.f;
  for(const id of['josiane','marc','enzo','directeur','avocat','comte'])hideNPC(id);
  if(p==='hangar'){placeNPC('josiane',-5.6,4.6,2.2);placeNPC('marc',-10.6,8,2.4);placeNPC('enzo',-2.4,5.2,2.8)}
  else if(p==='bureau'){placeNPC('directeur',-9,19.7,0);placeNPC('avocat',-6.4,21.8,-1)}
  else{placeNPC('comte',37.6,-.6,.4);placeNPC('enzo',40.9,-.9,-.6);placeNPC('directeur',34.2,1.6,.7);placeNPC('avocat',33.2,.4,1);if(f.josAide)placeNPC('josiane',29.6,5.6,2.4)}
  if(LOCKER&&LOCKER.userData.door)LOCKER.userData.door.rotation.y=f.armOuverte?-1.9:0;
  if(TVS&&TVS.material.map){const want=f.speech?'img':'mire';if(TVS.userData.m!==want){TVS.userData.m=want;TVS.material.map=texFrom(screenCanvas2(want));TVS.material.needsUpdate=true}}
  refreshHS()}

/* ---------- audio ---------- */
/*@AUDIO@*/

/* ---------- loop ---------- */
function hideHint(){$('#hint').style.opacity=0}
const TORCH={hangar:.05,bureau:.05,salle:.04},ZSET={hangar:'han',bureau:'bur',salle:'sal'},FOG={han:[0x14161a,.012],bur:[0x100c0a,.02],sal:[0x0c0d10,.012]};
let last=performance.now(),lastZone='',curSet='';
function setLights(k){if(k===curSet)return;curSet=k;for(const s in LSET)for(const l of LSET[s])l.visible=s===k;scene.fog.color.setHex(FOG[k][0]);scene.background.setHex(FOG[k][0]);scene.fog.density=FOG[k][1]}
/*@POST@*/
function npcNear(x,z){for(const c of CHARS)if(c.visible){const d=Math.hypot(x-c.position.x,z-c.position.z);if(d<.55&&d<Math.hypot(P.x-c.position.x,P.z-c.position.z))return true}return false}
/* ---------- cadran ---------- */
let dialV=-1,dialKey='';
function dialHud(){const L=$('#dialL'),D=$('#dial');if(S.live){const left=Math.max(0,S.live-S.clock);L.innerHTML=`Démonstration à ${hhmm(S.live)} · <b>reste ${left} min</b>`;L.classList.add('on');L.classList.toggle('hot',left<=5);D.classList.toggle('hot',left<=5)}
  else{L.textContent='Chaque action fait avancer l’heure';L.classList.remove('on','hot');D.classList.remove('hot')}}
function dialBump(n){const D=$('#dial'),p=$('#dialP');p.textContent=`+${n} min`;for(const e of[D,p]){e.classList.remove('go');void e.offsetWidth;e.classList.add('go')}sfx('tick')}
function dialDraw(v){const c=$('#dialC'),x=c.getContext('2d'),R=88,ang=m=>m/60*TAU-PI/2;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,176,176);x.translate(R,R);
  x.beginPath();x.arc(0,0,84,0,TAU);x.fillStyle='#14161b';x.fill();x.beginPath();x.arc(0,0,76,0,TAU);x.fillStyle='#efe4c6';x.fill();
  if(S.live&&S.live>v){const a0=ang(v%60),a1=a0+Math.min(60,S.live-v)/60*TAU;x.beginPath();x.moveTo(0,0);x.arc(0,0,76,a0,a1);x.closePath();x.fillStyle='rgba(184,50,42,.5)';x.fill();
    x.save();x.rotate(ang(S.live%60)+PI/2);x.fillStyle='#b8322a';x.fillRect(-4,-78,8,26);x.restore()}
  for(let i=0;i<12;i++){x.save();x.rotate(i*TAU/12);x.fillStyle='#1d1912';x.fillRect(i%3?-1.5:-3,-72,i%3?3:6,i%3?9:15);x.restore()}
  x.lineCap='round';x.strokeStyle='#1d1912';
  x.save();x.rotate((v/720)*TAU);x.lineWidth=9;x.beginPath();x.moveTo(0,8);x.lineTo(0,-38);x.stroke();x.restore();
  x.save();x.rotate(ang(v%60)+PI/2);x.lineWidth=5.5;x.beginPath();x.moveTo(0,12);x.lineTo(0,-62);x.stroke();x.restore();
  x.beginPath();x.arc(0,0,7,0,TAU);x.fillStyle='#b8322a';x.fill()}
function dialTick(dt){const t=S.clock;if(dialV<0||t<dialV||t-dialV>90)dialV=t;else if(dialV<t)dialV=Math.min(t,dialV+Math.max(2.5,(t-dialV)*4)*dt);
  const k=dialV.toFixed(2)+'|'+(S.live||0);if(k!==dialKey){dialKey=k;dialDraw(dialV);$('#dialH').textContent=hhmm(Math.round(dialV))}}
function frame(now){const raw=now-last;if(raw<400&&pfL<3&&!fading){pfN++;pfT+=raw;if(pfN>=75){if(pfT/pfN>36)degrade();pfN=0;pfT=0}}
  const dt=Math.min(.05,raw/1000);last=now;const b=busy();
  if(b&&locked){wantLock=true;document.exitPointerLock()}else if(!b&&wantLock&&!locked&&!drag){wantLock=false;lock()}
  if(tgt){let d=((tgt.yaw-P.yaw+PI)%TAU+TAU)%TAU-PI;P.yaw+=d*Math.min(1,dt*5);P.pitch+=(tgt.pitch-P.pitch)*Math.min(1,dt*5);if(Math.abs(d)<.004&&Math.abs(tgt.pitch-P.pitch)<.004)tgt=null}
  let f=0,s=0;if(!b){f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0);s=(keys.KeyD?1:0)-(keys.KeyA?1:0);
    const tr=(keys.ArrowLeft?1:0)-(keys.ArrowRight?1:0);if(tr){P.yaw+=tr*2.1*dt;tgt=null}if(joy){f-=joy.dy;s+=joy.dx}}
  const mag=Math.hypot(f,s);if(mag>.05){if(mag>1){f/=mag;s/=mag}const run=keys.ShiftLeft||keys.ShiftRight,sp=(run?4.4:2.7)*dt,sn=Math.sin(P.yaw),cs=Math.cos(P.yaw),dx=(-sn*f+cs*s)*sp,dz=(-cs*f-sn*s)*sp,stuck=!canStand(P.x,P.z);
    if(canStand(P.x+dx,P.z,stuck)&&!npcNear(P.x+dx,P.z))P.x+=dx;if(canStand(P.x,P.z+dz,stuck)&&!npcNear(P.x,P.z+dz))P.z+=dz;P.bob+=dt*(run?11:8)*Math.min(1,mag);stepT-=dt*Math.min(1,mag)*(run?1.5:1);if(stepT<=0){sfx('step');stepT=.48}tgt=null;hideHint()}
  P.pitch=Math.max(-1.3,Math.min(1.3,P.pitch));cam.position.set(P.x,1.62+Math.sin(P.bob)*.028,P.z);cam.rotation.set(P.pitch,P.yaw,0);
  dialTick(dt);zone=zoneOf(P.x,P.z);ambTick(dt);if(zone!==lastZone){lastZone=zone;S.zone=zone;$('#place').textContent=ZNAME[zone];audioZone();setLights(ZSET[zone])}
  torch.intensity+=(TORCH[zone]-torch.intensity)*Math.min(1,dt*3);cam.getWorldDirection(_p);torch.position.set(P.x+Math.cos(P.yaw)*.22,1.38,P.z-Math.sin(P.yaw)*.22);torch.target.position.copy(cam.position).addScaledVector(_p,6);
  for(const c of CHARS){if(!c.visible)continue;const dx=P.x-c.position.x,dz=P.z-c.position.z,d=Math.hypot(dx,dz),want=d<6?Math.atan2(dx,dz):c.userData.ry;let dd=((want-c.rotation.y+PI)%TAU+TAU)%TAU-PI;c.rotation.y+=dd*Math.min(1,dt*3);
    c.userData.head.rotation.x=Math.sin(now*.0013+c.position.x)*.04;c.position.y=Math.sin(now*.002+c.position.z)*.004}
  if(PLANE&&PLANE.userData.props)for(const pr of PLANE.userData.props)pr.rotation.z+=0;
  renderer.toneMappingExposure=1.25;if(post)post.E.value=1.25;
  target=b?null:findTarget();const pr=$('#prompt');if(target){if(pr.dataset.id!==target.id){pr.dataset.id=target.id;pr.textContent=target.l;pr.hidden=false}}else if(!pr.hidden){pr.hidden=true;pr.dataset.id=''}
  $('#cross').classList.toggle('hot',!!target);$('#cross').style.opacity=b?0:1;
  const pulse=.13+Math.sin(now*.004)*.025;for(const h of hsList)if(h.sp.visible){h.sp.scale.setScalar(h===target?.24:pulse);h.sp.material.opacity=h.z===zone?(h===target?1:.8):0}
  if(post){try{post.render(now)}catch(e){post=null;renderer.setRenderTarget(null)}}else renderer.render(scene,cam);requestAnimationFrame(frame)}

/* ---------- choix de l'enquêteur ---------- */
let pick=null,pickT=null;
function introReset(){pick=null;pickT=null;$('#bStart').disabled=true;$('#jobD').hidden=true;document.querySelectorAll('.job').forEach(b=>b.setAttribute('aria-pressed','false'))}
function buildIntro(){const wrap=$('#jobs');wrap.innerHTML='';for(const k in JOBS){const j=JOBS[k],b=document.createElement('button');b.className='job';b.dataset.j=k;b.setAttribute('aria-pressed','false');
    b.innerHTML=`<canvas width="208" height="208"></canvas><b>${j.n}</b><div class="stats">${Object.keys(STATN).map(s=>`<div><b>${j.base[s]>=0?'+':''}${j.base[s]}</b>${STATN[s]}</div>`).join('')}</div>`;wrap.append(b);drawPortrait(b.querySelector('canvas'),LOOK[j.look]);b.onclick=()=>pickJob(k)}}
function pickJob(k){pick=k;pickT=null;const j=JOBS[k],d=$('#jobD'),keep=$('#nameIn')?$('#nameIn').value:'';document.querySelectorAll('.job').forEach(b=>b.setAttribute('aria-pressed',b.dataset.j===k));$('#bStart').disabled=true;
  d.innerHTML=`<b style="font-family:'Special Elite',monospace;font-size:19px">${j.n}</b><p style="margin:4px 0"><span class="tag">Méthode</span>${esc(j.meth)}</p><p style="margin:4px 0">Points de Raison : ${2+(j.base.cool>=3?1:0)} · Points de Vie : ${2+(j.base.coriace>=3?1:0)} · Connaissances : ${j.know.map(n=>esc(NOTIONS[n].t)).join(', ')}.</p>
   <p style="margin:10px 0 2px"><b>Choisis un talent</b></p>${Object.keys(j.talents).map(t=>`<button class="tal" data-t="${t}" aria-pressed="false"><span><b>${esc(j.talents[t][0])}</b><small>${esc(j.talents[t][1])}</small></span></button>`).join('')}
   <p style="margin:10px 0 4px"><label for="nameIn"><b>Nom de ton enquêteur</b> (facultatif)</label></p><input id="nameIn" maxlength="24" autocomplete="off">`;d.hidden=false;$('#nameIn').value=keep;
  d.querySelectorAll('.tal').forEach(b=>b.onclick=()=>{pickT=b.dataset.t;d.querySelectorAll('.tal').forEach(o=>o.setAttribute('aria-pressed',o===b));$('#bStart').disabled=false})}
$('#bStart').onclick=()=>{if(!pick||!pickT)return;S.job=pick;S.talent=pickT;S.name=($('#nameIn')?$('#nameIn').value:'').trim().slice(0,24);S.pr=prMax();S.pv=pvMax();$('#intro').hidden=true;audioInit();audioZone();if(!LOW){wantLock=true}hud();setTimeout(hideHint,16000);prologue()};
if(/netlify\.app$|github\.io$|^localhost$/.test(location.hostname)){$('#lnkAutre').hidden=false;$('#lnkAutre').href='../'}

/* ---------- boot ---------- */
function start(data){buildWorld();buildIntro();if(data&&data.S&&data.S.job){S=Object.assign(fresh(),data.S);S.f.inFinal=0;$('#intro').hidden=true;if(data.P)Object.assign(P,data.P)}
  refreshWorld();if(!LOW)initPost();resize();hud();requestAnimationFrame(frame)}
window.__t={P,get post(){return post},hsList,degrade,canStand,zoneOf,CH,ACT,get S(){return S},get target(){return target},talk,look,interact,refreshWorld,tp(x,z,yaw){P.x=x;P.z=z;if(yaw!==undefined)P.yaw=yaw;P.pitch=0;tgt=null}};
try{window.claude?.hot?.snapshot?.(()=>({S:JSON.parse(JSON.stringify(S)),P:{x:P.x,z:P.z,yaw:P.yaw}}))}catch(e){}
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
}
