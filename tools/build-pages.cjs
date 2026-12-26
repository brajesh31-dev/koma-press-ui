'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(process.argv[2]||'.'),out=path.resolve(process.argv[3]||'_site');
const base='https://brajesh31-dev.github.io/koma-press-ui/';
assert.notEqual(root,out);assert.ok(!fs.existsSync(out),'New output directory required');
const manifest=JSON.parse(fs.readFileSync(path.join(root,'package.json'),'utf8'));
const dirs=manifest.files.filter(d=>fs.existsSync(path.join(root,d,'package.json')));
assert.equal(dirs.length,180);assert.equal(new Set(dirs).size,180);assert.ok(dirs.every(d=>/^[a-z][a-z0-9-]+$/.test(d)));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const gallery=read('index.html');
const cardLabels=new Map([...gallery.matchAll(/<article\b[^>]*\bid="([^"]+)"[^>]*>[\s\S]*?<h2[^>]*>([^<]+)<\/h2>/g)].map(m=>[m[1],m[2].trim()]));
assert.equal(cardLabels.size,180,'Expected exact existing gallery labels');
const pages=[{file:'index.html',route:'',name:'Koma Press UI — Manga motion, useful controls',description:'Explore 180 original manga-print interactive controls with real behavior, responsive demos, ink choreography, local-first JavaScript and CSS, and accessibility guidance.',image:'panel-cut/arrival.webp'}];
for(const d of dirs){
 const p=JSON.parse(read(d+'/package.json')),name=cardLabels.get(d);
 const image=fs.readdirSync(path.join(root,d)).filter(f=>f.endsWith('.webp')).sort()[0];assert.ok(image);
 const description=p.description==='Original manga-style interactive web components'?'Explore '+name+', a Koma Press interactive native control. Responsive original manga-print demonstration with real local behavior, keyboard and pointer input.':p.description+'. Explore the standalone interactive Koma Press demo.';
 pages.push({file:d+'/index.html',route:d+'/',name:name+' | Koma Press UI',description,image:d+'/'+image});
}
fs.mkdirSync(out,{recursive:true});fs.copyFileSync(path.join(root,'gallery.js'),path.join(out,'gallery.js'));
fs.cpSync(path.join(root,'docs'),path.join(out,'docs'),{recursive:true});
for(const d of dirs)fs.cpSync(path.join(root,d),path.join(out,d),{recursive:true});
for(const p of pages){
 const html=read(p.file);
 assert.match(html,/<\/head>/i,p.file);assert.ok(!/<link[^>]*rel=["']canonical["']/i.test(html),p.file+' existing canonical');
 const url=base+p.route,img=base+p.image;
 const meta=[`<link rel="canonical" href="${url}">`,`<meta name="description" content="${esc(p.description)}">`,`<meta property="og:type" content="website">`,`<meta property="og:site_name" content="Koma Press UI">`,`<meta property="og:title" content="${esc(p.name)}">`,`<meta property="og:description" content="${esc(p.description)}">`,`<meta property="og:url" content="${url}">`,`<meta property="og:image" content="${img}">`,`<meta name="twitter:card" content="summary_large_image">`,`<meta name="twitter:title" content="${esc(p.name)}">`,`<meta name="twitter:description" content="${esc(p.description)}">`,`<meta name="twitter:image" content="${img}">`].join('\n');
 // Existing source and layout are untouched; metadata exists only in deployment output.
 assert.ok(!/<meta[^>]*name=["']description["']/i.test(html),p.file+' existing description');
 const generated=html.replace(/<\/head>/i,meta+'\n</head>');assert.equal(generated.replace(meta+'\n',''),html);
 fs.writeFileSync(path.join(out,p.file),generated);
 assert.ok(fs.statSync(path.join(root,p.image)).isFile());
}
fs.writeFileSync(path.join(out,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+pages.map(p=>'  <url><loc>'+base+p.route+'</loc></url>').join('\n')+'\n</urlset>\n');
fs.writeFileSync(path.join(out,'robots.txt'),'User-agent: *\nAllow: /\nSitemap: '+base+'sitemap.xml\n');
fs.writeFileSync(path.join(out,'404.html'),'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page not found | Koma Press UI</title></head><body><main><h1>Page not found</h1><p><a href="/koma-press-ui/">Return to the Koma Press gallery</a></p></main></body></html>\n');
for(const p of pages){const html=fs.readFileSync(path.join(out,p.file),'utf8');assert.ok(html.includes('rel="canonical" href="'+base+p.route+'"'));assert.ok(html.includes('property="og:url" content="'+base+p.route+'"'));assert.ok(fs.existsSync(path.join(out,p.image)));}
console.log('Built '+pages.length+' canonical routes, matching OG metadata, sitemap, robots and noindex 404; original visual HTML unchanged except generated head metadata.');
