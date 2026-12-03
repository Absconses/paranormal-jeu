/* ---------- UI plumbing ---------- */
let fading=false;
const busy=()=>!$('#talk').hidden||!$('#doc').hidden||!$('#dice').hidden||!$('#intro').hidden||!$('#end').hidden||!$('#carnet').hidden||fading;
function mkBtn(label,fn,cls){const b=document.createElement('button');b.className='btn '+(cls||'');b.textContent=label;b.addEventListener('click',fn,{once:true});return b}
function makeUI(tx,ch,onLine){return{
  say(text,who,cls){return new Promise(res=>{tx.className='line '+(who||'')+' '+(cls||'');tx.textContent=text;void tx.offsetWidth;onLine&&onLine(who);ch.innerHTML='';const b=mkBtn('Continuer',()=>res(),'main');ch.append(b);b.focus({preventScroll:true})})},
  choose(prompt,opts,fix){return new Promise(res=>{if(prompt!=null){tx.className='line d';tx.textContent=prompt;onLine&&onLine('d')}ch.innerHTML='';let ord=opts.map((o,i)=>i);if(!fix&&!window.__nomix){const a=ord.filter(i=>opts[i].cls!=='leave');for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}ord=a.concat(ord.filter(i=>opts[i].cls==='leave'))}ord.forEach(i=>ch.append(mkBtn(opts[i].l,()=>res(i),opts[i].cls)));ch.firstChild&&ch.firstChild.focus({preventScroll:true})})}}}
let curNPC=null,curTitle='';
const talkUI=makeUI($('#tText'),$('#tCh'));
const docUI=makeUI($('#dqText'),$('#dqCh'));
function openPanel(npc,title){$('#talk').hidden=false;curNPC=npc;curTitle=title||'';$('#tName').textContent=npc?npc.name:title;$('#tRole').textContent=npc?npc.role:'';$('#tPor').style.display=npc?'':'none';$('#talk').style.gridTemplateColumns=npc?'':'minmax(0,1fr)';if(npc)drawPortrait($('#tPor'),npc.look)}
function closePanel(){$('#talk').hidden=true;curNPC=null;refreshHS()}
async function run(steps,ui){for(const s of steps){if(S.over)return;
  if(typeof s==='function'){const r=await s();if(Array.isArray(r))await run(r,ui);continue}
  if(s.n!==undefined){if(ui===talkUI&&s.who&&NPC[s.who]&&curNPC!==NPC[s.who]){const keep=curNPC,kt=curTitle;openPanel(NPC[s.who]);await ui.say(s.n,'n');openPanel(keep,kt)}else await ui.say(s.n,'n')}
  else if(s.m!==undefined)await ui.say(s.m,'m');
  else if(s.d!==undefined)await ui.say(s.d,'d');
  else if(s.clue)addClue(s.clue);
  else if(s.piece)addPiece(s.piece);
  else if(s.ask){const i=await ui.choose(s.ask,s.opts);await outcome(s.opts[i],ui)}
  else if(s.roll){const band=await rollDice(s);await run(s[band]||[],ui)}}}
async function outcome(o,ui){if(o.ok&&o.notion)gainXP(o.notion);if(o.r)await ui.say(o.r,'d',o.ok?'good':'bad');if(o.pr)losePR();if(o.then)await run(o.then,ui);return !!o.ok}
async function talk(id){const n=NPC[id];openPanel(n);
  if(!S.seen['t_'+id]){S.seen['t_'+id]=1;await run(n.greet,talkUI)}else await talkUI.say(n.again,'n');
  while(!S.over){const tps=n.topics.filter(t=>!S.seen[id+'.'+t.id]&&(!t.when||t.when()));
    const i=await talkUI.choose('Que veux-tu lui demander ?',tps.map(t=>({l:t.q})).concat([{l:'Partir',cls:'leave'}]),true);
    if(i===tps.length)break;const t=tps[i];if(!t.repeat)S.seen[id+'.'+t.id]=1;await run(typeof t.steps==='function'?t.steps():t.steps,talkUI);
    if(S.f.goLabo||S.f.wantFinal||ph()==='course'&&id==='atan'&&S.seen['atan.chef']&&!S.f.demoDone)break}
  if(id==='atan'&&S.f.devoile)S.f.demoDone=1;
  if(id==='igor'&&ph()==='bureau'&&S.f.igorBack)S.f.pendingMaitre=1;
  if(!S.over)closePanel();after()}
async function look(id){const L=LOOKS[id];openPanel(null,L.t);await run(typeof L.steps==='function'?L.steps():L.steps,talkUI);if(!S.over)closePanel();after()}
async function scene(title,steps,npc){openPanel(npc?NPC[npc]:null,title);await run(steps,talkUI);if(!S.over)closePanel()}
async function travel(x,z,yaw,fn){fading=true;$('#fade').classList.add('on');await wait(480);P.x=x;P.z=z;P.yaw=yaw;P.pitch=0;tgt=null;if(fn)fn();refreshWorld();await wait(260);$('#fade').classList.remove('on');await wait(320);fading=false}
/* what happens once a panel closes */
async function after(){if(S.over||busy())return;
  if(S.f.goLabo){S.f.goLabo=0;return toLabo()}
  if(S.f.wantFinal){S.f.wantFinal=0;return finale(false)}
  if(S.f.pendingMaitre){S.f.pendingMaitre=0;S.f.pendingIgor=0;return maitre(false)}
  if(S.f.pendingIgor){S.f.pendingIgor=0;return igorRevient()}
  if(ph()==='ext'&&S.live-S.clock<=26)return arrivee(zone==='rue'?'rue':'jardin');
  if(ph()==='bureau'&&S.live-S.clock<=24)return maitre(false);
  if(S.live&&ph()==='interview'&&S.live-S.clock<=20)return toLabo(true);
  if(S.live&&ph()==='labo'&&!S.f.devoile&&S.live-S.clock<=16){S.seen['atan.chef']=1;await scene('',[{n:'Assez attendu ! L’heure du direct approche : place à mon chef-d’œuvre.'},...DEMO],'atan');S.f.demoDone=1;return after()}
  if(S.live&&ph()==='course'&&S.clock>=S.live)return finale(true)}

/* ---------- state changes ---------- */
function toast(t,k){const el=document.createElement('div');el.className='toast '+(k||'');el.textContent=t;$('#toasts').append(el);setTimeout(()=>el.remove(),4600);while($('#toasts').children.length>3)$('#toasts').firstChild.remove()}
function hud(){const dots=(n,m)=>Array.from({length:m},(_,i)=>`<b class="${i<n?'':'off'}"></b>`).join('');$('#prD').innerHTML=dots(S.pr,prMax());$('#pvD').innerHTML=dots(S.pv,pvMax());$('#xpN').textContent=S.xp;
  const b=$('#cBadge');b.hidden=!S.unread;b.textContent=S.unread;const c=ph()==='course';$('#bFin').hidden=!c;$('#bBoucler').hidden=!c;
  dialHud();lastZone=''}
