import {build} from 'esbuild';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
const r=await build({entryPoints:['src/offline.jsx'],bundle:true,format:'iife',jsx:'automatic',minify:true,write:false,define:{'process.env.NODE_ENV':'"production"'},loader:{'.webp':'dataurl','.jpg':'dataurl','.png':'dataurl'}});
const js=r.outputFiles[0].text.replaceAll('</script','<\\/script');
const css=readFileSync('src/style.css','utf8');
const favicon='data:image/svg+xml;base64,'+Buffer.from(readFileSync('public/favicon.svg')).toString('base64');
mkdirSync('offline',{recursive:true});
writeFileSync('offline/Hussein-Al-Awad-React-Preview.html','<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Hussein Ali Al Awad — React Preview</title><link rel="icon" href="'+favicon+'"><style>'+css+'</style></head><body><div id="root"></div><script>'+js+'</script></body></html>');
console.log('Offline React preview built.');
