import React from 'react';
import {createRoot,hydrateRoot} from 'react-dom/client';
import App from './App.jsx';
import './style.css';
const root=document.getElementById('root');
const page=root.dataset.page||'home';
const app=<App page={page}/>;
if(root.childNodes.length&&root.innerHTML.trim())hydrateRoot(root,app);else createRoot(root).render(app);