function bump(sel){const e=$(sel);e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump')}
function spend(n){S.clock+=n;dialBump(n);if(S.live){const left=S.live-S.clock;if(left===20||left===10||left===5||left===2)toast(`Plus que ${left} minutes avant le direct !`,'bad')}hud()}
function addClue(id){if(has(id))return;S.clues.push(id);S.unread++;toast('Indice noté : '+CLUES[id][0],'clue');sfx('clue');bump('#bCarnet');hud();
  if(ph()==='course'&&strongN()===1&&STRONG.includes(id))setTimeout(()=>toast('Tu tiens une preuve. Quand tu es prêt·e : « Révéler la supercherie », en haut, ou parle à Paul.'),1800)}
function addPiece(id){if(S.pieces.includes(id))return;S.pieces.push(id);S.unread++;toast('Source à évaluer : '+PIECES[id].t,'clue');bump('#bCarnet');hud()}
function gainXP(n){S.xp++;if(n&&!S.notions.includes(n))S.notions.push(n);toast('+1 point d’expérience · '+(NOTIONS[n]?NOTIONS[n].t:''),'xp');sfx('xp');bump('.chip.xp');hud()}
function losePR(){S.pr--;toast('−1 Point de Raison : malus de −1 en Cool','bad');sfx('bad');hud();if(S.pr<=0)ending('raison')}
function losePV(){S.pv--;toast('−1 Point de Vie : malus de −1 en Coriace','bad');sfx('bad');hud();if(S.pv<=0)ending('ko')}
const STATN={cool:'Cool',charmeur:'Charmeur',coriace:'Coriace',fute:'Futé'};
const statVal=k=>J().base[k]-(k==='cool'?prMax()-S.pr:0)-(k==='coriace'?pvMax()-S.pv:0);

/* ---------- dice ---------- */
const PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
function face(el,n){el.innerHTML=Array.from({length:9},(_,i)=>`<i class="${PIPS[n].includes(i)?'on':''}"></i>`).join('');el.setAttribute('aria-label','dé : '+n)}
const d6=()=>window.__dice&&window.__dice.length?window.__dice.shift():1+Math.floor(Math.random()*6);
function rollDice(r){return new Promise(res=>{const m=$('#dice'),adv=r.adv&&r.adv(),dis=r.dis&&r.dis(),base=statVal(r.roll);
  let bonus=0;const mods=[`${STATN[r.roll]} ${base>=0?'+':''}${base}`];
  if(r.conv&&tal('confident')){bonus++;mods.push('Talent Confident +1')}if(r.truc&&tal('perspicace')){bonus++;mods.push('Talent Perspicace +1')}
  $('#dTitle').textContent='Test de '+STATN[r.roll];$('#dDesc').textContent=r.why;
  if(r.roll==='cool'&&S.pr<prMax())mods.push('(malus de Points de Raison inclus)');if(r.roll==='coriace'&&S.pv<pvMax())mods.push('(malus de Points de Vie inclus)');if(adv&&!dis)mods.push('Avantage : tu relances ton plus mauvais dé');if(dis&&!adv)mods.push('Désavantage : tu relances ton meilleur dé');
  $('#dMods').textContent=mods.join(' · ');const xb=$('#dXp');xb.checked=false;xb.disabled=S.xp<1;$('#dXpL').style.opacity=S.xp<1?.45:1;
  const D1=$('#d1'),D2=$('#d2');face(D1,6);face(D2,6);D1.className=D2.className='die';$('#dRes').textContent='';$('#dRes').className='';m.hidden=false;const go=$('#dGo');go.textContent='Lancer les dés';go.focus();
  go.onclick=async()=>{go.onclick=null;go.disabled=true;xb.disabled=true;const spendXp=xb.checked;if(spendXp){S.xp--;hud()}
    D1.classList.add('roll');D2.classList.add('roll');sfx('dice');for(let i=0;i<8;i++){face(D1,1+Math.floor(Math.random()*6));face(D2,1+Math.floor(Math.random()*6));await wait(80)}D1.classList.remove('roll');D2.classList.remove('roll');
    let a=d6(),b=d6();face(D1,a);face(D2,b);let note='';
    if(!!adv!==!!dis){await wait(500);const first=adv?a<=b:a>=b,el=first?D1:D2,old=first?a:b,nw=d6();el.classList.add('roll');sfx('dice');await wait(400);el.classList.remove('roll');
      const keep=adv?Math.max(old,nw):Math.min(old,nw);if(first)a=keep;else b=keep;
      face(el,keep);el.classList.add('kept');note=` (relance : ${nw}, tu gardes ${keep})`}
    const tot=a+b+base+bonus+(spendXp?1:0),band=tot>=10?'full':tot>=7?'mixed':'fail';
    $('#dRes').className=band;$('#dRes').textContent=`${a} + ${b} ${base>=0?'+':'−'} ${Math.abs(base)}${bonus?' + '+bonus:''}${spendXp?' + 1':''} = ${tot} · `+{full:'Réussite totale !',mixed:'Réussite… avec un prix',fail:'Échec'}[band];
    $('#dMods').textContent+=note;sfx(band==='fail'?'bad':'xp');go.disabled=false;go.textContent='Continuer';go.focus();go.onclick=()=>{go.onclick=null;m.hidden=true;res(band)}}})}

/* ---------- carnet ---------- */
let tab='indices';
function openCarnet(){$('#carnet').hidden=false;S.unread=0;hud();renderCarnet();$('#cClose').focus()}
function closeCarnet(){$('#carnet').hidden=true}
$('#bCarnet').onclick=()=>{if($('#carnet').hidden){if(!busy())openCarnet()}else closeCarnet()};$('#cClose').onclick=closeCarnet;
document.querySelectorAll('.ctabs button').forEach(b=>b.onclick=()=>{tab=b.dataset.t;renderCarnet()});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function lvl(xp){const T=[5,6,7,8,10];let l=0,left=xp;while(l<5&&left>=T[l]){left-=T[l];l++}return{l,left,need:T[l]||0}}
const H3='style="font-family:\'Special Elite\',monospace;font-weight:400;margin:14px 0 6px;font-size:19px"';
function renderCarnet(){document.querySelectorAll('.ctabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===tab));const B=$('#cBody');
  if(tab==='indices')B.innerHTML=S.clues.length?S.clues.slice().reverse().map(i=>`<div class="clue"><b>${esc(CLUES[i][0])}</b>${esc(CLUES[i][1])}<br><small>Source : ${esc(CLUES[i][2])}</small></div>`).join(''):'<p class="empty">Aucun indice pour l’instant. Examine les lieux, interroge les personnages, fais des recherches sur ton téléphone.</p>';
  if(tab==='pieces')B.innerHTML='<p style="margin:0 0 10px;font-size:14px"><b>Grille d’évaluation des sources</b> (outil du bibliothécaire) : pour chaque document, qui est l’auteur, quelle est son intention, le langage est-il nuancé, de quand date-t-il ?</p>'+(S.pieces.length?S.pieces.map(p=>{const P=PIECES[p],done=P.qs.filter((q,i)=>S.ans[p+i]!==undefined).length;return `<div class="piece"><div><b>${esc(P.t)}</b><br><small>${esc(P.sub)} · ${done}/${P.qs.length} questions</small></div><button class="btn main" data-p="${p}">${done===P.qs.length?'Revoir':'Évaluer'}</button></div>`}).join(''):'<p class="empty">Aucun document. Ceux que tu trouves avec ton téléphone arrivent ici.</p>');
  if(tab==='outils'){const rows=QQ.map(([k,l])=>{const cs=S.clues.filter(c=>CLUES[c][3]===k);return `<tr><td>${l}</td><td>${cs.map(c=>esc(CLUES[c][0])).join('<br>')||'<small>…</small>'}</td><td><small>${cs.map(c=>esc(CLUES[c][2])).join('<br>')}</small></td></tr>`}).join('');
    const okT=['video','article','site'].every(p=>S.pieces.includes(p));
    B.innerHTML=`<div class="tool"><h4>Carnet de notes QQOQCP</h4><p>Outil du détective privé : tes indices se rangent tout seuls, avec leur source.</p><table class="qq"><tr><th></th><th>Tes notes</th><th>Tes sources</th></tr>${rows}</table></div>
    <div class="tool"><h4>Tableau récapitulatif</h4><p>Outil du journaliste : retracer le parcours d’une information pour remonter à sa source.</p>${has('circuit')?'<p><b>Fait.</b> Tout part de la vidéo d’Atan lui-même.</p>':okT?'<button class="btn main" id="tTab">Ouvrir le tableau</button>':'<p class="empty">Il te faut la vidéo, l’article du quotidien et le site marchand (téléphone).</p>'}</div>
    <div class="tool"><h4>Échelle de la confiance</h4><p>Outil de l’archéologue : ni « vrai » ni « faux » d’emblée, mais un degré de confiance de 0 à 10, à réviser à chaque nouvel élément.</p><button class="btn main" id="tEch">Placer mes hypothèses</button></div>`;
    if($('#tTab'))$('#tTab').onclick=()=>{closeCarnet();tableau()};$('#tEch').onclick=()=>{closeCarnet();echelle()}}
  if(tab==='fiche'){const L=lvl(S.xp),j=J(),t=j.talents[S.talent]||['',''];const useBtn={secours:S.pv<pvMax()&&!S.used.secours?'Te soigner (+1 PV)':'',apaisant:S.pr<prMax()&&!S.used.apaisant?'Te calmer (+1 PR)':'',systemique:!S.used.systemique?'Faire le point':'',informateur:!S.used.informateur?'Appeler ton informateur':''}[S.talent]||'';
    B.innerHTML=`<h3 ${H3} style="margin-top:0">${esc(S.name||'Enquêteur')} · ${j.n} · niveau ${L.l}</h3><div class="stats">${Object.keys(STATN).map(k=>`<div><b>${statVal(k)>=0?'+':''}${statVal(k)}</b>${STATN[k]}</div>`).join('')}</div>
    <p>Points de Raison : ${S.pr}/${prMax()} · Points de Vie : ${S.pv}/${pvMax()}</p><p>Points d’expérience : <b>${S.xp}</b>. Avant un test, tu peux en dépenser 1 pour +1. À la fin, ceux qui restent font monter de niveau.</p>${L.need?`<div class="meter"><i style="width:${L.left/L.need*100}%"></i></div><small>${L.left}/${L.need} vers le niveau ${L.l+1}</small>`:''}
    <h3 ${H3}>Méthodologie</h3><p style="margin:0">${esc(j.meth)}</p>
    <h3 ${H3}>Talent : ${esc(t[0])}</h3><p style="margin:0">${esc(t[1])}</p>${useBtn?`<button class="btn main fbtn" id="tUse">${useBtn}</button>`:['secours','apaisant','systemique','informateur'].includes(S.talent)&&S.used[S.talent]?'<p class="empty">Talent déjà utilisé pour cette enquête.</p>':''}
    <h3 ${H3}>Connaissances</h3>${j.know.map(n=>`<div class="clue" style="border-color:var(--ink)"><b>${esc(NOTIONS[n].t)}</b>${esc(NOTIONS[n].d)}</div>`).join('')}`;
    if($('#tUse'))$('#tUse').onclick=useTalent}
  if(tab==='notions')B.innerHTML=S.notions.length?S.notions.map(n=>`<div class="clue" style="border-color:var(--good)"><b>${esc(NOTIONS[n].t)}</b>${esc(NOTIONS[n].d)}<br><small>${esc(NOTIONS[n].l)}</small></div>`).join(''):'<p class="empty">Les notions que tu repères pendant l’enquête s’afficheront ici.</p>';
  B.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{closeCarnet();analyze(b.dataset.p)});
  $('#cCount').textContent=`${S.clues.length} indice${S.clues.length>1?'s':''} · ${S.xp} XP`}
function pisteHint(){if(!S.f.devoile)return 'Le professeur n’a pas encore montré sa machine. Le moment venu, note bien dans quel ordre les choses s’allument.';
  if(!has('interrupteur')&&!has('goulotte'))return 'Tout s’allume avec le même interrupteur. Regarde-le de près : que commande-t-il exactement ?';
  if(!strongN())return 'Le câble du pendule monte dans la charpente : où va-t-il ensuite ? Les combles et la cave s’ouvrent depuis le hall, avec une clef ou avec l’aide d’Igor.';
  if(!MOTIVE.some(has))return 'Tu sais comment la machine marche. Reste le pourquoi : qu’est-ce qu’Atan a à gagner ? Son bureau, ou une recherche sur son nom, peuvent t’éclairer.';
  return 'Tu tiens le comment et le pourquoi : il est temps de tout révéler à Paul Newsman.'}
function useTalent(){const t=S.talent;if(S.used[t])return;S.used[t]=1;closeCarnet();
  if(t==='secours'){S.pv=Math.min(pvMax(),S.pv+1);hud();toast('Premiers secours : +1 Point de Vie','xp')}
  if(t==='apaisant'){S.pr=Math.min(prMax(),S.pr+1);hud();toast('Tu respires, tu te recentres : +1 Point de Raison','xp')}
  if(t==='systemique')scene('Vision systémique',[{d:S.clues.length?'Tu fais le point. Les faits établis : '+S.clues.slice(-6).map(c=>CLUES[c][0].toLowerCase()).join(' ; ')+'.':'Tu fais le point : pour l’instant, tu n’as rien d’établi.'},{d:pisteHint()}]);
  if(t==='informateur')scene('Ton informateur',[{d:'Tu passes un coup de fil à ton contact au bourg voisin. Il rappelle deux minutes plus tard.'},{d:'« J’ai eu l’électricien. Il se souvient très bien du domestique du manoir : cinquante mètres de câble électrique à gaine textile noire, “comme pour suspendre un lustre”, et un interrupteur double. Payés en liquide. »'},{clue:'informateur'},()=>{spend(1)}])}

/* ---------- documents ---------- */
function openDoc(t,html,free){$('#doc').hidden=false;$('#docT').textContent=t;$('#docView').innerHTML=html;$('#docList').innerHTML='';$('#dqText').textContent='';$('#dqCh').innerHTML='';$('#docX').dataset.free=free?'1':'';$('#docX').hidden=!free}
function closeDoc(){$('#doc').hidden=true;S.f.inFinal=0;refreshHS();after()}
$('#docX').onclick=closeDoc;
function drawVideo(c){if(!c)return;const x=c.getContext('2d');x.setTransform(c.width/4.4,0,0,c.width/4.4,0,0);const g=x.createLinearGradient(0,0,0,2.48);g.addColorStop(0,'#1a1c22');g.addColorStop(1,'#0c0d10');x.fillStyle=g;x.fillRect(0,0,4.4,2.48);
  x.fillStyle='#2a2622';x.fillRect(0,1.9,4.4,.6);x.save();x.translate(1.6,.25);x.scale(2.3,2.3);x.fillStyle='#77777c';x.beginPath();x.ellipse(.25,.115,.062,.075,0,0,TAU);x.fill();x.fillStyle='#f1f1ec';x.beginPath();x.moveTo(.185,.2);x.quadraticCurveTo(.11,.21,.105,.3);x.lineTo(.11,.95);x.lineTo(.39,.95);x.lineTo(.395,.3);x.quadraticCurveTo(.39,.21,.315,.2);x.closePath();x.fill();x.fillStyle='rgba(0,0,0,.12)';x.fillRect(.245,.2,.01,.75);x.restore();
  const s=x.createRadialGradient(3.5,.9,.02,3.5,.9,.6);s.addColorStop(0,'rgba(200,230,255,.95)');s.addColorStop(.3,'rgba(80,140,255,.5)');s.addColorStop(1,'rgba(40,80,255,0)');x.fillStyle=s;x.fillRect(2.8,.2,1.4,1.4);
  x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.moveTo(2.05,1.02);x.lineTo(2.05,1.46);x.lineTo(2.42,1.24);x.fill();x.fillStyle='#c00';x.fillRect(0,2.42,1.6,.06)}
async function analyze(pid){const P=PIECES[pid];openDoc(P.t,P.view(),false);if(pid==='video')drawVideo($('#vidCv'));
  const list=()=>{$('#docList').innerHTML=P.qs.map((q,i)=>{const a=S.ans[pid+i];if(a!==undefined)return `<li class="${a?'ok':'ko'}">${esc(q.p)}</li>`;if(q.need&&!has(q.need))return `<li class="lock">${esc(q.needT)}</li>`;return ''}).join('')};list();
  for(let i=0;i<P.qs.length;i++){const q=P.qs[i];if(S.ans[pid+i]!==undefined||(q.need&&!has(q.need)))continue;const k=await docUI.choose(q.p,q.opts);const o=q.opts[k];S.ans[pid+i]=!!o.ok;list();await outcome(o,docUI);if(S.over)return}
  $('#dqText').className='line d';$('#dqText').textContent=P.qs.some((q,i)=>S.ans[pid+i]===undefined)?'Il te manque un élément pour aller plus loin sur ce document.':'Évaluation terminée.';
  $('#dqCh').innerHTML='';const b=mkBtn('Fermer',closeDoc,'main');$('#dqCh').append(b);b.focus();$('#docX').hidden=false;$('#docX').dataset.free='1'}

/* ---------- téléphone : recherches Web ---------- */
function phone(msg){if(S.over)return;const B=(id,l,on=true)=>on?`<button class="btn" data-s="${id}">${l}</button>`:'';
  const v=S.pieces.includes('video'),a=has('salon');
  openDoc('Téléphone · recherches Web',`<div class="phone"><div class="bar">🔍 Rechercher…</div>${msg?`<div class="res">${msg}</div>`:'<div class="res"><small>Chaque recherche prend une minute. Les documents trouvés se rangent dans ton carnet, onglet Sources.</small></div>'}</div>
   <div class="opts" id="phL">${B('video','Regarder la vidéo qui fait le buzz',!v)}${B('comment','Poster un commentaire sceptique sous la vidéo',v&&!has('moderation'))}${B('photo','(Talent Photographe de presse) Analyser la vidéo image par image',v&&tal('photographe')&&!has('video_coupe')&&!S.f.photoRate)}${B('connexe','Chercher des articles sur cette vidéo',!S.pieces.includes('article'))}${B('atan','Chercher « Charles Atan »',!a)}${B('scholar','Chercher ses publications scientifiques',a&&!has('scholar'))}${B('energie','Chercher « conservation de l’énergie »',!S.pieces.includes('encyclo'))}${B('patate','Chercher « pile patate »',!has('pile'))}${B('jargon','Chercher « énergie quantique à boucle inversée »',!!S.f.devoile&&!has('jargon'))}</div>`,true);
  $('#phL').querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>search(b.dataset.s))}
