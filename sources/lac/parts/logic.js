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
async function outcome(o,ui){if(o.ok&&o.notion)gainXP(o.notion);if(o.r)await ui.say(o.r,'d',o.ok?'good':'bad');if(o.pr){if(!S.used.avert){S.used.avert=1;await ui.say('Avertissement : cette fois, ça ne te coûte rien. La prochaine réponse aussi hâtive te fera perdre un Point de Raison.','d','bad');toast('Avertissement : la prochaine réponse naïve coûtera 1 Point de Raison','bad')}else losePR()}if(o.then)await run(o.then,ui);return !!o.ok}
async function talk(id){const n=NPC[id];openPanel(n);
  if(!S.seen['t_'+id]){S.seen['t_'+id]=1;await run(typeof n.greet==='function'?n.greet():n.greet,talkUI)}else await talkUI.say(n.again,'n');
  while(!S.over){const tps=n.topics.filter(t=>!S.seen[id+'.'+t.id]&&(!t.when||t.when()));
    const i=await talkUI.choose('Que veux-tu lui demander ?',tps.map(t=>({l:t.q})).concat([{l:'Partir',cls:'leave'}]),true);
    if(i===tps.length)break;const t=tps[i];if(!t.repeat)S.seen[id+'.'+t.id]=1;await run(typeof t.steps==='function'?t.steps():t.steps,talkUI);
    if(S.f.wantFinal||!CH[id].visible)break}
  if(!S.over)closePanel();after()}
async function look(id){const L=LOOKS[id];openPanel(null,L.t);await run(typeof L.steps==='function'?L.steps():L.steps,talkUI);if(!S.over)closePanel();after()}
async function scene(title,steps,npc){openPanel(npc?NPC[npc]:null,title);await run(steps,talkUI);if(!S.over)closePanel()}
async function travel(x,z,yaw,fn){fading=true;$('#fade').classList.add('on');await wait(480);P.x=x;P.z=z;P.yaw=yaw;P.pitch=0;tgt=null;if(fn)fn();refreshWorld();hud();await wait(260);$('#fade').classList.remove('on');await wait(320);fading=false}
/* what happens once a panel closes */
async function after(){if(S.over||busy())return;
  if(S.f.wantFinal){S.f.wantFinal=0;return discours()}
  if(ph()==='bar'&&S.live-S.clock<=25)return versBerge(true);
  if(ph()==='berge'&&S.live-S.clock<=8)return versSalle(true);
  if(ph()==='salle'&&S.clock>=S.live&&!S.f.speech)return discours()}

/* ---------- state changes ---------- */
function toast(t,k){const el=document.createElement('div');el.className='toast '+(k||'');el.textContent=t;$('#toasts').append(el);setTimeout(()=>el.remove(),4600);while($('#toasts').children.length>3)$('#toasts').firstChild.remove()}
function hud(){const dots=(n,m)=>Array.from({length:m},(_,i)=>`<b class="${i<n?'':'off'}"></b>`).join('');$('#prD').innerHTML=dots(S.pr,prMax());$('#pvD').innerHTML=dots(S.pv,pvMax());$('#xpN').textContent=S.xp;
  const b=$('#cBadge');b.hidden=!S.unread;b.textContent=S.unread;const c=ph()==='salle'&&!S.f.speech&&!S.over;$('#bFin').hidden=!c;$('#bBoucler').hidden=!c;
  {const p=ph(),g=$('#goal'),bg=$('#bGo'),left=S.live?S.live-S.clock:99;if(S.over||S.f.speech){g.textContent='';bg.hidden=true}
   else if(p==='bar'){g.innerHTML='<b>Ici :</b> interroge les habitants du pub. <b>Ensuite :</b> la porte « SORTIE » mène au loch.';bg.hidden=false;bg.textContent='Sortir vers le loch →';bg.classList.toggle('pulse',left<=30)}
   else if(p==='berge'){g.innerHTML='<b>Ici :</b> fouille la rive. <b>Ensuite :</b> passe sous le portique vert « Salle des fêtes », juste à côté de ton arrivée.';bg.hidden=false;bg.textContent='Aller à la salle des fêtes →';bg.classList.toggle('pulse',left<=14)}
   else{g.innerHTML=`<b>Ici :</b> parle aux invités. <b>Ensuite :</b> clique sur les chaises pour t’asseoir. À ${hhmm(S.live)}, la conférence commence, que tu sois prêt·e ou non.`;bg.hidden=true}}
  dialHud();lastZone=''}
