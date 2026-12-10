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
  if(ph()==='hangar'&&S.live-S.clock<=25)return versBureau(true);
  if(ph()==='bureau'&&S.live-S.clock<=8)return versSalle(true);
  if(ph()==='salle'&&S.clock>=S.live&&!S.f.speech)return discours()}

/* ---------- state changes ---------- */
function toast(t,k){const el=document.createElement('div');el.className='toast '+(k||'');el.textContent=t;$('#toasts').append(el);setTimeout(()=>el.remove(),4600);while($('#toasts').children.length>3)$('#toasts').firstChild.remove()}
function hud(){const dots=(n,m)=>Array.from({length:m},(_,i)=>`<b class="${i<n?'':'off'}"></b>`).join('');$('#prD').innerHTML=dots(S.pr,prMax());$('#pvD').innerHTML=dots(S.pv,pvMax());$('#xpN').textContent=S.xp;
  const b=$('#cBadge');b.hidden=!S.unread;b.textContent=S.unread;const c=ph()==='salle'&&!S.f.speech&&!S.over;$('#bFin').hidden=!c;$('#bBoucler').hidden=!c;
  {const p=ph(),g=$('#goal'),bg=$('#bGo'),left=S.live?S.live-S.clock:99;if(S.over||S.f.speech){g.textContent='';bg.hidden=true}
   else if(p==='hangar'){g.innerHTML='<b>Ici :</b> examine l’avion et interroge l’équipe du hangar. <b>Ensuite :</b> la porte « BUREAUX PÉTROLIA » mène au bureau du directeur.';bg.hidden=false;bg.textContent='Aller au bureau de Pétrolia →';bg.classList.toggle('pulse',left<=30)}
   else if(p==='bureau'){g.innerHTML='<b>Ici :</b> fouille les dossiers, interroge le directeur et l’avocat. <b>Ensuite :</b> la porte « SALLE D’ESSAIS » mène à la démonstration.';bg.hidden=false;bg.textContent='Aller à la salle d’essais →';bg.classList.toggle('pulse',left<=14)}
   else{g.innerHTML=`<b>Ici :</b> examine la salle, parle aux inventeurs. <b>Ensuite :</b> clique sur les fauteuils pour t’asseoir. À ${hhmm(S.live)}, la démonstration commence, que tu sois prêt·e ou non.`;bg.hidden=true}}
  dialHud();lastZone=''}
function bump(sel){const e=$(sel);e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump')}
function spend(n){S.clock+=n;dialBump(n);if(S.live){const left=S.live-S.clock;if(left===20||left===10||left===5||left===2)toast(`Plus que ${left} minutes avant la démonstration !`,'bad')}hud()}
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
    <div class="tool"><h4>Tableau récapitulatif</h4><p>Outil du journaliste : retracer le parcours d’une information pour remonter à sa source.</p>${has('circuit')?'<p><b>Fait.</b> Une seule source depuis le début : les inventeurs eux-mêmes.</p>':okT?'<button class="btn main" id="tTab">Ouvrir le tableau</button>':'<p class="empty">Il te faut la lettre de recommandation et le contrat (dans tes sources), le télex sur l’uranium et la note du géologue, au bureau de Pétrolia.</p>'}</div>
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
function pisteHint(){if(!has('machine'))return 'Commence par l’avion : regarde ce que contient la cabine, et interroge l’équipe du hangar.';
  if(!has('connus'))return 'Où la machine a-t-elle « trouvé » du pétrole ? Compare le carnet de vols avec la carte murale du hangar.';
  if(!strongN())return 'Si la machine ne capte rien, d’où viennent les images ? Regarde sous l’avion, gagne la confiance de Josiane, et jette un œil à l’armoire du technicien.';
  if(!MOTIVE.some(has))return 'Tu tiens le comment. Reste le pourquoi : où va l’argent de Pétrolia ? Lis le contrat sur le bureau du directeur.';
  if(!srcN())return 'Avant la démonstration, analyse au moins une source dans ton carnet (onglet des sources) : la note du comte, la lettre, le contrat…';
  return 'Pense au test que tu proposeras ce soir : un objet que les inventeurs ne connaissent pas, modifié en secret. Le Pr Hermant peut t’y aider.'}
function useTalent(){const t=S.talent;if(S.used[t])return;S.used[t]=1;closeCarnet();
  if(t==='secours'){S.pv=Math.min(pvMax(),S.pv+1);hud();toast('Premiers secours : +1 Point de Vie','xp')}
  if(t==='apaisant'){S.pr=Math.min(prMax(),S.pr+1);hud();toast('Tu respires, tu te recentres : +1 Point de Raison','xp')}
  if(t==='systemique')scene('Vision systémique',[{d:S.clues.length?'Tu fais le point. Les faits établis : '+S.clues.slice(-6).map(c=>CLUES[c][0].toLowerCase()).join(' ; ')+'.':'Tu fais le point : pour l’instant, tu n’as rien d’établi.'},{d:pisteHint()}]);
  if(t==='informateur')scene('Ton informateur',[{d:'Tu appelles d’une cabine ton contact, qui travaille dans une banque à Genève. Il rappelle deux minutes plus tard.'},{d:'« L’argent de Pétrolia arrive chez Sofimar Holding, à Panama. Il n’y reste jamais longtemps : il repart aussitôt vers des comptes personnels. Ceux du comte de Montferrand, et ceux de son avocat, Maître Vasseur. »'},{clue:'informateur'},()=>{spend(1)}])}

/* ---------- documents ---------- */
function openDoc(t,html,free){$('#doc').hidden=false;$('#docT').textContent=t;$('#docView').innerHTML=html;$('#docList').innerHTML='';$('#dqText').textContent='';$('#dqCh').innerHTML='';$('#docX').dataset.free=free?'1':'';$('#docX').hidden=!free}
function closeDoc(){$('#doc').hidden=true;S.f.inFinal=0;refreshHS();after()}
$('#docX').onclick=closeDoc;
async function analyze(pid){const P=PIECES[pid];openDoc(P.t,P.view(),false);
  const list=()=>{$('#docList').innerHTML=P.qs.map((q,i)=>{const a=S.ans[pid+i];if(a!==undefined)return `<li class="${a?'ok':'ko'}">${esc(q.p)}</li>`;if(q.need&&!has(q.need))return `<li class="lock">${esc(q.needT)}</li>`;return ''}).join('')};list();
  for(let i=0;i<P.qs.length;i++){const q=P.qs[i];if(S.ans[pid+i]!==undefined||(q.need&&!has(q.need)))continue;const k=await docUI.choose(q.p,q.opts);const o=q.opts[k];S.ans[pid+i]=!!o.ok;list();await outcome(o,docUI);if(S.over)return}
  $('#dqText').className='line d';$('#dqText').textContent=P.qs.some((q,i)=>S.ans[pid+i]===undefined)?'Il te manque un élément pour aller plus loin sur ce document.':'Évaluation terminée.';
  $('#dqCh').innerHTML='';const b=mkBtn('Fermer',closeDoc,'main');$('#dqCh').append(b);b.focus();$('#docX').hidden=false;$('#docX').dataset.free='1'}

/* ---------- téléphone : appels (1979) ---------- */
function phone(msg){if(S.over)return;const B=(id,l,on=true)=>on?`<button class="btn" data-s="${id}">${l}</button>`:'';
  openDoc('Téléphone · appels',`<div class="phone"><div class="bar">☎ Le téléphone du hangar, à cadran</div>${msg?`<div class="res">${msg}</div>`:'<div class="res"><small>Nous sommes en 1979 : pas d’Internet. Chaque appel prend une minute. Les documents obtenus se rangent dans ton carnet, onglet Sources.</small></div>'}</div>
   <div class="opts" id="phL">${B('hermant','Appeler le Pr Hermant, le physicien qui t’envoie',!has('hermant'))}${B('ifp','Appeler l’Institut français du pétrole : où sont les gisements connus ?',!S.pieces.includes('carte'))}${B('brest','Appeler le Bureau de recherches géologiques : les forages de Brest',has('uranium')&&!has('brest'))}${B('brevet','Appeler l’INPI : le comte a-t-il déposé un brevet ?',!has('brevet'))}${B('archives','Appeler le service d’archives d’un journal : le comte de Montferrand',!has('comte_passe'))}${B('registre','Appeler un correspondant à Panama : le registre du commerce',has('sofimar')&&!has('sofimar_rc'))}</div>`,true);
  $('#phL').querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>call(b.dataset.s))}