async function search(k){spend(1);let m='';
  if(k==='video'){addPiece('video');addClue('video_dos');m='<b>J’AI BRISÉ LES LOIS DE LA PHYSIQUE (ils veulent me faire taire)</b>Un homme en blouse blanche, de dos, annonce une faille dans la conservation de l’énergie. Il se dit menacé.<br><small>Vidéo ajoutée à tes sources.</small>'}
  if(k==='comment'){addClue('moderation');m='<b>Ton commentaire</b>« Bonjour, avez-vous des mesures vérifiées par un laboratoire indépendant ? »<br><small>Deux minutes plus tard : « Ce commentaire a été supprimé par l’auteur de la vidéo. »</small>'}
  if(k==='connexe'){addPiece('article');addClue('article_cond');m='<b>Le Quotidien du Val</b>« Une invention française pourrait enfin mettre un terme à la crise énergétique »<br><small>Article ajouté à tes sources. Il donne le nom de l’inventeur : Charles Atan.</small>'}
  if(k==='atan'){addClue('salon');addClue('boutique');addPiece('site');m='<b>Salon Harmonie &amp; Bien-être</b>Conférence « Lithothérapie quantique », par le Pr. Charles Atan.<br><b style="margin-top:6px">Gemmes &amp; Harmonie · boutique</b>Contact : C. Atan. Gemmes brutes, bijoux, et deux livres auto-édités.<br><small>Site ajouté à tes sources.</small>'}
  if(k==='energie'){addPiece('encyclo');addClue('conservation');m='<b>Conservation de l’énergie · encyclopédie</b>L’énergie ne peut être ni créée ni détruite, seulement transformée.<br><small>Page ajoutée à tes sources.</small>'}
  if(k==='patate'){addClue('pile');m='<b>La pile patate expliquée · site de vulgarisation</b>Une lame de zinc, une lame de cuivre, un milieu acide : citron, patate, vinaigre… C’est le zinc qui, en réagissant, fournit l’énergie. Le légume ne fait que conduire.'}
  if(k==='jargon'){addClue('jargon');m='<b>1 résultat</b>gemmes-et-harmonie : « l’énergie quantique à boucle inversée, découverte du Pr. Atan ».<br><small>Aucun manuel, aucun article scientifique, aucune encyclopédie.</small>'}
  if(k==='scholar'){const band=await rollDice({roll:'fute',why:'Fouiller les bases de publications scientifiques',adv:()=>false,dis:()=>false});
    if(band==='fail')m='<b>Trop de résultats</b>Tu te perds entre des homonymes : un Charles Atan dentiste, un autre champion de pétanque… Il faudra réessayer.';
    else{if(band==='mixed')spend(1);addClue('scholar');m='<b>Google Scholar, HAL : 0 résultat</b>Aucune publication, aucune thèse, aucun laboratoire au nom de Charles Atan.'+(band==='mixed'?'<br><small>La recherche t’a pris une minute de plus.</small>':'')}}
  if(k==='photo'){const band=await rollDice({roll:'fute',why:'Repérer un trucage dans la vidéo',adv:()=>true,dis:()=>false});
    if(band==='fail'){S.f.photoRate=1;m='<b>Rien de net</b>La vidéo est trop compressée pour en tirer quelque chose.'}else{addClue('video_coupe');m='<b>Image par image</b>Une coupe juste avant chaque éclair. Et à 1 min 12, un bras en blouse blanche sort du cadre, vers le mur.'}}
  if(!S.over)phone(m)}
$('#bTel').onclick=()=>{if(!busy())phone()};

