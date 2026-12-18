// Gera ds/previa-painel.html: o app desta branch com dados fictícios só em memória, sem rede e sem tocar nos dados reais.
const fs=require('fs'),path=require('path'),R=p=>path.join(__dirname,'..',p);
let html=fs.readFileSync(R('index.html'),'utf8');const fix=fs.readFileSync(R('tests/fixture.json'),'utf8').replace(/\s+/g,' ');
const head=`<script>/* PRÉVIA: armazenamento só em memória, sem rede, dados fictícios */
(()=>{const m=new Map([['fin',${JSON.stringify(fix)}],['finVer','999']]);const st={getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>{m.set(k,String(v))},removeItem:k=>{m.delete(k)},clear:()=>m.clear(),key:i=>[...m.keys()][i]??null,get length(){return m.size}};
try{Object.defineProperty(window,'localStorage',{value:st,configurable:true})}catch(e){}try{Object.defineProperty(window,'sessionStorage',{value:st,configurable:true})}catch(e){}
window.fetch=()=>Promise.reject(new Error('prévia sem rede'));try{if(navigator.serviceWorker)Object.defineProperty(navigator,'serviceWorker',{value:undefined,configurable:true})}catch(e){}})();</script>`;
const boot=`<script>(()=>{S.lock=S.lock||{u:'demo'};LKD=true;S.td=1;S.tut=1;const q=new URLSearchParams(location.search);if(q.get('m'))setMode(q.get('m')=='e'?1:0);const lk=document.getElementById('lk');if(lk)lk.hidden=true;render()})();</script>`;
html=html.replace('<head>','<head>'+head).replace(/<\/body>(?![\s\S]*<\/body>)/,boot+'</body>').replace(/<title>[^<]*<\/title>/,'<title>Prévia do Painel 7.0</title><meta name="claude:search" content="Prévia do novo visual de um app de controle financeiro pessoal no celular: Painel com saldo em destaque, saúde do mês, entradas e saídas, gráfico por mês e categorias. Usa somente dados fictícios em memória. Parecido com um app de fintech.">');
fs.writeFileSync(path.join(__dirname,'previa-painel.html'),html);console.log('ok',html.length);
