// Guarda os arquivos do app no celular, para abrir sem internet. Não toca nos registros de ponto.
importScripts('versao.js');
const CACHE='ponto-'+self.VERSAO;
const ARQUIVOS=['./','index.html','versao.js','armazem.js','manifest.webmanifest','fontes/barlow-500.woff2','fontes/barlow-600.woff2','fontes/barlow-700.woff2','icones/icone-192.png','icones/icone-512.png','icones/icone-iphone-180.png','relatorio.js','bibliotecas/jspdf.umd.min.js','fontes/barlow-500.ttf','fontes/barlow-600.ttf','fontes/barlow-700.ttf'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARQUIVOS.map(a=>new Request(a,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(n=>Promise.all(n.filter(x=>x.startsWith('ponto-')&&x!==CACHE).map(x=>caches.delete(x))))));
self.addEventListener('message',e=>{if(e.data==='atualizar')self.skipWaiting()});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(caches.open(CACHE).then(async c=>(await c.match(e.request.mode==='navigate'?'index.html':e.request,{ignoreSearch:true}))||fetch(e.request)));
});
