const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--js-flags=--max-old-space-size=4096']});const p=await b.newPage();p.on('console',m=>{if(!/TGA|placeholder/.test(m.text()))console.log('[c]',m.text().slice(0,200))});p.on('crash',()=>console.log('CRASH'));p.on('pageerror',e=>console.log('[err]',e.message));
await p.goto('http://localhost:8773/convert.html');
for(const a of process.argv.slice(2)){const [out,...rest]=a.split('=');const r=await p.evaluate(x=>window.convert(x),rest.join('='));fs.writeFileSync(out,Buffer.from(r.b64,'base64'));console.log(out,JSON.stringify(r.tracks))}
await b.close()})();
