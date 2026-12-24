import React,{useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.jsx';
import {pages} from './data.js';
const getPage=()=>{const id=location.hash.slice(1);return pages.some(p=>p.id===id)?id:'home'};
function Offline(){
 const [page,setPage]=useState(getPage);
 useEffect(()=>{
  const onHash=()=>{if(location.hash==='#main')return;setPage(getPage());window.scrollTo(0,0)};
  const onClick=e=>{if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;const a=e.target.closest('a[data-route]');if(!a)return;e.preventDefault();const next=a.dataset.route;if(next!==getPage())location.hash=next;else window.scrollTo(0,0)};
  window.addEventListener('hashchange',onHash);document.addEventListener('click',onClick);return()=>{window.removeEventListener('hashchange',onHash);document.removeEventListener('click',onClick)}
 },[]);
 useEffect(()=>{document.title=pages.find(p=>p.id===page)?.title||'Hussein Ali Al Awad'},[page]);
 return <App page={page}/>
}
createRoot(document.getElementById('root')).render(<Offline/>);
