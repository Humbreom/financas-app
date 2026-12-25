// Fila 4: 40 avisos inventados + conferência. node tests/leitor.test.js [arquivo]
const {chromium}=require('playwright'),{open}=require('./harness');const F=process.argv[2]||'index.html';let ok=0,bad=0;const T=(n,r)=>{if(r===true){ok++;console.log('  ok  ',n)}else{bad++;console.log('  FALHA',n,'→',String(JSON.stringify(r)).slice(0,460))}};
// esperado: [tipo, centavos, data, onde, nome contém, perguntas] · 'fora' = não vira lançamento
const N=[
['Compra aprovada no Cartão Vira: R$ 84,30 em Mercado Exemplo 16/12',['out',8430,'2026-12-16','c:c2','mercado exemplo','']],
['Compra aprovada no Cartão Teste: R$ 12,50 em Padaria Exemplo 17/12',['out',1250,'2026-12-17','c:c1','padaria exemplo','']],
['Compra de R$ 1.234,56 APROVADA em LOJA MODELO para o cartão com final 4321 em 15/12/2026',['out',123456,'2026-12-15','c:c2','loja modelo','']],
['Compra de R$ 39,90 aprovada em STREAMING FICTICIO para o cartão com final 9999',['out',3990,'','','streaming ficticio','d,p']],
['Compra no crédito aprovada\nCompra de R$ 27,00 APROVADA em CAFE EXEMPLO',['out',2700,'','','cafe exemplo','d,p']],
['Compra no débito aprovada: R$ 58,10 em Farmácia Exemplo, Conta Beta, hoje às 10:32',['out',5810,'2026-12-17','a:a2','farmácia exemplo','']],
['Você recebeu um Pix de R$ 50,00 de Ana Exemplo na Conta Alfa ontem',['in',5000,'2026-12-16','a:a1','ana exemplo','']],
['Você recebeu um Pix de R$ 50,00 de Ana Exemplo',['in',5000,'','','ana exemplo','d,p']],
['Pix enviado: R$ 200,00 para Bruno Exemplo em 14/12. Conta Gama',['out',20000,'2026-12-14','a:a3','bruno exemplo','']],
['Transferência enviada de R$ 1.000,00 para Carla Exemplo',['out',100000,'','','carla exemplo','d,p']],
['Transferência recebida de R$ 320,45 de Diego Exemplo em 10/12, Conta Alfa',['in',32045,'2026-12-10','a:a1','diego exemplo','']],
['Pagamento da fatura do Cartão Teste recebido: R$ 654,65','fora'],
['Recebemos o pagamento da sua fatura no valor de R$ 520,80','fora'],
['Sua fatura fechou em R$ 1.175,45 e vence em 05/01','fora'],
['Lembrete: a fatura de R$ 520,80 vence amanhã','fora'],
['Compra estornada: R$ 40,00 Loja Exemplo no Cartão Vira em 16/12',['est',4000,'2026-12-16','c:c2','loja exemplo','ref']],
['Estorno de R$ 15,00 de Loja Modelo',['est',1500,'','','loja modelo','d,p']],
['Compra cancelada: R$ 77,00 em Loja Modelo no Cartão Teste 13/12',['est',7700,'2026-12-13','c:c1','loja modelo','ref']],
['Seu código é 123456','fora'],
['Token 998877 para entrar. Não compartilhe.','fora'],
['Compra não autorizada: R$ 300,00 em Loja Modelo','fora'],
['Compra negada de R$ 45,00 em Posto Exemplo. Limite insuficiente','fora'],
['Pix agendado de R$ 90,00 para Elisa Exemplo em 20/12','fora'],
['Compra de R$ 300,00 em 3x aprovada em Loja Modelo','fora'],
['Compra parcelada de R$ 89,00 (parcela 2/6) em Loja Modelo','fora'],
['Compra internacional de US$ 12,00 aprovada em Site Exemplo','fora'],
['Oferta! Peça já seu empréstimo sem anuidade','fora'],
['Compra de R$ 18,00 em Padaria Exemplo no Cartão Vira 16/12. Limite disponível R$ 2.461,20',['out',1800,'2026-12-16','c:c2','padaria exemplo','']],
['Compra no Cartão Vira de R$ 65,00 em Posto Exemplo 15/12. Seu saldo é R$ 4.789,97',['out',6500,'2026-12-15','c:c2','posto exemplo','']],
['Compra R$ 100,00 no Cartão Vira em Mercado Exemplo 16/12, desconto R$ 5,00',['out',null,'2026-12-16','c:c2','mercado exemplo','v']],
['Gastei R$ 32,00 na compra em Lanchonete Exemplo com Cartão Teste hoje',['out',3200,'2026-12-17','c:c1','lanchonete exemplo','']],
['Compra aprovada R$ 9 no Cartão Vira em Banca Exemplo 12/12',['out',900,'2026-12-12','c:c2','banca exemplo','']],
['Compra aprovada de R$ 1.500 no Cartão Vira em Oficina Exemplo 11/12',['out',150000,'2026-12-11','c:c2','oficina exemplo','']],
['Compra de R$ 12,00 no Cartão Vira em Loja Modelo 31/02',['out',1200,'','c:c2','loja modelo','d']],
['Compra de R$ 22,00 no Cartão Vira em Loja Modelo em 28 de dezembro de 2025',['out',2200,'2025-12-28','c:c2','loja modelo','']],
['Compra de R$ 11,00 no Cartão Teste em Loja Modelo 30/11',['out',1100,'2026-11-30','c:c1','loja modelo','']],
['Depósito de R$ 700,00 recebido na Conta Beta em 09/12',['in',70000,'2026-12-09','a:a2','','n?']],
['Débito automático: R$ 99,90 Internet Exemplo na Conta Alfa 12/12',['out',9990,'2026-12-12','a:a1','internet exemplo','']],
['Compra com cartão virtual de R$ 33,33 em Site Exemplo 10/12',['out',3333,'2026-12-10','','site exemplo','p']],
['Compra aprovada: R$ 5,50 em Conta Alfa Bar no Cartão Vira 16/12',['out',550,'2026-12-16','c:c2','','n?']]];
(async()=>{const browser=await chromium.launch();const run=async(n,f,o={})=>{const {ctx,page}=await open({browser,file:F,fixture:'tests/fixture-telas.json',...o});await page.evaluate(()=>{S.cards.find(c=>c.id=='c2').fin4='4321';save()});let r;try{r=await f(page)}catch(e){r=String(e).slice(0,240)}if(r===true&&page.errors.length)r=page.errors;T(n,r);await ctx.close()};
 T('são 40 avisos',N.length==40||N.length);
 {const {ctx,page}=await open({browser,file:F,fixture:'tests/fixture-telas.json'});await page.evaluate(()=>{S.cards.find(c=>c.id=='c2').fin4='4321'});let calado=0;for(const [t,e] of N){const r=await page.evaluate(t=>{if(!window.avT){const p=nParse(nSplit(nNorm(t))[0],'auto');return{fora:false,g:'novo',k:[p.type,Math.round(p.val*100),p.d,p.card?'c:'+p.card:p.acc?'a:'+p.acc:'',p.desc],q:''}}const L=avT.separar(nNorm(t)).map(avT.ler);if(L.length!=1)return{n:L.length};const l=L[0];return{fora:l.g=='fora',m:l.m,g:l.g,k:[l.g=='est'?'est':l.tipo,l.v,l.d,l.p,l.desc],q:avT.per(l).join()}},t);
   let b;if(e=='fora')b=r.fora===true;else{const q=e[5]=='n?'?(r.q==''||r.q=='n'):r.q==e[5]||(e[5]==''&&r.q=='');b=!r.fora&&r.k&&e.slice(0,4).every((x,i)=>x===r.k[i])&&String(r.k[4]).toLowerCase().includes(e[4])&&q}if(!b&&!r.q)calado++;T('aviso: '+t.replace(/\n/g,' / ').slice(0,62),b||r)}
  console.log('  erros sem pergunta: '+calado);await ctx.close()}
 const D=p=>p.evaluate(()=>JSON.stringify({...S,ts:0,dl:0},(k,v)=>k=='u'?undefined:v)),cx=p=>p.evaluate(()=>{const k=v=>Math.round(v*100),c=S.cards.find(x=>x.id=='c2');return{n:S.tx.length,f:k(fTot(c,CUR)),fim:k(finMes(CUR).fim),sal:k(accT()),pg:(S.fp||[]).length}});
 const LOTE=[N[0][0],N[1][0],N[0][0],N[7][0],N[11][0],N[15][0],N[18][0]].join('\n');
 await run('sete avisos juntos: nenhum se mistura, nada grava, repetido e dúvidas perguntam',async p=>{const a=await D(p);await p.evaluate(t=>nOpen(t,'auto'),LOTE);await p.waitForTimeout(100);const r=await p.evaluate(()=>[avX.L.length,$('csok').disabled,avX.L.map(l=>l.g+(l.par?'*':'')).join(),avX.L[5].desc]);return (await D(p))==a&&r[0]==7&&r[1]===true&&r[2]=='novo,novo,novo*,novo,fora,est,fora'&&!/c[oó]digo/i.test(r[3])||r});
 await run('caminho inteiro pela tela: responder, conferir a promessa, salvar e desfazer',async p=>{await p.evaluate(()=>{S.tx.push({id:'lj',desc:'Loja Exemplo',val:90,type:'out',d:'2026-12-10',cat:'Lazer',card:'c2',paid:false});save();render()});await p.clock.runFor(2000);const a=await cx(p),da=await D(p);await p.evaluate(()=>A.paste());await p.waitForTimeout(80);await p.fill('#fm textarea',LOTE);await p.click('#sv');await p.waitForTimeout(200);await p.clock.runFor(300);await p.waitForSelector('#avm2');
  await p.click('#avm2');await p.click('#avh3');await p.click('#avc3_0').catch(()=>{});await p.click('#ava3_0');await p.selectOption('#avr5','tx:lj');const preso=await p.evaluate(()=>$('csok').disabled);await p.click('#avs1');const pr=await p.evaluate(()=>$('avnm').innerText.replace(/\s/g,' '));await p.click('#csok');await p.waitForTimeout(120);const b=await cx(p);const real=v=>'R$ '+(Math.floor(v/100)).toLocaleString('pt-BR')+','+String(v%100).padStart(2,'0');const o=preso&&b.f==a.f+8430-4000&&b.sal==a.sal+5000&&b.n==a.n+4&&b.pg==a.pg&&pr.includes(real(b.f))&&pr.includes(real(b.sal))&&pr.includes(real(b.fim));await p.click('#ts button');await p.waitForTimeout(100);const db=await D(p),A1=JSON.parse(da),B1=JSON.parse(db);return o&&db==da||{o,dif:Object.keys({...A1,...B1}).filter(k=>JSON.stringify(A1[k])!=JSON.stringify(B1[k])).map(k=>[k,JSON.stringify(A1[k]||null).slice(0,160),JSON.stringify(B1[k]||null).slice(0,160)])}},{});
 await run('"já conta no saldo": o saldo não muda',async p=>{const a=await cx(p);await p.evaluate(t=>nOpen(t,'auto'),N[6][0]);await p.click('#avs0');await p.click('#csok');await p.waitForTimeout(100);const b=await cx(p);return b.sal==a.sal&&b.n==a.n+1||{a,b}});
 await run('compra que já está no app vira pergunta, mesmo com nome diferente',async p=>{await p.evaluate(()=>{S.tx.push({id:'h1',desc:'Compras da semana',val:84.3,type:'out',d:'2026-12-15',cat:'Mercado',card:'c2',paid:false});save()});await p.evaluate(t=>nOpen(t,'auto'),N[0][0]);return await p.evaluate(()=>avT.per(avX.L[0]).join()=='par'&&$('csok').disabled)||'x'});
 await run('não dá para forçar: pagamento, código e cartão inexistente seguem fora',async p=>{return await p.evaluate(t=>{nOpen(t,'auto');const i=avX.L.findIndex(l=>/fatura/.test(l.raw));avSet(i,'acao','');avSet(i,'p','c:c1');avSet(3,'p','c:nada');avSet(3,'d','2099-01-01');avSalvar();return avX.L&&avX.L[i].acao=='nada'&&!avX.L[3].p&&!avX.L[3].d},LOTE)||'forçou'});
 await run('ensinar o final: na segunda vez não pergunta o cartão',async p=>{await p.evaluate(t=>nOpen(t,'auto'),N[3][0]);await p.click('#avh0');await p.click('#avc0_0');await p.click('#csok');await p.waitForTimeout(80);return await p.evaluate(t=>avT.ler(t,0).p,N[3][0].replace('39,90','12,00'))=='c:c1'||'perguntou'});
 await run('estornos do mesmo lote não passam do valor da compra',async p=>{await p.evaluate(()=>{S.tx.push({id:'lj',desc:'Loja Exemplo',val:50,type:'out',d:'2026-12-10',cat:'Lazer',card:'c2',paid:false});save()});await p.evaluate(t=>nOpen(t+'\n'+t.replace('40,00','30,00'),'auto'),N[15][0]);await p.selectOption('#avr0','tx:lj');return !(await p.evaluate(()=>[...$('avr1').options].some(o=>o.value=='tx:lj')))||'cabe'});
 await run('frase solta, cupom e lista em JSON seguem pelo caminho de antes',async p=>{return await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t));nOpen('gastei 20 reais no mercado','auto');await w(200);const a=$('dl').open&&V!='avis';$('dl').close();nOpen('MERCADO X\nCUPOM FISCAL\nTOTAL R$ 30,00','auto');await w(200);const b=$('dl').open&&V!='avis';return a&&b||[a,b]})});
 await run('texto do aviso nunca vira código',async p=>{await p.evaluate(()=>nOpen('Compra de R$ 5,00 em <img src=x onerror=window.PWN=1> no Cartão Vira 16/12','auto'));await p.waitForTimeout(100);return await p.evaluate(()=>!window.PWN&&!document.querySelector('#v .cs-l img'))||'virou'});
 await run('o texto do aviso não fica guardado',async p=>{await p.evaluate(t=>nOpen(t,'auto'),N[0][0]);await p.click('#csok');await p.waitForTimeout(100);return !(await p.evaluate(()=>Object.values(localStorage).join())).includes('Compra aprovada')||'ficou'});
 for(const w of [320,390,1280])for(const dark of [false,true])await run(`${w} ${dark?'escuro':'claro'}: sem sobra, alvos, letras e contraste`,async p=>{await p.evaluate(t=>nOpen(t,'auto'),LOTE);return await p.evaluate(()=>{const e=[];if(document.documentElement.scrollWidth>innerWidth)e.push('sobra');const lum=c=>{const a=c.match(/[\d.]+/g).map(Number).slice(0,3).map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*a[0]+.7152*a[1]+.0722*a[2]},fundo=n=>{for(;n;n=n.parentElement){const m=getComputedStyle(n).backgroundColor,q=m.match(/[\d.]+/g).map(Number);if(q.length<4||q[3]>.9)return m}return 'rgb(255,255,255)'};document.querySelectorAll('#v *').forEach(n=>{const s=getComputedStyle(n),r=n.getBoundingClientRect();if(!r.width)return;if(/^(BUTTON|SELECT|INPUT)$/.test(n.tagName)&&r.height<43.5)e.push('alvo '+n.id+' '+r.height);if([...n.childNodes].some(x=>x.nodeType==3&&x.data.trim())){if(parseFloat(s.fontSize)<11)e.push('letra');const a=lum(s.color),b=lum(fundo(n)),k=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);if(k<4.5)e.push('contraste '+k.toFixed(1)+' '+n.textContent.slice(0,24))}});return e.length?e.slice(0,8):true})},{width:w,dark});
 console.log(`\n${ok} ok, ${bad} falha(s)`);await browser.close();process.exit(bad?1:0)})();