async function call(k){spend(1);let m='';
  if(k==='ifp'){addPiece('carte');m='<b>Institut français du pétrole</b>« Je vous fais porter notre carte des gisements connus, édition 1975. Elle est en vente en librairie, vous savez. »<br><small>Carte ajoutée à tes sources.</small>'}
  if(k==='brest'){addClue('brest');m='<b>Bureau de recherches géologiques et minières</b>« Brest ? Nous avons foré en 1978, à l’endroit exact indiqué par Pétrolia. Aucune trace d’uranium. Le dossier a été classé secret, alors on n’en a jamais parlé. »'}
  if(k==='brevet'){addClue('brevet');m='<b>Institut national de la propriété industrielle</b>« Aucun brevet au nom de Montferrand, ni de Bellini. Rien sur un “détecteur à résonance”. Le procédé n’a jamais été décrit nulle part. »'}
  if(k==='archives'){addClue('comte_passe');m='<b>Archives de presse</b>« Montferrand ? On a un article de 1968 : il vendait déjà un “détecteur d’eau à distance” à des communes rurales. Aucune source n’a jamais été trouvée avec. »'}
  if(k==='registre'){addClue('sofimar_rc');m='<b>Registre du commerce de Panama</b>« Sofimar Holding : créée en 1976, aucun employé, aucune activité déclarée. Administrateurs : Édouard de Montferrand et Gérard Vasseur. »'}
  if(k==='hermant'){addClue('hermant');addClue('rayons');m='<b>Pr Lucien Hermant, physicien</b>« Une boîte qui verrait à travers des kilomètres de roche ? Ce serait la plus grande découverte depuis Einstein. Alors exigez une preuve à la hauteur. Ne regardez pas leur démonstration : faites la vôtre. Un objet qu’ils ne connaissent pas, modifié en secret. »<br>« Vous connaissez l’histoire des rayons N ? En 1903, Robert Wood a retiré en cachette une pièce de l’appareil de Blondlot. Blondlot a continué à “voir” ses rayons. »';
    phone(m);const k2=await docUI.choose('En quoi l’histoire des rayons N t’aide-t-elle ce soir ?',[
      {l:'Elle montre comment tester un appareil : changer quelque chose en secret.',ok:1},
      {l:'Elle prouve que la machine du comte est forcément une escroquerie.'},
      {l:'Elle montre que les physiciens se trompent souvent, eux aussi.'}]);
    await docUI.say(k2===0?'Oui. Un précédent ne prouve rien sur ce cas-ci, mais il donne la méthode : modifier en secret ce que la machine est censée voir.':'Un précédent ne prouve rien sur ce cas-ci : il donne une méthode. Ici : modifier en secret ce que la machine est censée voir.','d',k2===0?'good':'bad');if(k2===0)gainXP('precedent');if(!S.over)phone(m);return}
  if(!S.over)phone(m)}
$('#bTel').onclick=()=>{if(!busy())phone()};

