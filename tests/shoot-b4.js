// Fotos do Bloco 4: Cartões, Patrimônio e diálogos. node tests/shoot-b4.js <pasta> [arquivo.html]
const {chromium}=require('playwright'),{open}=require('./harness'),fs=require('fs');
const out=process.argv[2],file=process.argv[3]||'index.html';fs.mkdirSync(out,{recursive:true});
const F=process.env.FONTS,face=F?`@font-face{font-family:'Plus Jakarta Sans';src:url(file://${F}/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2);font-weight:100 900}`:'';
(async()=>{const browser=await chromium.launch();
for(const w of [360,390,430,1280])for(const dk of [0,1]){const {ctx,page}=await open({file,width:w,dark:dk,browser});if(face)await page.addStyleTag({content:face});const th=dk?'escuro':'claro';
 for(const v of ['cart','pat']){await page.evaluate(v=>{V=v;render();scrollTo(0,0)},v);await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(200);await page.screenshot({path:`${out}/${v}-${w}-${th}.png`})}
 await page.evaluate(()=>{V='desp';render();A.baixa('rr1','rec','2026-12')});await page.waitForTimeout(350);await page.screenshot({path:`${out}/pagar-${w}-${th}.png`});
 await page.evaluate(()=>{document.getElementById('dl').close();A.tx('out')});await page.waitForTimeout(350);await page.screenshot({path:`${out}/nova-${w}-${th}.png`});
 if(page.errors.length)console.log(w,th,page.errors);await ctx.close()}
await browser.close();console.log('ok')})();