/* ---------- outils de l'enquêteur ---------- */
const POSTS=[['Boutique « Gemmes & Harmonie » mise en ligne','14 mars'],['Conférence au salon New Age','2 juin'],['Vidéo « J’ai brisé les lois de la physique »','3 novembre'],['Partages en masse sur les réseaux','du 4 au 10 novembre'],['Article du Quotidien du Val, au conditionnel','12 novembre'],['Télé Val-de-Brume annonce un direct','ce soir']];
function tableau(){const order=[3,0,5,2,4,1];let next=0;
  openDoc('Le tableau récapitulatif',`<p style="margin:0">Un post-it par page Web. Classe-les par ordre chronologique : clique d’abord sur le plus ancien.</p><div class="postits" id="pts">${order.map(i=>`<button class="postit" data-i="${i}">${esc(POSTS[i][0])}<small>${POSTS[i][1]}</small></button>`).join('')}</div><div class="chain" id="chn"></div>`,true);
  $('#pts').querySelectorAll('.postit').forEach(b=>b.onclick=async()=>{const i=+b.dataset.i;if(b.classList.contains('done'))return;if(i!==next){b.classList.remove('no');void b.offsetWidth;b.classList.add('no');return}
    b.classList.add('done');b.insertAdjacentHTML('beforeend',`<span class="num">${i+1}</span>`);$('#chn').insertAdjacentHTML('beforeend',(i?'<b>→</b>':'')+`<span>${esc(POSTS[i][0])}</span>`);next++;
    if(next===POSTS.length){$('#docX').hidden=true;$('#docX').dataset.free='';
      const q1=await docUI.choose('Le chemin est tracé. D’où part l’information « une machine produit de l’énergie gratuite » ?',[{l:'De la vidéo d’Atan : tout le reste la reprend.',ok:1},{l:'Du Quotidien du Val : c’est le premier média à en parler.'},{l:'Des réseaux sociaux : des visiteurs ont filmé la machine.'}]);
      await docUI.say(q1===0?'Oui : une source unique, intéressée, jamais recoupée. L’article et les partages ne font que la répéter.':'Regarde les dates : la vidéo du 3 novembre précède tout. L’article du 12 ne cite qu’elle, et les partages aussi.','d',q1===0?'good':'bad');
      const q2=await docUI.choose('Et qu’est-ce qui existait déjà AVANT la vidéo ?',[{l:'La boutique de gemmes et de livres, ouverte depuis mars.',ok:1},{l:'Une première démonstration publique de la machine.'},{l:'L’article du quotidien, qui a lancé l’affaire.'}]);
      await docUI.say(q2===0?'Exactement. La vidéo arrive huit mois après la boutique : de quoi se demander à quoi sert vraiment ce buzz.':'La boutique est en ligne depuis mars, la conférence date de juin : le commerce précède le buzz.','d',q2===0?'good':'bad');
      addClue('circuit');if(q1===0&&q2===0){gainXP('source');if(job('journaliste')&&!S.used.verif){S.used.verif=1;gainXP('verif')}}
      $('#dqText').textContent='Tableau terminé.';$('#dqCh').innerHTML='';const c=mkBtn('Fermer',closeDoc,'main');$('#dqCh').append(c);c.focus();$('#docX').hidden=false;$('#docX').dataset.free='1'}});}
function echelle(){const HY=[['h1','La machine crée de l’énergie grâce au « mouvement tellurique ».'],['h2','La sphère du pendule est simplement branchée sur le courant du manoir.'],['h3','Un autre trucage : piles cachées dans la sphère, aimants…']];
  openDoc('L’échelle de la confiance',`<p style="margin:0">Place chaque hypothèse entre 0 (« je n’y crois pas du tout ») et 10 (« cela me semble très fiable »). Tu pourras revenir les déplacer.</p>${HY.map(([k,l])=>`<div class="sl"><label for="s_${k}">${l} <b id="v_${k}">${S.conf[k]}</b>/10</label><input type="range" min="0" max="10" step="1" id="s_${k}" value="${S.conf[k]}"><div class="sc"><span>0</span><span>5</span><span>10</span></div></div>`).join('')}<button class="btn main" id="eOk">Valider mon évaluation</button><p class="line d" id="eFb"></p>`,true);
  HY.forEach(([k])=>$('#s_'+k).oninput=e=>{S.conf[k]=+e.target.value;$('#v_'+k).textContent=S.conf[k]});
  $('#eOk').onclick=()=>{const{h1,h2,h3}=S.conf,ev=proofN(),st=strongN();let t;
    if(st>=1||ev>=3){if(h2>=8&&h1<=2){t='Tes notes suivent les preuves : l’hypothèse du branchement est maintenant très solide. Un degré de certitude se révise à chaque nouvel élément.';if(!S.used.certitude){S.used.certitude=1;gainXP('certitude')}}else t='Tu as réuni des éléments matériels en faveur du branchement électrique. Tes notes ne les reflètent pas encore : que te faudrait-il de plus pour bouger ?'}
    else if(h1===0)t='Zéro pile ? Prudence : l’impossibilité théorique ne suffit pas, a priori, à disqualifier un phénomène. Garde une toute petite marge tant que tu n’as pas examiné la machine.';
    else if(h1<=3&&h2>h1&&h3>h1){t='Bon usage du rasoir d’Ockham : entre des hypothèses qui expliquent les mêmes éclairs, tu examines d’abord les plus simples, sans rien exclure définitivement.';if(!S.used.ockham){S.used.ockham=1;gainXP('ockham')}}
    else if(h1>=6)t='Tu accordes beaucoup de confiance à une hypothèse qui contredit deux siècles de physique. Une allégation extraordinaire demande une preuve plus qu’ordinaire : l’as-tu ?';
    else t='Compare tes hypothèses : laquelle demande le moins de suppositions nouvelles pour expliquer les éclairs ? C’est elle qu’il faut examiner en premier.';
    $('#eFb').textContent=t}}

/* ---------- les scènes ---------- */
const ACT={};
async function prologue(){await scene('Route des Brumes',[{d:'Nous sommes en hiver, la nuit tombe, et pour compliquer le tout, un épais brouillard se lève. Tu conduis prudemment sur la route étroite et sinueuse qui mène au manoir de la famille Atan. Reste à te garer sur le bas-côté, sans y voir à trois mètres.'},
  {roll:'cool',why:'Garer la voiture sans dépasser sur la chaussée',adv:()=>false,dis:()=>true,
    full:[{d:'Parfait ! Un créneau au millimètre, bien à l’abri sur le bas-côté.'}],
    mixed:[{d:'L’arrière dépasse un peu sur la route… Pour une demi-heure, ça ira bien.'},()=>{S.f.malGare=1}],
    fail:[{d:'Tu es garé·e comme une patate : la voiture est en travers, à moitié sur la chaussée. Dans ce brouillard, tant pis.'},()=>{S.f.malGare=2}]},
  ()=>{refreshWorld()},
  {d:'La propriété est ceinturée par un mur de pierre hérissé de tessons de bouteille. Un immense portail en fer forgé se dresse devant toi. Que fais-tu ?'}]);after()}
ACT.interphone=async()=>{S.f.interDone=1;await scene('L’interphone',[{d:'Tu presses le bouton. Un long grésillement.'},{n:'Manoir Atan… Qui est là ? Mon maître ne veut pas être dérangé.',who:'igor'},
  {ask:'Que réponds-tu ?',opts:[
    {l:'« Bonsoir, nous sommes journalistes : nous venons pour le professeur. »',r:'« Ah ! La télévision ! Vous êtes en avance. Entrez, entrez ! » Le portail s’ouvre aussitôt : le professeur attend un journaliste ce soir.',then:[()=>{S.f.gate=1;S.f.invite=1;sfx('off')}]},
    {l:'« Nous admirons les travaux du professeur. Pourrions-nous le rencontrer ? »',then:[{roll:'charmeur',conv:1,why:'Convaincre Igor de t’ouvrir',adv:()=>false,dis:()=>false,
      full:[{n:'Des admirateurs ! Mon maître sera ravi. Entrez donc.',who:'igor'},()=>{S.f.gate=1;S.f.invite=1;sfx('off')}],
      mixed:[{n:'Bon… Entrez. Mais essuyez vos pieds, et ne touchez à rien !',who:'igor'},()=>{S.f.gate=1;S.f.invite=1;S.f.surveille=1;sfx('off')},{d:'Le portail s’ouvre. Igor t’aura à l’œil.'}],
      fail:[{n:'Mon maître attend quelqu’un d’important et ne veut pas être dérangé maintenant. Bonsoir.',who:'igor'},{d:'L’interphone se tait. Il faudra trouver un autre moyen d’entrer… ou attendre de voir qui est ce visiteur important.'}]}]},
    {l:'« Nous enquêtons sur sa machine. Nous pensons que c’est une arnaque. »',r:'« Une arnaque ?! Mon maître est un GÉNIE ! » Clac. Attaqué de front, Igor défend son maître bec et ongles : il n’ouvrira plus.',then:[()=>{S.f.nemesis=1}]}]},
  ()=>{spend(1)}]);after()};
ACT.serrure=async()=>{await scene('Le portail',[{d:'Une grosse serrure ancienne. Personne en vue. Tu sors de quoi la crocheter.'},
  {roll:'cool',why:'Crocheter la serrure du portail',adv:()=>tal('insaisissable'),dis:()=>!!S.f.serrRate,
    full:[{d:'Clic. Le portail pivote sans un bruit. Te voilà dans la place… par effraction.'},()=>{S.f.gate=1;S.f.effraction=1;sfx('off')}],
    mixed:[{d:'La serrure cède, mais le portail grince atrocement. Tu t’es coincé les doigts, et tu as perdu deux bonnes minutes.'},()=>{S.f.gate=1;S.f.effraction=1;spend(2);sfx('off')}],
    fail:[{d:'Ton crochet ripe et se tord. La serrure résiste. Tu peux réessayer, mais ce sera plus difficile.'},()=>{S.f.serrRate=1}]},()=>{spend(1)}]);after()};
