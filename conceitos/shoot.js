// Fotos dos conceitos: node conceitos/shoot.js <pasta>
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const out=process.argv[2]||'fotos-conceitos';fs.mkdirSync(out,{recursive:true});
const F=process.env.FONTS;const face=F?[['Inter Variable','inter/files/inter-latin-wght-normal.woff2'],['Space Grotesk Variable','space-grotesk/files/space-grotesk-latin-wght-normal.woff2'],['Fraunces Variable','fraunces/files/fraunces-latin-full-normal.woff2'],['Manrope Variable','manrope/files/manrope-latin-wght-normal.woff2'],['Plus Jakarta Sans Variable','plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2']].map(([n,f])=>`@font-face{font-family:'${n}';src:url(file://${F}/${f});font-weight:100 900}`).join(''):'';
(async()=>{const b=await chromium.launch(),rep=[];
for(const c of ['g','l','p'])for(const m of ['c','e'])for(const w of [360,390,430]){
 const ctx=await b.newContext({viewport:{width:w,height:844},isMobile:true,hasTouch:true});await ctx.route(/^https?:/,r=>r.abort());
 const p=await ctx.newPage();await p.clock.install({time:new Date('2026-12-17T12:00:00-03:00')});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
 await p.goto('file://'+path.resolve(__dirname,'prototipo-painel.html')+`?c=${c}&m=${m}&shot=1`);if(face)await p.addStyleTag({content:face});
 await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
 const r=await p.evaluate(()=>{const nt=document.getElementById('nav').getBoundingClientRect().top,q=s=>{const e=document.querySelector(s);return e?Math.round(e.getBoundingClientRect().bottom):-1};
  const small=[...document.querySelectorAll('#v button, #nav button, #fab, .mpill button, #sbar button')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height&&(r.height<44||r.width<44)&&r.top<innerHeight}).map(e=>(e.textContent||e.className).trim().slice(0,14)+' '+Math.round(e.getBoundingClientRect().height));
  return {sw:document.documentElement.scrollWidth,nav:Math.round(nt),hero:q('.hero'),alerta:q('.k-alert'),resumo:q('.k-res'),small}});
 rep.push({c,m,w,...r,errs:errs.length});
 await p.screenshot({path:`${out}/${c}-${m}-${w}.png`});await p.screenshot({path:`${out}/${c}-${m}-${w}-inteira.png`,fullPage:true});await ctx.close()}
fs.writeFileSync(out+'/medidas.json',JSON.stringify(rep,null,1));
console.log(rep.map(r=>`${r.c}${r.m} ${r.w}: scroll ${r.sw} | nav ${r.nav} hero ${r.hero} alerta ${r.alerta} resumo ${r.resumo} | <44: ${r.small.join(',')||'-'} | err ${r.errs}`).join('\n'));await b.close()})();
