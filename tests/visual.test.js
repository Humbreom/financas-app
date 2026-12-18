// Testes visuais/estruturais do sistema de design (Painel), com dados fictícios. Uso: node tests/visual.test.js
const {chromium}=require('playwright'),{open}=require('./harness');
(async()=>{const browser=await chromium.launch();let ok=0,bad=0;const T=(n,r)=>{if(r===true){ok++;console.log('  ok  ',n)}else{bad++;console.log('  FALHA',n,'→',JSON.stringify(r))}};
for(const dk of [0,1])for(const w of [360,390,430]){const {ctx,page}=await open({width:w,dark:dk,browser});const tag=`${w}px ${dk?'escuro':'claro'}`;
 await page.evaluate(()=>{V='dash';render();scrollTo(0,0)});await page.waitForTimeout(150);
 const r=await page.evaluate(()=>{const nt=document.getElementById('nav').getBoundingClientRect().top,b=s=>{const e=document.querySelector(s);return e?e.getBoundingClientRect().bottom:1e9};
  return {sw:document.documentElement.scrollWidth-innerWidth,al:b('.ds-al'),big:b('.ds-hero .big'),tiles:Math.max(...[...document.querySelectorAll('.ds-t')].map(e=>e.getBoundingClientRect().bottom)),nt}});
 T(`${tag}: sem rolagem horizontal`,r.sw<=0||r);
 if(w==390)T(`${tag}: aviso, saldo, entra, sai, resultado e fim do mês sem rolar`,(r.al<r.nt&&r.big<r.nt&&r.tiles<r.nt)||r);
 if(w==390){
  T(`${tag}: herói usa os mesmos números do cálculo`,await page.evaluate(()=>{const f=finMes(M),t=[...document.querySelectorAll('.ds-t .v')].map(e=>e.textContent);const exp=['+'+R(f.eP),'−'+R(f.sA),'+'+R(f.rcT-f.dcT),R(f.fim)];return exp.every((x,i)=>t[i]==x)||{t,exp}}));
  T(`${tag}: contraste AA no herói, cards e bloco do fim do mês`,await page.evaluate(()=>{const L=c=>{const m=c.match(/\d+(\.\d+)?/g).map(Number).slice(0,3).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*m[0]+.7152*m[1]+.0722*m[2]},cr=(a,b)=>{const x=L(a),y=L(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};const cs=e=>getComputedStyle(e);
   const pairs=[['.ds-hero .top span','.ds-hero'],['.ds-t .l','.ds-t'],['.ds-t .s','.ds-t'],['.ds-t.fim .l','.ds-t.fim'],['.ds-t.fim .v','.ds-t.fim'],['.ds-health p','.ds-health'],['.c .mu','.c'],['.c h3','.c'],['.ds-al .tx','.ds-al'],['.fx-b em','.c']];const out=[];
   pairs.forEach(([a,b])=>{const A=document.querySelector(a),B=document.querySelector(b);if(!A||!B)return;const k=cr(cs(A).color,cs(B).backgroundColor);if(k<4.5)out.push(a+' '+k.toFixed(2))});return out.length?out:true}));
  T(`${tag}: toque mínimo de 44px no que mudou`,await page.evaluate(()=>{const s=[...document.querySelectorAll('.fx-b,.ds-more summary,.ds-al summary,.pg,#nav button,#fab,.ds-bar .b')].filter(e=>{const q=e.getBoundingClientRect();return q.width&&(q.width<44||q.height<44)}).map(e=>e.className+' '+e.getBoundingClientRect().height);return s.length?s:true}));
  T(`${tag}: gráfico mostra o valor do mês tocado`,await page.evaluate(()=>{const bs=document.querySelectorAll('.k-fx .fx-b');bs[bs.length-2].click();const a=document.querySelectorAll('.k-fx .fx-b')[4].getAttribute('aria-pressed'),k=document.querySelector('.k-fx .fx-r .k').textContent;const ok=a=='true'&&k==fmtM(nm(M,-1));DSF=null;render();return ok||{a,k}}));
  T(`${tag}: categoria com a cor da própria categoria`,await page.evaluate(()=>{const r=document.querySelector('.ct-r');const n=r.querySelector('.n').textContent;return r.style.getPropertyValue('--c')==(S.cats.find(c=>c.n==n)||{}).col||[n,r.style.getPropertyValue('--c')]}));
  T(`${tag}: centavos menores que os reais`,await page.evaluate(()=>{dsPost();const e=document.querySelector('.ds-hero .big .ct');return !!e&&parseFloat(getComputedStyle(e).fontSize)<parseFloat(getComputedStyle(e.parentElement).fontSize)}));
  T(`${tag}: aba ativa preenchida com a cor de assinatura`,await page.evaluate(()=>getComputedStyle(document.querySelector('#nav button.on i')).backgroundColor=='rgb(200, 240, 49)'||getComputedStyle(document.querySelector('#nav button.on i')).backgroundColor));
  T(`${tag}: aviso não fica duplicado no Painel`,await page.evaluate(()=>![...document.querySelectorAll('.dg>.c h3')].some(h=>h.textContent=='Avisos')));
  T(`${tag}: sem erros de JavaScript`,page.errors.length?page.errors:true)}
 await ctx.close()}
console.log(`\n${ok} ok, ${bad} falha(s)`);await browser.close();process.exit(bad?1:0)})();
