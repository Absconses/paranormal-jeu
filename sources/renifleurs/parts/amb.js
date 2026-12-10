let AC=null,master=null,muted=false,amb=null;
function audioInit(){if(AC)return;try{AC=new(window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=.55;master.connect(AC.destination);
  const len=AC.sampleRate*3,buf=AC.createBuffer(1,len,AC.sampleRate),d=buf.getChannelData(0);let last=0;for(let i=0;i<len;i++){const w=Math.random()*2-1;last=(last+.02*w)/1.02;d[i]=last*3.5}
  const wb=AC.createBuffer(1,len,AC.sampleRate),wd=wb.getChannelData(0);for(let i=0;i<len;i++)wd[i]=Math.random()*2-1;AC.nb=buf;AC.wb=wb;
  const dl=AC.createDelay(2),fb=AC.createGain(),wet=AC.createGain(),dlp=AC.createBiquadFilter();dl.delayTime.value=.47;fb.gain.value=.42;wet.gain.value=.55;dlp.type='lowpass';dlp.frequency.value=1800;dl.connect(dlp);dlp.connect(fb);fb.connect(dl);dlp.connect(wet);wet.connect(master);
  const padG=AC.createGain(),padF=AC.createBiquadFilter();padG.gain.value=0;padF.type='lowpass';padF.frequency.value=520;padF.connect(padG);padG.connect(master);
  const pads=[0,1,2,3].map(i=>{const o=AC.createOscillator();o.type=i===3?'sine':'triangle';o.frequency.value=110;o.connect(padF);o.start();return o});
  const ws=AC.createBufferSource(),wf=AC.createBiquadFilter(),wG=AC.createGain();ws.buffer=buf;ws.loop=true;wf.type='bandpass';wf.Q.value=2.2;wf.frequency.value=300;wG.gain.value=0;ws.connect(wf);wf.connect(wG);wG.connect(master);ws.start();
  const ho=AC.createOscillator(),hf=AC.createBiquadFilter(),hG=AC.createGain();ho.type='sawtooth';ho.frequency.value=50;hf.type='lowpass';hf.frequency.value=190;hG.gain.value=0;ho.connect(hf);hf.connect(hG);hG.connect(master);ho.start();
  amb={dl,padG,pads,wf,wG,hG,z:null,gust:0,gustT:.3,gustN:2,ev:5,mel:4,tk:1,tkN:0,fire:1,beat:0,note:2,ph:Math.random()*9}}catch(e){AC=null;amb=null}}
function audioZone(){}
function tone(f,dur,g,o={}){const t=AC.currentTime+(o.at||0),os=AC.createOscillator(),gn=AC.createGain();os.type=o.type||'sine';os.frequency.setValueAtTime(f,t);if(o.to)os.frequency.exponentialRampToValueAtTime(o.to,t+dur);
  gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(g,t+(o.a||.02));gn.gain.exponentialRampToValueAtTime(.0001,t+dur);os.connect(gn);gn.connect(master);if(o.echo){const s=AC.createGain();s.gain.value=o.echo;gn.connect(s);s.connect(amb.dl)}os.start(t);os.stop(t+dur+.05)}
function burst(f,q,dur,g,o={}){const t=AC.currentTime+(o.at||0),s=AC.createBufferSource(),fl=AC.createBiquadFilter(),gn=AC.createGain();s.buffer=o.brown?AC.nb:AC.wb;fl.type=o.lp?'lowpass':'bandpass';fl.frequency.value=f;fl.Q.value=q;
  gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(g,t+(o.a||.004));gn.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(fl);fl.connect(gn);gn.connect(master);s.start(t,Math.random()*2,dur+.05)}
const RND=Math.random;const AEV={
  creak(){const r=RND();tone(180+r*80,.45,.02,{type:'triangle',to:260+r*120,a:.12});tone(95,.16,.05,{to:55,at:.42})},
  knock(){tone(120,.12,.06,{to:60,echo:.2});tone(110,.12,.045,{to:55,at:.24,echo:.2})},
  pipe(){tone(220,1.1,.02,{type:'triangle',a:.35,to:204,echo:.5})},
  drip(){const f=900+RND()*900;tone(f,.16,.05,{to:f*.55,echo:.7})},
  owl(){const f=380+RND()*40;tone(f,.45,.035,{a:.08,to:f*.93,echo:.3});tone(f,.25,.03,{a:.05,at:.75,echo:.3});tone(f,.6,.035,{a:.08,at:1.05,to:f*.9,echo:.3})},
  bell(){[1,2,2.4,3,4.16,5.4].forEach((m,i)=>tone(196*m,5-i*.6,.022/Math.pow(i+1,.6),{a:.005,echo:.25}))},
  thunder(){burst(110,.7,4,.55,{brown:1,lp:1,a:.7})},
  spark(){const n=3+RND()*4|0;for(let i=0;i<n;i++)burst(3500+RND()*2500,3,.04,.05,{at:i*.05+RND()*.03})},
  whistle(){const f=600+RND()*300;tone(f,2.4,.012,{a:1,to:f*1.25,echo:.4})},
  chime(){const sc=[1318.5,1568,1760,2093,2349.3],n=2+RND()*2|0;for(let i=0;i<n;i++)tone(sc[RND()*5|0],2.4,.018,{a:.01,at:i*.35,echo:.8})}};
function ambTick(dt){if(!AC||!amb)return;const a=amb,z=AMBZ[zone]||AMBZ._,x=ambX(),t=AC.currentTime;a.ph+=dt;
  if(z!==a.z){a.z=z;z.pad.forEach((f,i)=>a.pads[i].frequency.setTargetAtTime(f,t,1.2));a.pads[3].frequency.setTargetAtTime(z.pad[0]*1.004,t,1.2);a.ev=Math.min(a.ev,2+RND()*3);a.mel=Math.min(a.mel,1.5+RND()*2)}
  a.padG.gain.setTargetAtTime(z.padG*(.7+.3*Math.sin(a.ph*.21)),t,.8);
  a.gustN-=dt;if(a.gustN<=0){a.gustT=Math.pow(RND(),1.5);a.gustN=2+RND()*5}a.gust+=(a.gustT-a.gust)*Math.min(1,dt*.5);
  a.wG.gain.setTargetAtTime((z.wind||0)*(.06+a.gust*a.gust),t,.3);a.wf.frequency.setTargetAtTime(220+a.gust*420,t,.3);
  a.hG.gain.setTargetAtTime((z.hum||0)*(x.on?1.8:1)*(.85+.15*Math.sin(a.ph*2.3)),t,.4);
  if(z.clock){a.tk-=dt;if(a.tk<=0){a.tk=1;a.tkN^=1;tone(a.tkN?1900:1500,.035,z.clock*.028,{type:'square',a:.002})}}
  if(z.fire){a.fire-=dt;if(a.fire<=0){burst(1200+RND()*2500,1.5,.03+RND()*.05,z.fire*(.03+RND()*.06));a.fire=.05+RND()*RND()*1.1}}
  a.ev-=dt;if(a.ev<=0){const l=z.ev.filter(k=>k!=='spark'||x.on);if(l.length)AEV[l[RND()*l.length|0]]();a.ev=z.gap[0]+RND()*(z.gap[1]-z.gap[0])}
  a.mel-=dt;if(a.mel<=0){const sc=z.sc,st=()=>{a.note=Math.max(0,Math.min(sc.length-1,a.note+(RND()*5|0)-2));return sc[a.note]};tone(st(),3.2,z.melG,{a:.06,echo:.6});if(RND()<.4)tone(st(),3,z.melG*.8,{a:.06,at:.55+RND()*.5,echo:.6});
    a.mel=(z.mel[0]+RND()*(z.mel[1]-z.mel[0]))*(1-.5*x.tension)}
  if(x.tension>0){a.beat-=dt;if(a.beat<=0){const g=.09+.13*x.tension;tone(95,.17,g,{to:48});tone(88,.15,g*.7,{to:45,at:.17});a.beat=1.15-.6*x.tension}}}