ACT.mur=async()=>{let ok=false;await scene('Le mur d’enceinte',[{d:'Trois mètres de pierre, et des tessons de bouteille scellés au sommet pour décourager les cambrioleurs.'},
  {roll:'coriace',why:'Sauter par-dessus le mur',adv:()=>false,dis:()=>false,
    full:[{d:'Tu te hisses, tu enjambes les tessons et tu te laisses glisser de l’autre côté. Sans une égratignure.'},()=>{ok=true}],
    mixed:[{d:'Tu passes, mais ton manteau reste accroché aux tessons et se déchire sur toute la longueur. Tu atterris dans les ronces.'},()=>{ok=true;spend(1)}],
    fail:[{d:'Ta main glisse sur un tesson. Tu retombes lourdement du mauvais côté, la paume entaillée.'},()=>{losePV()}]},()=>{spend(1)}]);
  if(ok&&!S.over)await travel(6.5,14.4,0,()=>{S.f.dedans=1;S.f.effraction=1});after()};
ACT.voiture=async()=>{await scene('La voiture',[{d:'Tu t’adosses à la voiture et tu attends, dans le brouillard, de voir qui est ce visiteur que le professeur attend…'},()=>{spend(3)}]);if(!S.over)arrivee('rue')};
ACT.porte=async()=>{if(S.f.invite){await travel(-4.4,.7,PI/2,()=>{S.f.phase='bureau';S.f.dedans=1;S.f.act=0;placeNPC('igor',-3.8,2.4,-2.2)});
    await scene('',[{n:'Veuillez attendre ici, dans le bureau de mon maître. Je vais chercher des rafraîchissements.'},()=>{hideNPC('igor')},{d:'Igor referme la porte. Te voilà seul·e dans le bureau du professeur, pour quelques minutes. Que fais-tu ?'}],'igor');return after()}
  await scene('La porte du manoir',[{d:'La lourde porte est fermée à clef. Tu n’as pas le temps d’insister…'}]);if(!S.over)arrivee('jardin')};
function paulSteps(inside){
  if(S.f.malGare===2)return[{d:(inside?'Dehors, un':'Un')+' grand bruit de tôle froissée ! La camionnette de Télé Val-de-Brume vient de s’encastrer dans ta voiture, garée à moitié sur la chaussée.'},{n:'Oh non, non, non ! Kevin, ça va ?!',who:'paul'},{d:'Le caméraman se tient le poignet : une belle foulure. Il ne pourra pas porter la caméra ce soir.'},{n:'Paul Newsman, Télé Val-de-Brume. Je passe en direct dans une demi-heure avec le professeur Atan, c’est mon premier direct ! Vous… vous sauriez tenir une caméra ? Je vous en supplie !',who:'paul'},{d:'Te voilà caméraman remplaçant. Au moins, Paul te doit une fière chandelle : vous faites équipe.'},()=>{S.f.equipe=1;S.f.camera=1}];
  return[{d:inside?'On sonne au portail. Igor revient, suivi d’un jeune homme en costume et d’un caméraman.':S.f.malGare?'Un coup de frein, un long coup de klaxon : une camionnette a failli emboutir ta voiture, dont l’arrière dépasse sur la route. Un jeune homme en costume en descend, agacé.':'Des phares percent le brouillard. Une camionnette de télévision se gare, le portail s’ouvre pour elle. Un jeune homme en costume en descend, suivi d’un caméraman.'},
    {n:'Paul Newsman, Télé Val-de-Brume. J’interviewe le professeur Atan en direct à 18 h 50 précises. Clou du spectacle : il fera la démonstration de sa machine ! Et vous êtes… ?',who:'paul'},
    {ask:'Comment te présentes-tu ?',opts:[
      {l:'« Des enquêteurs. Si la machine marche, vous aurez des témoins. Sinon, on vous évite une bêtise en direct. Faisons équipe. »',then:[{roll:'charmeur',conv:1,why:'Convaincre Paul Newsman de faire équipe',adv:()=>false,dis:()=>S.f.malGare===1,
        full:[{n:'Une bêtise en direct… Vous avez raison, je préfère vous avoir avec moi. Marché conclu.',who:'paul'},()=>{S.f.equipe=1}],
        mixed:[{n:'D’accord, mais restez derrière la caméra. Et si vous me faites rater mon direct, je vous jure que…',who:'paul'},()=>{S.f.equipe=1;S.f.presse=1},{d:'Paul accepte, mais il est nerveux : il veut être à l’antenne en avance.'}],
        fail:[{n:'Je n’ai pas le temps. Ne restez pas dans mes pattes.',who:'paul'}]}]},
      {l:'« Des concurrents : nous préparons aussi un sujet sur Atan. »',then:[{n:'Des concurrents ?! Alors il me faut un sujet plus spectaculaire que le vôtre. Kevin, on avance le direct !',who:'paul'},()=>{S.f.rival=1},
        {ask:'Paul veut du plus spectaculaire, plus vite, pour ne pas se faire doubler. Comment appelle-t-on ce réflexe ?',opts:[
          {l:'La surenchère médiatique.',ok:1,notion:'surenchere',r:'Oui : la course au sensationnel entre médias. Tu viens de la déclencher… et tu auras un peu moins de temps.'},
          {l:'L’effet boomerang.',r:'Non : l’effet boomerang, c’est une croyance qui se renforce quand on l’attaque. Ici, c’est la surenchère médiatique, la course au sensationnel pour ne pas être en retard sur les concurrents.'},
          {l:'Le biais de confirmation.',r:'Non : Paul ne cherche pas à confirmer ce qu’il pense, il veut battre la concurrence. Ce réflexe porte un nom : la surenchère médiatique.'}]}]},
      {l:'Ne rien dire de ton enquête et le suivre.',r:'Paul hausse les épaules et ne s’occupe plus de toi. Tu entres dans son sillage.'}]}]}
async function arrivee(where){S.f.gate=1;S.f.vanOut=1;refreshWorld();
  if(where==='rue'){placeNPC('paul',P.x+1.6,P.z-1.2,0);placeNPC('kevin',P.x+2.7,P.z-.6,0)}else{placeNPC('paul',1.2,12.5,PI);placeNPC('kevin',2.3,13.4,PI)}
  turnTo([CH.paul.position.x,1.6,CH.paul.position.z]);sfx('whisper');
  await scene('',paulSteps(false),'paul');if(S.over)return;
  await scene('',[{d:'Igor accueille « la télévision » avec force courbettes et vous conduit tous au bureau de son maître.'}]);
  await travel(-4.6,.9,PI/2,()=>{S.f.phase='interview';S.f.dedans=1;S.f.newsIn=1;S.live-=(S.f.rival?4:0)+(S.f.presse?2:0)});maitre(true)}
async function igorRevient(){S.f.igorBack=1;refreshWorld();turnTo([-3.8,1.5,2.4]);await scene('',[{n:'Nous ne vous attendions pas si tôt… Voici du thé et des biscuits. Dès que vous aurez fini votre tasse, je préviens mon maître de votre arrivée.'},{d:'Tu as encore le temps d’une action : fouiller, parler à Igor, ou boire tranquillement ton thé.'}],'igor');after()}
async function maitre(fromOutside){S.f.phase='interview';S.seen.t_atan=1;refreshWorld();turnTo([-7,1.6,-2.6]);
  await scene('',[{d:'Enfin, le professeur Atan paraît devant toi. Il a les tempes grisonnantes, une longue blouse blanche et des gants en caoutchouc.'},{n:'Bonsoir ! Professeur Charles Atan. PROFESSEUR, j’y tiens beaucoup.'},
    {ask:'Blouse blanche, gants, titre de professeur… Qu’est-ce que cela prouve ?',opts:[
      {l:'Rien pour l’instant : ni dans un sens, ni dans l’autre.',ok:1,notion:'habit',r:'Exactement. Porter le chapeau d’Indiana Jones ne fait pas de vous un archéologue ; une blouse blanche ne fait pas un chercheur.'},
      {l:'Qu’il a une formation scientifique.',pr:1,r:'Tu te fies au costume. Une blouse s’achète pour quelques euros : l’habit ne fait pas le moine.'},
      {l:'Qu’il joue un rôle.',r:'Trop rapide ! Le costume ne prouve rien, ni dans un sens ni dans l’autre : l’habit ne fait pas le moine. Suspends ton jugement.'}]}],'atan');
  if(S.over)return;
  if(!fromOutside){S.f.newsIn=1;S.f.vanOut=1;refreshWorld();await scene('',paulSteps(true),'paul');if(S.over)return;S.live-=(S.f.rival?4:0)+(S.f.presse?2:0)}
  hud();toast(`Paul passe à l’antenne à ${hhmm(S.live)} : il te reste ${S.live-S.clock} minutes.`,'bad');
  await scene('Ta mission',[{d:'Paul doit interviewer le professeur en direct, démonstration à l’appui. Ta mission : vérifier que la machine fonctionne… et, si ce n’est pas le cas, empêcher le journaliste de faire une bêtise à l’antenne.'},{d:'Le professeur répond volontiers aux questions. Interroge-le, puis demande à voir son invention.'},{d:`Surveille le cadran en haut à gauche. Le direct commence à ${hhmm(S.live)}, que tu sois prêt ou non : la zone rouge, c’est le temps qu’il te reste. Chaque question et chaque fouille font avancer l’aiguille d’une à trois minutes.`}]);after()}
