import {readFileSync,writeFileSync} from 'node:fs';
import {pages} from '../src/data.js';
import {renderPage} from '../.ssr/entry-server.js';
for(const p of pages){
 const file='dist/'+p.file;const html=readFileSync(file,'utf8');
 const placeholder='<div id="root" data-page="'+p.id+'"></div>';
 if(!html.includes(placeholder))throw new Error('Missing root: '+file);
 const markup=renderPage(p.id);
 writeFileSync(file,html.replace(placeholder,'<div id="root" data-page="'+p.id+'">'+markup+'</div>'));
}
console.log('Prerendered '+pages.length+' pages for search engines.');
