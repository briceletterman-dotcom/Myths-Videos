// usage: node render.js film stills "t1,t2|shots" outdir [scale]
//        node render.js film video out.mp4 [t0] [t1]
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');const {spawn}=require('child_process');
const [film,mode,arg,arg2,arg3]=process.argv.slice(2);const port=8800+Math.floor(Math.random()*150);
const types={'.js':'text/javascript','.html':'text/html','.json':'application/json','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{const f=path.join(__dirname,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(port);
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:400,height:400}});
p.on('console',m=>{const t=m.text();if(!/GPU stall|GL Driver/.test(t))console.log('C',t)});p.on('pageerror',e=>console.log('PAGEERR',e.message));
await p.goto(`http://localhost:${port}/index.html?film=${film}`);await p.waitForFunction('window.ready===true',null,{timeout:120000});
const END=await p.evaluate('window.END');
if(mode==='stills'){fs.mkdirSync(arg2,{recursive:true});let times;
 if(arg==='shots'){const S=await p.evaluate('window.SHOTS');times=[];S.forEach(([a,b])=>{times.push(a+0.35,(a+b)/2,b-0.3)});}else times=arg.split(',').map(Number);
 for(const t of times){const d=await p.evaluate(([t,s])=>window.still(t,s),[t,Number(arg3||0.35)]);fs.writeFileSync(path.join(arg2,`s_${t.toFixed(2).padStart(6,'0')}.jpg`),Buffer.from(d.split(',')[1],'base64'));}
 console.log('stills',times.length);}
else{const t0=Number(arg2||0),t1=Number(arg3||END);const n=Math.round((t1-t0)*30);
 const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','14','-pix_fmt','yuv420p',arg],{stdio:['pipe','inherit','inherit']});
 const st=Date.now();for(let f=0;f<n;f++){const d=await p.evaluate(t=>window.renderAt(t),t0+f/30);const buf=Buffer.from(d.split(',')[1],'base64');if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));if(f%150===0)console.log('frame',f,'/',n,((Date.now()-st)/1000).toFixed(0)+'s');}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log('done',n,'frames');}
await b.close();srv.close();})().catch(e=>{console.log('FATAL',e);process.exit(1)});
