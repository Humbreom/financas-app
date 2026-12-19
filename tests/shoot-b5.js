// Fotos do Bloco 5: aba Mais (Pessoas e dívidas, Parcelas, Metas, Relatório, Previsão) e diálogos.
// Uso: node tests/shoot-b5.js <pasta> [arquivo.html] [fixture.json]   (dados fictícios)
const {chromium}=require('playwright'),{open}=require('./harness'),fs=require('fs');
const out=process.argv[2],file=process.argv[3]||'index.html',fix=process.argv[4];fs.mkdirSync(out,{recursive:true});
const VS=['pes','parc','meta','rel','prev'];
(async()=>{const browser=await chromium.launch();
for(const w of [360,390,430,1280])for(const dk of [0,1]){const {ctx,page}=await open({file,width:w,dark:dk,browser,fixture:fix});const th=dk?'escuro':'claro';
 for(const v of VS){await page.evaluate(v=>{V=v;render();scrollTo(0,0)},v);await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(200);await page.screenshot({path:`${out}/${v}-${w}-${th}.png`,fullPage:true})}
 if(w==390||w==1280){
  for(const [n,cmd] of [['aporte',"V='meta';render();A.aporte(S.goals[0].id)"],['meta-nova',"V='meta';render();A.goal()"],['divida-nova',"V='pes';render();A.debt&&A.debt()"],['parcelado-novo',"V='parc';render();A.inst()"]]){
   await page.evaluate(c=>{try{document.getElementById('dl').close()}catch(e){}try{eval(c)}catch(e){console.log(e)}},cmd);await page.waitForTimeout(300);await page.screenshot({path:`${out}/dlg-${n}-${w}-${th}.png`})}
 }
 if(page.errors.length)console.log(w,th,page.errors);await ctx.close()}
await browser.close();console.log('ok')})();
