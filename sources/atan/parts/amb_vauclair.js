const AMBZ={
  hall:{pad:[130.8,196,261.6],padG:.035,wind:.18,clock:1,ev:['creak','knock'],gap:[10,22],sc:[261.6,329.6,392,440,523.3],melG:.032,mel:[8,16]},
  couloir:{pad:[110,164.8,207.7],padG:.04,wind:.08,ev:['creak','pipe','knock'],gap:[7,16],sc:[220,261.6,329.6,392,415.3],melG:.035,mel:[9,18]},
  salle:{pad:[103.8,155.6,207.7],padG:.045,wind:.25,ev:['chime','whistle','creak','chime'],gap:[5,11],sc:[311.1,349.2,392,440,493.9,554.4,622.3],melG:.03,mel:[5,10]},
  bureau:{pad:[146.8,220,293.7],padG:.035,hum:.03,clock:.5,ev:['creak'],gap:[14,26],sc:[293.7,349.2,392,440,523.3,587.3],melG:.035,mel:[6,12]}};
AMBZ._=AMBZ.hall;
function ambX(){return{on:false,tension:0}}
