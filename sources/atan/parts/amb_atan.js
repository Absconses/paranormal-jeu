const AMBZ={
  rue:{pad:[110,164.8,220],padG:.035,wind:.55,ev:['owl','bell','thunder','owl'],gap:[8,18],sc:[440,523.3,587.3,659.3,784,880],melG:.03,mel:[9,18]},
  jardin:{pad:[98,146.8,220],padG:.035,wind:.4,ev:['owl','creak','owl','bell'],gap:[9,18],sc:[392,440,523.3,587.3,659.3,784],melG:.03,mel:[8,16]},
  hall:{pad:[130.8,155.6,196],padG:.04,wind:.05,clock:1,ev:['creak','knock','pipe'],gap:[10,22],sc:[261.6,311.1,349.2,392,466.2,523.3],melG:.035,mel:[7,14]},
  bureau:{pad:[146.8,220,293.7],padG:.035,fire:1,clock:.5,ev:['creak'],gap:[14,26],sc:[293.7,349.2,392,440,523.3,587.3],melG:.035,mel:[6,12]},
  labo:{pad:[98,146.8,207.7],padG:.04,hum:.05,ev:['spark','spark','pipe','creak'],gap:[4,10],sc:[311.1,349.2,392,440,493.9,554.4,622.3],melG:.03,mel:[5,10]},
  combles:{pad:[123.5,185,246.9],padG:.03,wind:.7,ev:['creak','whistle','knock'],gap:[6,14],sc:[493.9,587.3,659.3,740,880],melG:.022,mel:[12,22]},
  cave:{pad:[82.4,123.5,164.8],padG:.045,ev:['drip','drip','drip','pipe'],gap:[1.5,5],sc:[164.8,196,220,246.9,293.7],melG:.04,mel:[10,20]}};
AMBZ._=AMBZ.hall;
function ambX(){const left=S.live&&S.f.phase==='course'&&!S.over?S.live-S.clock:99;return{on:!!S.f.on,tension:left<=8?Math.min(1,(8-left)/7):0}}
