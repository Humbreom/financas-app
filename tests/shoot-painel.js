// Fotos do Painel (primeira tela e inteiro): node tests/shoot-painel.js <pasta> [arquivo.html]
const {chromium}=require('playwright'),{open}=require('./harness'),fs=require('fs');
const out=process.argv[2]||'shots',file=process.argv[3]||'index.html';fs.mkdirSync(out,{recursive:true});
const F=process.env.FONTS,face=F?`@font-face{font-family:'Plus Jakarta Sans';src:url(file://${F}/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2);font-weight:100 900}`:'';
(async()=>{const browser=await chromium.launch();const rep=[];
for(const w of [360,390,430,1280])for(const dk of [0,1]){const {ctx,page}=await open({file,width:w,dark:dk,browser});if(face)await page.addStyleTag({content:face});
 await page.evaluate(()=>{V='dash';render();scrollTo(0,0)});await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(250);
 const n=`painel-${w}-${dk?'escuro':'claro'}`;await page.screenshot({path:`${out}/${n}.png`});await page.screenshot({path:`${out}/${n}-inteiro.png`,fullPage:true});
 rep.push({w,dk,sw:await page.evaluate(()=>document.documentElement.scrollWidth),err:page.errors.length});await ctx.close()}
console.log(rep.map(r=>`${r.w} ${r.dk?'E':'C'} scroll=${r.sw} err=${r.err}`).join(' | '));await browser.close()})();
