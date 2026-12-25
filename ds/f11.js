/* ===== Bloco f11 (22/12/2026): compra no dia do fechamento vai para a próxima fatura. =====
   Só Nubank, de 25/11/2026 em diante, e só depois de confirmar. A regra fica no cartão (fx, fxk, fxt); nenhum lançamento é alterado. */
(()=>{const INI='2026-11-25',C=v=>Math.round(v*100),limpa=()=>{for(const k in AC)delete AC[k];MMEM.z()},copia=o=>JSON.parse(JSON.stringify(o));let msg='';
const nus=()=>S.cards.filter(c=>c.bank=='nubank'),dm=d=>d.slice(8)+'/'+d.slice(5,7),q1=(n,a,b)=>n+' '+(n==1?a:b);
const H=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')};
const meses=()=>{const o=[];for(let m='2026-10';m<=nm(H(),2);m=nm(m,1))o.push(m);return o};
/* o que o cartão tem hoje: item, fatura e quanto dele já foi coberto por pagamento */
const ler=id=>{limpa();const c=S.cards.find(x=>x.id==id),I={},T={};meses().forEach(m=>{const cob=alloc(c,m);inv(c,m).forEach(i=>I[i.id+i.d.slice(0,7)]={k:i.id+i.d.slice(0,7),desc:i.desc,d:i.d,v:C(i.val),m,cob:C(cob[i.id+(i.lm||i.d.slice(0,7))]||0),fat:i.fat||''});T[m]=[C(fTot(c,m)),C(fPaid(c,m))]});limpa();return{I,T}};
const com=(id,f)=>{const s=S;try{S=copia(s);f(S.cards.find(x=>x.id==id));return ler(id)}finally{S=s;limpa()}};
const tira=c=>{delete c.fx;delete c.fxk;delete c.fxt};
const dif=(a,b)=>Object.values(a.I).filter(i=>b.I[i.k]&&b.I[i.k].m!=i.m||!b.I[i.k]).map(i=>({...i,para:b.I[i.k]?b.I[i.k].m:nm(i.m,1)})).filter(i=>i.d.slice(0,7)<=nm(H(),1)).sort((x,y)=>x.d.localeCompare(y.d));
const plano=id=>{const a=ler(id),livre=com(id,c=>{c.fx=INI;c.fxk=[]}),pagos=dif(a,livre).filter(i=>i.cob>0),fxk=pagos.map(i=>i.k),b=com(id,c=>{c.fx=INI;c.fxk=fxk});return{a,b,pagos,fxk,muda:dif(a,b)}};
const volta=id=>{const a=ler(id),b=com(id,tira);return{a,b,muda:dif(a,b),presos:dif(a,b).filter(i=>i.cob>0)}};
const foto=()=>JSON.stringify({...S,ts:0,dl:0});
const aplicar=(id,p)=>{const c=S.cards.find(x=>x.id==id);c.fx=INI;c.fxk=p.fxk;c.fxt=Date.now()},desfazer=id=>tira(S.cards.find(x=>x.id==id));
const lin=(i,x)=>'<div class="ibx-l"><div class="ibx-n"><b>'+esc(i.desc)+'</b><span class="mu">'+dm(i.d)+' · '+x+'</span></div><b class="ibx-v">'+R(i.v/100)+'</b></div>';
const tot=(p)=>Object.keys(p.a.T).filter(m=>p.a.T[m][0]!=p.b.T[m][0]&&m<=nm(H(),1)).map(m=>'<div><span class="mu">Fatura de '+fmtM(m)+'</span><b>'+R(p.a.T[m][0]/100)+'</b><i>fica '+R(p.b.T[m][0]/100)+'</i></div>').join('');
const bloco=(t,c,x)=>'<div class="ask-b"><div class="ask-t '+c+'">'+t+'</div><div>'+x+'</div></div>';
window.f11Abrir=()=>{try{$('dl').close()}catch(e){}msg='';V='regf';render();scrollTo(0,0)};
const fim=t=>{msg=t;save();render();scrollTo(0,0)};
window.f11Aplicar=id=>{const p=plano(id),f=foto();ask('Mudar a regra do dia do fechamento?',bloco('Muda de fatura','ok',p.muda.length?q1(p.muda.length,'lançamento','lançamentos'):'nenhum lançamento atual')+bloco('Continua','ok',(p.pagos.length?q1(p.pagos.length,'lançamento já pago fica','lançamentos já pagos ficam')+' onde est'+(p.pagos.length>1?'ão':'á')+'<br>':'')+'tudo o que é anterior a 25/11/2026<br>os outros cartões')+'<p>Nada é apagado e nenhuma fatura é marcada como paga.</p><p class="mu">Antes de gravar, uma cópia fica em <b>Versões salvas</b>.</p>',{ok:'Aplicar regra',fn:()=>{if(foto()!=f){render();toast('Os dados mudaram depois da prévia. Confira de novo.');return}bkSnap('Antes da regra do dia do fechamento');aplicar(id,p);fim('Regra aplicada.')}})};
window.f11Desfazer=id=>{const p=volta(id);if(p.presos.length){ask('Ainda não dá para desfazer',bloco('Pagamento ligado','bad',q1(p.presos.length,'lançamento que mudou já foi pago','lançamentos que mudaram já foram pagos')+' na fatura nova. Desfaça esse pagamento primeiro, para não cobrar duas vezes.'),{ok:'Entendi',fn:()=>{}});return}
 ask('Desfazer a regra?',bloco('Volta para a fatura de antes','bad',q1(p.muda.length,'lançamento','lançamentos'))+bloco('Continua','ok','todos os lançamentos e pagamentos')+'<p class="mu">Antes de desfazer, uma cópia fica em <b>Versões salvas</b>.</p>',{ok:'Desfazer regra',fn:()=>{bkSnap('Antes de desfazer a regra do fechamento');desfazer(id);fim('Regra desfeita.')}})};
VW.regf=()=>'<section class="c"><h3>Compra no dia do fechamento</h3><p class="mu">Só Nubank, de 25/11/2026 em diante: compra feita no próprio dia do fechamento vai para a próxima fatura.</p>'+(msg?'<p class="ibx-m" role="status">'+esc(msg)+'</p>':'')+'<div class="ibx-b"><button type="button" class="b g2" onclick="V=\'cart\';render()">Voltar</button></div></section>'
 +nus().map(c=>{if(c.fx)return'<section class="c"><h3>'+esc(c.n)+'</h3><p>Regra ligada. Compra no dia '+c.close+' entra na próxima fatura.'+((c.fxk||[]).length?' '+q1(c.fxk.length,'lançamento já pago ficou','lançamentos já pagos ficaram')+' onde estava'+(c.fxk.length>1?'m':'')+'.':'')+'</p><div class="ibx-b"><button type="button" class="b g2" id="rgu-'+c.id+'" onclick="f11Desfazer(\''+c.id+'\')">Desfazer regra</button></div></section>';
 const p=plano(c.id),t=tot(p);return'<section class="c"><h3>'+esc(c.n)+' (fecha dia '+c.close+')</h3><p class="mu">Prévia: nada foi mudado.</p>'+(t?'<div class="ibx-t">'+t+'</div>':'')+'</section>'
 +'<section class="c ibx-g" data-r="muda"><h3>Muda de fatura ('+p.muda.length+')</h3><p class="mu">'+(p.muda.length?'Assinaturas e parcelas do dia '+c.close+' seguem assim nos meses seguintes.':'Nenhum lançamento atual muda. A regra vale para os próximos.')+'</p>'+p.muda.map(i=>lin(i,'de '+fmtM(i.m)+' para '+fmtM(i.para))).join('')+'</section>'
 +(p.pagos.length?'<section class="c ibx-g" data-r="pago"><h3>Já pago, fica onde está ('+p.pagos.length+')</h3><p class="mu">Para não cobrar duas vezes.</p>'+p.pagos.map(i=>lin(i,'fatura de '+fmtM(i.m))).join('')+'</section>':'')
 +'<div class="ibx-f"><button type="button" class="b" id="rga-'+c.id+'" onclick="f11Aplicar(\''+c.id+'\')">Aplicar no '+esc(c.n)+'</button></div>'}).join('');
const ac0=A.acts;A.acts=function(){const r=ac0.apply(this,arguments);if(nus().length){const b=[...document.querySelectorAll('#fm .act')].find(x=>/CSV/.test(x.textContent));if(b){const n=document.createElement('button');n.type='button';n.className='act';n.id='rgmenu';n.textContent='Compra no dia do fechamento';n.onclick=()=>f11Abrir();b.before(n)}}return r};
window.f11T={plano,volta,aplicar,desfazer,ler,foto};
})();