let atanN=0;
function atanTick(){spend(1);S.f.atanQ=(S.f.atanQ||0)+1;if(S.f.atanQ===2&&!S.f.flatte){S.f.flatte=1;return[
  {n:job('scientifique')?'Quelle pertinence, cher confrère ! On reconnaît l’œil du scientifique. Vous m’assisterez pour ce moment historique, n’est-ce pas ? Entre esprits supérieurs…':'Quelles questions pertinentes ! Vous n’êtes pas comme les autres, vous. Vous m’assisterez pour ce moment historique, n’est-ce pas ? Entre gens d’esprit…'},
  {ask:'Le professeur te couvre de compliments et te propose une place à ses côtés. Que fais-tu ?',opts:[
    {l:'« Merci, mais je jugerai sur pièces. »',ok:1,notion:'sympathie',r:'Bien vu. Créer un lien de sympathie, flatter l’ego : une technique classique pour que l’autre adhère émotionnellement… et n’ose plus critiquer.'},
    {l:'« Volontiers : de près, je verrai mieux comment marche la machine. »',r:'Te voilà dans son camp. Si tu le critiques ensuite, il jouera la déception et la trahison. C’est la technique de la sympathie.',then:[()=>{S.f.flatteOk=1}]},
    {l:'« Gardez vos flatteries, je ne suis pas dupe. »',r:'Tu as repéré la manœuvre : il cherche à créer de la sympathie. Mais l’attaquer de front le braque : Atan prend un air blessé et se ferme.'}]}]}}
async function toLabo(forced){await travel(4.3,.8,-PI/2,()=>{S.f.phase='labo'});
  await scene('Le laboratoire',[...(forced?[{n:'Assez de questions ! L’heure tourne : suivez-moi au laboratoire.',who:'atan'}]:[]),{d:'Tu entres dans l’ancienne chapelle du manoir, qu’Igor et le professeur ont aménagée en laboratoire. L’atmosphère est très gothique. Des outils anciens côtoient une imprimante 3D, et l’établi croule sous les prototypes.'},{d:'Au centre, une forme haute se cache sous un grand drap de velours rouge. Sur l’établi, une ampoule branchée à des patates et des citrons attire ton attention.'},{d:'Tu peux manipuler ce montage, interroger le professeur, ou lui demander de dévoiler sa machine.'}]);after()}
async function devoiler(){sfx('off');drape.userData.rope.visible=false;for(let i=0;i<=28;i++){const k=1-i/28;drape.scale.set(1+.08*(1-k),Math.max(.012,k*k),1+.08*(1-k));drape.position.y=2.8*Math.max(.012,k*k);await wait(26)}S.f.devoile=1;sfx('step');refreshWorld()}
function machineOn(on){S.f.on=on?1:0;sfx(on?'whisper':'off');refreshWorld()}
let expoK=1;
async function blackout(){sfx('off');S.f.on=0;refreshWorld();for(let i=0;i<=10;i++){expoK=1-i/10*.85;await wait(30)}await wait(1600);for(let i=0;i<=10;i++){expoK=.15+i/10*.85;await wait(30)}S.f.on=1;refreshWorld()}
/* travaux pratiques : la pile patate */
ACT.pile=async()=>{const tested={};let n=0;
  openDoc('Travaux pratiques : la pile patate',`<p style="margin:0">Dans chaque élément du montage sont plantées une lame de zinc et une lame de cuivre, reliées à l’ampoule. Selon le professeur, l’électricité vient de « l’énergie tellurique accumulée dans les tubercules ». Teste son hypothèse : change le montage et observe.</p>
   <div class="lab" style="margin-top:10px"><div><label><input type="checkbox" id="lp" checked> 3 patates</label><label><input type="checkbox" id="lc" checked> 3 citrons</label><label><input type="checkbox" id="lv"> 1 verre de vinaigre</label><button class="btn main" id="lT" style="margin-top:6px">Tester ce montage</button></div><canvas id="lCv" width="300" height="300"></canvas></div><ul class="qlist" id="lLog"></ul>`,true);
  const cv=$('#lCv'),x=cv.getContext('2d');const draw=v=>{x.clearRect(0,0,300,300);const k=Math.min(1,v/6);if(k>0){const g=x.createRadialGradient(150,120,6,150,120,40+k*100);g.addColorStop(0,`rgba(255,240,170,${.5+k*.5})`);g.addColorStop(1,'rgba(255,220,120,0)');x.fillStyle=g;x.fillRect(0,0,300,300)}
    x.fillStyle=k>0?`rgb(255,${225+k*20|0},${130+k*90|0})`:'#3a3a36';x.beginPath();x.arc(150,120,34,0,TAU);x.fill();x.fillStyle='#55554f';x.fillRect(134,150,32,26);x.fillStyle='#e9e2d0';x.font='bold 30px system-ui';x.textAlign='center';x.fillText(v.toFixed(1).replace('.',',')+' V',150,240);x.font='15px system-ui';x.fillText(v===0?'ampoule éteinte':v<2.5?'faible lueur':v<4?'lueur nette':'belle lumière',150,268)};draw(5.3);
  $('#lT').onclick=()=>{const p=$('#lp').checked,c=$('#lc').checked,vn=$('#lv').checked,v=(p?2.4:0)+(c?2.9:0)+(vn?.9:0),key=`${+p}${+c}${+vn}`;draw(v);sfx(v?'clue':'off');
    if(!tested[key]){tested[key]=1;n++;const nm=[p&&'patates',c&&'citrons',vn&&'vinaigre'].filter(Boolean).join(' + ')||'électrodes à l’air libre';$('#lLog').insertAdjacentHTML('beforeend',`<li class="${v?'ok':'ko'}">${nm} : ${v.toFixed(1).replace('.',',')} V</li>`);if(!S.f.tpTime){S.f.tpTime=1;spend(2)}}
    const sansP=Object.keys(tested).some(k=>k[0]==='0'&&k!=='000');
    if(n>=2&&!S.f.tpDone&&!$('#lEnd')){const b=document.createElement('button');b.className='btn main';b.id="lEnd";b.textContent='Conclure';b.style.marginLeft='8px';$('#lT').after(b);
      b.onclick=async()=>{const sp=Object.keys(tested).some(k=>k[0]==='0'&&k!=='000');if(!sp){$('#dqText').className='line d';$('#dqText').textContent='Pour tester le rôle des tubercules, il faudrait essayer un montage sans aucune patate…';return}
        b.remove();$('#lT').disabled=true;S.f.tpDone=1;const k=await docUI.choose('L’hypothèse du professeur : l’électricité vient de « l’énergie tellurique accumulée dans les tubercules ». Verdict ?',[
          {l:'Fausse : sans patate, l’ampoule s’allume quand même.',ok:1},{l:'En partie juste : l’ampoule s’allume bien, les tubercules y sont donc pour quelque chose.'},{l:'Indécidable : il faudrait beaucoup plus d’essais pour conclure.'}]);
        if(k===0){gainXP('fauxvalide');await docUI.say('Oui. La pile produit bien de l’électricité, mais pas pour la raison avancée : un raisonnement faux peut donner un résultat valide. Les citrons marchent même mieux que les patates.','d','good');addClue('patate');if(job('scientifique')&&n>=3&&!S.used.protocole){S.used.protocole=1;gainXP('protocole')}}
        else if(k===1){await docUI.say('Tu viens pourtant d’allumer l’ampoule sans une seule patate. Le résultat est réel, l’explication est fausse : un raisonnement faux peut donner un résultat valide.','d','bad');losePR();addClue('patate')}
        else{await docUI.say('Si : tu as allumé l’ampoule sans patate. Les tubercules ne sont donc pas la cause. Un raisonnement faux peut donner un résultat valide.','d','bad');addClue('patate')}
        if(S.over)return;await docUI.say('« Les citrons poussent sur des arbres, dont les racines puisent l’énergie tellurique ! Et le vinaigre vient de la vigne, donc du sol ! » s’écrie Atan. Une explication de plus, inventée pour l’occasion…','d');
        $('#dqText').textContent='Travaux pratiques terminés.';$('#dqCh').innerHTML='';const c2=mkBtn('Fermer',closeDoc,'main');$('#dqCh').append(c2);c2.focus()}}}};
/* course contre la montre */
const EXPS=[['laser','Masquer un des trois lasers','Tu coupes le rayon rouge avec ton carnet. Deux lasers seulement atteignent le cristal… et les éclairs dansent toujours sur la sphère.','Oui, mais dans cette configuration, vous produisez moins d’énergie !'],
  ['sens','Relancer le pendule dans l’autre sens','Tu arrêtes la sphère du bout de ta manche et tu la relances à l’envers, dans le sens inverse des aiguilles d’une montre. Les éclairs n’ont pas faibli une seconde.','Dans l’hémisphère Nord, le champ tellurique tolère une brève inversion. Brève !'],
  ['arret','Arrêter le pendule, lasers allumés','Tu immobilises la sphère avec ta veste roulée en boule. Le pendule ne bouge plus du tout. Les éclairs continuent de crépiter.','Une fois amorcée, la sphère s’illumine même s’il manque un élément de mon installation : la charge tellurique met des heures à disparaître.'],
  ['cristal','Retirer le cristal','Tu fais rouler le lourd cristal à l’écart. Les trois lasers frappent le dallage nu. Au-dessus, la sphère crépite de plus belle.','Le dallage de cette chapelle est lui-même cristallin. Évidemment !']];
