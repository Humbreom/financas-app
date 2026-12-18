// Fotos com dados fictícios: node tests/shoot.js <pasta> [arquivo.html]
const {chromium}=require('playwright'),{open}=require('./harness'),fs=require('fs');
const out=process.argv[2]||'shots',file=process.argv[3]||'index.html';fs.mkdirSync(out,{recursive:true});
(async()=>{const browser=await chromium.launch();const rep=[];
for(const w of [360,390,430])for(const dk of [0,1]){const {ctx,page}=await open({file,width:w,dark:dk,browser});
 for(const v of ['dash','desp','cart','rel']){await page.evaluate(v=>{V=v;render();scrollTo(0,0)},v);await page.waitForTimeout(150);
  const m=await page.evaluate(()=>({sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth,
   hdr:Math.round((document.querySelector('header')||{}).getBoundingClientRect?.().height||0)}));
  rep.push({w,dk,v,...m,errors:page.errors.length});
  await page.screenshot({path:`${out}/${v}-${w}-${dk?'escuro':'claro'}.png`,fullPage:true});}
 await ctx.close()}
fs.writeFileSync(out+'/medidas.json',JSON.stringify(rep,null,1));console.log(rep.map(r=>`${r.v} ${r.w} ${r.dk?'E':'C'} scrollW=${r.sw}/${r.cw} topo=${r.hdr}px err=${r.errors}`).join('\n'));await browser.close()})();