/* ---------- outils de l'enquêteur ---------- */
function posts(){const L=[['Lettre de recommandation d’Armand Delorme','1975'],['Premier contrat, argent versé à Sofimar (Panama)','1976','sofimar'],['« Uranium » détecté à Brest : tout passe en secret défense','1977','uranium'],['Note du géologue : « tout était déjà connu »','1977','geologue'],['Les forages de Brest ne trouvent rien','1978','brest'],['Contrat n° 3 : 400 millions de francs','1978'],['Avenant n° 4 à signer après la démonstration','ce soir']];return L.filter(p=>!p[2]||has(p[2]))}
const okTab=()=>['lettre','contrat'].every(p=>S.pieces.includes(p))&&has('uranium')&&has('geologue');
function tableau(){const P=posts(),order=P.map((p,i)=>i);srand(S.clock);for(let i=order.length-1;i>0;i--){const j=rnd()*(i+1)|0;[order[i],order[j]]=[order[j],order[i]]}let next=0;
  openDoc('Le tableau récapitulatif',`<p style="margin:0">Un post-it par élément. Classe-les par ordre chronologique : clique d’abord sur le plus ancien.</p><div class="postits" id="pts">${order.map(i=>`<button class="postit" data-i="${i}">${esc(P[i][0])}<small>${P[i][1]}</small></button>`).join('')}</div><div class="chain" id="chn"></div>`,true);
  $('#pts').querySelectorAll('.postit').forEach(b=>b.onclick=async()=>{const i=+b.dataset.i;if(b.classList.contains('done'))return;if(i!==next){b.classList.remove('no');void b.offsetWidth;b.classList.add('no');return}
    b.classList.add('done');b.insertAdjacentHTML('beforeend',`<span class="num">${i+1}</span>`);$('#chn').insertAdjacentHTML('beforeend',(i?'<b>→</b>':'')+`<span>${esc(P[i][0])}</span>`);next++;
    if(next===P.length){$('#docX').hidden=true;$('#docX').dataset.free='';
      const o1=[{l:'Des inventeurs eux-mêmes : ils choisissent les zones et annoncent les résultats.',ok:1},{l:'De Pétrolia, qui a vérifié les gisements après chaque vol.'},{l:'Des plus hautes autorités, qui ont tout fait contrôler.'}];
      const q1=await docUI.choose('Le chemin est tracé. Qui a dit, à chaque étape, que la machine marchait ?',o1);
      await docUI.say(q1===0?'Oui : une seule source, les inventeurs. Les autorités ont fait confiance à une recommandation, et Pétrolia s’est interdit de vérifier.':'Relis les post-its : les autorités ont suivi une lettre de recommandation, et le contrat interdit à Pétrolia tout examen. La seule source, ce sont les inventeurs.','d',q1===0?'good':'bad');
      const o2=[{l:'Le classement secret défense, juste après la fausse détection d’uranium.',ok:1},{l:'La lettre de l’ancien président du Conseil.'},{l:'Le contrat n° 3, le plus cher des trois.'}];
      const q2=await docUI.choose('Et qu’est-ce qui a empêché toute vérification à partir de 1977 ?',o2);
      await docUI.say(q2===0?'Exactement. L’« uranium » de Brest a tout fait passer en secret défense : plus personne n’avait le droit de regarder. Et la note du géologue a été classée.':'Regarde 1977 : la fausse détection d’uranium fait tout passer en secret défense, et la note du géologue est classée. Depuis, personne ne vérifie.','d',q2===0?'good':'bad');
      addClue('circuit');if(q1===0&&q2===0){gainXP('source');if(job('journaliste')&&!S.used.verif){S.used.verif=1;gainXP('verif')}}
      $('#dqText').textContent='Tableau terminé.';$('#dqCh').innerHTML='';const c=mkBtn('Fermer',closeDoc,'main');$('#dqCh').append(c);c.focus();$('#docX').hidden=false;$('#docX').dataset.free='1'}});}
function echelle(){const HY=[['h1','La machine détecte vraiment le pétrole sous terre.'],['h2','La machine est sincère mais déréglée : ses inventeurs se trompent de bonne foi.'],['h3','Les images sont préparées d’avance : c’est un trucage.']];
  openDoc('L’échelle de la confiance',`<p style="margin:0">Place chaque hypothèse entre 0 (« je n’y crois pas du tout ») et 10 (« cela me semble très fiable »). Tu pourras revenir les déplacer.</p>${HY.map(([k,l])=>`<div class="sl"><label for="s_${k}">${l} <b id="v_${k}">${S.conf[k]}</b>/10</label><input type="range" min="0" max="10" step="1" id="s_${k}" value="${S.conf[k]}"><div class="sc"><span>0</span><span>5</span><span>10</span></div></div>`).join('')}<button class="btn main" id="eOk">Valider mon évaluation</button><p class="line d" id="eFb"></p>`,true);
  HY.forEach(([k])=>$('#s_'+k).oninput=e=>{S.conf[k]=+e.target.value;$('#v_'+k).textContent=S.conf[k]});
  $('#eOk').onclick=()=>{const{h1,h2,h3}=S.conf,ev=proofN(),st=strongN();let t;
    if(st>=1||ev>=3){if(h3>=8&&h1<=2){t='Tes notes suivent les preuves : l’hypothèse du trucage est maintenant très solide. Un degré de certitude se révise à chaque nouvel élément.';if(!S.used.certitude){S.used.certitude=1;gainXP('certitude')}}else t='Tu as réuni des éléments en faveur d’images préparées d’avance. Tes notes ne les reflètent pas encore : que te faudrait-il de plus pour bouger ?'}
    else if(h1===0)t='Zéro ? Prudence : tu n’as encore rien examiné. Une hypothèse très improbable n’est pas exclue d’avance : garde une petite marge, et va vérifier.';
    else if(h1<=3&&h2>h1&&h3>h1){t='Bon usage du rasoir d’Ockham : entre des hypothèses qui expliquent les mêmes « détections », tu examines d’abord les plus simples, sans rien exclure définitivement.';if(!S.used.ockham){S.used.ockham=1;gainXP('ockham')}}
    else if(h1>=6)t='Tu accordes beaucoup de confiance à une boîte qui verrait à travers des kilomètres de roche, sans que personne n’ait pu la tester. Une allégation extraordinaire demande une preuve plus qu’ordinaire : l’as-tu ?';
    else t='Compare tes hypothèses : laquelle demande le moins de suppositions nouvelles pour expliquer les « détections » ? C’est elle qu’il faut examiner en premier.';
    $('#eFb').textContent=t}}

