// Fotos dos pontos corrigidos do Bloco 4. node tests/shoot-b4fix.js <pasta> [arquivo.html]
const {chromium}=require('playwright'),{open}=require('./harness'),fs=require('fs');
const out=process.argv[2],file=process.argv[3]||'index.html';fs.mkdirSync(out,{recursive:true});
const F=process.env.FONTS,face=F?`@font-face{font-family:'Plus Jakarta Sans';src:url(file://${F}/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2);font-weight:100 900}`:'';
const shots=[
 ['despesas-cartao',"V='desp';render();const h=document.querySelector('.lx-h.card')||document.querySelector('.lx-h');h&&h.scrollIntoView({block:'start'});scrollBy(0,-60)"],
 ['despesas-atrasadas',"V='desp';render();const h=document.querySelector('.lx-h.late');h&&h.scrollIntoView({block:'start'});scrollBy(0,-60)"],
 ['cartoes',"V='cart';render();scrollTo(0,0)"],
 ['nova-parcelada-erro',"A.inst();$('sv').click()"],
 ['nova-despesa',"A.tx('out');const d=$('dl');d.scrollTop=d.scrollHeight"],
 ['aparencia',"A.look()"],
 ['patrimonio-24m',"V='pat';render();[...document.querySelectorAll('#v .chip')].find(c=>/24m/.test(c.textContent)).click();const e=[...document.querySelectorAll('#v .c')].find(c=>/Evolução/.test(c.textContent));e.scrollIntoView({block:'start'})"],
 ['pagar-compra-desfazer',"V='desp';render();const r=[...document.querySelectorAll('.lx-r.card')].find(r=>/TV parcelada/.test(r.textContent)&&!r.classList.contains('cpaid'))||[...document.querySelectorAll('.lx-r')].find(r=>/TV parcelada/.test(r.textContent));r.querySelector('.lx-ck').click();$('sv').click();setTimeout(()=>{const h=document.querySelector('.lx-h.card')||document.querySelector('.lx-h');h&&h.scrollIntoView({block:'start'});scrollBy(0,-60)},120)"]];
(async()=>{const browser=await chromium.launch();
for(const w of [360,390,430])for(const dk of [0,1]){if(w!=390&&dk)continue;const {ctx,page}=await open({file,width:w,dark:dk,browser});if(face)await page.addStyleTag({content:face});const th=dk?'escuro':'claro';
 for(const [n,js] of shots){if(w!=390&&!/despesas-cartao|cartoes/.test(n))continue;try{await page.evaluate(js)}catch(e){}await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(400);await page.screenshot({path:`${out}/${n}-${w}-${th}.png`});await page.evaluate(()=>{try{$('dl').close()}catch(e){}if(window._payU)try{window._payU()}catch(e){}scrollTo(0,0)});await page.waitForTimeout(100)}
 await ctx.close()}
await browser.close();console.log('ok')})();