ACT.machine=async()=>{openPanel(null,'La machine');S.f.exp=S.f.exp||{};
  while(!S.over){const rest=EXPS.filter(e=>!S.f.exp[e[0]]),o=rest.map(e=>({l:e[1],e}));
    if(!S.f.obs)o.push({l:'Observer calmement la machine, sans rien toucher',k:'obs'});
    if(tal('chimiste')&&!has('cuivre'))o.push({l:'(Talent Petit chimiste) Analyser un brin de la gaine du câble',k:'chim'});
    o.push({l:'Reculer',cls:'leave',k:'x'});
    const i=await talkUI.choose('Les éclairs bleus crépitent sur la sphère. Que veux-tu tester ?',o,true),c=o[i];if(c.k==='x')break;
    if(c.e){const e=c.e;S.f.exp[e[0]]=1;spend(1);if(e[0]==='laser')S.f.masque=1;if(e[0]==='sens'){S.f.swing=1;S.f.dir=-1}if(e[0]==='arret')S.f.swing=0;if(e[0]==='cristal')S.f.cristalOte=1;refreshWorld();
      if(job('scientifique')&&!S.used.protocole){S.used.protocole=1;gainXP('protocole')}
      await run([{d:e[2]},{n:e[3],who:'atan'}],talkUI);
      if(!S.f.adhoc){S.f.adhoc=1;await run([{ask:'À chaque expérience ratée, le professeur sort une nouvelle explication de son chapeau. Comment appelle-t-on cela ?',opts:[
        {l:'Une hypothèse ad hoc : inventée après coup pour sauver la théorie.',ok:1,notion:'adhoc',r:'Exactement. Avec des hypothèses ad hoc, une théorie ne peut jamais avoir tort… et ne vaut donc plus rien.'},
        {l:'Un ajustement normal : toute théorie se corrige au fil des expériences.',pr:1,r:'Affiner une théorie, c’est prédire avant l’expérience. Lui invente une excuse après : c’est une hypothèse ad hoc.'},
        {l:'Un biais de confirmation : il ne voit que ce qui l’arrange.',r:'Il y a de ça, mais le procédé précis a un nom : l’hypothèse ad hoc, bricolée après coup pour sauver la théorie.'}]}],talkUI)}
      if(Object.keys(S.f.exp).length>=2)addClue('rienchange')}
    if(c.k==='obs'){S.f.obs=1;spend(1);await run([{roll:'fute',truc:1,why:'Comprendre « le truc » en observant la machine',adv:()=>false,dis:()=>false,
      full:[{d:'Tu prends le temps de tout regarder. Le câble : une gaine tressée, comme celle d’un vieux lustre. Il disparaît dans la charpente par un trou bien net. Et au sommet de la sphère, là où il entre : une vis de serrage, comme sur une borne électrique.'},{clue:'borne'},{d:'Où va ce câble, une fois dans la charpente ?'}],
      mixed:[{d:'Les éclairs t’éblouissent, mais ton regard remonte le long du câble, jusqu’à la charpente où il disparaît. Pourquoi le professeur insiste-t-il tant sur ce câble « isolant » ? Et où va-t-il, là-haut ?'}],
      fail:[{d:'Les éclairs te brûlent la rétine. Tu ne vois plus que des taches bleues.'}]}],talkUI)}
    if(c.k==='chim'){spend(1);await run([{d:'Du bout d’une pince isolée, tu prélèves un brin de gaine effiloché, au ras de la sphère, et tu le plonges dans un réactif de ton kit.'},{n:'Ne touchez pas à ce câble !',who:'atan'},{d:'Trop tard. Sous la tresse noire, le réactif vire au bleu-vert : du cuivre. Ce câble « parfaitement isolant » a une âme conductrice.'},{clue:'cuivre'}],talkUI)}}
  if(!S.over)closePanel();after()};
ACT.interOff=async()=>{spend(1);await scene('L’interrupteur',[{d:'Profitant d’un moment d’inattention, tu bascules l’interrupteur.'},()=>machineOn(false),{d:'Les trois lasers s’éteignent… et les éclairs du pendule cessent dans la même seconde.'},{clue:'interrupteur'},{n:'Évidemment ! Sans les lasers, le cristal ne peut plus exciter le champ tellurique ! Rallumez-moi ça.',who:'atan'},()=>machineOn(true),{d:'Atan rallume d’un geste sec : lasers et éclairs reviennent ensemble. Est-ce vraiment le cristal qui « excite le champ »… ou tout cela dépend-il simplement du même fil ?'}]);after()};
ACT.combles=async()=>{if(ph()!=='course'){await scene('L’escalier des combles',[{d:'Une porte étroite, fermée à clef. Ce n’est pas le moment de fouiner.'}]);return after()}
  let open=S.f.cles||S.f.igorAide===2||S.f.comblesOpen;
  if(!open){await scene('L’escalier des combles',[{d:'Pour voir comment le pendule est attaché, il faudrait monter dans les combles. Mais la porte de l’escalier est fermée à clef, et tu n’as ni clef ni guide.'},
    {ask:'Que fais-tu ?',opts:[
      {l:'Défoncer la porte d’un coup d’épaule',then:[{roll:'coriace',why:'Défoncer la porte des combles',adv:()=>false,dis:()=>!!S.f.forceRate,
        full:[{d:'La serrure se brise et la porte s’ouvre.'},()=>{open=1}],
        mixed:[{d:'La porte cède sous ton poids, mais ton épaule te fait atrocement souffrir.'},()=>{open=1;losePV()}],
        fail:[{d:'Tu te projettes violemment contre la porte. Elle ne bouge pas. Ton épaule, si.'},()=>{S.f.forceRate=1;losePV()}]}]},
      {l:'Crocheter la serrure',then:[{roll:'cool',why:'Crocheter la serrure des combles',adv:()=>tal('insaisissable'),dis:()=>!!S.f.crochRate,
        full:[{d:'Un tour de poignet, et le pêne cède.'},()=>{open=1}],
        mixed:[{d:'La serrure finit par céder, après deux longues minutes d’efforts.'},()=>{open=1;spend(2)}],
        fail:[{d:'Rien à faire, la serrure est grippée. Tu y as laissé un crochet.'},()=>{S.f.crochRate=1}]}]},
      {l:'Renoncer pour l’instant',cls:'leave'}]},()=>{spend(1)}]);if(open)S.f.comblesOpen=1}
  if(open&&!S.over){spend(1);await travel(31.1,4.8,0,()=>{if(S.f.igorAide===2)placeNPC('igor',32.6,4.6,-1)});
    await scene('Les combles',[{d:'Un escalier raide, une odeur de poussière. Te voilà sous la charpente, juste au-dessus du laboratoire.'},...(S.f.igorAide===2?[{n:'Mon maître ne veut pas que je traîne par ici…',who:'igor'}]:[])])}after()};
ACT.cave=async()=>{if(ph()!=='course'){await scene('La porte de la cave',[{d:'Une porte basse, bardée de fer, fermée à clef. Ce n’est pas le moment de fouiner.'}]);return after()}
  if(!(S.f.cles||S.f.igorAide)){await scene('La porte de la cave',[{d:'Une porte basse, bardée de fer. La serrure est énorme : impossible à forcer ou à crocheter. Il te faudrait une clef… ou quelqu’un qui en possède une.'}]);return after()}
  spend(1);await travel(-33.1,3,0,()=>{if(S.f.igorAide)placeNPC('igor',-34.6,2.2,2)});
  await scene('La cave',[{d:'Une voûte de pierre, des tonneaux, une odeur de salpêtre.'},...(S.f.igorAide?[{n:'Si mon maître savait que vous êtes là, je me ferais gronder… Regardez vite.',who:'igor'}]:[])]);after()};
ACT.retourA=ACT.retourC=async()=>{await travel(P.x>0?1.95:-1.95,-2.9,PI);after()};
ACT.papiers=()=>look('papiers');
function bureauTick(){spend(1);if(ph()!=='bureau')return;S.f.act=(S.f.act||0)+1;if(S.f.act>=3)S.f.pendingMaitre=1;else if(S.f.act===2&&!S.f.igorBack)S.f.pendingIgor=1}

/* ---------- final ---------- */
const FINAL=[{p:'Qui est derrière cette « invention du siècle » ?',opts:['Igor, qui a tout installé à l’insu de son maître','Le professeur Charles Atan, en connaissance de cause','Le professeur, mais de bonne foi : il se trompe lui-même','Le professeur et Paul Newsman, de mèche pour l’audience'],ok:1},
  {p:'Comment la machine produit-elle ses éclairs ?',opts:['Les lasers ionisent l’air autour de la sphère métallique','Une batterie est dissimulée dans la tête du pendule','Le câble « isolant » du pendule amène le courant du manoir','Un fil court sous le tapis jusqu’au socle du cristal'],ok:2},
  {p:'Pourquoi cette mise en scène ?',opts:['Pour attirer des investisseurs dans son invention','Pour prendre sa revanche sur les physiciens qui l’ont rejeté','Pour sauver le manoir, qu’il n’a plus les moyens d’entretenir','Pour se faire connaître et vendre ses livres et ses pierres'],ok:3}];
const PROOFL={combles:'Le câble suivi dans les combles, jusqu’à l’aplomb de l’interrupteur',coupure:'Le disjoncteur : sans le courant du manoir, plus d’éclairs',cuivre:'L’analyse du câble : du cuivre sous la gaine « isolante »',bobine:'La bobine de câble électrique rangée à la cave',jonction:'Le raccord électrique sur la poutre des combles',interrupteur:'L’interrupteur qui coupe les lasers et les éclairs ensemble',informateur:'Le témoignage de l’électricien qui a vendu le câble',video_coupe:'Les coupes de montage dans la vidéo'};
const METH={scientifique:['protocole','« Je propose un protocole : lasers allumés, on débranche seulement le raccord du câble, dans les combles. Si les éclairs cessent, c’est le câble. »'],
  psychologue:['entretien','« Igor, racontez-nous simplement, devant la caméra, comment vous avez installé le câble avec votre maître. »'],
  journaliste:['verif','« Je ne vous montre que ce que j’ai vérifié moi-même, source par source. À vous de juger. »'],
  prestidigitateur:['refaire','« Je vais refaire le tour : une lampe, un fil, un interrupteur… et je fais crépiter cette cuillère aussi bien que sa sphère. »']};