/* ---------- les scènes ---------- */
const ACT={};
async function prologue(){await scene('Le hangar de l’aérodrome',[{d:'Mardi 15 mai 1979. Depuis le choc pétrolier, la France rêve de trouver du pétrole sous ses pieds. Depuis trois ans, la compagnie nationale Pétrolia finance en secret une machine prodigieuse : un « renifleur » qui, embarqué dans un avion, verrait le pétrole à des kilomètres sous terre.'},
  {d:'Le Pr Lucien Hermant, physicien, a des doutes. Il t’envoie vérifier. Il est 17 h 15. À 18 h, les inventeurs feront une démonstration dans la salle d’essais de l’aérodrome, puis Pétrolia signera un nouveau chèque de 200 millions de francs.'},
  {d:`Surveille le cadran en haut à gauche : la zone rouge, c’est le temps qui te reste avant la démonstration. Chaque question, chaque fouille, chaque appel fait avancer l’aiguille. À ${hhmm(S.live-25)}, on sort l’avion du hangar et tu devras rejoindre le bureau de Pétrolia ; à ${hhmm(S.live-8)}, il sera temps de gagner la salle d’essais.`},
  {d:'Ici, au hangar, l’équipe prépare l’avion. Interroge, observe, téléphone (touche T). Ton carnet (touche C) range tout.'}]);after()}
async function versBureau(forced){if(forced)await scene('On sort l’avion',[{n:'Dégagez le hangar, s’il vous plaît ! On sort l’avion pour le vol de demain !',who:'marc'},{d:'Le tracteur de piste s’attelle au train avant. Tu montes l’escalier vers les bureaux de Pétrolia.'}]);
  if(S.over)return;spend(2);await travel(-8,26.6,.15,()=>{S.f.phase='bureau'});
  await scene('Le bureau de Pétrolia',[{d:'Un bureau aux murs lambrissés, au-dessus du hangar. Moquette orange, téléphone à cadran, télex qui crépite. Le directeur général adjoint relit le contrat ; à côté de lui, un homme en costume sombre ne le quitte pas des yeux.'},{d:'Plus loin, la porte « SALLE D’ESSAIS » mène à la démonstration.'}]);after()}
async function confirmSalle(){const L={contrat:'le contrat sur le bureau',classeur:'le classeur métallique',telex:'le télex',lettre:'la lettre encadrée',rapport:'le dossier technique'},rest=Object.keys(L).filter(k=>!S.seen[k]);
  openPanel(null,'Aller à la salle d’essais ?');
  const msg=`Il est ${hhmm(S.clock)}, la démonstration commence à ${hhmm(S.live)}. `+(rest.length?`Attention : il y a peut-être encore des indices dans ce bureau. Tu n’as pas encore examiné ${rest.length>1?rest.slice(0,-1).map(k=>L[k]).join(', ')+' et '+L[rest[rest.length-1]]:L[rest[0]]}.`:'Tu as fait le tour du bureau.')+' Une fois dans la salle d’essais, tu ne pourras plus revenir ici.';
  const i=await talkUI.choose(msg,[{l:'Descendre à la salle d’essais (2 min)'},{l:'Rester encore dans le bureau',cls:'leave'}],true);closePanel();return i===0}
async function versSalle(forced){if(!forced&&!(await confirmSalle())){S.seen.chemin=0;refreshHS&&refreshHS();return}if(forced)await scene('C’est l’heure',[{n:'Messieurs, mesdames, on descend. La démonstration va commencer.',who:'directeur'},{d:'Tout le monde se lève. Tu suis le groupe vers la salle d’essais.'}]);
  if(S.over)return;spend(2);await travel(30.4,6.6,-.75,()=>{S.f.phase='salle'});
  await scene('La salle d’essais',[{d:'Une pièce nue, éclairée au néon. Un muret de parpaings, une sonde de cuivre sur trépied, et un grand téléviseur posé sur une console couverte de cadrans. Le comte de Montferrand accueille ses invités, canne à la main ; son technicien vérifie les branchements.'},{d:S.clock<S.live?`La démonstration commence à ${hhmm(S.live)}. Tu as encore quelques minutes pour regarder et parler aux uns et aux autres. Quand tu es prêt·e, clique sur les fauteuils pour t’asseoir. À ${hhmm(S.live)} pile, la démonstration commencera de toute façon.`:'La démonstration commence.'}]);after()}
ACT.sortie=async()=>{if(ph()!=='hangar')return;return versBureau(false)};
ACT.chemin=async()=>{if(ph()!=='bureau')return;return versSalle(false)};
async function prendrePlace(){if(ph()!=='salle'||S.f.speech||S.over)return;
  if(S.clock<S.live){openPanel(null,'Prendre place ?');
    const i=await talkUI.choose(`Il est ${hhmm(S.clock)}, la démonstration commence à ${hhmm(S.live)}. Une fois assis·e, tu ne pourras plus parler aux invités ni examiner la salle.`,[{l:`M’asseoir et attendre ${hhmm(S.live)}`},{l:'Regarder encore la salle',cls:'leave'}],true);closePanel();
    if(i!==0){S.seen.fauteuils=0;refreshHS();return}}
  await travel(36.6,4.6,0,null);return discours()}
