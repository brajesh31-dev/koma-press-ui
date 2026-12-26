import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
const [rootArg,outArg,scope,channel,sha,requested='all']=process.argv.slice(2);
assert.ok(rootArg&&outArg&&/^[0-9a-f]{40}$/.test(sha??''),'Usage: node tools/prepare-code-only.mjs SOURCE NEW_OUTPUT SCOPE npm|github SHA [all|umbrella|slug]');
assert.ok(['brajesh31','brajesh31-dev'].includes(scope));assert.ok(channel==='npm'||(channel==='github'&&scope==='brajesh31-dev'));
const root=path.resolve(rootArg),out=path.resolve(outArg);assert.ok(!fs.existsSync(out),'Output must not already exist');
const read=p=>fs.readFileSync(path.join(root,p)),json=p=>JSON.parse(read(p)),digest=(bytes,kind='sha256')=>crypto.createHash(kind).update(bytes).digest('hex');
const {version,controls,held}=json('distribution/code-only-roster.json'),original=json('package.json');
const dirs=original.files.filter(d=>fs.existsSync(path.join(root,d,'package.json')));
assert.equal(dirs.length,180);assert.equal(controls.length,175);assert.equal(Object.keys(held).length,5);
assert.deepEqual([...controls.map(c=>c.slug),...Object.keys(held)].sort(),[...dirs].sort());
assert.equal(new Set(controls.map(c=>c.slug)).size,175);assert.equal(version,original.version);
const license=read('LICENSE');assert.match(license.toString(),/Copyright \(c\) 2026 Brajesh Kumar/);
for(const c of controls){
 assert.match(c.slug,/^[a-z][a-z0-9-]+$/);const p=json(c.slug+'/package.json');
 assert.equal(p.name,'@brajesh31-dev/koma-'+c.slug);assert.equal(p.version,version);assert.equal(p.license,'MIT');assert.equal(p.description,c.description);
 assert.deepEqual(read(c.slug+'/LICENSE'),license);
 assert.equal(digest(read(c.slug+'/NOTICE.md')),c.noticeSha256);
 for(const k of ['dependencies','optionalDependencies','peerDependencies'])assert.equal(Object.keys(p[k]??{}).length,0);
 assert.deepEqual(c.files.map(f=>f.name).sort(),[c.slug+'.js',c.slug+'.css',...(c.slug==='manifest-index-export'?['catalog-index.js']:[])].sort());
 for(const f of c.files){
  const rel=c.slug+'/'+f.name,bytes=read(rel);assert.equal(digest(bytes),f.sha256,rel+' source changed');
  const text=bytes.toString('utf8');assert.ok(!/(?:<image\b|data:(?:image|audio|video)|\bfetch\s*\(|https?:\/\/|\.(?:webp|svg|jpg|jpeg))/i.test(text)&&(!f.name.endsWith('.css')||!/url\s*\(/i.test(text)),rel+' embeds or needs external media');
  if(f.name.endsWith('.js')){const imports=[...text.matchAll(/\bimport\s*(?:\(|[^;\n]*?from\s*)['"]([^'"]+)['"]/g)].map(m=>m[1]);assert.ok(imports.every(i=>c.slug==='manifest-index-export'&&i==='./catalog-index.js'),rel+' unexpected imports');}
 }
}
const registry=channel==='github'?'https://npm.pkg.github.com':'https://registry.npmjs.org';
const ids=requested==='all'?['umbrella',...controls.map(c=>c.slug)]:[requested];assert.ok(ids.every(i=>i==='umbrella'||controls.some(c=>c.slug===i)));
const packageName=slug=>'@'+scope+'/koma-'+(slug==='umbrella'?'press-ui':slug);
const entry=(c,filename)=>c.slug+'/'+filename;
fs.mkdirSync(out,{recursive:true});
function copy(source,dest,pkg){
 const stat=fs.lstatSync(path.join(root,source));assert.ok(stat.isFile()&&!stat.isSymbolicLink());
 const target=path.join(pkg,dest);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,read(source));
}
for(const id of ids){
 const umbrella=id==='umbrella',selected=umbrella?controls:controls.filter(c=>c.slug===id),dir=path.join(out,id),pkg=path.join(dir,'package');fs.mkdirSync(pkg,{recursive:true});
 const srcMap={};for(const c of selected)for(const f of c.files){const src=c.slug+'/'+f.name,dest=umbrella?src:f.name;srcMap[dest]=src;copy(src,dest,pkg);}
 fs.writeFileSync(path.join(pkg,'LICENSE'),license);
 const name=packageName(id),exports={};
 for(const c of selected){const prefix=umbrella?'./'+c.slug:'.',base=umbrella?'./'+c.slug+'/':'./';exports[prefix]=base+c.slug+'.js';exports[umbrella?prefix+'/style.css':'./style.css']=base+c.slug+'.css';if(c.slug==='manifest-index-export')exports[umbrella?prefix+'/catalog':'./catalog']=base+'catalog-index.js';}
 const manifest={name,version,type:'module',description:umbrella?'175 original Koma Press code-only UI controls':selected[0].description,license:'MIT',author:'Brajesh Kumar',repository:{type:'git',url:'git+https://github.com/brajesh31-dev/koma-press-ui.git'},homepage:'https://brajesh31-dev.github.io/koma-press-ui/',exports,files:Object.keys(srcMap).concat(['README.md','LICENSE','NOTICE.md']),publishConfig:{registry,access:'public',tag:'preview'}};
 fs.writeFileSync(path.join(pkg,'package.json'),JSON.stringify(manifest,null,2)+'\n');
 const lines=['# '+(umbrella?'Koma Press UI — Code-only Collection':selected[0].name+' — Koma Press UI'),'','This preview contains original MIT-licensed JavaScript and CSS (and one generated catalog data module where applicable). The existing repository contains a full illustrated demonstration for all 180 controls; new registry archives contain only 175 controls with no hardcoded artwork dependency. No standalone demo HTML, illustration, bundled audio or font is included. Original existing audio-control functionality, where present, is not a recording or new soundtrack.','','[Exact source](https://github.com/brajesh31-dev/koma-press-ui/tree/'+sha+') · [Distribution guide](https://github.com/brajesh31-dev/koma-press-ui/blob/'+sha+'/docs/DISTRIBUTION.md) · [Live gallery](https://brajesh31-dev.github.io/koma-press-ui/)','','## Integration','','Install only after this version is actually available in the intended registry.','','```sh','npm install '+name+'@'+version,'```','','These components are not universal empty custom elements: some progressively enhance existing labelled markup, while others expose native custom-element or DOM mount interfaces. Use the exact documented consumer structure from the component guide, include its CSS and supply any illustration needed by that markup from assets you own. Original demo artwork and HTML remain in the source repository only. Use separate browser scopes as appropriate because the styles are ordinary CSS; preserve labels, data attributes, native form controls, keyboard support, lifecycle cleanup, and actual state/event contracts. No dramatic behavior or media playback is added by this packaging process.','','## Runtime entry points',''];
 for(const c of selected){const spec=umbrella?name+'/'+c.slug:name;lines.push('### '+c.name,'',c.description,'','```js','import "'+spec+'";','// In a bundler that supports CSS imports:','import "'+spec+'/style.css";','```','','Read the [actual component guide](https://github.com/brajesh31-dev/koma-press-ui/blob/'+sha+'/'+c.slug+'/README.md) and [existing markup](https://github.com/brajesh31-dev/koma-press-ui/blob/'+sha+'/'+c.slug+'/index.html). [Standalone live demo](https://brajesh31-dev.github.io/koma-press-ui/'+c.slug+'/).', '');}
 lines.push(channel==='npm'?'Prepared for a future official staged submission. This is not a public npm publication.':'Intended for GitHub Packages and the exact named prerelease.','');
 fs.writeFileSync(path.join(pkg,'README.md'),lines.join('\n'));
 fs.writeFileSync(path.join(pkg,'NOTICE.md'),['# Original code-only archive','','MIT covers only original included code. All original source illustration notices remain in the source repository; this archive does not include or relicense visual assets, standalone gallery pages, audio recordings, fonts, or third-party material. No franchise or reference-artist rights are asserted. Five components require fixed original artwork URLs and remain source-gallery-only pending a separately authorized standalone solution. Review the actual source-specific notices in the exact source tree.',''].join('\n'));
 const pack=JSON.parse(execFileSync('npm',['pack','--offline','--ignore-scripts','--json','--pack-destination',dir,'--cache',path.join(out,'.npm-cache')],{cwd:pkg,encoding:'utf8',maxBuffer:16*1024*1024}))[0];
 const names=[...Object.keys(srcMap),'package.json','README.md','LICENSE','NOTICE.md'].sort();
 assert.deepEqual(pack.files.map(f=>f.path).sort(),names);
 const archive=path.join(dir,pack.filename),archiveBytes=fs.readFileSync(archive);assert.equal(digest(archiveBytes,'sha1'),pack.shasum);
 assert.deepEqual(execFileSync('tar',['-tzf',archive],{encoding:'utf8'}).trim().split('\n').sort(),names.map(n=>'package/'+n).sort());
 const fileHashes=Object.fromEntries(names.map(n=>{const bytes=fs.readFileSync(path.join(pkg,n));assert.ok(execFileSync('tar',['-xOf',archive,'package/'+n]).equals(bytes));if(srcMap[n])assert.ok(read(srcMap[n]).equals(bytes));return[n,digest(bytes)];}));
 const evidence={sourceCommit:sha,name,version,id,scope,channel,archive:pack.filename,sha256:digest(archiveBytes),shasum:pack.shasum,integrity:pack.integrity,originalSourceFiles:srcMap,files:fileHashes,controls:selected.map(c=>c.slug)};
 for(const [file,value] of Object.entries({'evidence.json':JSON.stringify(evidence,null,2)+'\n','sha256.txt':evidence.sha256+'  '+pack.filename+'\n','pack.json':JSON.stringify(pack,null,2)+'\n'}))fs.writeFileSync(path.join(dir,file),value);
 console.log(name+'@'+version+' '+names.length+' files '+evidence.sha256);
}
if(requested==='all'){
 const consumer=path.join(out,'consumer');fs.mkdirSync(consumer);fs.writeFileSync(path.join(consumer,'package.json'),'{"private":true,"type":"module"}\n');
 const archives=ids.map(id=>{const dir=path.join(out,id);return path.join(dir,JSON.parse(fs.readFileSync(path.join(dir,'evidence.json'))).archive)});
 execFileSync('npm',['install','--offline','--ignore-scripts','--no-audit','--no-fund','--cache',path.join(out,'.npm-cache'),...archives],{cwd:consumer,stdio:'pipe',maxBuffer:16*1024*1024});
 let checked=0;
 for(const c of controls)for(const id of ['umbrella',c.slug]){const p=path.join(consumer,'node_modules',packageName(id)),m=JSON.parse(fs.readFileSync(path.join(p,'package.json')));for(const f of c.files){const dest=id==='umbrella'?entry(c,f.name):f.name;assert.ok(fs.readFileSync(path.join(p,dest)).equals(read(entry(c,f.name))));checked++;}assert.equal(m.exports[id==='umbrella'?'./'+c.slug:'.'], './'+(id==='umbrella'?c.slug+'/':'')+c.slug+'.js');}
 console.log('Verified '+ids.length+' offline installs and '+checked+' installed runtime file matches; no registry publication.');
}