$('#bFin').onclick=()=>{if(!busy())finale(false)};$('#bBoucler').onclick=()=>{closeCarnet();if(!busy())finale(false)};
async function finale(forced){if(S.f.inFinal||S.over)return;closeCarnet();S.f.inFinal=1;
  openDoc(forced?'Antenne dans 3… 2… 1…':'Révéler la supercherie',forced?'<p style="margin:0">« Mesdames et messieurs, bonsoir ! » Le voyant rouge de la caméra s’allume. C’est maintenant ou jamais : tu t’avances dans le champ. Paul te tend son micro, les yeux écarquillés.</p>':'<p style="margin:0">Tu prends Paul Newsman à part, avant qu’il n’allume sa caméra. Il t’écoute : sois précis. Si tu n’es pas prêt·e, ferme cette fenêtre et continue d’enquêter.</p>',!forced);
  const res=[];for(const q of FINAL){const k=await docUI.choose(q.p,q.opts.map(l=>({l})));res.push(k===q.ok)}
  $('#docX').hidden=true;$('#docX').dataset.free='';
  const pr=Object.keys(PROOFL).filter(has).slice(0,4),po=pr.map(k=>({l:PROOFL[k],k})).concat([{l:'Je n’ai pas de preuve matérielle, seulement ma conviction.',k:''}]);
  const pk=po[await docUI.choose('Paul fronce les sourcils : « Et qu’est-ce qui le prouve ? »',po)].k;
  const M=METH[S.job],mo=[{l:M[1],ok:1},{l:'« Professeur, avouez devant la caméra : votre machine est truquée, et vous le savez ! »'},{l:'« Paul, j’ai l’habitude de ces affaires : croyez-moi sur parole et annulez ce direct. »'}];
  const mk2=await docUI.choose('Comment t’y prends-tu pour convaincre, selon ta méthode ?',mo);
  if(mk2===0&&!S.used[M[0]+'F']){S.used[M[0]+'F']=1;gainXP(M[0])}else if(mk2===1)await docUI.say('Attaqué de front, Atan crie au complot, et Igor vole à son secours : effet boomerang garanti. Les faits auraient mieux parlé que les insultes.','d','bad');
  const hk=await docUI.choose('Paul doit choisir l’angle de son reportage. Que lui conseilles-tu ?',[{l:'« SCANDALE AU MANOIR : le savant fou qui voulait vous voler ! »'},{l:'« La machine à énergie gratuite était branchée sur le secteur : comment nous l’avons vérifié »'},{l:'« Et si, malgré tout, le professeur Atan avait raison ? »'}]);
  if(hk===1)gainXP('surenchere');ending(res.every(Boolean)?'win':'wrong',{res,proof:pk,headline:hk,forced,meth:mk2})}

/* ---------- endings ---------- */
const TRUTH='Le professeur Charles Atan, pseudo-scientifique qui porte bien son nom, a monté une combine pour faire croire qu’il a inventé un super générateur. Le câble du pendule, présenté comme isolant, est un câble électrique : il traverse les combles et rejoint l’interrupteur des lasers. La sphère est tout simplement branchée sur le courant du manoir. Son objectif : créer le buzz pour se faire connaître et vendre ses livres et ses pierres « magiques » sur son site.';
function ending(kind,o={}){S.over=true;$('#talk').hidden=true;$('#doc').hidden=true;$('#dice').hidden=true;$('#carnet').hidden=true;const L=lvl(S.xp);let t,h;
  const notions=S.notions.length?`<h3>Notions repérées (${S.notions.length})</h3><p style="margin:0">${S.notions.map(n=>esc(NOTIONS[n].t)).join(' · ')}</p>`:'';
  const classe='<h3>Pour aller plus loin en classe</h3><p style="margin:0">Écrire l’article ou tourner le reportage de Paul Newsman. Débattre : comment les médias peuvent-ils éviter le sensationnalisme ? Pourquoi la relecture par les pairs est-elle cruciale avant de médiatiser un résultat scientifique ? À voir : « De l’électricité gratuite avec l’énergie libre » (Defakator), « L’énergie infinie avec Tesla » (Monsieur Bidouille), « Peut-on vraiment se chauffer avec des bougies ? » (Scilabus).</p>';
  if(kind==='win'){t='Mystère résolu';const pv=o.proof?'Preuve à l’appui, Paul change aussitôt le sujet de son reportage : il raconte à l’antenne comment la supercherie a été révélée. C’est un sacré coup de pub pour ton agence d’enquêteurs.':'Tu n’avais pas de preuve matérielle, mais ton raisonnement ébranle Paul : il reporte son direct, monte aux combles… et trouve le câble. Le reportage racontera la supercherie.';
    const hl=o.headline===1?'Son sujet, factuel et vérifié, est repris partout.':o.headline===0?'Hélas, le titre racoleur que tu lui as soufflé transforme l’affaire en lynchage : Igor, qui n’y était pour rien, est harcelé en ligne. Les faits étaient justes, le traitement ne l’était pas.':'Hélas, l’angle que tu lui as soufflé laisse planer le doute : une partie du public retient que « le professeur avait peut-être raison ». Les ventes de gemmes repartent.';
    h=`<span class="stamp endstamp">CLASSÉ · EXPLICATION RATIONNELLE</span><p>${TRUTH}</p><p>${pv} ${hl}</p><h3>Bilan de ${esc(S.name||'ton enquêteur')}</h3><p style="margin:0">${S.xp} point${S.xp>1?'s':''} d’expérience · niveau ${L.l} atteint${L.l>=2?' : un deuxième talent et +1 en Coriace ou en Cool pour ta prochaine enquête.':L.l===1?' : tu peux choisir un deuxième talent pour ta prochaine enquête.':'. Il faut 5 points pour passer au niveau 1.'} · ${S.pr}/${prMax()} Points de Raison · ${S.pv}/${pvMax()} Points de Vie</p>${notions}${classe}`}
  else{t=kind==='raison'?'Tu quittes l’enquête':kind==='ko'?'K.O. !':'Le direct a lieu';
    const why=kind==='raison'?'Tu n’as plus de Points de Raison : tu ne sais plus que croire, et tu quittes le manoir persuadé·e que le professeur Atan est un génie incompris.':kind==='ko'?'Tu n’as plus de Points de Vie : Igor t’installe dans un fauteuil avec une tisane, et ton enquête s’arrête là.':`Tes explications ne tiennent pas (${o.res.filter(Boolean).length}/3 bonnes réponses). Paul hausse les épaules et fait son reportage comme prévu.`;
    h=`<span class="stamp endstamp">ÉCHEC</span><p>${why}</p><p>Le reportage est diffusé. Charles Atan amasse rapidement un petit pécule en vendant ses livres et ses gemmes. Quand on lui demande où en est la commercialisation de son invention, il prétend subir des pressions de la part de lobbies.</p><p>Comme le prévoient les règles, ton organisation dépêche une deuxième équipe pour vérifier. Voici ce qu’elle a découvert :</p><p>${TRUTH}</p><p>Les points d’expérience non utilisés sont perdus.</p>${notions}${classe}`}
  if(kind==='win')h+='<div class="realvid" style="text-align:left;margin:20px 0 4px;padding:14px 16px;border:2px dashed rgba(0,0,0,.35);border-radius:6px;background:rgba(255,255,255,.35)"><h3 style="margin:0 0 6px">Et dans la vraie vie ?</h3><p style="margin:0 0 10px">La machine du Pr. Atan est inventée, mais la pile végétale existe : voici d’où vient vraiment le courant, et pourquoi ce n’est pas le fruit. Cette vidéo ne fait pas partie du jeu : elle vient d’un vrai média.</p><div style="position:relative;width:100%;aspect-ratio:16/9;background:#000;border-radius:4px;overflow:hidden"><button type="button" aria-label="Lire la vidéo" onclick="this.parentNode.innerHTML=\'<iframe src=&quot;https://www.youtube-nocookie.com/embed/cuM6qkZ0XG0?autoplay=1&amp;rel=0&quot; title=&quot;Le courant passe : la pile au citron&quot; allow=&quot;autoplay; encrypted-media; picture-in-picture; fullscreen&quot; allowfullscreen style=&quot;position:absolute;inset:0;width:100%;height:100%;border:0&quot;></iframe>\'" style="position:absolute;inset:0;width:100%;height:100%;border:0;padding:0;cursor:pointer;background:#000 url(https://i.ytimg.com/vi/cuM6qkZ0XG0/hqdefault.jpg) center/cover"><span style="display:inline-block;padding:10px 18px;border-radius:30px;background:rgba(0,0,0,.75);color:#fff;font:600 16px system-ui,sans-serif">▶ Regarder la vidéo</span></button></div><p style="margin:8px 0 0;font-size:14px"><b>Source :</b> « Le courant passe : la pile au citron », Société Chimique de France, publiée le 1er juin 2021 (4 min 16). <a href="https://www.youtube.com/watch?v=cuM6qkZ0XG0" target="_blank" rel="noopener" style="color:#7a2e12;font-weight:600">Ouvrir sur YouTube</a></p><p style="margin:6px 0 0;font-size:14px;font-style:italic">Réflexe d’enquêteur : qui a publié cette vidéo, quand, et sur quoi s’appuie-t-elle ?</p></div>';$('#endT').textContent=t;$('#endBody').innerHTML=h;$('#end').hidden=false;$('#bAgain').focus({preventScroll:true});$('#end').scrollTop=0;const ep=$('#end .paper');if(ep)ep.scrollTop=0;sfx(kind==='win'?'xp':'bad')}
$('#bAgain').onclick=()=>{S=fresh();$('#end').hidden=true;P.x=-2.6;P.z=19.6;P.yaw=0;P.pitch=0;drape.scale.set(1,1,1);drape.position.y=2.8;drape.userData.rope.visible=true;lastZone='';refreshWorld();hud();introReset();$('#intro').hidden=false};