ACT.fauteuils=prendrePlace;
ACT.armoire=async()=>{if(S.f.armOuverte){await scene('L’armoire du technicien',[{d:'Les cassettes sont toujours là, bien rangées.'}]);return after()}
  let open=!!S.f.cleArmoire;
  if(!open){await scene('L’armoire grise',[{d:'Une armoire métallique au fond du hangar. Une étiquette : « E. BELLINI · PRIVÉ ». Elle est fermée à clef.'},
    {ask:'Que fais-tu ?',opts:[
      {l:'Crocheter la serrure',then:[{roll:'cool',why:'Crocheter la serrure de l’armoire',adv:()=>tal('insaisissable'),dis:()=>!!S.f.crochRate,
        full:[{d:'Un tour de poignet, et la serrure cède sans bruit.'},()=>{open=1;S.f.effraction=1}],
        mixed:[{d:'La serrure finit par céder, après deux longues minutes, l’oreille aux aguets.'},()=>{open=1;S.f.effraction=1;spend(2)}],
        fail:[{d:'Rien à faire, la serrure résiste. Dumesnil regarde dans ta direction : tu fais semblant de lire une affiche.'},()=>{S.f.crochRate=1}]}]},
      {l:'Forcer la porte avec un tournevis',then:[{roll:'coriace',why:'Forcer la porte de l’armoire',adv:()=>false,dis:()=>!!S.f.forceRate,
        full:[{d:'Un coup sec, la tôle se tord, la porte s’ouvre.'},()=>{open=1;S.f.effraction=1}],
        mixed:[{d:'La porte cède, mais le tournevis ripe et t’entaille la main.'},()=>{open=1;S.f.effraction=1;losePV()}],
        fail:[{d:'Le tournevis ripe et t’entaille la main. La porte n’a pas bougé.'},()=>{S.f.forceRate=1;losePV()}]}]},
      {l:'Renoncer pour l’instant',cls:'leave'}]},()=>{spend(1)}])}
  else await scene('L’armoire grise',[{d:'Tu glisses la clef de Josiane dans la serrure. Elle tourne sans un bruit.'}]);
  if(!open||S.over){S.seen.armoire=0;return after()}
  spend(1);S.f.armOuverte=1;refreshWorld();
  await scene('Dans l’armoire',[{d:'Un extincteur, des blouses, un fer à souder… et deux étagères de cassettes vidéo, rangées comme dans une bibliothèque.'},{d:'Chaque cassette porte une étiquette écrite à la main : « Lacq 12/03 », « Parentis 14/03 », « Lacq 02/04 »… Chaque date est la veille d’un vol du carnet. Ce sont les images qui « apparaîtront » à l’écran, préparées d’avance.'},{clue:'bandes'},
    ()=>tal('polyglotte')?[{d:'Sur la boîte, une note en italien. Tu la lis sans peine : « Immagini preparate secondo le carte. Non confondere le date ! » Images préparées d’après les cartes. Ne pas confondre les dates !'},{clue:'bandes_it'}]:[{d:'Sur la boîte, une note en italien. Tu reconnais « carte » et « date ». Le reste t’échappe.'}],
    ...(S.f.effraction?[{d:'Tu as ouvert cette armoire sans autorisation. Il faudra présenter cette découverte avec prudence.'}]:[])]);after()};

/* ---------- la démonstration ---------- */
async function discours(){if(S.f.speech||S.over)return;S.f.speech=1;S.clock=Math.max(S.clock,S.live);hud();refreshWorld();turnTo([38.4,1.2,-1.6]);
  await scene('La démonstration',[{d:'Les néons baissent. Le téléviseur s’allume avec un claquement. Le comte lève sa canne.'},{n:'Mesdames, messieurs : derrière ce mur, mon fidèle Enzo vient de placer une règle d’acier de trente centimètres. Regardez l’écran.'},{d:'Un bip-bip régulier. Sur l’écran, une image floue apparaît, se précise… une règle, bien droite. Le directeur applaudit, ému.'},{n:'Prodigieux ! Absolument prodigieux !',who:'directeur'},
    {ask:'Que prouve cette démonstration ?',opts:[
      {l:'Rien : ce sont eux qui ont choisi et placé l’objet, ils savaient quoi montrer.',ok:1,notion:'aveugle',r:'Exactement. Un test où l’inventeur choisit lui-même l’objet ne prouve rien. Il faut un test en aveugle.'},
      {l:'Que la machine voit à travers un mur : on a tous vu la règle à l’écran.',pr:1,r:'On a vu une image de règle. Mais qui a choisi la règle ? Le technicien du comte. Pour prouver quelque chose, il faut un test en aveugle.'},
      {l:'Qu’elle marche de près, mais pas forcément depuis un avion.',r:'Même de près, rien n’est prouvé : ce sont eux qui ont choisi l’objet. Il faut un test en aveugle.'}]},
    {n:'Bien. S’il n’y a pas d’objection, je signe.',who:'directeur'}],'comte');if(!S.over)finale()}
const FINAL=[{p:'Qui est derrière l’escroquerie du renifleur ?',opts:['Le comte et son technicien, avec l’avocat qui encaisse l’argent','Marc Dumesnil, le patron de la compagnie qui loue les avions','Personne : les inventeurs sont sincères, leur machine est seulement déréglée','Le directeur de Pétrolia, qui touche une part en secret'],ok:0},
  {p:'Comment la machine « trouve »-elle du pétrole ?',opts:['Elle affiche des images préparées d’avance, d’après des cartes de gisements connus','Elle capte un vrai signal du sous-sol, mais trop faible pour être fiable','Les pilotes repèrent les puits de pétrole à l’œil et préviennent le technicien','Le directeur invente les résultats après coup pour justifier les dépenses'],ok:0},
  {p:'Pourquoi cette tromperie ?',opts:['Encaisser des centaines de millions, versés sur un compte au Panama','Aider la France à trouver du pétrole après le choc pétrolier de 1973','Faire reconnaître une découverte que les savants refusaient d’étudier','Faire travailler la compagnie aérienne d’un ami du comte'],ok:0}];
