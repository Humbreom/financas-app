// Gera ds/previa-f10.html: o app desta branch com dados e banco FICTÍCIOS só em memória. Sem rede, sem servidor, sem chave.
const fs=require('fs'),path=require('path'),R=p=>path.join(__dirname,'..',p);
let js=fs.readFileSync(R('ds/build-previa-mv.js'),'utf8').replace("new D0('2026-12-17T12:00:00-03:00')","new D0('2026-12-21T12:00:00-03:00')").replace('data fixa em 17/12/2026','data fixa em 21/12/2026').replace(/previa-mv\.html/g,'previa-f10.html').replace(/Prévia interações do Controle Financeiro/,'Prévia da importação').replace(/lançamento rápido com confirmação animada \(peças de xadrez\), painel/,'importação de extrato e cartão com prévia, confirmação e desfazer, painel');
new Function('require','__dirname',js)(require,__dirname);
const f=R('ds/previa-f10.html');let h=fs.readFileSync(f,'utf8');h=h.replace(/<\/body>(?![\s\S]*<\/body>)/,'<script>'+fs.readFileSync(R('ds/f10-dados.js'),'utf8')+'</script></body>');fs.writeFileSync(f,h);
