import {writeFileSync,mkdirSync} from 'node:fs';
import {pages,person,baseUrl} from '../src/data.js';
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const schema={"@context":"https://schema.org","@type":"ProfilePage",url:baseUrl,mainEntity:{"@type":"Person",name:person.name,alternateName:"حسين علي العواد",jobTitle:"Software Engineer",description:"Software engineer, backend developer and academic MSc in Artificial Intelligence.",url:baseUrl,email:'mailto:'+person.email,sameAs:[person.github],alumniOf:[{"@type":"CollegeOrUniversity",name:"Syrian Virtual University"},{"@type":"CollegeOrUniversity",name:"Damascus University"}],knowsAbout:["Backend Development","Laravel","PHP","Python","FastAPI","React","MySQL","Artificial Intelligence","Retrieval-Augmented Generation","Semantic Search","Network Engineering","Machine Learning","University Teaching"]}};
for(const p of pages){
 const url=baseUrl+(p.id==='home'?'':p.file);
 const json=p.id==='home'?'<script type="application/ld+json">'+JSON.stringify(schema).replaceAll('<','\\u003c')+'</script>':'';
 writeFileSync(p.file,'<!doctype html>\n<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+esc(p.title)+'</title><meta name="description" content="'+esc(p.description)+'"><meta name="author" content="'+person.name+'"><meta name="robots" content="index, follow, max-image-preview:large"><meta name="theme-color" content="#ffffff"><link rel="canonical" href="'+url+'"><meta property="og:type" content="website"><meta property="og:title" content="'+esc(p.title)+'"><meta property="og:description" content="'+esc(p.description)+'"><meta property="og:url" content="'+url+'"><meta property="og:image" content="'+baseUrl+'social.jpg"><meta name="twitter:card" content="summary_large_image"><link rel="icon" type="image/svg+xml" href="./favicon.svg">'+json+'</head><body><div id="root" data-page="'+p.id+'"></div><script type="module" src="/src/main.jsx"></script></body></html>\n');
}
mkdirSync('public',{recursive:true});
writeFileSync('public/.nojekyll','');
writeFileSync('public/robots.txt','User-agent: *\nAllow: /\nSitemap: '+baseUrl+'sitemap.xml\n');
writeFileSync('public/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+pages.map(p=>'  <url><loc>'+baseUrl+(p.id==='home'?'':p.file)+'</loc></url>').join('\n')+'\n</urlset>\n');
