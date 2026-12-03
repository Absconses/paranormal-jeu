import sys,re
D='/tmp/claude-0/-home-user/ed5b332b-1db7-5a67-8feb-97760776e2fa/scratchpad/atan/'
eng=open(D+'parts/amb.js',encoding='utf-8').read()+open(D+'parts/amb_vauclair.js',encoding='utf-8').read()
for src,dst in zip(sys.argv[1::2],sys.argv[2::2]):
    s=open(src,encoding='utf-8').read()
    i=s.index('let AC=null,master=null,roomG=null'); j=s.index('function sfx(',i)
    s=s[:i]+eng+s[j:]
    a='  zone=zoneOf(P.x,P.z);if(zone!==lastZone)'
    assert s.count(a)==1
    s=s.replace(a,'  ambTick(dt);'+a.lstrip() if False else '  ambTick(dt);zone=zoneOf(P.x,P.z);if(zone!==lastZone)')
    for w in ['function tone(','function burst(','const AMBZ','const RND','const AEV','let AC=null']:
        assert s.count(w)==1,(w,s.count(w))
    assert 'roomG' not in s and 'rain.gain' not in s, 'leftover'
    open(dst,'w',encoding='utf-8').write(s)
    m=re.search(r'<script>\n(.*)</script>',s,re.S); open(dst+'.js','w',encoding='utf-8').write(m.group(1))
    print('ok',dst,len(s))
