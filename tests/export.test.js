// Exportar CSV e imprimir do Relatório, com dados fictícios
const {open}=require('./harness'),fs=require('fs');
(async()=>{const {b,page}=await open();let bad=0;
await page.evaluate(()=>{V='rel';RP.p='m';RP.w='out';RP.g='cat';RP.s='all';render()});
const [dl]=await Promise.all([page.waitForEvent('download',{timeout:5000}),page.click('text=Exportar CSV >> nth=-1')]);
const csv=fs.readFileSync(await dl.path(),'utf8');const tot=await page.evaluate(()=>sum(items(M),'out').toFixed(2).replace('.',','));const lines=csv.trim().split('\n');
const ok1=/^\ufeff?Grupo;Lançamentos;Valor;%/.test(lines[0])&&new RegExp('^"Total";\\d+;'+tot+';100,0$').test(lines.at(-1));
console.log(ok1?'  ok  ':'  FALHA','CSV com cabeçalho, uma linha por grupo e total ('+lines.length+' linhas)');bad+=!ok1;
await page.emulateMedia({media:'print'});
const vis=await page.evaluate(()=>['nav','fab'].map(id=>getComputedStyle(document.getElementById(id)).display));
const pdf=await page.pdf({path:process.argv[2]||'/tmp/claude-0/s/123363236046/scratchpad/relatorio.pdf'});
const ok2=vis.every(d=>d=='none')&&pdf.length>1000;console.log(ok2?'  ok  ':'  FALHA','Imprimir: menu e + escondidos, PDF gerado');bad+=!ok2;
await b.close();process.exit(bad)})();
