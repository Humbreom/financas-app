// Gera ds/previa-f8.html: esta branch com dados fictícios só em memória, data fixa em 21/12/2026, sem rede. Reaproveita a montagem da prévia anterior.
const fs=require('fs'),path=require('path'),R=p=>path.join(__dirname,'..',p);
const src=fs.readFileSync(path.join(__dirname,'build-previa-mv.js'),'utf8');
const fx=JSON.parse(fs.readFileSync(R('tests/fixture-previa.json'),'utf8'));
Object.assign(fx.cards[0],{bank:'santander',brand:'Visa',fin4:'0000'});Object.assign(fx.cards[1],{bank:'nubank',brand:'Mastercard',fin4:'1111'});fx.acc[0].bank='itau';fx.acc[1].bank='caixa';
/* faturas antigas pagas, para a de dezembro ficar em evidência */
[['c1','2026-07',40],['c1','2026-08',40],['c1','2026-09',40],['c1','2026-10',40],['c1','2026-11',240],['c2','2026-11',150]].forEach(([cid,m,v],i)=>fx.fp.push({id:'z'+i,cid,m,v,d:m+'-28',a:'a1',at:3+i}));
fx.tx.push({id:'v9',desc:'Compra 28/12 (depois de fechar)',val:70,type:'out',d:'2026-12-28',cat:'Lazer',card:'c2',paid:false});
const face="data:image/svg+xml;utf8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#F3B9A2"/><path d="M12 100c0-26 16-34 38-34s38 8 38 34z" fill="#2B6777"/><circle cx="50" cy="44" r="22" fill="#FBE3D3"/><path d="M26 46c-2-26 14-32 24-32s28 6 24 34c-4-10-8-16-14-18-10 6-24 6-34 16z" fill="#5B3A29"/><circle cx="42" cy="46" r="2.4" fill="#2b2b2b"/><circle cx="58" cy="46" r="2.4" fill="#2b2b2b"/><path d="M42 55c4 5 12 5 16 0" stroke="#B4553F" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>');
const tmp=path.join(require('os').tmpdir(),'fx-f8.json');fs.writeFileSync(tmp,JSON.stringify(fx));
let js=src.replace("R('tests/fixture-previa.json')",JSON.stringify(tmp)).replace("new D0('2026-12-17T12:00:00-03:00')","new D0('2026-12-21T12:00:00-03:00')").replace("['finVer','999']","['finVer','999'],['finFotos',${JSON.stringify(JSON.stringify({p1:{u:FACE}}))}]").replace(/Prévia interações do Controle Financeiro/,'Prévia cartões e fechamento').replace(/previa-mv\.html/g,'previa-f8.html').replace("data fixa em 17/12/2026","data fixa em 21/12/2026");
new Function('require','__dirname','FACE',js)(require,__dirname,face);