const PROOFL={test:'Le test de la règle pliée : l’écran a montré une règle droite',bandes:'Les cassettes étiquetées la veille de chaque vol, dans l’armoire du technicien',bandes_it:'La note en italien : « images préparées d’après les cartes »',josiane_vu:'Le témoignage d’une personne qui voit charger les cassettes avant les vols',capteur:'La boîte n’a aucune ouverture vers l’extérieur de l’avion',banderegle:'La cassette « Règle 30 cm » prête dans la console',enzo_aveu:'Les aveux d’Enzo Bellini, le technicien',scelle_ouvert:'Le scellé de la boîte refondu de nombreuses fois',connus:'Les « découvertes » sont toutes des gisements déjà connus',vols:'Le carnet de vols : toujours les mêmes zones, fixées par le comte',geologue:'La note du géologue en chef, classée sans suite',informateur:'L’argent repart de Panama vers les comptes du comte et de l’avocat',sofimar_rc:'Sofimar Holding, coquille vide dirigée par le comte et l’avocat',brest:'Les forages de Brest n’ont rien trouvé'};
const METH={scientifique:['protocole','« Je propose dix essais en aveugle : un tiers choisit les objets, personne dans la salle ne les connaît, et l’on compte les réussites. »'],
  psychologue:['entretien','« Monsieur le directeur, racontez-nous simplement pourquoi vous avez voulu y croire. Personne ici ne vous le reproche. »'],
  journaliste:['verif','« Je ne vous présente que ce que j’ai vérifié moi-même, pièce par pièce, sans exposer les personnes qui m’ont parlé. »'],
  prestidigitateur:['refaire','« Donnez-moi un magnétoscope et une cassette : je vous fais apparaître sur cet écran n’importe quel objet, sans aucune machine. »']};
$('#bGo').onclick=()=>{if(busy())return;const p=ph();if(p==='hangar')ACT.sortie();else if(p==='bureau')ACT.chemin()};
$('#bFin').onclick=()=>{if(!busy()&&ph()==='salle')prendrePlace()};$('#bBoucler').onclick=()=>{closeCarnet();if(!busy()&&ph()==='salle')prendrePlace()};
async function finale(){if(S.f.inFinal||S.over)return;closeCarnet();S.f.inFinal=1;
  openDoc('Avant la signature','<p style="margin:0">Le directeur décapuchonne son stylo. « Une objection ? » Tous les regards se tournent vers toi. C’est maintenant ou jamais : propose ton propre test.</p>',false);
  const QP=[{l:'« Je place moi-même un objet derrière le mur, je le modifie en secret, et personne d’autre ne sait comment. »',k:'aveugle'},{l:'« Refaites la démonstration avec un autre objet, choisi par vous, pour confirmer. »',k:'leur'},{l:'« Faisons un vol demain au-dessus de Lacq : si la machine retrouve le gisement, je signe. »',k:'vol'},{l:'« J’exige qu’on ouvre la boîte noire, ici et maintenant, devant tout le monde. »',k:'ouvrir'}];
  const qk=QP[await docUI.choose('Quel test proposes-tu ?',QP)].k;let qOk=false;
  if(qk==='aveugle'){if(S.f.alerte&&!has('banderegle')&&!has('bandes')){await docUI.say('Le comte échange un regard avec son avocat. « Navré : la machine est très sensible aux ondes négatives des sceptiques. Ce soir, ce ne serait pas probant. » Le directeur hésite. Ton enquête a donné l’alerte : ils refusent le test. Un refus n’est pas une preuve… mais c’est un aveu de faiblesse.','d','bad');if(!S.used.adhocF){S.used.adhocF=1;gainXP('adhoc')}}
    else{qOk=true;await docUI.say(`Le directeur accepte. Tu passes derrière le muret avec ${S.f.regle?'la règle d’acier que tu as repérée sur l’établi':'la règle d’acier de l’établi'}. Personne ne te voit. Tu la plies en deux, à angle droit, et tu la reposes sur la table.`,'d','good');
      await docUI.say('Bip-bip. L’image se forme à l’écran : une règle de trente centimètres… parfaitement droite. Tu reviens avec la règle pliée et tu la poses sur la console. Un silence de mort. Le comte devient livide. Enzo regarde ses chaussures.','d','good');
      addClue('test');gainXP('aveugle');if(job('scientifique')&&!S.used.protocole){S.used.protocole=1;gainXP('protocole')}}}
  if(qk==='leur')await docUI.say('Enzo disparaît derrière le mur et revient. À l’écran : un marteau. Applaudissements. Bien sûr : ils savaient quel objet montrer. Tu viens de leur offrir une deuxième démonstration sans valeur.','d','bad');
  if(qk==='vol'){await docUI.say('« Excellente idée ! » sourit le comte. Lacq est connu depuis 1951 : la machine le « retrouvera » sans peine. Tester sur ce que tout le monde sait déjà, c’est le biais de confirmation.','d','bad')}
  if(qk==='ouvrir'){await docUI.say('« Secret défense ! » tonne Maître Vasseur. « Vous voulez que j’appelle la gendarmerie ? » Le directeur te demande de te calmer. Exiger de force fait de toi l’agresseur : effet boomerang, la salle se range derrière le comte.','d','bad');losePR()}
  if(S.over)return;$('#docX').hidden=true;$('#docX').dataset.free='';
  const pr=[...STRONG,...PROOF.filter(p=>!STRONG.includes(p))].filter(k=>PROOFL[k]&&has(k)).slice(0,4),po=pr.map(k=>({l:PROOFL[k],k})).concat([{l:'Je n’ai pas de preuve matérielle, seulement des présomptions.',k:''}]);
  const pk=po[await docUI.choose('Maître Vasseur se lève : « Une règle mal posée, une image floue ! Sur quoi d’autre vous appuyez-vous, exactement ? »',po)].k;
  let nk=-1;if(has('josiane_vu')){const NO=[{l:'« Je protège mes sources : je ne donnerai aucun nom. »'},{l:'« Josiane, la mécanicienne, a tout vu, avant chaque vol. »'},{l:'« Quelqu’un qui travaille sur les moteurs de l’avion. »'}];
    nk=await docUI.choose('« Qui vous a raconté ces histoires de cassettes ? Un nom ! » exige l’avocat.',NO);
    if(nk===0){if(!S.used.protF){S.used.protF=1;gainXP('protection')}await docUI.say('Tu tiens bon. Au fond de la salle, Josiane baisse les yeux, soulagée.','d','good')}
    else await docUI.say(nk===1?'Toutes les têtes se tournent vers Josiane. Dumesnil la fusille du regard. Tu avais promis.':'« Il n’y a qu’une mécanicienne sur ce terrain ! » ricane Dumesnil. Toutes les têtes se tournent vers Josiane. Ce détail suffisait à la reconnaître.','d','bad')}
  const M=METH[S.job],mo=[{l:M[1],ok:1},{l:'« Signez, et je préviens la presse ce soir même ! »'},{l:'« Croyez-moi sur parole : j’ai l’habitude de ce genre d’affaires. »'}];
  const mk2=await docUI.choose('Comment t’y prends-tu pour convaincre le directeur, selon ta méthode ?',mo);
  if(mk2===0&&!S.used[M[0]+'F']){S.used[M[0]+'F']=1;gainXP(M[0])}else if(mk2===1)await docUI.say('Menacé, le directeur se braque : « Vous n’allez pas me dicter ma conduite ! » Les faits auraient mieux parlé que les menaces.','d','bad');
  const res=[];for(const q of FINAL){const k=await docUI.choose(q.p,q.opts.map(l=>({l})));if(q===FINAL[0])S.f.quiK=k;res.push(k===q.ok)}
  const HL=[{l:'« Le détecteur ne détecte rien : les images étaient préparées d’avance. Je recommande l’arrêt immédiat des paiements. »'},{l:'« Une bande d’escrocs a pillé l’État : qu’on les jette tous en prison, ministres compris ! »'},{l:'« Les résultats sont décevants ce soir, mais la piste mérite peut-être d’être poursuivie. »'}];
  const hk=await docUI.choose('Le Pr Hermant te demande la phrase de conclusion de ton rapport au ministre.',HL);
  if(hk===0)gainXP('verif');ending(res.every(Boolean)?(strongN()&&srcN()?'win':'fragile'):'wrong',{res,proof:pk,headline:hk,nadia:nk,q:qk,qOk,meth:mk2})}

