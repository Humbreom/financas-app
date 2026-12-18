// O "+" não pode cobrir texto, valor ou botão do conteúdo, parado em qualquer ponto da rolagem
const {open}=require('./harness');const out=process.argv[2];
(async()=>{let bad=0;for(const w of [360,390,430]){const {b,page}=await open({width:w});
 for(const v of ['dash','ent','desp','cart','pat','rel']){await page.evaluate(v=>{V=v;render();document.querySelectorAll('.fpg').forEach(d=>d.open=true)},v);
  const H=await page.evaluate(()=>document.documentElement.scrollHeight);const hits=[];
  for(let y=0;y<H;y+=200){const r=await page.evaluate(y=>{scrollTo(0,y);const f=document.getElementById('fab').getBoundingClientRect(),nt=document.getElementById('nav').getBoundingClientRect().top,o=[];
   document.querySelectorAll('#v *').forEach(e=>{if(e.children.length&&!/^(BUTTON|INPUT|SELECT|A)$/.test(e.tagName))return;const t=(e.innerText||e.value||'').trim();if(!t&&!/^(BUTTON|INPUT|SELECT)$/.test(e.tagName))return;const q=e.getBoundingClientRect();if(!q.width||!q.height)return;
    const bot=Math.min(q.bottom,nt);/* o que fica atrás do menu já está coberto pelo próprio menu */if(q.left<f.right&&q.right>f.left&&q.top<f.bottom&&bot>f.top&&q.top<bot)o.push(t.slice(0,30))});return o},y);if(r.length)hits.push(y+':'+r.join('|'))}
  if(hits.length){bad++;console.log('  FALHA',w,v,hits.slice(0,3))}
  if(out&&['desp','dash','cart'].includes(v)){await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight*0.45));await page.screenshot({path:`${out}/fab-${v}-${w}.png`})}}
 const nav=await page.evaluate(()=>[...document.querySelectorAll('#nav button')].map(x=>Math.round(x.getBoundingClientRect().width)).filter(x=>x>0));const sw=await page.evaluate(()=>document.querySelector('#nav').scrollWidth-document.querySelector('#nav').clientWidth);
 const fr=await page.evaluate(()=>{const f=document.getElementById('fab').getBoundingClientRect(),n=document.getElementById('nav').getBoundingClientRect();return [Math.round(f.top-n.top),Math.round(f.width)]});console.log(`  ${w}px: + começa ${fr[0]}px abaixo do topo do menu, ${fr[1]}px;`);if(fr[0]<0)bad++;
 console.log(`  ${w}px: menu ${nav.join('/')}px, rolagem do menu ${sw}px`);if(Math.min(...nav)<44||sw>0)bad++;
 await b.close()}console.log(bad?bad+' falha(s)':'  ok   "+" não cobre conteúdo em nenhuma tela/posição');process.exit(bad)})();
