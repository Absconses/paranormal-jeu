Object.assign(AEV,{
  clank(){const f=320+RND()*240;tone(f,.6,.03,{type:'triangle',a:.002,echo:.45});tone(f*2.7,.35,.012,{a:.002,at:.005,echo:.45})},
  wrench(){for(let i=0;i<3;i++)tone(1800+RND()*600,.05,.02,{type:'square',at:i*.09,a:.002})},
  engine(){burst(90+RND()*40,3.5,2.6,.05,{brown:1,a:.8});tone(70+RND()*10,2.4,.025,{type:'sawtooth',a:.8,to:60})},
  radio(){for(let i=0;i<4;i++)burst(1400+RND()*600,8,.12,.015,{at:i*.16})},
  teletype(){for(let i=0;i<10;i++)tone(900+RND()*400,.03,.018,{type:'square',at:i*.075,a:.002})},
  phone(){for(let i=0;i<2;i++)tone(440,.35,.02,{type:'triangle',at:i*.45,a:.01});tone(480,.35,.015,{type:'triangle',at:.02,a:.01})},
  typewriter(){for(let i=0;i<6;i++)burst(2200+RND()*800,6,.03,.025,{at:i*.11+RND()*.03});tone(1900,.25,.012,{at:.75,a:.002})},
  buzz(){tone(100,1.2,.01,{type:'sawtooth',a:.2});tone(200,1.2,.006,{type:'sawtooth',a:.2})},
  bip(){for(let i=0;i<3;i++)tone(1250,.09,.02,{at:i*.4,a:.004})},
  chairs(){tone(140+RND()*60,.2,.03,{type:'triangle',to:90,a:.01});burst(1800,2,.08,.02,{at:.05})}});
const AMBZ={
  hangar:{pad:[110,164.8,196],padG:.028,wind:.25,ev:['clank','wrench','radio','engine','clank','wrench'],gap:[3,8],sc:[220,246.9,293.7,329.6,392,440],melG:.024,mel:[9,18]},
  bureau:{pad:[130.8,164.8,220],padG:.026,clock:.5,ev:['teletype','typewriter','phone','teletype','typewriter'],gap:[3,9],sc:[261.6,293.7,349.2,392,440,523.3],melG:.022,mel:[10,20]},
  salle:{pad:[123.5,155.6,185],padG:.03,ev:['buzz','bip','chairs','buzz','bip'],gap:[3,7],sc:[246.9,277.2,329.6,370,415.3,493.9],melG:.024,mel:[9,18]}};
AMBZ._=AMBZ.hangar;
function ambX(){const left=S.live&&!S.over&&!S.f.speech?S.live-S.clock:99;return{on:false,tension:left<=8?Math.min(1,(8-left)/7):0}}