function bump(sel){const e=$(sel);e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump')}
function spend(n){S.clock+=n;dialBump(n);if(S.live){const left=S.live-S.clock;if(left===20||left===10||left===5||left===2)toast(`Plus que ${left} minutes avant la conférence !`,'bad')}hud()}
function addClue(id){if(has(id))return;S.clues.push(id);S.unread++;toast('Indice noté : '+CLUES[id][0],'clue');sfx('clue');bump('#bCarnet');hud();
  if(strongN()===1&&STRONG.includes(id))setTimeout(()=>toast('Tu tiens une preuve solide. Garde-la pour la conférence de presse.'),1800)}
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
    const okT=okTab();
    B.innerHTML=`<div class="tool"><h4>Carnet de notes QQOQCP</h4><p>Outil du détective privé : tes indices se rangent tout seuls, avec leur source.</p><table class="qq"><tr><th></th><th>Tes notes</th><th>Tes sources</th></tr>${rows}</table></div>
    <div class="tool"><h4>Tableau récapitulatif</h4><p>Outil du journaliste : retracer le parcours d’une information pour remonter à sa source.</p>${has('circuit')?'<p><b>Fait.</b> Tout part de la mairie elle-même.</p>':okT?'<button class="btn main" id="tTab">Ouvrir le tableau</button>':'<p class="empty">Il te faut la photo, la chaîne « Mystères du Loch », l’article du Courrier du Loch, la date de commande des peluches et l’arrêté du loch.</p>'}</div>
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
function pisteHint(){if(!S.pieces.includes('photo'))return 'Commence par la photo : la télé du pub la diffuse en boucle, ou cherche-la sur ton téléphone.';
  if(!has('arrete')&&!has('peluches'))return 'Qui avait préparé quoi, et quand ? Regarde les dates : le carton des peluches au pub, le panneau sur la rive.';
  if(!strongN())return 'Si la bête est un objet, il a fallu le mettre à l’eau et le ranger quelque part. La cale, les roseaux, le cabanon… et Nadia, qui ouvre son kiosque tôt le matin.';
  if(!MOTIVE.some(has))return 'Tu sais comment. Reste le pourquoi : qu’est-ce que Glenmorran avait à gagner ? Demande à Angus comment allait le village.';
  if(!srcN())return 'Avant la conférence, analyse au moins une source dans ton carnet (onglet des sources) : la photo, l’article, la chaîne…';
  return 'Tu tiens le comment et le pourquoi : garde tes preuves pour la conférence de presse.'}
function useTalent(){const t=S.talent;if(S.used[t])return;S.used[t]=1;closeCarnet();
  if(t==='secours'){S.pv=Math.min(pvMax(),S.pv+1);hud();toast('Premiers secours : +1 Point de Vie','xp')}
  if(t==='apaisant'){S.pr=Math.min(prMax(),S.pr+1);hud();toast('Tu respires, tu te recentres : +1 Point de Raison','xp')}
  if(t==='systemique')scene('Vision systémique',[{d:S.clues.length?'Tu fais le point. Les faits établis : '+S.clues.slice(-6).map(c=>CLUES[c][0].toLowerCase()).join(' ; ')+'.':'Tu fais le point : pour l’instant, tu n’as rien d’établi.'},{d:pisteHint()}]);
  if(t==='informateur')scene('Ton informateur',[{d:'Tu appelles ton contact, qui travaille dans l’événementiel. Il rappelle deux minutes plus tard.'},{d:'« J’ai eu un ami chez AufblasWelt. Un “Dragon des mers” de 4 m, loué à la commune de Glenmorran du 1er au 30 novembre. Livré en fourgon blanc, avec compresseur. Le bon est signé du provost en personne. »'},{clue:'informateur'},()=>{spend(1)}])}

/* ---------- documents ---------- */
function openDoc(t,html,free){$('#doc').hidden=false;$('#docT').textContent=t;$('#docView').innerHTML=html;$('#docList').innerHTML='';$('#dqText').textContent='';$('#dqCh').innerHTML='';$('#docX').dataset.free=free?'1':'';$('#docX').hidden=!free}
function closeDoc(){$('#doc').hidden=true;S.f.inFinal=0;refreshHS();after()}
$('#docX').onclick=closeDoc;
async function analyze(pid){const P=PIECES[pid];openDoc(P.t,P.view(),false);if(pid==='photo')drawPhoto($('#phCv'));
  const list=()=>{$('#docList').innerHTML=P.qs.map((q,i)=>{const a=S.ans[pid+i];if(a!==undefined)return `<li class="${a?'ok':'ko'}">${esc(q.p)}</li>`;if(q.need&&!has(q.need))return `<li class="lock">${esc(q.needT)}</li>`;return ''}).join('')};list();
  for(let i=0;i<P.qs.length;i++){const q=P.qs[i];if(S.ans[pid+i]!==undefined||(q.need&&!has(q.need)))continue;const k=await docUI.choose(q.p,q.opts);const o=q.opts[k];S.ans[pid+i]=!!o.ok;list();await outcome(o,docUI);if(S.over)return}
  $('#dqText').className='line d';$('#dqText').textContent=P.qs.some((q,i)=>S.ans[pid+i]===undefined)?'Il te manque un élément pour aller plus loin sur ce document.':'Évaluation terminée.';
  $('#dqCh').innerHTML='';const b=mkBtn('Fermer',closeDoc,'main');$('#dqCh').append(b);b.focus();$('#docX').hidden=false;$('#docX').dataset.free='1'}

/* ---------- la photo (canvas) ---------- */
function drawPhoto(c,big){if(!c)return;const x=c.getContext('2d'),W=c.width,H=c.height;
  const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#55606a');g.addColorStop(.45,'#7d878c');g.addColorStop(.55,'#5d676c');g.addColorStop(1,'#2a3236');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.fillStyle='rgba(30,38,40,.55)';x.beginPath();x.moveTo(0,H*.47);for(let i=0;i<=10;i++)x.lineTo(W*i/10,H*(.42+Math.sin(i*1.7)*.03));x.lineTo(W,H*.5);x.lineTo(0,H*.5);x.fill();
  srand(5);for(let i=0;i<60;i++){x.strokeStyle=`rgba(200,210,215,${.05+rnd()*.08})`;x.lineWidth=1;const y=H*(.55+rnd()*.45);x.beginPath();x.moveTo(rnd()*W,y);x.lineTo(rnd()*W,y);x.stroke()}
  const bx=W*.62,by=H*.7;x.fillStyle='#c9a530';x.beginPath();x.ellipse(bx,by,W*.022,H*.03,0,0,TAU);x.fill();x.fillStyle='rgba(200,165,50,.35)';x.fillRect(bx-W*.02,by+H*.03,W*.04,H*.04);
  const nx=W*.48,ny=H*.72;x.fillStyle='#14191a';x.beginPath();x.moveTo(nx-W*.03,ny);x.quadraticCurveTo(nx-W*.04,ny-H*.25,nx+W*.01,ny-H*.38);x.quadraticCurveTo(nx+W*.05,ny-H*.44,nx+W*.075,ny-H*.38);x.quadraticCurveTo(nx+W*.06,ny-H*.34,nx+W*.02,ny-H*.33);x.quadraticCurveTo(nx,ny-H*.2,nx+W*.02,ny);x.closePath();x.fill();
  x.fillStyle='rgba(20,25,26,.6)';x.beginPath();x.ellipse(nx-W*.005,ny+H*.01,W*.07,H*.018,0,0,TAU);x.fill();
  if(big){x.strokeStyle='rgba(15,18,18,.8)';x.lineWidth=1.2;x.beginPath();x.moveTo(nx,ny);x.lineTo(nx+W*.03,ny+H*.12);x.stroke();x.fillStyle='rgba(230,240,240,.25)';x.fillRect(nx-W*.012,ny-H*.3,W*.006,H*.22)}
  const fg=x.createLinearGradient(0,0,W,0);fg.addColorStop(0,'rgba(180,190,195,.35)');fg.addColorStop(.5,'rgba(180,190,195,.12)');fg.addColorStop(1,'rgba(180,190,195,.4)');x.fillStyle=fg;x.fillRect(0,0,W,H);
  const id=x.getImageData(0,0,W,H),d=id.data;for(let i=0;i<d.length;i+=4){const n=(Math.random()-.5)*34;d[i]+=n;d[i+1]+=n;d[i+2]+=n}x.putImageData(id,0,0)}

/* ---------- téléphone : recherches Web ---------- */
function phone(msg){if(S.over)return;const B=(id,l,on=true)=>on?`<button class="btn" data-s="${id}">${l}</button>`:'';const p=S.pieces.includes('photo');
  openDoc('Téléphone · recherches Web',`<div class="phone"><div class="bar">🔍 Rechercher…</div>${msg?`<div class="res">${msg}</div>`:'<div class="res"><small>Chaque recherche prend une minute. Les documents trouvés se rangent dans ton carnet, onglet Sources.</small></div>'}</div>
   <div class="opts" id="phL">${B('photo','Voir la photo de Nessie qui fait le buzz',!p)}${B('inverse','Faire une recherche d’image inversée sur la photo',p&&!has('inverse'))}${B('analyse','(Talent Photographe de presse) Analyser la photo pixel par pixel',p&&tal('photographe')&&!has('corde')&&!S.f.photoRate)}${B('chaine','Chercher la chaîne « Mystères du Loch »',p&&!S.pieces.includes('chaine'))}${B('meteo','Chercher la météo du 9 novembre à Glenmorran',!has('brume'))}${B('anguille','Chercher « Loch Ness ADN étude »',!has('silure'))}${B('chirurgien','Chercher « photo du chirurgien Loch Ness »',!has('chirurgien'))}${B('lenoir','Chercher « Dr Lenoir »',(has('affiche')||!!S.seen.t_lenoir)&&!has('lenoir'))}${B('loueur','Chercher « AufblasWelt »',has('valve')&&!S.pieces.includes('catalogue'))}</div>`,true);
  $('#phL').querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>search(b.dataset.s))}
async function search(k){spend(1);let m='';
  if(k==='photo'){addPiece('photo');addClue('photo');m='<b>ELLE EST REVENUE 😱 · Mystères du Loch</b>Un long cou sombre dans la brume, près de la bouée jaune. 2 millions de vues.<br><small>Photo ajoutée à tes sources.</small>'}
  if(k==='inverse'){addClue('inverse');addPiece('catalogue');addClue('catalogue');m='<b>Recherche d’image inversée</b>La photo elle-même n’apparaît nulle part avant le 9 novembre. Mais la tête, recadrée, renvoie vers un catalogue : « Dragon des mers, 4 m » de la société AufblasWelt.<br><small>Catalogue ajouté à tes sources.</small>'}
  if(k==='loueur'){addPiece('catalogue');addClue('catalogue');m='<b>AufblasWelt · location de gonflables</b>Rubrique « Créatures » : le « Dragon des mers », 4 m, lesté, livré en fourgon.<br><small>Catalogue ajouté à tes sources.</small>'}
  if(k==='chaine'){addPiece('chaine');addClue('chaine');m='<b>Mystères du Loch</b>Chaîne créée le 21 octobre. Une seule publication. Premier partage : Mairie de Glenmorran, 7 h 16.<br><small>Page ajoutée à tes sources.</small>'}
  if(k==='meteo'){addClue('brume');m='<b>Archives météo · Glenmorran, 9 novembre</b>Brouillard épais jusqu’à 10 h. Lever du soleil : 7 h 49.'}
  if(k==='anguille'){addClue('silure');m='<b>Loch Ness : l’ADN de l’eau analysé (2018)</b>Des chercheurs ont prélevé l’eau du loch à différentes profondeurs. Aucune trace d’ADN de reptile. En revanche, énormément d’anguilles.'}
  if(k==='lenoir'){addClue('lenoir');m='<b>Dr Lenoir · biographie de l’auteur</b>Docteur en pharmacie, retraité, passionné de cryptozoologie. Auteur auto-édité des « Monstres des lacs du monde ».'}
  if(k==='chirurgien'){addClue('chirurgien');m='<b>La « photo du chirurgien » (1934)</b>La plus célèbre photo de Nessie, publiée par un médecin londonien. En 1994, les auteurs avouent : c’était une tête en pâte à bois fixée sur un sous-marin jouet.';
    phone(m);const k2=await docUI.choose('En quoi cette vieille affaire t’aide-t-elle dans ton enquête ?',[
      {l:'Une bête photographiée peut être un objet fabriqué : il faut chercher l’objet.',ok:1},
      {l:'Elle prouve que la photo de Glenmorran est forcément un trucage.'},
      {l:'Elle montre que les photos de monstres sont toujours fausses.'}]);
    await docUI.say(k2===0?'Oui. Un précédent ne prouve rien sur ce cas-ci, mais il donne une piste : chercher un objet, et qui l’a mis à l’eau.':'Un précédent ne prouve rien sur ce cas-ci : il donne une piste. Ici : chercher un objet, et qui l’a mis à l’eau.','d',k2===0?'good':'bad');if(k2===0)gainXP('precedent');if(!S.over)phone(m);return}
  if(k==='analyse'){const band=await rollDice({roll:'fute',why:'Repérer un trucage sur la photo',adv:()=>true,dis:()=>false});
    if(band==='fail'){S.f.photoRate=1;m='<b>Rien de net</b>La photo est trop compressée pour en tirer quelque chose.'}else{addClue('corde');m='<b>Pixel par pixel</b>À la base du cou, une fine ligne sombre plonge dans l’eau, tendue. Et sur le cou, un reflet lisse, régulier : du plastique, pas de la peau.'}}
  if(!S.over)phone(m)}
$('#bTel').onclick=()=>{if(!busy())phone()};

/* ---------- outils de l'enquêteur ---------- */
function posts(){const L=[['Peluches « Nessie » commandées par la mairie','18 octobre','peluches'],['Création de la chaîne « Mystères du Loch »','21 octobre'],['Arrêté interdisant le loch du 8 au 30','signé le 2 novembre'],['Dossier de presse du festival imprimé','5 novembre','brochure'],['Photo publiée par la chaîne anonyme','9 novembre, 7 h 12'],['Premier partage : page de la mairie','9 novembre, 7 h 16'],['Article du Courrier du Loch','11 novembre'],['Conférence de presse du provost','ce soir']];return L.filter(p=>!p[2]||has(p[2]))}
const okTab=()=>['photo','chaine','article'].every(p=>S.pieces.includes(p))&&has('peluches')&&has('arrete');
function tableau(){const P=posts(),order=P.map((p,i)=>i);srand(S.clock);for(let i=order.length-1;i>0;i--){const j=rnd()*(i+1)|0;[order[i],order[j]]=[order[j],order[i]]}let next=0;
  openDoc('Le tableau récapitulatif',`<p style="margin:0">Un post-it par élément. Classe-les par ordre chronologique : clique d’abord sur le plus ancien.</p><div class="postits" id="pts">${order.map(i=>`<button class="postit" data-i="${i}">${esc(P[i][0])}<small>${P[i][1]}</small></button>`).join('')}</div><div class="chain" id="chn"></div>`,true);
  $('#pts').querySelectorAll('.postit').forEach(b=>b.onclick=async()=>{const i=+b.dataset.i;if(b.classList.contains('done'))return;if(i!==next){b.classList.remove('no');void b.offsetWidth;b.classList.add('no');return}
    b.classList.add('done');b.insertAdjacentHTML('beforeend',`<span class="num">${i+1}</span>`);$('#chn').insertAdjacentHTML('beforeend',(i?'<b>→</b>':'')+`<span>${esc(P[i][0])}</span>`);next++;
    if(next===P.length){$('#docX').hidden=true;$('#docX').dataset.free='';
      const o1=[{l:'D’une chaîne anonyme que seule la mairie a relayée, quatre minutes après.',ok:1},{l:'Du Courrier du Loch : c’est le premier média à en parler.'},{l:'D’habitants comme Hamish, qui ont vu la bête avant la photo.'}];
      const q1=await docUI.choose('Le chemin est tracé. D’où part l’information « Nessie est de retour à Glenmorran » ?',o1);
      await docUI.say(q1===0?'Oui : une source anonyme, créée trois semaines avant, et un seul relais, la mairie. L’article et les partages ne font que répéter.':'Regarde les dates : la photo de la chaîne et le partage de la mairie précèdent tout. Hamish, lui, avait entendu la rumeur la veille.','d',q1===0?'good':'bad');
      const o2=[{l:'La commande de peluches et l’arrêté qui ferme le loch.',ok:1},{l:'Le témoignage d’Hamish, qui avait vu la bête la veille.'},{l:'Rien : la mairie a simplement réagi très vite.'}];
      const q2=await docUI.choose('Et qu’est-ce qui existait déjà AVANT la photo ?',o2);
      await docUI.say(q2===0?'Exactement. La mairie s’était préparée à une apparition qui n’avait pas encore eu lieu.':'Relis les post-its : peluches commandées le 18 octobre, arrêté signé le 2 novembre. Tout était prêt avant la photo.','d',q2===0?'good':'bad');
      addClue('circuit');if(q1===0&&q2===0){gainXP('source');if(job('journaliste')&&!S.used.verif){S.used.verif=1;gainXP('verif')}}
      $('#dqText').textContent='Tableau terminé.';$('#dqCh').innerHTML='';const c=mkBtn('Fermer',closeDoc,'main');$('#dqCh').append(c);c.focus();$('#docX').hidden=false;$('#docX').dataset.free='1'}});}
function echelle(){const HY=[['h1','Un animal inconnu vit dans le loch : Nessie est de retour.'],['h2','Une chose naturelle mal vue dans la brume : anguille, tronc, vague.'],['h3','Un objet mis à l’eau exprès : gonflable, maquette…']];
  openDoc('L’échelle de la confiance',`<p style="margin:0">Place chaque hypothèse entre 0 (« je n’y crois pas du tout ») et 10 (« cela me semble très fiable »). Tu pourras revenir les déplacer.</p>${HY.map(([k,l])=>`<div class="sl"><label for="s_${k}">${l} <b id="v_${k}">${S.conf[k]}</b>/10</label><input type="range" min="0" max="10" step="1" id="s_${k}" value="${S.conf[k]}"><div class="sc"><span>0</span><span>5</span><span>10</span></div></div>`).join('')}<button class="btn main" id="eOk">Valider mon évaluation</button><p class="line d" id="eFb"></p>`,true);
  HY.forEach(([k])=>$('#s_'+k).oninput=e=>{S.conf[k]=+e.target.value;$('#v_'+k).textContent=S.conf[k]});
  $('#eOk').onclick=()=>{const{h1,h2,h3}=S.conf,ev=proofN(),st=strongN();let t;
    if(st>=1||ev>=3){if(h3>=8&&h1<=2){t='Tes notes suivent les preuves : l’hypothèse de l’objet mis à l’eau est maintenant très solide. Un degré de certitude se révise à chaque nouvel élément.';if(!S.used.certitude){S.used.certitude=1;gainXP('certitude')}}else t='Tu as réuni des éléments matériels en faveur d’un objet mis à l’eau. Tes notes ne les reflètent pas encore : que te faudrait-il de plus pour bouger ?'}
    else if(h1===0)t='Zéro ? Prudence : tu n’as encore rien examiné sur place. Une hypothèse très improbable n’est pas exclue d’avance : garde une petite marge, et va vérifier.';
    else if(h1<=3&&h2>h1&&h3>h1){t='Bon usage du rasoir d’Ockham : entre des hypothèses qui expliquent la même photo, tu examines d’abord les plus simples, sans rien exclure définitivement.';if(!S.used.ockham){S.used.ockham=1;gainXP('ockham')}}
    else if(h1>=6)t='Tu accordes beaucoup de confiance à un reptile préhistorique dans un loch qui était un glacier il y a 10 000 ans. Une allégation extraordinaire demande une preuve plus qu’ordinaire : l’as-tu ?';
    else t='Compare tes hypothèses : laquelle demande le moins de suppositions nouvelles pour expliquer la photo ? C’est elle qu’il faut examiner en premier.';
    $('#eFb').textContent=t}}

/* ---------- les scènes ---------- */
const ACT={};
async function prologue(){await scene('Pub The Kelpie',[{d:'Glenmorran, petit village des Highlands, sur la rive du Loch Ness. Depuis dix jours, une photo affole le monde entier : Nessie serait réapparue, ici, près de la bouée jaune du village.'},
  {d:'Ton agence t’envoie vérifier. Il est 17 h 15. À 18 h, le provost, c’est-à-dire le maire, donne une conférence de presse à la salle des fêtes.'},
  {d:`Surveille le cadran en haut à gauche : la zone rouge, c’est le temps qui te reste avant la conférence. Chaque question, chaque fouille, chaque recherche fait avancer l’aiguille. À ${hhmm(S.live-25)}, le pub ferme et tu devras partir vers le loch ; à ${hhmm(S.live-8)}, il sera temps de gagner la salle.`},
  {d:'Ici, au pub, les habitants parlent volontiers. Interroge-les, observe, cherche sur ton téléphone (touche T). Ton carnet (touche C) range tout.'}]);after()}
async function versBerge(forced){if(forced)await scene('Le pub ferme',[{n:'Allez, tout le monde dehors ! Je ferme : je ne vais pas rater la conférence du provost, moi !',who:'marcel'},{d:'Tu sors dans le froid et tu descends vers le loch.'}]);
  if(S.over)return;spend(3);await travel(0,11.5,-1.8,()=>{S.f.phase='berge'});
  await scene('La rive du loch',[{d:'La nuit tombe sur le Loch Ness. Une brume froide monte de l’eau noire. Au loin, la bouée jaune clignote faiblement.'},{d:S.f.nadiaRdv?'À droite, le kiosque de Nadia est encore éclairé. À gauche, la cale de mise à l’eau et le cabanon de la base nautique. Juste devant toi, le portique vert éclairé marque le chemin de la salle des fêtes.':'Un kiosque de location de barques, une cale de mise à l’eau, le cabanon de la base nautique, un ponton. Juste devant toi, le portique vert éclairé marque le chemin de la salle des fêtes.'}]);after()}
async function confirmSalle(){const L={arrete:'le panneau d’affichage',cale:'la cale de mise à l’eau',roseaux:'les roseaux',barques:'les barques',bouee:'la bouée au bout du ponton',cabanon:'le cabanon de la base nautique'},rest=Object.keys(L).filter(k=>!S.seen[k]);
  openPanel(null,'Aller à la conférence de presse ?');
  const msg=`Il est ${hhmm(S.clock)}, la conférence commence à ${hhmm(S.live)}. `+(rest.length?`Attention : il y a peut-être encore des indices à récolter au bord du loch. Tu n’as pas encore examiné ${rest.length>1?rest.slice(0,-1).map(k=>L[k]).join(', ')+' et '+L[rest[rest.length-1]]:L[rest[0]]}.`:'Tu as fait le tour de la rive.')+' Une fois à la salle des fêtes, tu ne pourras plus revenir ici.';
  const i=await talkUI.choose(msg,[{l:'Partir pour la salle des fêtes (4 min de marche)'},{l:'Rester encore au bord du loch',cls:'leave'}],true);closePanel();return i===0}
async function versSalle(forced){if(!forced&&!(await confirmSalle())){S.seen.chemin=0;refreshHS&&refreshHS();return}if(forced)await scene('Les cloches',[{d:'Les cloches de l’église sonnent. Des voitures passent sur la route : tout le village se rend à la salle des fêtes. Il est temps d’y aller, toi aussi.'}]);
  if(S.over)return;spend(4);await travel(37,7.2,0,()=>{S.f.phase='salle'});
  await scene('La salle des fêtes',[{d:'La salle est comble : habitants, curieux, et une poignée de journalistes avec leurs caméras. Sur l’écran géant, la photo de Nessie. Au pupitre, le provost relit ses notes.'},{d:S.clock<S.live?`La conférence commence à ${hhmm(S.live)}. Tu as encore quelques minutes pour parler aux uns et aux autres. Quand tu es prêt·e, clique sur les chaises pour t’asseoir. À ${hhmm(S.live)} pile, la conférence commencera de toute façon.`:'La conférence commence.'}]);after()}
ACT.sortie=async()=>{if(ph()!=='bar')return;return versBerge(false)};
ACT.chemin=async()=>{if(ph()!=='berge')return;return versSalle(false)};
async function prendrePlace(){if(ph()!=='salle'||S.f.speech||S.over)return;
  if(S.clock<S.live){openPanel(null,'Prendre place ?');
    const i=await talkUI.choose(`Il est ${hhmm(S.clock)}, la conférence commence à ${hhmm(S.live)}. Une fois assis·e, tu ne pourras plus parler aux invités ni examiner la salle.`,[{l:`M’asseoir et attendre ${hhmm(S.live)}`},{l:'Parler encore aux invités',cls:'leave'}],true);closePanel();
    if(i!==0){for(const k of['chaisesG','chaisesD'])S.seen[k]=0;refreshHS();return}}
  await travel(37,.4,0);return discours()}
ACT.chaisesG=ACT.chaisesD=prendrePlace;
ACT.bouee=async()=>{if(!has('photo')){await scene('Le bout du ponton',[{d:'La bouée jaune flotte à une quinzaine de mètres, dans la brume. Il te faudrait la photo sous les yeux pour comparer.'}]);S.seen.bouee=0;return after()}
  await scene('Le bout du ponton',[{d:'Au bout du ponton, une plaque : « Bouée de balisage · hauteur hors de l’eau : 1 m ». Tu sors la photo et tu la tiens à bout de bras, face au loch : même point de vue, même bouée.'},
    ()=>{spend(2);if(job('scientifique')&&!S.used.protocole){S.used.protocole=1;gainXP('protocole')}},
    {ask:'Sur la photo, le cou dépasse quatre fois la hauteur de la bouée, et son sillage la contourne. Qu’en tires-tu ?',opts:[
      {l:'Le cou sort d’environ 4 m, puisqu’il est à la même distance que la bouée.',ok:1,notion:'echelle',r:'Exactement. Un repère de taille connue ne vaut que s’il est à la même distance de l’objectif. Ici, le sillage le confirme.'},
      {l:'Le cou fait 4 m : la bouée sert d’étalon, la mesure est forcément fiable.',pr:1,r:'Presque : un objet plus proche de l’objectif paraît plus grand. L’étalon ne vaut que si les deux sont à la même distance. Ici, le sillage le confirme : environ 4 m.'},
      {l:'Rien : on ne peut jamais mesurer quoi que ce soit sur une photo.',r:'Si : avec un repère de taille connue, placé à la même distance. La bouée et le sillage donnent environ 4 m.'}]},
    {clue:'echelle'},()=>has('catalogue')?[{d:'Quatre mètres. Exactement la hauteur du « Dragon des mers » du catalogue.'}]:[]]);after()};
ACT.cabanon=async()=>{if(S.f.cabOuvert){await scene('Le cabanon',[{d:'Le dragon replié est toujours là, dans l’ombre.'}]);return after()}
  let open=!!S.f.cleCabanon;
  if(!open){await scene('Le cabanon de la base nautique',[{d:'« BASE NAUTIQUE MUNICIPALE · PROPRIÉTÉ DE LA COMMUNE ». La porte de devant est fermée par un cadenas tout neuf.'},
    {ask:'Que fais-tu ?',opts:[
      {l:'Crocheter le cadenas',then:[{roll:'cool',why:'Crocheter le cadenas du cabanon',adv:()=>tal('insaisissable'),dis:()=>!!S.f.crochRate,
        full:[{d:'Un tour de poignet, et le cadenas s’ouvre.'},()=>{open=1;S.f.effraction=1}],
        mixed:[{d:'Le cadenas finit par céder, après deux longues minutes d’efforts.'},()=>{open=1;S.f.effraction=1;spend(2)}],
        fail:[{d:'Rien à faire. Le cadenas est neuf et solide. Tu y as laissé un crochet.'},()=>{S.f.crochRate=1}]}]},
      {l:'Forcer la porte de derrière',then:[{roll:'coriace',why:'Forcer la porte du cabanon',adv:()=>false,dis:()=>!!S.f.forceRate,
        full:[{d:'Un coup d’épaule, la vieille porte cède.'},()=>{open=1;S.f.effraction=1}],
        mixed:[{d:'La porte cède, mais une écharde te laboure l’avant-bras.'},()=>{open=1;S.f.effraction=1;losePV()}],
        fail:[{d:'La porte ne bouge pas. Ton épaule, si.'},()=>{S.f.forceRate=1;losePV()}]}]},
      {l:'Renoncer pour l’instant',cls:'leave'}]},()=>{spend(1)}])}
  else await scene('Le cabanon de la base nautique',[{d:'Tu fais le tour du cabanon. La vieille clef de Nadia tourne dans la serrure de la porte de derrière.'}]);
  if(!open||S.over){S.seen.cabanon=0;return after()}
  spend(1);S.f.cabOuvert=1;refreshWorld();
  await scene('Dans le cabanon',[{d:'Ta lampe balaie des gilets de sauvetage, des pagaies… et une énorme masse de plastique vert, repliée sur elle-même. Une tête de dragon dépasse, avec ses gros yeux peints : la tête de la photo.'},{d:'À côté : un compresseur, deux sacs de lest de 25 kg, un rouleau de corde.'},{clue:'cabanon'},
    ()=>tal('polyglotte')?[{d:'Une étiquette est cousue sur le flanc, en allemand. Tu la lis sans peine : « AufblasWelt · Mietgegenstand · Kunde: Gemeinde Glenmorran · Rückgabe: 30.11. ». Objet loué, client : la commune de Glenmorran, retour le 30 novembre.'},{clue:'location'}]:[{d:'Une étiquette est cousue sur le flanc, en allemand. Tu reconnais « Glenmorran » et une date, « 30.11. ». Le reste t’échappe.'}],
    ...(S.f.effraction?[{d:'Tu es entré·e sans autorisation. Il faudra présenter cette découverte avec prudence.'}]:[])]);after()};

/* ---------- la conférence ---------- */
async function discours(){if(S.f.speech||S.over)return;S.f.speech=1;S.clock=Math.max(S.clock,S.live);hud();refreshWorld();turnTo([37,1.6,-5.4]);
  await scene('La conférence de presse',[{d:'Les lumières baissent. Le provost tapote le micro, qui siffle.'},{n:'Mesdames et messieurs, chers amis de Glenmorran : Nessie est revenue chez nous ! Le Dr Lenoir, éminent spécialiste, a authentifié la photo. Et pour fêter son retour, je vous annonce le premier Festival de Nessie, les 12, 13 et 14 décembre !'},{d:'Applaudissements. Angus siffle dans ses doigts. Le provost lève la main.'},
    ...(S.seen['lenoir.docteur']?[]:[{ask:'« Le Dr Lenoir, éminent spécialiste, a authentifié la photo. » Que vaut cet argument ?',opts:[
      {l:'Ça dépend : spécialiste de quoi ? Un titre ne vaut que dans son domaine.',ok:1,notion:'expertise',r:has('lenoir')?'Exactement. Le Dr Lenoir est docteur en pharmacie : son titre impressionne, il ne prouve rien sur un animal ou une photo.':'Bonne question à se poser. (Le Dr Lenoir est en fait docteur en pharmacie.) Un titre ne vaut que dans sa spécialité.'},
      {l:'Beaucoup : un docteur ne risquerait pas sa réputation à la légère.',pr:1,r:'Le Dr Lenoir est docteur en pharmacie. Hors de son domaine, son titre ne vaut rien de plus que ton avis.'},
      {l:'Rien : tous les experts payés par une mairie mentent.',r:'Trop rapide : on ne rejette pas quelqu’un pour qui le paie, mais on vérifie sa compétence. Ici : docteur en pharmacie.'}]}]),
    {n:'Je prends vos questions !'}],'maire');if(!S.over)finale()}
const FINAL=[{p:'Qui est derrière le « retour » de Nessie ?',opts:['Le provost, avec l’aide de sa chargée de communication','Angus, le patron du pub, avec son fourgon de livraison','L’auteur inconnu de la chaîne, un farceur qui a piégé la mairie','Personne : Hamish et la photo montrent une anguille mal vue dans la brume'],ok:0},
  {p:'Comment la « bête » est-elle apparue sur la photo ?',opts:['Un dragon gonflable de 4 m, lesté et amarré près de la bouée','Un photomontage : la tête du catalogue collée sur une photo du loch','Une grosse anguille, dressée hors de l’eau et déformée par la brume','Une maquette téléguidée sous l’eau, comme la photo de 1934'],ok:0},
  {p:'Pourquoi cette mise en scène ?',opts:['Attirer des touristes et sauver les commerces du village','Vendre les peluches au seul profit des caisses de la mairie','Gagner les prochaines élections grâce à un coup médiatique','Obtenir une subvention pour protéger une espèce rare'],ok:0}];
const PROOFL={cabanon:'Le dragon gonflable replié dans le cabanon de la base nautique',nadia_photo:'La photo d’un témoin : le fourgon sur la cale, le 9 novembre à 5 h 04',bon:'Le bon de location du dragon, signé par le provost',location:'L’étiquette de location au nom de la commune',informateur:'Le témoignage du loueur : un dragon loué par la commune',lea_aveu:'Les aveux de Kirsty, la chargée de communication',valve:'Le bouchon de valve AufblasWelt trouvé dans les roseaux',lest:'Le sac de lest éventré sous la cale',traces:'Les traces de traînage et de fourgon sur la cale',talc:'Le talc dans les rainures de la cale',corde:'L’amarre visible sur la photo agrandie',inverse:'La recherche inversée qui mène au catalogue du loueur',echelle:'La mesure du cou : 4 m, comme le dragon du catalogue'};
const METH={scientifique:['protocole','« Je propose de refaire la photo demain à l’aube, au même endroit, avec le dragon du cabanon près de la bouée. Comparons les deux images. »'],
  psychologue:['entretien','« Monsieur le provost, racontez-nous simplement comment l’idée vous est venue. Personne ici ne veut la mort du village. »'],
  journaliste:['verif','« Je ne vous présente que ce que j’ai vérifié moi-même, source par source, sans exposer les personnes qui m’ont parlé. »'],
  prestidigitateur:['refaire','« Donnez-moi un compresseur et dix minutes au bord du loch : je fais réapparaître Nessie devant vous. »']};
$('#bGo').onclick=()=>{if(busy())return;const p=ph();if(p==='bar')ACT.sortie();else if(p==='berge')ACT.chemin()};
$('#bFin').onclick=()=>{if(!busy()&&ph()==='salle')prendrePlace()};$('#bBoucler').onclick=()=>{closeCarnet();if(!busy()&&ph()==='salle')prendrePlace()};
async function finale(){if(S.f.inFinal||S.over)return;closeCarnet();S.f.inFinal=1;
  openDoc('La conférence de presse','<p style="margin:0">Les micros se tendent. Le provost désigne la salle : « Oui, vous, au fond ? » C’est à toi. Chaque mot compte : ce que tu dis ce soir sera repris partout.</p>',false);
  const QP=[{l:'« Pourquoi la mairie loue-t-elle un dragon gonflable de 4 m depuis le 1er novembre ? »',k:'fait'},{l:'« Monsieur le provost, avez-vous la preuve que cette photo est authentique ? »',k:'charge'},{l:'« Avouez, monsieur le provost : vous êtes un escroc, tout le monde le sait ! »',k:'insulte'},{l:'« Les baigneurs du loch sont-ils en danger, avec un tel animal ? »',k:'peur'}];
  const qk=QP[await docUI.choose('Quelle question poses-tu ?',QP)].k;let qOk=false;
  if(qk==='fait'){if(strongN()){qOk=true;await docUI.say('Un silence de mort. Le provost blêmit et cherche Kirsty du regard. « Je… qui vous a dit ça ? »','d','good')}else await docUI.say('« Un dragon gonflable ? Quelle imagination ! Vous avez des preuves, au moins ? » Rires dans la salle. Sans élément matériel, ta question tombe à plat.','d','bad')}
  if(qk==='charge'){qOk=true;if(!S.used.chargeF){S.used.chargeF=1;gainXP('charge')}await docUI.say('« Le Dr Lenoir l’a authentifiée ! » Tu insistes : l’auteur, l’original, les métadonnées ? Le provost s’agace. C’est à celui qui affirme de prouver : la salle commence à murmurer.','d','good')}
  if(qk==='insulte'){await docUI.say('La salle te hue. « Diffamation ! » crie le provost. Accuser sans preuve te fait passer pour l’agresseur, et chacun se range derrière lui : effet boomerang.','d','bad');losePR()}
  if(qk==='peur'){await docUI.say('« Excellente question ! Le loch reste fermé jusqu’au 30, par prudence. » Les caméras adorent. Tu viens d’ajouter de la peur au spectacle : c’est la surenchère.','d','bad')}
  if(S.over)return;$('#docX').hidden=true;$('#docX').dataset.free='';
  const pr=[...STRONG,...PROOF.filter(p=>!STRONG.includes(p))].filter(k=>PROOFL[k]&&has(k)).slice(0,4),po=pr.map(k=>({l:PROOFL[k],k})).concat([{l:'Je n’ai pas de preuve matérielle, seulement des présomptions.',k:''}]);
  const pk=po[await docUI.choose('Le provost se reprend : « Et sur quoi vous appuyez-vous, exactement ? »',po)].k;
  let nk=-1;if(has('nadia_temoin')||has('nadia_photo')){const NO=[{l:'« Je protège mes sources : je ne donnerai aucun nom. »'},{l:'« Nadia, la loueuse de barques, a tout vu ce matin-là. »'},{l:'« Une habitante qui loue des barques sur la rive. »'}];
    nk=await docUI.choose('« Qui vous a raconté ça ? Donnez-moi un nom ! »',NO);
    if(nk===0){if(!S.used.protF){S.used.protF=1;gainXP('protection')}await docUI.say('Tu tiens bon. Nadia, au fond de la salle, baisse les yeux, soulagée.','d','good')}
    else await docUI.say(nk===1?'Toutes les têtes se tournent vers Nadia. Angus la fusille du regard. Tu avais promis.':'« Il n’y a qu’une loueuse de barques à Glenmorran ! » Toutes les têtes se tournent vers Nadia. Ce détail suffisait à la reconnaître.','d','bad')}
  const M=METH[S.job],mo=[{l:M[1],ok:1},{l:'« Avouez devant les caméras, ou je publie tout ce soir ! »'},{l:'« Croyez-moi sur parole : j’ai l’habitude de ce genre d’affaires. »'}];
  const mk2=await docUI.choose('Comment t’y prends-tu pour convaincre la salle, selon ta méthode ?',mo);
  if(mk2===0&&!S.used[M[0]+'F']){S.used[M[0]+'F']=1;gainXP(M[0])}else if(mk2===1)await docUI.say('Menacé, le provost se braque et crie au complot. Les faits auraient mieux parlé que les menaces.','d','bad');
  const res=[];for(const q of FINAL){const k=await docUI.choose(q.p,q.opts.map(l=>({l})));if(q===FINAL[0])S.f.quiK=k;res.push(k===q.ok)}
  const HL=[{l:'« Nessie de Glenmorran : la mairie avait loué un dragon gonflable »'},{l:'« Le provost de Glenmorran pris la main dans le sac : honte à lui ! »'},{l:'« Nessie : canular de la mairie, ou vrai mystère du loch ? »'}];
  const hk=await docUI.choose('Une journaliste du Courrier du Loch te demande quel titre tu lui conseilles.',HL);
  if(hk===0)gainXP('surenchere');ending(res.every(Boolean)?(strongN()&&srcN()?'win':'fragile'):'wrong',{res,proof:pk,headline:hk,nadia:nk,q:qk,qOk,meth:mk2})}

/* ---------- endings ---------- */
const TRUTH='Le provost Douglas Lamont, aidé de Kirsty, sa chargée de communication, a loué un dragon gonflable de 4 m à la société AufblasWelt. Le 9 novembre vers 5 h, ils l’ont mis à l’eau depuis la cale, lesté et amarré près de la bouée. Kirsty a publié la photo à l’aube sur une chaîne anonyme créée pour l’occasion, puis l’a aussitôt partagée sur la page de la mairie. L’arrêté interdisant le loch tenait les curieux à distance. Peluches, dossier de presse et festival étaient prêts d’avance : il s’agissait de faire venir des touristes dans un village qui se meurt.';
function ending(kind,o={}){S.over=true;$('#talk').hidden=true;$('#doc').hidden=true;$('#dice').hidden=true;$('#carnet').hidden=true;const L=lvl(S.xp);let t,h;
  const notions=S.notions.length?`<h3>Notions repérées (${S.notions.length})</h3><p style="margin:0">${S.notions.map(n=>esc(NOTIONS[n].t)).join(' · ')}</p>`:'';
  const classe='<h3>Pour aller plus loin en classe</h3><p style="margin:0">Écrire l’article de la journaliste du Courrier du Loch. Rechercher l’histoire de la « photo du chirurgien » (1934) et de ses aveux (1994). S’entraîner à la recherche d’image inversée sur une photo virale. Débattre : un mensonge « pour la bonne cause », comme sauver un village, est-il acceptable ? Une légende peut-elle faire vivre un territoire sans tromper personne ?</p>';
  const nad=o.nadia===0?' Nadia reste dans l’ombre, comme promis.':o.nadia>0?' Hélas, Nadia a été reconnue : pendant des semaines, une partie du village lui reproche d’avoir « tué Nessie ». Un témoin trahi ne parlera plus jamais.':'';
  const fragile=kind==='fragile';if(fragile)kind='win';
  if(kind==='win'){t=fragile?'Victoire fragile':'Mystère résolu';
    const pv=o.proof&&STRONG.includes(o.proof)?'Preuve à l’appui, le provost s’effondre : « Je voulais sauver Glenmorran. » Kirsty confirme tout.':o.proof?'Ton indice trouble la salle, mais le provost nie en bloc. Le lendemain, la presse fouille le cabanon et trouve le dragon : il finit par avouer.':'Sans preuve matérielle, le provost nie. Mais ton raisonnement a semé le doute : le lendemain, la presse fouille le cabanon, trouve le dragon, et il avoue.';
    const hl=o.headline===0?'L’article factuel que tu as conseillé est repris partout.':o.headline===1?'Hélas, le titre que tu as soufflé transforme l’affaire en lynchage : Kirsty, qui avait obéi à contrecœur, est harcelée en ligne. Les faits étaient justes, le traitement ne l’était pas.':'Hélas, le titre que tu as soufflé laisse planer le doute : une partie du public retient que « c’était peut-être quand même Nessie ».';
    const fr=fragile?`<p><b>Tes trois réponses sont justes, mais ta démonstration reste fragile.</b> ${!strongN()?'Il te manquait une preuve solide (le dragon, la photo de Nadia, la valve, l’étiquette, le bon de location ou les aveux de Kirsty) : face à toi, le provost a pu nier. ':''}${!srcN()?'Tu n’as analysé aucune source de ton carnet : sans examiner d’où vient l’information, une bonne intuition ne se distingue pas d’un coup de chance. ':''}La prochaine fois, appuie tes réponses sur ces éléments.</p>`:'';
    h=`<span class="stamp endstamp">${fragile?'CLASSÉ · VICTOIRE FRAGILE':'CLASSÉ · EXPLICATION RATIONNELLE'}</span>${fr}<p>${TRUTH}</p><p>${pv} ${hl}${nad}</p><p>Et le festival ? Il a bien lieu, rebaptisé « Festival des légendes du loch » : contes, balades et peluches, sans faire croire à personne qu’une bête est revenue. Les touristes viennent quand même.</p><h3>Bilan de ${esc(S.name||'ton enquêteur')}</h3><p style="margin:0">${S.xp} point${S.xp>1?'s':''} d’expérience · niveau ${L.l} atteint${L.l>=2?' : un deuxième talent et +1 en Coriace ou en Cool pour ta prochaine enquête.':L.l===1?' : tu peux choisir un deuxième talent pour ta prochaine enquête.':'. Il faut 5 points pour passer au niveau 1.'} · ${S.pr}/${prMax()} Points de Raison · ${S.pv}/${pvMax()} Points de Vie</p>${notions}${classe}`}
  else{t=kind==='raison'?'Tu quittes l’enquête':kind==='ko'?'K.O. !':'La conférence triomphe';
    const why=kind==='raison'?'Tu n’as plus de Points de Raison : tu ne sais plus que croire, et tu repars persuadé·e que Nessie est bel et bien revenue.':kind==='ko'?'Tu n’as plus de Points de Vie : Angus t’installe près du feu avec un thé brûlant, et ton enquête s’arrête là.':`Tes explications ne tiennent pas (${o.res.filter(Boolean).length}/3 bonnes réponses). Le provost te remercie poliment et passe à la question suivante.${S.f.quiK===1?' Accuser Angus a fait rire la salle : il était au marché de gros d’Inverness ce matin-là. Il profite du festival, il ne l’a pas organisé.':''}`;
    h=`<span class="stamp endstamp">ÉCHEC</span><p>${why}</p><p>Le festival est un succès. Les peluches s’arrachent, et la photo fait le tour du monde une seconde fois.${nad}</p><p>Comme le prévoient les règles, ton organisation dépêche une deuxième équipe pour vérifier. Voici ce qu’elle a découvert :</p><p>${TRUTH}</p><p>Les points d’expérience non utilisés sont perdus.</p>${notions}${classe}`}
  if(kind==='win')h+='<div class="realvid" style="text-align:left;margin:20px 0 4px;padding:14px 16px;border:2px dashed rgba(0,0,0,.35);border-radius:6px;background:rgba(255,255,255,.35)"><h3 style="margin:0 0 6px">Et dans la vraie vie ?</h3><p style="margin:0 0 10px">Glenmorran est inventé, pas le Loch Ness : depuis 1933, photos truquées et articles de presse y entretiennent un monstre. Cette vidéo ne fait pas partie du jeu : elle vient d’un vrai média.</p><div style="position:relative;width:100%;aspect-ratio:16/9;background:#000;border-radius:4px;overflow:hidden"><button type="button" aria-label="Lire la vidéo" onclick="this.parentNode.innerHTML=\'<iframe src=&quot;https://www.youtube-nocookie.com/embed/OYFEHwTLcs8?autoplay=1&amp;rel=0&quot; title=&quot;Le monstre du Loch Ness / Gare à leurs fakes&quot; allow=&quot;autoplay; encrypted-media; picture-in-picture; fullscreen&quot; allowfullscreen style=&quot;position:absolute;inset:0;width:100%;height:100%;border:0&quot;></iframe>\'" style="position:absolute;inset:0;width:100%;height:100%;border:0;padding:0;cursor:pointer;background:#000 url(https://i.ytimg.com/vi/OYFEHwTLcs8/hqdefault.jpg) center/cover"><span style="display:inline-block;padding:10px 18px;border-radius:30px;background:rgba(0,0,0,.75);color:#fff;font:600 16px system-ui,sans-serif">▶ Regarder la vidéo</span></button></div><p style="margin:8px 0 0;font-size:14px"><b>Source :</b> « Le monstre du Loch Ness / Gare à leurs fakes », Info ou Mytho ?, publiée le 13 mai 2022 (5 min 07). <a href="https://www.youtube.com/watch?v=OYFEHwTLcs8" target="_blank" rel="noopener" style="color:#7a2e12;font-weight:600">Ouvrir sur YouTube</a></p><p style="margin:6px 0 0;font-size:14px;font-style:italic">Réflexe d’enquêteur : qui a publié cette vidéo, quand, et sur quoi s’appuie-t-elle ?</p></div>';$('#endT').textContent=t;$('#endBody').innerHTML=h;$('#end').hidden=false;$('#bAgain').focus({preventScroll:true});$('#end').scrollTop=0;const ep=$('#end .paper');if(ep)ep.scrollTop=0;sfx(kind==='win'?'xp':'bad')}
$('#bAgain').onclick=()=>{S=fresh();$('#end').hidden=true;P.x=0;P.z=3.8;P.yaw=0;P.pitch=0;lastZone='';refreshWorld();hud();introReset();$('#intro').hidden=false};
