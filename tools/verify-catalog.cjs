const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {createHash}=require('node:crypto');
const root=path.resolve(__dirname,'..');
const readJSON=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const rootManifest=readJSON(path.join(root,'package.json'));
const dirs=rootManifest.files.filter(d=>fs.existsSync(path.join(root,d,'package.json')));
const unique=new Set(dirs); assert.equal(unique.size,dirs.length,'duplicate component directories');
const gallery=fs.readFileSync(path.join(root,'index.html'),'utf8');
const galleryEntries=[...gallery.matchAll(/<iframe[^>]+src="([^/]+)\/index\.html"/g)].map(m=>m[1]);
assert.equal(galleryEntries.length,dirs.length,'gallery/manifest count');
assert.deepEqual([...galleryEntries].sort(),[...dirs].sort(),'gallery/manifest membership');
const names=new Set(), artDigests=new Map();let artwork=0;
for(const d of dirs){
 const folder=path.join(root,d),p=readJSON(path.join(folder,'package.json'));
 assert.equal(p.name,'@brajesh31-dev/koma-'+d,'package identity: '+d);
 assert(!names.has(p.name),'duplicate package '+p.name);names.add(p.name);
 assert.equal(p.license,'MIT','license declaration '+d);
 for(const f of ['index.html','README.md','LICENSE','NOTICE.md',...(['panel-cut','speech-note'].includes(d)?[]:['verify.cjs'])]) assert(fs.existsSync(path.join(folder,f)),d+' is missing '+f);
 for(const [key,file] of Object.entries(p.exports||{})) if(typeof file==='string') {
   assert(file.startsWith('./'),d+' invalid local export '+key);assert(fs.existsSync(path.resolve(folder,file)),d+' missing export '+file);
 }
 for(const key of ['dependencies','optionalDependencies','peerDependencies'])assert(!Object.keys(p[key]||{}).length,d+' added runtime dependency; update the security review');
 const images=fs.readdirSync(folder).filter(f=>f.endsWith('.webp'));
 assert(images.length>0,d+' lacks original WebP');
 for(const f of images){const b=fs.readFileSync(path.join(folder,f));assert.equal(b.toString('ascii',0,4),'RIFF',d+'/'+f);assert.equal(b.toString('ascii',8,12),'WEBP',d+'/'+f);const digest=createHash('sha256').update(b).digest('hex');assert(!artDigests.has(digest),d+'/'+f+' reuses exact artwork from '+artDigests.get(digest));artDigests.set(digest,d+'/'+f);artwork++}
 const html=fs.readFileSync(path.join(folder,'index.html'),'utf8');
 assert(!/<script[^>]+src=["']https?:\/\//i.test(html),d+' external runtime script');
 assert(!/<iframe[^>]+src=["']https?:\/\//i.test(html),d+' external embedded frame');
 for(const [,ref] of html.matchAll(/(?:src|href)=["']([^"'#?]+)["']/g)){
   if(/:\/\/|^mailto:|^data:|^tel:|^#/.test(ref))continue;
   if(/\.(?:js|css|webp|html)$/.test(ref))assert(fs.existsSync(path.resolve(folder,ref)),d+' missing linked local asset '+ref);
 }
}
if(unique.has('manifest-index-export')){const generate=require('../manifest-index-export/generate-index.cjs');assert.equal(fs.readFileSync(path.join(root,'manifest-index-export','catalog-index.js'),'utf8'),generate(root),'generated manifest index is stale');}
console.log('Catalog gate passed: '+dirs.length+' independent packages, '+artwork+' valid WebP files; exact gallery membership, runtime dependencies, local exports and assets validated.');
