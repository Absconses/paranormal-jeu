import re, sys, os
D = os.path.dirname(os.path.abspath(__file__))
src = open(D + '/src_demo.html', encoding='utf-8').read().split('\n')
part = lambda n: open(D + '/parts/' + n, encoding='utf-8').read()

def find(prefix, start=0):
    for i in range(start, len(src)):
        if src[i].startswith(prefix):
            return i
    raise SystemExit('marker not found: ' + prefix)

def seg(a, b, inclusive=False):
    i = find(a); j = find(b, i + 1)
    return '\n'.join(src[i:j + (1 if inclusive else 0)])

def sub(s, old, new, count=1):
    if s.count(old) < 1:
        raise SystemExit('patch target missing: ' + old[:70])
    return s.replace(old, new) if count == 0 else s.replace(old, new, count)

# ---- head / css
iStyleEnd = find('</style>')
head = '\n'.join(src[1:iStyleEnd])
head = '<title>Machine du Pr. Atan</title>\n' + head + '\n' + part('extra.css') + '</style>\n'

# ---- script pieces from the demo engine
pre = seg('{', '/* ---------- canvas painting helpers')
pre = pre[pre.index('{'):]
helpers = seg('/* ---------- canvas painting helpers', '/* ---------- characters')
chars2d = seg('function drawPerson', 'function ghostCanvas')
chars2d = sub(chars2d, "  x.fillStyle=ol;E(cx-.022,.118,.0065,.009);x.fill();",
  "  if(p.hair==='short'){B();x.moveTo(cx-.063,.118);x.quadraticCurveTo(cx-.071,.034,cx,.034);x.quadraticCurveTo(cx+.071,.034,cx+.063,.118);x.quadraticCurveTo(cx+.052,.076,cx+.012,.072);x.quadraticCurveTo(cx-.04,.07,cx-.063,.118);x.fill();x.stroke()}\n"
  "  if(p.hair==='bald'){for(const s of[-1,1]){E(cx+s*.058,.108,.011,.024);x.fill()}}\n"
  "  x.fillStyle=ol;E(cx-.022,.118,.0065,.009);x.fill();")
chars2d = sub(chars2d, "E(cx-.144,.565,.022,.024);F(p.skin)", "E(cx-.144,.565,.022,.024);F(p.gloves||p.skin)")
chars2d = sub(chars2d, "E(cx+.144,.565,.022,.024);F(p.skin)", "E(cx+.144,.565,.022,.024);F(p.gloves||p.skin)")
renderer = seg('/* ---------- renderer', '/* ---------- collision world')
collision = """/* ---------- collision world ---------- */
const PR=.27,WALK=[],OBST=[],BLOCK=[];
function walk(x0,x1,z0,z1,px=PR,pz=PR){WALK.push([x0+px,x1-px,z0+pz,z1-pz])}
function obst(x0,x1,z0,z1){OBST.push([Math.min(x0,x1)-PR,Math.max(x0,x1)+PR,Math.min(z0,z1)-PR,Math.max(z0,z1)+PR])}
function canStand(x,z,loose){let ok=false;for(const r of WALK)if(x>=r[0]&&x<=r[1]&&z>=r[2]&&z<=r[3]){ok=true;break}if(!ok)return false;if(loose)return true;
  for(const o of OBST)if(x>o[0]&&x<o[1]&&z>o[2]&&z<o[3])return false;
  for(const b of BLOCK){const r=b.r;if(x>r[0]-PR&&x<r[1]+PR&&z>r[2]-PR&&z<r[3]+PR&&b.on())return false}return true}
const ZONES={bureau:[-11,-3,-4,4],labo:[3,15,-8,6],hall:[-3,3,-4,6],combles:[30,42,-8,6],cave:[-40,-32,-4,4],jardin:[-12,15,6,16],rue:[-12,15,16,24]};
const ZNAME={rue:'Route du manoir',jardin:'Jardin du manoir',hall:'Hall du manoir',bureau:'Bureau du professeur',labo:'Laboratoire · ancienne chapelle',combles:'Combles',cave:'Cave'};
function zoneOf(x,z){for(const k in ZONES){const r=ZONES[k];if(x>=r[0]&&x<=r[1]&&z>=r[2]&&z<=r[3])return k}return 'hall'}
"""
walls = seg('/* ---------- walls with openings', '/* ---------- 3D characters')
chars3d = seg('/* ---------- 3D characters', '/* ---------- build')
chars3d = sub(chars3d, "add(SP(.047),sk,s*.275,.86,0)", "add(SP(.047),p.gloves?C(p.gloves):sk,s*.275,.86,0)")
chars3d = sub(chars3d, "  if(p.glasses){const gm=",
  "  if(p.hair==='short'){const cap=add(new THREE.SphereGeometry(.126,24,12,0,TAU,0,PI*.5),hc,0,.012,-.008,hd);cap.rotation.x=-.3;cap.scale.set(1,1.08,1.05)}\n"
  "  if(p.hair==='bald'){for(const s of[-1,1]){const t=add(SP(.03,8,6),hc,s*.104,-.002,-.03,hd);t.scale.set(.5,1,1.4)}}\n"
  "  if(p.glasses){const gm=")
