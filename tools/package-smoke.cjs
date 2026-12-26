'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const [rootArg,consumerArg]=process.argv.slice(2),root=path.resolve(rootArg),consumer=path.resolve(consumerArg);
const roster=JSON.parse(fs.readFileSync(path.join(root,'distribution/code-only-roster.json'),'utf8')).controls;
const records=new Map(roster.map(c=>[c.slug,c]));
// Audio-related originals are byte-verified offline. Do not run or activate them here.
const audio=new Set(['panel-cut','sound-level','press-audio-transport','ink-stereo-balance','tape-loop-region','press-playback-rate','waveform-cut','fade-envelope','press-metronome']);
const sample=roster.filter(c=>!audio.has(c.slug));
assert.equal(sample.length,166);
const mime={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webp':'image/webp'};
const seen=new Set();
const server=http.createServer((req,res)=>{
 try{
  const url=new URL(req.url,'http://localhost'),parts=decodeURIComponent(url.pathname).split('/').filter(Boolean);
  assert.equal(parts.length,3);
  const [form,slug,file]=parts,rec=records.get(slug);
  assert.ok(['umbrella','individual'].includes(form)&&rec&&!audio.has(slug)&&/^[a-zA-Z0-9._-]+$/.test(file)&&!file.includes('..'));
  let target;
  if(rec.files.some(f=>f.name===file)){
   const name=form==='umbrella'?'koma-press-ui':'koma-'+slug,dir=path.join(consumer,'node_modules','@brajesh31-dev',name);
   target=path.resolve(dir,form==='umbrella'?slug+'/'+file:file);
   assert.ok(target.startsWith(dir+path.sep));
   seen.add(form+':'+slug+':'+file);
  }else{
   // Non-distributed, existing source markup and user-owned art serve only as fixture data.
   assert.ok(['.html','.js','.webp'].includes(path.extname(file)));
   target=path.join(root,slug,file);
  }
  assert.ok(fs.statSync(target).isFile());
  res.writeHead(200,{'Content-Type':mime[path.extname(target)]||'application/octet-stream'});fs.createReadStream(target).pipe(res);
 }catch{res.writeHead(404);res.end('Not found');}
});
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port,browser=await chromium.launch({headless:true});
 try{
  for(const form of ['umbrella','individual']){
   const context=await browser.newContext({viewport:{width:390,height:800},reducedMotion:'reduce'});
   await context.route('**/*',route=>route.request().url().startsWith(origin+'/')?route.continue():route.abort());
   await context.addInitScript(()=>{const deny=()=>{throw Error('Audio not enabled in code-only browser smoke')};window.AudioContext=class{constructor(){deny()}};window.webkitAudioContext=window.AudioContext;HTMLMediaElement.prototype.play=deny;});
   let next=0,done=0;const failures=[];
   async function worker(){
    const page=await context.newPage();
    try{for(;;){const i=next++;if(i>=sample.length)break;const c=sample[i],errors=[],handle=e=>errors.push(e.message);
     page.on('pageerror',handle);
     try{
      const response=await page.goto(origin+'/'+form+'/'+c.slug+'/index.html',{waitUntil:'load',timeout:15000});
      assert.equal(response.status(),200);assert.ok(await page.locator('main').count()||await page.locator('body').innerText());
      assert.ok(seen.has(form+':'+c.slug+':'+c.slug+'.js'),c.slug+' runtime import not observed');
      assert.ok(seen.has(form+':'+c.slug+':'+c.slug+'.css'),c.slug+' CSS load not observed');
      assert.deepEqual(errors,[],c.slug+' page errors');
      done++;
     }catch(e){failures.push(c.slug+': '+e.message);}
     finally{page.off('pageerror',handle);}
    }}finally{await page.close();}
   }
   await Promise.all(Array.from({length:4},worker));assert.deepEqual(failures,[],form+' import/markup failures');
   assert.equal(done,166);console.log('Verified '+done+' non-audio standalone fixtures loaded exact '+form+' runtime/CSS from installed archives; no audio executed');
   await context.close();
  }
 }finally{await browser.close();}
 console.log('Nine existing audio-related controls are covered by offline source/package byte checks only in this package suite. The existing gallery suite retains its original behavior tests.');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
