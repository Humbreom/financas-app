// Enquadramento de Cartões e Despesas no computador e no celular (relato do Matheus em 21/12/2026). Dados fictícios.
// Nada sai da própria caixa, nada cobre o vizinho, botão em uma linha, largura da janela aproveitada. Uso: node tests/enquadramento.test.js [arquivo.html]
const {chromium}=require('playwright'),{open}=require('./harness');
const FILE=process.argv[2]||'index.html',FX='tests/fixture-previa.json';
(async()=>{const browser=await chromium.launch();let ok=0,bad=0;
const T=(n,r)=>{if(r===true){ok++;console.log('  ok  ',n)}else{bad++;console.log('  FALHA',n,'→',JSON.stringify(r).slice(0,600))}};
const med=()=>{const e=[],B=x=>x.getBoundingClientRect(),V0=document.getElementById('v');
 const dentro=(a,b,n)=>{const p=B(a),q=B(b);if(!p.width)return;if(p.left<q.left-1||p.right>q.right+1)e.push(n+' sai '+Math.round(Math.max(q.left-p.left,p.right-q.right))+'px')};
 document.querySelectorAll('.ds-cc').forEach((w,i)=>{const c=w.closest('.c');w.querySelectorAll('.cc-card,.cc-lim,.cc-act,.cc-pay,.cc-tool').forEach(x=>dentro(x,c,'cartão '+i+' '+x.className));const l=w.querySelector('.cc-lim');if(l){l.querySelectorAll('.cc-lh>span,.cc-ld,.cc-ld *,.mz').forEach(x=>dentro(x,l,'limite '+i));if(B(l).width<200)e.push('limite comprimido '+Math.round(B(l).width))}
  const k=w.querySelector('.cc-card');k.querySelectorAll('.cc-row>span,.cc-meta>span,.cc-big,.cc-id,.f8-id,.cc-st').forEach(x=>dentro(x,k,'texto do cartão '+i));
  const p=w.querySelector('.cc-pay');if(p){const h=B(p);if(h.height>54)e.push('botão alto '+Math.round(h.height));if(h.width<150)e.push('botão estreito '+Math.round(h.width));const tops=new Set([...p.children].map(x=>Math.round((B(x).top+B(x).bottom)/2/6)));if(tops.size>1)e.push('botão em mais de uma linha')}
  [...w.querySelectorAll('.cc-tool')].forEach(t=>{const r=B(t);if(r.top<innerHeight&&r.top>=0){const x=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);if(x&&!t.contains(x)&&!x.closest('#nav,#fab,#ts'))e.push('editar/excluir coberto')}})});
 const cs=[...document.querySelectorAll('#v .g>.c')].map(B);cs.forEach((a,i)=>cs.slice(i+1).forEach(b=>{if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1)e.push('painéis se sobrepõem')}));
 document.querySelectorAll('#v .c').forEach(c=>c.querySelectorAll('.fbar>*,select,button,input').forEach(x=>{if(x.closest('.scroll,.sc,[hidden]'))return;dentro(x,c,(x.name||x.className||x.tagName)+'')}));
 if(document.documentElement.scrollWidth>innerWidth)e.push('rolagem lateral');
 if(innerWidth>=1100){const r=B(V0),n=document.getElementById('nav'),l=B(n).right,liv=innerWidth-l;const usa=r.width/Math.min(liv,1760);if(usa<.92)e.push('sobra largura: usa '+Math.round(usa*100)+'%');const dir=innerWidth-r.right,esq=r.left-l;if(Math.abs(dir-esq)>24)e.push('fora do centro '+Math.round(esq)+'/'+Math.round(dir))}
 return e.length?[...new Set(e)]:true};
for(const w of [360,390,430,768,1024,1100,1280,1366,1440,1600,1920,2560])for(const dark of [false,true]){const {ctx,page:p}=await open({file:FILE,browser,fixture:FX,width:w,dark,time:'2026-12-21T12:00:00-03:00'});
 for(const [nome,n] of [['2 cartões',2],['1 cartão',1],['3 cartões, nomes longos e valores altos',3]]){if(n!=2&&dark)continue;
  await p.evaluate(n=>{const c=[...S.cards];if(!window._c)window._c=JSON.stringify(c);S.cards=JSON.parse(window._c);Object.assign(S.cards[0],{bank:'santander',brand:'Visa',fin4:'0000'});Object.assign(S.cards[1],{bank:'nubank',brand:'Mastercard',fin4:'1111'});S.tx=S.tx.filter(t=>!/^big/.test(t.id));if(n==1)S.cards.length=1;if(n==3){S.cards[1].n='Cartão fictício de nome bem comprido Platinum';S.cards[1].lim=185000;S.cards.push({id:'c3',n:'Terceiro cartão',close:10,due:20,lim:250000,acc:'a1',bank:'itau',brand:'American Express',fin4:'2222'});S.tx.push({id:'big1',desc:'Compra alta',val:123456.78,type:'out',d:'2026-12-02',cat:'Casa',card:'c2'},{id:'big2',desc:'Compra alta 2',val:98765.43,type:'out',d:'2026-12-02',cat:'Casa',card:'c3'})}save();V='cart';render();scrollTo(0,0)},n);
  await p.waitForTimeout(450);T(`Cartões ${w}px ${dark?'escuro':'claro'}, ${nome}`,await p.evaluate(med))}
 await p.evaluate(()=>{V='desp';render();scrollTo(0,0)});await p.waitForTimeout(300);T(`Despesas ${w}px ${dark?'escuro':'claro'}`,await p.evaluate(med));
 if(p.errors.length)T(w+' sem erros de JavaScript',p.errors);await ctx.close()}
await browser.close();console.log(`\n${ok} ok, ${bad} falha(s)`);process.exit(bad?1:0)})();