props = seg('function bankerLamp', 'function globeCanvas')

inputs = seg('const keys={}', 'function turnTo')
inputs = sub(inputs, "if(e.code==='KeyC')openCarnet();", "if(e.code==='KeyC')openCarnet();if(e.code==='KeyT')phone();")
audio = seg('let AC=null', '/* ---------- loop')
audio = part('amb.js') + part('amb_atan.js') + audio[audio.index('function sfx('):]
audio = sub(audio, "  if(k==='whisper'){", "  if(k==='tick'){for(let i=0;i<2;i++){const o=AC.createOscillator(),g=AC.createGain(),tt=t+i*.13;o.type='square';o.frequency.setValueAtTime(i?1500:1900,tt);g.gain.setValueAtTime(0,tt);g.gain.linearRampToValueAtTime(.07,tt+.004);g.gain.exponentialRampToValueAtTime(.0001,tt+.05);o.connect(g).connect(master);o.start(tt);o.stop(tt+.07)}}\n  if(k==='whisper'){")
post = seg('let pfN=0', 'function frame(')
post = sub(post, "post={mO,size()", "post={mO,E,size()")

world = part('world.js')
world = sub(world, "dust,labLights=[];", "dust,labLights=[],BUR;")
world = sub(world, "H('retourA','act','Redescendre dans le hall',[40.9,1.3,5.94]", "H('retourA','act','Redescendre dans le hall',[31.1,1.3,5.94]")
world = sub(world, "H('retourC','act','Remonter dans le hall',[-38.9,1.3,3.94]", "H('retourC','act','Remonter dans le hall',[-33.1,1.3,3.94]")
world = sub(world, "on:()=>ph()!=='labo'&&ph()!=='course'}", "on:()=>ph()!=='course'}")
world = sub(world, "CH.igor.rotation.x=0;", "")
data = part('data.js')
data = sub(data, "const madame=()=>'vous';", "")
logic = part('logic.js')
logic = sub(logic, "let atanN=0;\n", "")
logic = sub(logic, "await travel(6.5,14.4,0,", "await travel(9.3,14.7,0,")
logic = sub(logic, '<h3 ${H3} style="margin-top:0">', '<h3 ${H3}>')
# the demo engine owns the name `scene` (THREE.Scene)
logic = re.sub(r'\bscene\(', 'play(', logic)
data = re.sub(r'\bscene\(', 'play(', data)
data = sub(data, "()=>{atanTick()}", "()=>atanTick()", 0)

tail = part('tail.js')
tail = sub(tail, '/*@INPUT@*/', inputs)
tail = sub(tail, '/*@AUDIO@*/', audio)
tail = sub(tail, '/*@POST@*/', post)

script = '\n'.join([pre, helpers, '/* ---------- characters ---------- */', chars2d, data, renderer, collision, walls, chars3d, props, world, logic, tail])
three = '<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>'
out = head + part('body.html') + three + '\n<script>\n' + script + '</script>\n'
open(D + '/index.html', 'w', encoding='utf-8').write(out)
open(D + '/script.js', 'w', encoding='utf-8').write(script)
print('ok', len(out))
site = ('<!doctype html>\n<html lang="fr">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
        '<title>La fabuleuse machine du Pr. Atan · une enquête (Para)normal</title>\n</head>\n<body>\n' + out.split('\n', 1)[1] + '</body>\n</html>\n')
open(D + '/site.html', 'w', encoding='utf-8').write(site)

# ---- 27/11 : textures réelles, mobilier CC0, personnages réalistes (Rocketbox) chargés depuis ./assets/
import subprocess
for pp in ['patch1.py', 'patchA.py']:
    subprocess.run([sys.executable, D + '/' + pp, D + '/index.html'], check=True)
out = open(D + '/index.html', encoding='utf-8').read()
site = ('<!doctype html>\n<html lang="fr">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
        '<title>La fabuleuse machine du Pr. Atan · une enquête (Para)normal</title>\n</head>\n<body>\n' + out.split('\n', 1)[1] + '</body>\n</html>\n')
open(D + '/site.html', 'w', encoding='utf-8').write(site)
