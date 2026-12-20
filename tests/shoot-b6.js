// Fotos do Bloco 6 (antes/depois): acesso, topo, Metas, Pessoas, Cartões, Sincronização, Painel. Dados fictícios.
// Uso: node tests/shoot-b6.js <pasta> [arquivo.html]
const {chromium}=require('playwright'),{open}=require('./harness'),{ghSim}=require('./ghsim'),fs=require('fs');
const out=process.argv[2],file=process.argv[3]||'index.html';fs.mkdirSync(out,{recursive:true});
const LOCK=`(async()=>{S.lock={u:'ana',s:'sal',h:await hpw('segredo1','sal')};save();LKD=false;LKM='';lockCheck()})()`;
const CENAS=[
 ['acesso-entrar',LOCK,{}],
 ['acesso-criar',`S.lock=null;LKD=false;LKM='';lockCheck()`,{}],
 ['acesso-mais',`${LOCK}.then(()=>{const f=document.getElementById('fab');f&&f.scrollIntoView()})`,{full:false}],
 ['topo-despesas',`V='desp';render();scrollTo(0,0)`,{clip:220}],
 ['metas',`S.goals.forEach((g,i)=>{g.tgt=[1250000,98000.5,2500000][i];g.sv=[148250.75,98000.5,61234.1][i]});V='meta';render();scrollTo(0,0)`,{b5:1}],
 ['pessoas-nome-longo',`S.pp[0].n='Maria Aparecida dos Santos Oliveira';V='pes';render();scrollTo(0,0)`,{b5:1}],
 ['cartoes',`S.cards.push({id:'c9',n:'Cartão Vazio',close:10,due:20,lim:1000,acc:'a1'});V='cart';render();scrollTo(0,0)`,{}],
 ['painel-fora',`V='dash';render();const e=[...document.querySelectorAll('#v .mu')].find(x=>/Fora do resultado/.test(x.textContent));e&&e.scrollIntoView({block:'center'})`,{full:false}],
 ['previsao-90dias',`V='prev';render();const e=[...document.querySelectorAll('#v h3')].find(x=>/90 dias/.test(x.textContent));e&&e.scrollIntoView({block:'start'})`,{b5:1,full:false}],
 ['sincronizacao-erro','SIM',{}],
 ['confirmar-substituir','SIM2',{}],
 ['painel-aviso',`V='dash';render();scrollTo(0,0)`,{b5:1,clip:430}],
 ['confirmar-conectar','SIM3',{}],
 ['cartoes-atrasadas',`V='cart';render();setTimeout(()=>{const e=document.querySelector('.cc-atr')||document.querySelector('.ds-cc');e&&e.scrollIntoView({block:'center'})},50)`,{full:false}],
 ['cartao-vence-antes',`S.cards.push({id:'c2',n:'Cartão Vira',close:25,due:5,lim:3000,acc:'a2'});S.tx.push({id:'v1',desc:'Compra 20/11',val:150,type:'out',d:'2026-11-20',cat:'Mercado',card:'c2',paid:false},{id:'v2',desc:'Compra 28/11',val:90,type:'out',d:'2026-11-28',cat:'Mercado',card:'c2',paid:false});save();V='cart';render();setTimeout(()=>{const e=[...document.querySelectorAll('.ds-cc')].find(x=>/Vira/.test(x.textContent));e&&e.scrollIntoView({block:'start'})},50)`,{full:false}],
];
(async()=>{const browser=await chromium.launch();
for(const w of [360,390,430,1280])for(const dk of [0,1])for(const [n,cmd,o] of CENAS){
 const {ctx,page}=await open({file,width:w,dark:dk,browser,fixture:o.b5?'tests/fixture-b5.json':undefined});const th=dk?'escuro':'claro',p=`${out}/${n}-${w}-${th}.png`;
 if(cmd=='SIM'){const g=ghSim(ctx);await page.evaluate(async()=>{await ghConnect({o:'ficticio',r:'dados',p:'financas.json',t:'tk'})});await page.waitForTimeout(300);if(await page.evaluate(()=>document.getElementById('dl').open))await page.click('#sv');await page.waitForTimeout(1200);g.status=401;await page.evaluate(()=>{ghPull(true)});await page.waitForTimeout(600);await page.evaluate(()=>{document.getElementById('ts').hidden=true;A.sync()});await page.waitForTimeout(700)}
 else if(cmd=='SIM3'){ghSim(ctx);page.evaluate(()=>ghConnect({o:'ficticio',r:'dados',p:'financas.json',t:'tk'}));await page.waitForTimeout(900)}
 else if(cmd=='SIM2'){const g=ghSim(ctx);await page.evaluate(async()=>{await ghConnect({o:'ficticio',r:'dados',p:'financas.json',t:'tk'})});await page.waitForTimeout(300);if(await page.evaluate(()=>document.getElementById('dl').open))await page.click('#sv');await page.waitForTimeout(1200);const n=JSON.parse(g.file);n.tx=n.tx.slice(0,3);g.file=JSON.stringify(n);g.sha='sX';await page.evaluate(()=>{document.getElementById('ts').hidden=true;A.syncBaixar()});await page.waitForTimeout(900)}
 else{await page.evaluate(c=>eval(c),cmd);await page.waitForTimeout(350)}
 await page.evaluate(()=>document.fonts.ready);
 if(o.clip)await page.screenshot({path:p,clip:{x:0,y:0,width:w,height:o.clip}});else await page.screenshot({path:p,fullPage:o.full!==false&&!/^(sincronizacao|confirmar|acesso)/.test(n)});
 if(page.errors.length)console.log(n,w,th,page.errors);await ctx.close()}
await browser.close();console.log('ok')})();
