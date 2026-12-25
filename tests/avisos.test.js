// Aviso antigo e "Próximo passo" contam os mesmos atrasados, inclusive a fatura do mês já vencida. Fictício. node tests/avisos.test.js [arquivo]
const {chromium}=require('playwright'),{open}=require('./harness');const F=process.argv[2]||'index.html';let ok=0,bad=0;const T=(n,r)=>{if(r===true){ok++;console.log('  ok  ',n)}else{bad++;console.log('  FALHA',n,'→',JSON.stringify(r).slice(0,420))}};
/* conta por fora, sem usar o aviso nem o passo */
const FORA=`(()=>{const h=td(),C=items(CUR).filter(i=>i.type=='out'&&!i.card&&!i.paid&&i.d<h&&i.val-((S.pl||{})[i.id+CUR]||[]).reduce((s,x)=>s+x.v,0)>.004).length;let f=0;S.cards.forEach(c=>{for(let k=0;k<=12;k++){const m=nm(CUR,-k);if(dueD(c,m)<h&&Math.round(fFalta(c,m)*100)>0)f++}});return{c:C,f}})()`;
const LE=`(()=>{const t=(avisoList().find(a=>/atrasada\\(s\\)/.test(a[1]))||['',''])[1],n=re=>+((t.match(re)||[0,0])[1]),p=pnPassos().find(x=>x.k=='atraso'),w=p?p.w.filter(x=>/ · venceu /.test(x[0])):[];return{t,c:n(/(\\d+) conta/),f:n(/(\\d+) fatura/),pc:w.filter(x=>!/^Fatura /.test(x[0])).length,pf:w.filter(x=>/^Fatura /.test(x[0])).length}})()`;
(async()=>{const browser=await chromium.launch();const caso=async(nome,fixture,time,prep)=>{const {ctx,page}=await open({browser,file:F,fixture,time});if(prep)await page.evaluate(prep);await page.evaluate(()=>{M=CUR;V='dash';render()});const e=await page.evaluate(FORA),r=await page.evaluate(LE);T(nome+` (${e.c} conta(s), ${e.f} fatura(s))`,r.c==e.c&&r.f==e.f&&r.pc==e.c&&r.pf==e.f&&(!!r.t==(e.c+e.f>0))||{fora:e,...r});await ctx.close();return{e,r}};
const D='2026-12-17T12:00:00-03:00',X='tests/fixture-telas.json';
await caso('fatura do mês já vencida entra no aviso',X,D);
await caso('só a fatura do mês vencida, sem contas atrasadas',X,D,()=>{S.tx.filter(t=>!t.card&&t.type=='out').forEach(t=>t.paid=true);S.rec=S.rec.filter(r=>r.card);S.dv=[]});
await caso('no dia do vencimento ainda não está atrasada',X,'2026-12-12T12:00:00-03:00');
await caso('no dia seguinte ao vencimento está',X,'2026-12-13T12:00:00-03:00');
await caso('fatura do mês paga em parte continua contando',X,D,()=>S.fp.push({id:'zp',cid:'c1',m:CUR,v:100,d:td(),a:'a1',at:9e12}));
await caso('fatura do mês paga inteira sai do aviso',X,D,()=>S.fp.push({id:'zp',cid:'c1',m:CUR,v:Math.round(fFalta(S.cards[0],CUR)*100)/100,d:td(),a:'a1',at:9e12}));
await caso('conta atrasada sem valor não é dívida: fica em "Informe o valor"',X,'2026-12-28T12:00:00-03:00');
await caso('conta paga em parte',X,D,()=>{const i=items(CUR).find(i=>i.desc=='Internet');S.pl=S.pl||{};S.pl[i.id+CUR]=[{v:50,a:'a1',d:td(),n:i.desc,t:'out'}]});
for(const f of ['previa','modelo','b5',''])for(const t of ['2026-12-03','2026-12-17','2026-12-31','2027-01-06'])await caso('base '+(f||'padrão')+' em '+t,'tests/fixture'+(f?'-'+f:'')+'.json',t+'T12:00:00-03:00');
{const {ctx,page}=await open({browser,file:F,fixture:X,time:D});T('aviso na tela (Personalizar painel) mostra a contagem certa',await page.evaluate(e=>{const x=eval(e);DE=true;V='dash';render();const a=document.querySelector('.ds-al');const t=a?a.textContent:'';DE=false;render();return t.includes(x.c+' conta(s) e '+x.f+' fatura(s)')||{t,x}},FORA));T('ver os avisos não grava nada',await page.evaluate(()=>{const g=()=>JSON.stringify({...S,ts:0}),a=g();avisoList();pnPassos();render();return a==g()}));await ctx.close()}
console.log(`\n${ok} ok, ${bad} falha(s)`);await browser.close();process.exit(bad?1:0)})();
