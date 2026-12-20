// Fotos da 7.4 (datas): folha rápida aberta, "Outra data" tocada, data escolhida, formulário completo. Dados fictícios.
// Uso: node tests/shoot-74.js <pasta> [arquivo.html]
const {chromium}=require('playwright'),{open}=require('./harness'),fs=require('fs');
const out=process.argv[2],file=process.argv[3]||'index.html';fs.mkdirSync(out,{recursive:true});
const SPY=`HTMLInputElement.prototype.showPicker=function(){}`;
const CENAS=[
 ['data-folha-aberta',async p=>{await p.evaluate(()=>dsQuick('out'));await p.waitForTimeout(500)}],
 ['data-outra-tocada',async p=>{await p.evaluate(()=>dsQuick('out'));await p.waitForTimeout(500);const c=await p.evaluate(()=>{const e=document.querySelector('#qs .qs-date');e.scrollIntoView({block:'center'});const q=e.getBoundingClientRect();return [q.x+q.width/2,q.y+q.height/2]});await p.mouse.move(...c);await p.mouse.down();await p.waitForTimeout(80)}],
 ['data-escolhida',async p=>{await p.evaluate(()=>dsQuick('out'));await p.waitForTimeout(500);await p.evaluate(()=>{QS.d='2026-12-05';qsDraw();document.querySelector('#qs .qs-date').scrollIntoView({block:'center'})});await p.waitForTimeout(150)}],
 ['data-calendario-app',async p=>{await p.evaluate(()=>dsQuick('out'));await p.waitForTimeout(500);const c=await p.evaluate(()=>{const e=document.querySelector('#qs .qs-date');e.scrollIntoView({block:'center'});const q=e.getBoundingClientRect();return [q.x+q.width/2,q.y+q.height/2]});await p.mouse.click(...c);await p.waitForTimeout(250)},{iframe:true}],
 ['data-formulario',async p=>{await p.evaluate(()=>A.tx('out'));await p.waitForTimeout(300);await p.evaluate(()=>{const i=document.querySelector('#fm input[type=date]');i.scrollIntoView({block:'center'});i.focus()});await p.waitForTimeout(150)}],
];
(async()=>{const browser=await chromium.launch();
for(const [w,h] of [[360,740],[390,844],[430,932],[1280,800]])for(const dk of [0,1])for(const [n,fn,o={}] of CENAS){
 const {ctx,page}=await open({file,width:w,height:h,dark:dk,browser,...o});if(!o.iframe)await page.evaluate(SPY);await fn(page);await page.evaluate(()=>document.fonts.ready);
 await page.screenshot({path:`${out}/${n}-${w}-${dk?'escuro':'claro'}.png`});if(page.errors.length)console.log(n,w,page.errors);await ctx.close()}
await browser.close();console.log('ok')})();
