Object.assign(AEV,{
  glass(){const f=2600+RND()*1400;tone(f,.5,.025,{a:.002,echo:.15});tone(f*1.5,.35,.012,{a:.002,at:.01})},
  murmur(){for(let i=0;i<5;i++)burst(380+RND()*500,4,.25+RND()*.3,.025,{at:i*.18+RND()*.1,brown:1})},
  laugh(){for(let i=0;i<4;i++)tone(260+RND()*60,.12,.02,{type:'triangle',at:i*.15,a:.02})},
  lap(){burst(500+RND()*300,1.2,.7,.06,{brown:1,a:.25});burst(900,2,.4,.02,{at:.5,a:.1})},
  duck(){const f=520+RND()*80;for(let i=0;i<3;i++)tone(f,.12,.025,{type:'sawtooth',at:i*.18,to:f*.8,a:.01})},
  curlew(){const f=1500+RND()*200;tone(f,.9,.018,{a:.2,to:f*1.35,echo:.5});tone(f*1.3,.7,.014,{a:.15,at:1,to:f*1.1,echo:.5})},
  chairs(){tone(140+RND()*60,.2,.03,{type:'triangle',to:90,a:.01});burst(1800,2,.08,.02,{at:.05})},
  mic(){tone(2200+RND()*300,1.2,.008,{a:.4,echo:.2})}});
const AMBZ={
  bar:{pad:[146.8,220,277.2],padG:.03,fire:.6,clock:.5,ev:['glass','murmur','laugh','glass','murmur'],gap:[3,8],sc:[293.7,329.6,370,440,493.9,587.3],melG:.03,mel:[7,14]},
  berge:{pad:[98,146.8,196],padG:.035,wind:.45,ev:['lap','lap','duck','curlew','bell','owl'],gap:[3,8],sc:[392,440,523.3,587.3,659.3,784],melG:.026,mel:[8,16]},
  salle:{pad:[130.8,164.8,196],padG:.03,ev:['murmur','chairs','murmur','mic','laugh'],gap:[2.5,6],sc:[261.6,293.7,329.6,392,440,523.3],melG:.025,mel:[9,18]}};
AMBZ._=AMBZ.bar;
function ambX(){const left=S.live&&!S.over&&!S.f.speech?S.live-S.clock:99;return{on:false,tension:left<=8?Math.min(1,(8-left)/7):0}}
