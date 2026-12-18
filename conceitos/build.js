// Gera conceitos/prototipo-painel.html: o app real + camada visual do conceito, isolado dos dados reais.
// O protótipo guarda tudo só na memória (nunca lê nem grava o armazenamento do navegador) e não acessa a rede.
const fs=require('fs'),path=require('path'),R=p=>path.join(__dirname,'..',p);
let html=fs.readFileSync(R('index.html'),'utf8');
const fix=fs.readFileSync(R('tests/fixture.json'),'utf8').replace(/\s+/g,' ');
const css=fs.readFileSync(path.join(__dirname,'conceitos.css'),'utf8');
const head=`<script>/* PROTÓTIPO: armazenamento só em memória, sem rede, dados fictícios */
(()=>{const FIX=${JSON.stringify(fix)},m=new Map([['fin',FIX],['finVer','999']]);const st={getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>{m.set(k,String(v))},removeItem:k=>{m.delete(k)},clear:()=>m.clear(),key:i=>[...m.keys()][i]??null,get length(){return m.size}};
try{Object.defineProperty(window,'localStorage',{value:st,configurable:true})}catch(e){}try{Object.defineProperty(window,'sessionStorage',{value:st,configurable:true})}catch(e){}
window.fetch=()=>Promise.reject(new Error('protótipo sem rede'));try{if(navigator.serviceWorker)Object.defineProperty(navigator,'serviceWorker',{value:undefined,configurable:true})}catch(e){}
const q=new URLSearchParams(location.search);document.documentElement.dataset.cc=q.get('c')||'g';})();</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300..700&family=Inter:wght@400..700&family=Manrope:wght@400..800&family=Plus+Jakarta+Sans:wght@400..800&family=Space+Grotesk:wght@400..700&display=swap" rel="stylesheet">
<style>${css}
#ccbar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:8px 0;font:13px system-ui,sans-serif;color:var(--mu)}#ccbar button{min-height:44px;padding:0 12px;border-radius:10px;border:1px solid var(--bd);background:var(--pn);color:var(--tx);font:inherit}#ccbar button.on{background:var(--tx);color:var(--bg);border-color:var(--tx)}
</style>`;
const boot=`<script>/* PROTÓTIPO: liga o conceito, marca os blocos do Painel e pula o acesso */
(()=>{const q=new URLSearchParams(location.search),H=document.documentElement;
const modo=()=>{H.dataset.mode=H.style.colorScheme=='light'?'c':'e'};
const tag=()=>{const v=document.getElementById('v');if(!v||V!='dash')return;const h=v.querySelector(':scope>.c');if(h){h.classList.add('hero');h.querySelectorAll(':scope>div').forEach(d=>{const t=d.textContent;d.className=/Saldo hoje/.test(t)?'h-saldo':/vai entrar/.test(t)?'h-in':/vai sair/.test(t)?'h-out':/fim do m/.test(t)?'h-fim':/receber de pessoas/.test(t)?'h-rec':/todos (me )?pagarem/.test(t)?'h-all':/^Caixa do m/.test(t)?'h-note':!t.trim()?'h-x':d.className})}
 const rs=[...v.querySelectorAll('.dg>.c')].find(c=>/^Resumo/.test((c.querySelector('h3')||{}).textContent||''));if(h&&rs&&!h.querySelector('.h-resul')){const cel=rs.querySelector(':scope>div>div:nth-child(3)>div:last-child');if(cel){const d=document.createElement('div');d.className='h-resul';d.innerHTML='<span class="mu">Resultado do mês</span><span class="'+cel.className+'" style="'+(cel.getAttribute('style')||'').replace(/font-size:[^;]+;?/,'')+'">'+cel.innerHTML+'</span>';const f=h.querySelector('.h-fim');h.insertBefore(d,f)}}
 v.querySelectorAll('.dg>.c').forEach(c=>{const t=(c.querySelector('h3')||{}).textContent||'';const o=h&&h.querySelector('.h-out>span:first-child');if(o&&!o.querySelector('.h-sub')){const mm=o.textContent.match(/contas\\s*(.+?)\\s*·\\s*faturas\\s*(.+?)\\)/);if(mm)o.innerHTML='− Ainda vai sair<small class="h-sub">contas '+mm[1]+' · faturas '+mm[2]+'</small>'}
 c.classList.toggle('k-alert',/^Avisos/.test(t));c.classList.toggle('k-res',/^Resumo/.test(t));c.classList.toggle('k-pay',/^Contas a pagar/.test(t))})};
const r0=render;render=function(){const x=r0.apply(this,arguments);modo();tag();return x};const a0=applyTheme;applyTheme=function(){const x=a0.apply(this,arguments);modo();return x};
S.lock=S.lock||{u:'demo'};LKD=true;S.td=1;S.tut=1;if(q.get('m'))setMode(q.get('m')=='e'?1:0);
const lk=document.getElementById('lk');if(lk)lk.hidden=true;
if(!q.get('shot')){const b=document.createElement('div');b.id='ccbar';const N={g:'Grafite elétrico',l:'Clássico luxo',p:'Petróleo sereno'};
 const draw=()=>{b.innerHTML='Conceito: '+Object.entries(N).map(([k,n])=>'<button data-k="'+k+'" class="'+(H.dataset.cc==k?'on':'')+'">'+n+'</button>').join('')+'<button data-m="1">'+(H.dataset.mode=='c'?'Ver escuro':'Ver claro')+'</button>'};
 b.onclick=e=>{const t=e.target.closest('button');if(!t)return;if(t.dataset.k)H.dataset.cc=t.dataset.k;if(t.dataset.m)setMode(H.dataset.mode=='c'?1:0);render();draw()};draw();document.body.prepend(b)}
render();})();</script>`;
html=html.replace('<head>','<head>'+head).replace(/<\/body>(?![\s\S]*<\/body>)/,boot+'</body>');
html=html.replace(/<title>[^<]*<\/title>/,'<title>Conceitos do Painel</title>');
fs.writeFileSync(path.join(__dirname,'prototipo-painel.html'),html);console.log('ok',html.length);