/* ---------- endings ---------- */
const TRUTH='Le « renifleur » ne détectait rien. Chaque soir, le comte de Montferrand choisissait la zone du vol du lendemain, toujours au-dessus de gisements déjà connus, et son technicien, Enzo Bellini, ancien réparateur de télévisions, enregistrait sur cassette l’image qui « apparaîtrait » à l’écran, d’après les cartes. La fausse détection d’uranium à Brest a fait classer le projet secret défense : plus personne n’avait le droit de vérifier. Pendant trois ans, plus de 600 millions de francs ont été versés à Sofimar Holding, au Panama, une coquille vide dirigée par le comte et son avocat, Maître Vasseur.';
function ending(kind,o={}){S.over=true;$('#talk').hidden=true;$('#doc').hidden=true;$('#dice').hidden=true;$('#carnet').hidden=true;const L=lvl(S.xp);let t,h;
  const notions=S.notions.length?`<h3>Notions repérées (${S.notions.length})</h3><p style="margin:0">${S.notions.map(n=>esc(NOTIONS[n].t)).join(' · ')}</p>`:'';
  const classe='<h3>Pour aller plus loin en classe</h3><p style="margin:0">Rechercher la vraie affaire des « avions renifleurs » (1975-1979) et la comparer au jeu : qu’est-ce qui est inventé, qu’est-ce qui est vrai ? Raconter l’histoire des « rayons N » (1903). Imaginer un protocole en aveugle pour tester une baguette de sourcier. Débattre : pourquoi des gens très diplômés et très puissants se sont-ils laissé tromper si longtemps ?</p>';
  const nad=o.nadia===0?' Josiane reste dans l’ombre, comme promis, et garde sa place.':o.nadia>0?' Hélas, Josiane a été reconnue : Dumesnil la licencie la semaine suivante. Un témoin trahi ne parlera plus jamais.':'';
  const fragile=kind==='fragile';if(fragile)kind='win';
  if(kind==='win'){t=fragile?'Victoire fragile':'Supercherie démasquée';
    const pv=o.proof&&STRONG.includes(o.proof)?'Preuve à l’appui, le directeur repose son stylo. L’avenant n’est pas signé. Enzo confirme tout le soir même.':o.proof?'Ton indice trouble le directeur, mais l’avocat nie en bloc. L’avenant est repoussé ; une semaine plus tard, un test en aveugle confirme la supercherie.':'Sans preuve matérielle, l’avocat nie. Mais ton raisonnement a semé le doute : l’avenant est repoussé, et un test en aveugle confirme la supercherie une semaine plus tard.';
    const hl=o.headline===0?'Ton rapport, sobre et factuel, convainc le ministre : les paiements sont arrêtés.':o.headline===1?'Hélas, la phrase que tu as choisie pour ton rapport passe pour une attaque politique : le ministre le range dans un tiroir, et l’affaire est étouffée pendant des années.':'Hélas, la phrase que tu as choisie laisse planer le doute : « la piste mérite d’être poursuivie », et Pétrolia hésite encore plusieurs mois avant d’arrêter les frais.';
    const fr=fragile?`<p><b>Tes trois réponses sont justes, mais ta démonstration reste fragile.</b> ${!strongN()?'Il te manquait une preuve solide (le test de la règle pliée, les cassettes, la boîte sans ouverture, le témoignage de Josiane ou les aveux d’Enzo) : face à toi, l’avocat a pu tout nier. ':''}${!srcN()?'Tu n’as analysé aucune source de ton carnet : sans examiner d’où vient l’information, une bonne intuition ne se distingue pas d’un coup de chance. ':''}La prochaine fois, appuie tes réponses sur ces éléments.</p>`:'';
    h=`<span class="stamp endstamp">${fragile?'CLASSÉ · VICTOIRE FRAGILE':'CLASSÉ · EXPLICATION RATIONNELLE'}</span>${fr}<p>${TRUTH}</p><p>${pv} ${hl}${nad}</p><h3>Bilan de ${esc(S.name||'ton enquêteur')}</h3><p style="margin:0">${S.xp} point${S.xp>1?'s':''} d’expérience · niveau ${L.l} atteint${L.l>=2?' : un deuxième talent et +1 en Coriace ou en Cool pour ta prochaine enquête.':L.l===1?' : tu peux choisir un deuxième talent pour ta prochaine enquête.':'. Il faut 5 points pour passer au niveau 1.'} · ${S.pr}/${prMax()} Points de Raison · ${S.pv}/${pvMax()} Points de Vie</p>${notions}${classe}`}
  else{t=kind==='raison'?'Tu quittes l’enquête':kind==='ko'?'K.O. !':'L’avenant est signé';
    const why=kind==='raison'?'Tu n’as plus de Points de Raison : tu ne sais plus que croire, et tu repars persuadé·e que la France tient là l’invention du siècle.':kind==='ko'?'Tu n’as plus de Points de Vie : Josiane t’assoit sur une caisse avec un café brûlant, et ton enquête s’arrête là.':`Tes explications ne tiennent pas (${o.res.filter(Boolean).length}/3 bonnes réponses). Le directeur te remercie poliment et signe l’avenant.${S.f.quiK===1?' Accuser Dumesnil a fait sourire tout le monde : il n’a jamais eu accès à la boîte. Il profite de l’affaire, il ne l’a pas montée.':''}`;
    h=`<span class="stamp endstamp">ÉCHEC</span><p>${why}</p><p>Les 200 millions partent pour le Panama dès le lendemain.${nad}</p><p>Comme le prévoient les règles, ton organisation dépêche une deuxième équipe pour vérifier. Voici ce qu’elle a découvert :</p><p>${TRUTH}</p><p>Les points d’expérience non utilisés sont perdus.</p>${notions}${classe}`}
  if(kind==='win')h+='<div class="realvid" style="text-align:left;margin:20px 0 4px;padding:14px 16px;border:2px dashed rgba(0,0,0,.35);border-radius:6px;background:rgba(255,255,255,.35)"><h3 style="margin:0 0 6px">Et dans la vraie vie ?</h3><p style="margin:0 0 10px">Le comte, Pétrolia et l’aérodrome sont inventés, mais l’affaire est vraie. De 1975 à 1979, la compagnie pétrolière publique Elf Aquitaine a versé près d’un milliard de francs à deux inventeurs, Aldo Bonassoli et Alain de Villegas, pour des « avions renifleurs ». En mai 1979, le physicien Jules Horowitz plie une règle en cachette derrière un mur : l’écran la montre droite. Le scandale n’éclate qu’en décembre 1983, révélé par <i>Le Canard enchaîné</i>. Ce reportage d’époque ne fait pas partie du jeu : il vient des archives de la télévision française.</p><a href="https://www.ina.fr/ina-eclaire-actu/video/cab8400205001/la-technique-du-renifleur" target="_blank" rel="noopener" style="display:block;position:relative;width:100%;aspect-ratio:16/9;border-radius:4px;overflow:hidden;background:#000 url(https://cdn-hub.ina.fr/notice/450x450/0a1/CAB8400205001.jpeg) center/cover;text-decoration:none"><span style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);padding:10px 18px;border-radius:30px;background:rgba(0,0,0,.75);color:#fff;font:600 16px system-ui,sans-serif;white-space:nowrap">▶ Regarder sur le site de l’INA</span></a><p style="margin:8px 0 0;font-size:14px"><b>Source :</b> « La technique du renifleur », reportage télévisé du 4 janvier 1984 (3 min 14), archives de l’INA. <a href="https://www.ina.fr/ina-eclaire-actu/video/cab8400205001/la-technique-du-renifleur" target="_blank" rel="noopener" style="color:#7a2e12;font-weight:600">Ouvrir sur ina.fr</a></p><p style="margin:6px 0 0;font-size:14px;font-style:italic">Réflexe d’enquêteur : qui a produit ce reportage, quand, et que savait-on à cette date ?</p></div>';$('#endT').textContent=t;$('#endBody').innerHTML=h;$('#end').hidden=false;$('#bAgain').focus({preventScroll:true});$('#end').scrollTop=0;const ep=$('#end .paper');if(ep)ep.scrollTop=0;sfx(kind==='win'?'xp':'bad')}
$('#bAgain').onclick=()=>{S=fresh();$('#end').hidden=true;P.x=2.5;P.z=10.2;P.yaw=.5;P.pitch=0;lastZone='';refreshWorld();hud();introReset();$('#intro').hidden=false};
