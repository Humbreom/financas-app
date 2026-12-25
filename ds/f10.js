/* ===== Bloco f10 (22/12/2026): importação do banco (prévia, confirmação e desfazer). =====
   Não acessa rede e não conhece chave. Só existe se window.F10FONTE (função que devolve os dados já lidos) estiver ligada.
   Contas em centavos; o cálculo de totais é o do próprio app. */
(()=>{const INICIO='2026-11-25',X={b:null,mapa:{},p:null,msg:''};LS.push('of','oi');
/* of: o que já veio do banco {id,pid,v,k,imp} · oi: cada importação, para desfazer {id,t,tx,ch,map} */
const C=v=>Math.round(v*100),copia=o=>JSON.parse(JSON.stringify(o)),dias=(a,b)=>Math.abs(Date.parse(a)-Date.parse(b))/864e5;
const hoje=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
/* hora UTC vira dia de Brasília; meia-noite exata é "só data" */
const diaBR=s=>s.length==10||/T00:00:00(\.000)?Z$/.test(s)?s.slice(0,10):new Date(Date.parse(s)-108e5).toISOString().slice(0,10);
/* compra no próprio dia do fechamento já é da próxima fatura */
const fatura=(d,fecha)=>{const m=d.slice(0,7),u=new Date(+m.slice(0,4),+m.slice(5),0).getDate();return +d.slice(8)>=Math.min(+fecha||31,u)?nm(m,1):m};
const pix=t=>t.operationType=='PIX'||(t.paymentData||{}).paymentMethod=='PIX'||/\bpix\b/.test(nz(t.description));
const parc=s=>(String(s||'').match(/\((\d+\/\d+)\)\s*(?:·.*)?$/)||[])[1]||'';
const existe=n=>(S.cats||[]).some(c=>c.n==n)?n:'';
const sugere=(t,tipo)=>{if(pix(t)||tipo!='out')return'';const d=nz(t.description),r=(S.rules||[]).find(x=>x.c&&d.includes(nz(x.c)));if(r&&r.cat)return existe(r.cat);const l=(S.lr||{})[lk(t.description)];if(l)return existe(l);return existe(recCat(t.description,t.description))};
const pagto=(t,cartao,todas)=>{if(cartao)return t.type=='CREDIT'&&(['PAGAMENTO_FATURA','PAGAMENTO'].includes(t.operationType)||/pagamento (recebido|de fatura)/.test(nz(t.description)));
 if(t.type!='DEBIT')return false;if(/(pagamento|pagto|pgto).*(fatura|cartao)/.test(nz(t.description)))return true;
 return!pix(t)&&todas.some(o=>o.cartao&&o.t.type=='CREDIT'&&o.t.operationType=='PAGAMENTO_FATURA'&&C(Math.abs(o.t.amount))==C(Math.abs(t.amount))&&dias(diaBR(o.t.date),diaBR(t.date))<=3)};
const destino=c=>{const v=X.mapa[c.id]!=null?X.mapa[c.id]:((c.type=='CREDIT'?S.cards:S.acc).find(a=>a.plg==c.id)||{}).id;return(c.type=='CREDIT'?S.cards:S.acc).find(a=>a.id==v)||null};
/* tudo o que o app já mostra na janela: avulsos, fixas e parcelas projetadas */
const locais=()=>{const o=[],h=hoje().slice(0,7);for(let m=nm(INICIO.slice(0,7),-1);m<=nm(h,2);m=nm(m,1))items0(m).forEach(i=>{if(i.src=='dv')return;const c=i.card&&i.type=='out'?S.cards.find(x=>x.id==i.card):null,q=((S.pl||{})[i.id+(i.lm||m)]||[])[0];
 o.push({k:i.src=='tx'?i.id:i.id+m,src:i.src,desc:i.desc,d:i.d,tipo:i.type,vs:[C(i.val)].concat(i.pg!=null?[C(i.pg)]:[]),onde:c?c.id:(q?q.a:i.acc)||'',cartao:!!c,fat:c?invM(i,c):'',parc:parc(i.desc)})});return o};
function planejar(b){const H=hoje(),L=[],visto={},usado={},sem=[],todas=[];
 (b.contas||[]).forEach(c=>{const a=destino(c);if(!a){sem.push(c);return}(c.transactions||[]).forEach(t=>todas.push({t,c,a,cartao:c.type=='CREDIT'}))});
 (S.of||[]).forEach(x=>usado[x.k]=1);
 todas.forEach(({t,a,cartao})=>{if(visto[t.id])return;visto[t.id]=1;const m=t.creditCardMetadata||{},d=diaBR(t.date),br=t.currencyCode&&t.currencyCode!='BRL'?t.amountInAccountCurrency:t.amount,cr=t.type=='CREDIT',np=m.totalInstallments>1?m.installmentNumber+'/'+m.totalInstallments:'';
  const l={id:t.id,pid:t.providerId||'',d,desc:nTitle(String(t.description||'').trim()||'Sem descrição'),v:br==null?null:C(Math.abs(br)),tipo:cartao?'out':cr?'in':'out',est:cartao&&cr,onde:a.id,nome:a.n,cartao,fat:cartao?fatura(d,a.close):'',parc:np,acao:'nada'};l.cat=sugere(t,l.tipo);l.fat0=l.fat;
  const ja=(S.of||[]).find(x=>x.id==t.id||(l.pid&&x.pid==l.pid));
  if(pagto(t,cartao,todas))l.g='pagamento';else if(l.v==null)l.g='semvalor';else if(ja){const tx=(S.tx||[]).find(x=>x.id==ja.k);l.k=ja.k;l.g=ja.v!=l.v&&tx&&ja.imp&&ja.cri?'mudou':'ja';l.antes=tx?C(Math.abs(tx.val)):0}
  else if(d<INICIO)l.g='antes';else if(!(d<=H||(np&&!l.est&&l.fat<=fatura(H,a.close))))l.g='futuro';else l.g='novo';L.push(l)});
 /* par com o que já está no app: um para um, o mais próximo primeiro */
 const P=[],E=locais();L.forEach(l=>{if(l.g!='novo'||l.est)return;E.forEach(e=>{if(usado[e.k]||e.tipo!=l.tipo||e.cartao!=l.cartao||(e.onde&&e.onde!=l.onde)||(e.parc||'')!=(l.parc||''))return;
  const dd=dias(e.d,l.d),igual=e.vs.includes(l.v),perto=e.src=='rec'&&e.vs[0]>0&&Math.abs(e.vs[0]-l.v)<=e.vs[0]*.2,conta=e.src=='rec'&&e.vs[0]==0&&nz(e.desc).split(' ').some(w=>w.length>3&&nz(l.desc).includes(w));
  if(l.parc?(igual&&(dd<=3||e.fat==l.fat)):dd<=3&&(igual||perto||conta))P.push([dd+(igual?0:9),l,e])})});
 P.sort((a,b)=>a[0]-b[0]).forEach(([,l,e])=>{if(l.g=='novo'&&!usado[e.k]){usado[e.k]=1;l.g='talvez';l.k=e.k;l.par=e}});
 L.forEach(l=>{if(l.g=='novo')l.acao='entrar'});return{base:foto(S),L,sem}}
const foto=s=>JSON.stringify({...s,ts:0,dl:0});
const PODE={novo:['entrar'],talvez:['entrar','ligar'],mudou:['atualizar']};
/* aplica no S atual, sem salvar */
function aplicar(p){const imp='imp'+uid(),I={id:imp,t:Date.now(),tx:[],ch:[],map:[]};
 Object.keys(X.mapa).forEach(id=>{const c=X.b.contas.find(x=>x.id==id),a=c&&destino(c);if(a&&a.plg!=id){I.map.push([c.type=='CREDIT'?'cards':'acc',a.id,a.plg||'']);a.plg=id}});
 S.of=S.of||[];S.oi=S.oi||[];
 p.L.forEach(l=>{if(l.acao=='nada')return;if(!(PODE[l.g]||[]).includes(l.acao))throw new Error('Ação não permitida: '+l.g);
  if(l.acao=='ligar'){S.of.push({id:l.id,pid:l.pid,v:l.v,k:l.k,imp});I.ch.push({k:l.k});return}
  if(l.acao=='atualizar'){const t=S.tx.find(x=>x.id==l.k),o=S.of.find(x=>x.k==l.k),q=t.id+t.d.slice(0,7);I.ch.push({k:t.id,val:t.val,pg:t.pg,paid:t.paid,ov:o.v});const s=t.val<0?-1:1;t.val=s*l.v/100;o.v=l.v;
   if(!t.card){unmov('p:'+q);t.paid=t.pg=t.val;mov(l.onde,(t.type=='in'?1:-1)*t.val,t.desc,t.d,t.type=='in'?'rec':'pag','p:'+q);S.pl[q]=[{v:t.val,a:l.onde,d:t.d,n:t.desc,t:t.type}]}return}
  const val=l.v/100*(l.est?-1:1),t={id:uid(),cr:Date.now(),desc:l.desc+(l.parc?' ('+l.parc+')':''),val,type:l.tipo,d:l.d,cat:l.cat||'',acc:l.cartao?'':l.onde,card:l.cartao?l.onde:'',who:'',gid:'',paid:false};
  if(l.cartao)t.fat=l.fat;else{const q=t.id+t.d.slice(0,7);t.paid=val;t.pd=t.d;t.pg=val;mov(l.onde,(t.type=='in'?1:-1)*val,t.desc,t.d,t.type=='in'?'rec':'pag','p:'+q);(S.pl=S.pl||{})[q]=[{v:val,a:l.onde,d:t.d,n:t.desc,t:t.type}]}
  S.tx.push(t);S.of.push({id:l.id,pid:l.pid,v:l.v,k:t.id,imp,cri:1});I.tx.push([t.id,t.val,t.d,t.cat,t.desc])});
 S.oi.push(I)}
const ultima=()=>(S.oi||[])[(S.oi||[]).length-1];
const depois=()=>{const I=ultima();if(!I)return{ed:0,pg:0};let ed=0,pg=0;I.tx.forEach(([id,v,d,c,n])=>{const t=S.tx.find(x=>x.id==id);if(!t||t.val!=v||t.d!=d||t.cat!=c||t.desc!=n)ed++;if((S.fp||[]).some(f=>f.it&&f.it.startsWith(id)))pg++});return{ed,pg}};
function desfazer(){const I=ultima();if(!I)return;I.tx.forEach(([id])=>{Object.keys(S.pl||{}).filter(k=>k.slice(0,-7)==id).forEach(k=>{unmov('p:'+k);delete S.pl[k]});S.tx=S.tx.filter(x=>x.id!=id)});
 I.ch.forEach(c=>{if(c.val==null)return;const t=S.tx.find(x=>x.id==c.k),o=(S.of||[]).find(x=>x.k==c.k);if(o)o.v=c.ov;if(!t)return;t.val=c.val;t.paid=c.paid;if(c.pg==null)delete t.pg;else t.pg=c.pg;
  if(!t.card){const q=t.id+t.d.slice(0,7),a=((S.pl||{})[q]||[])[0];if(a){unmov('p:'+q);mov(a.a,(t.type=='in'?1:-1)*t.val,t.desc,t.d,t.type=='in'?'rec':'pag','p:'+q);S.pl[q]=[{...a,v:t.val}]}}});
 I.map.forEach(([L,id,v])=>{const a=S[L].find(x=>x.id==id);if(a){if(v)a.plg=v;else delete a.plg}});S.of=(S.of||[]).filter(x=>x.imp!=I.id);S.oi=S.oi.filter(x=>x.id!=I.id)}
/* estorno no cartão é compra negativa: o crédito cobre as primeiras compras da fatura. Sem estorno, o cálculo é o de sempre */
const al0=alloc;alloc=function(c,im){const ck=c.id+im;if(AC[ck])return AC[ck];const r=al0(c,im),L=itR0(nm(im,-1)).concat(itR0(im)).filter(i=>i.card==c.id&&i.type=='out'&&invM(i,c)==im).sort((a,b)=>a.d.localeCompare(b.d)),K=i=>i.id+(i.lm||i.d.slice(0,7));let cr=0;L.forEach(i=>{if(i.val<0){cr-=i.val;r[K(i)]=i.val}});
 if(cr>0)L.forEach(i=>{if(i.val>0){const u=Math.min(cr,Math.max(0,i.val-(r[K(i)]||0)));r[K(i)]=(r[K(i)]||0)+u;cr-=u}});return r};
const limpa=()=>{for(const k in AC)delete AC[k];MMEM.z()};
const numeros=()=>{limpa();const o={c:[],f:{}};S.acc.forEach(a=>o.c.push([a.id,a.n,C(a.b)]));const m0=CUR,m1=nm(CUR,1);S.cards.forEach(c=>[m0,m1].forEach(m=>o.f[c.id+m]=[c.n,m,C(fTot(c,m))]));o.g=C(finMes(CUR).sT);limpa();return o};
const simula=p=>{const s=S;try{S=copia(s);aplicar(p);return numeros()}finally{S=s;limpa()}};
const saude=b=>{const n=Date.now(),d=Math.ceil((Date.parse(b.expira)-n)/864e5),k=b.chaveExpira?Math.ceil((Date.parse(b.chaveExpira)-n)/864e5):999,a=[];if(d<=0)a.push('A autorização do banco expirou. Renove na Pluggy para voltar a buscar. O que já foi importado continua aqui.');else if(d<=30)a.push('A autorização do banco vence em '+d+' dia'+(d>1?'s':'')+'. Renove na Pluggy.');if(k<=0)a.push('A chave do servidor expirou. Gere outra na Pluggy.');else if(k<=15)a.push('A chave do servidor vence em '+k+' dia'+(k>1?'s':'')+'.');if(n-Date.parse(b.atualizado)>1728e5)a.push('O banco não atualiza há mais de 2 dias. Podem faltar lançamentos.');return{a,ok:d>0&&k>0}};
const bloco=(t,c,x)=>'<div class="ask-b"><div class="ask-t '+c+'">'+t+'</div><div>'+x+'</div></div>';
const RC=c=>R(c/100),q1=(n,a,b)=>n+' '+(n==1?a:b),dm=d=>d.slice(8)+'/'+d.slice(5,7);
const G=[['novo','Novos','Entram se estiverem marcados.'],['talvez','Talvez já esteja no app','Nada acontece até você escolher.'],['mudou','O valor mudou no banco','Já importado antes. Você decide se atualiza.'],['pagamento','Pagamento de fatura','Não entra: as compras já contam. A fatura só fica paga quando você tocar em Pagar.'],['futuro','Ainda não aconteceu','Assinaturas e agendamentos esperam a data. Parcelas esperam a fatura delas abrir.'],['antes','Antes de 25/11','Fora da primeira busca.'],['semvalor','Sem valor em reais','Não entra até o banco informar.'],['ja','Já importados','Nada a fazer.']];
const opt=(v,t,s)=>'<option value="'+esc(v)+'"'+(v==s?' selected':'')+'>'+esc(t)+'</option>';
const linha=l=>{const i=X.p.L.indexOf(l),sg=l.tipo=='in'||l.est?'+ ':'',inf=[dm(l.d),l.nome,l.parc&&'parcela '+l.parc,l.est&&l.g!='pagamento'&&'estorno',l.fat&&l.g!='novo'&&l.g!='pagamento'&&'fatura de '+fmtM(l.fat)].filter(Boolean).join(' · ');let c='';
 if(l.g=='novo')c='<div class="ibx-c"><label>Categoria<select id="ibxc'+i+'" onchange="f10Set('+i+',\'cat\',this.value)">'+opt('','Sem categoria',l.cat)+S.cats.filter(x=>x.n==l.cat||typeof catType!='function'||[l.tipo,'both'].includes(catType(x.n))).map(x=>opt(x.n,x.n,l.cat)).join('')+'</select></label>'+(l.cartao?'<label>Fatura que fecha em<select id="ibxf'+i+'" onchange="f10Set('+i+',\'fat\',this.value)">'+[-1,0,1].map(k=>nm(l.fat0,k)).map(m=>opt(m,fmtM(m),l.fat)).join('')+'</select></label>':'')+'</div>';
 if(l.g=='talvez'){const e=l.par,dif=!e.vs.includes(l.v);c='<div class="ibx-c um"><label>No app: “'+esc(e.desc)+'”, '+dm(e.d)+(dif?', '+RC(e.vs[0]):'')+'<select id="ibxa'+i+'" onchange="f10Set('+i+',\'acao\',this.value)">'+opt('nada','Decidir depois',l.acao)+opt('ligar','É o mesmo, não duplicar'+(dif?' (mantém '+RC(e.vs[0])+')':''),l.acao)+opt('entrar','É outro, importar',l.acao)+'</select></label></div>'}
 if(l.g=='mudou')c='<div class="ibx-c um"><label>No app está '+RC(l.antes)+'<select id="ibxa'+i+'" onchange="f10Set('+i+',\'acao\',this.value)">'+opt('nada','Manter '+RC(l.antes),l.acao)+opt('atualizar','Atualizar para '+RC(l.v),l.acao)+'</select></label></div>';
 return'<div class="ibx-l'+(l.g=='novo'&&l.acao=='nada'?' off':'')+'">'+(l.g=='novo'?'<label class="ibx-k"><input type="checkbox" id="ibxk'+i+'"'+(l.acao=='entrar'?' checked':'')+' aria-label="Importar '+esc(l.desc)+'" onchange="f10Set('+i+',\'acao\',this.checked?\'entrar\':\'nada\')"></label>':'')+'<div class="ibx-n"><b>'+esc(l.desc)+'</b><span class="mu">'+esc(inf)+'</span></div><b class="ibx-v">'+(l.v==null?'?':sg+RC(l.v))+'</b>'+c+'</div>'};
const resumoN=()=>{const a=numeros(),b=X.p?simula(X.p):a,it=(t,x,y)=>'<div><span class="mu">'+esc(t)+'</span><b>'+RC(x)+'</b><i>'+(x!=y?'fica '+RC(y):'não muda')+'</i></div>',ct=X.b?X.b.contas.map(c=>[c,destino(c)]).filter(x=>x[1]):[];
 return ct.map(([c,d])=>c.type=='CREDIT'?[CUR,nm(CUR,1)].map(m=>{const k=d.id+m;return it(d.n+', fatura de '+fmtM(m),a.f[k][2],b.f[k][2])}).join(''):it('Saldo de '+d.n,a.c.find(x=>x[0]==d.id)[2],b.c.find(x=>x[0]==d.id)[2])+(c.saldo!=null&&b.c.find(x=>x[0]==d.id)[2]!=C(c.saldo)?'<p class="ibx-s mu">No banco: '+RC(C(c.saldo))+'. Diferença de '+RC(Math.abs(b.c.find(x=>x[0]==d.id)[2]-C(c.saldo)))+'.</p>':'')).join('')+it('Despesas de '+fmtM(CUR),a.g,b.g)};
const pinta=()=>{const n=$('ibxn');if(n)n.innerHTML=resumoN();const q=X.p?X.p.L.filter(l=>l.acao!='nada').length:0,b=$('ibxok'),t=$('ibxq');if(b)b.disabled=!q;if(t)t.textContent=q?q1(q,'escolhido','escolhidos'):'Nada escolhido'};
window.f10Set=(i,k,v)=>{const l=X.p&&X.p.L[i];if(!l)return;l[k]=v;const c=$('ibxk'+i);if(c&&k=='acao')c.closest('.ibx-l').classList.toggle('off',v=='nada');pinta()};
window.f10Mapa=(id,v)=>{X.mapa[id]=v;X.p=planejar(X.b);render()};
window.f10Abrir=()=>{try{$('dl').close()}catch(e){}X.p=null;X.msg='';X.b=null;V='impb';render();scrollTo(0,0)};
window.f10Buscar=async()=>{const b=$('ibxb');if(b){b.disabled=true;b.textContent='Buscando…'}try{const r=await window.F10FONTE();X.b=r;X.msg='';X.p=saude(r).ok?planejar(r):null}catch(e){X.p=null;X.msg='Não consegui buscar agora. Nada foi alterado.'}render();scrollTo(0,0)};
window.f10Sair=()=>{X.p=null;render();scrollTo(0,0)};
window.f10Confirmar=()=>{const p=X.p;if(!p)return;const n=(a,g)=>p.L.filter(l=>l.acao==a&&(!g||g(l))).length,e=n('entrar'),sc=n('entrar',l=>!l.cat),dp=p.L.filter(l=>l.acao=='nada'&&['talvez','mudou'].includes(l.g)).length;
 ask('Importar do banco?',bloco('Sai deste aparelho','ok','nada')+bloco('Entra','ok',[e&&q1(e,'lançamento novo','lançamentos novos'),n('ligar')&&q1(n('ligar'),'reconhecido como já lançado','reconhecidos como já lançados'),n('atualizar')&&q1(n('atualizar'),'valor atualizado','valores atualizados')].filter(Boolean).join('<br>'))+'<p>'+[sc&&q1(sc,'fica sem categoria.','ficam sem categoria.'),dp&&q1(dp,'fica para decidir depois.','ficam para decidir depois.'),'Nenhuma fatura é marcada como paga.'].filter(Boolean).join(' ')+'</p><p class="mu">Antes de gravar, uma cópia fica em <b>Versões salvas</b>.</p>',
 {ok:'Importar',fn:()=>{if(foto(S)!=p.base){X.p=planejar(X.b);render();toast('Os dados mudaram depois da prévia. Confira de novo.');return}bkSnap('Antes de importar do banco');const s=copia(S);try{aplicar(p)}catch(er){S=s;alert('Não consegui importar. Nada foi alterado.');return}X.p=null;X.mapa={};X.msg='Importação gravada.';save();render();scrollTo(0,0)}})};
window.f10Desfazer=()=>{const I=ultima();if(!I)return;const d=depois();if(d.pg){ask('Ainda não dá para desfazer',bloco('Pagamento ligado','bad',q1(d.pg,'compra importada tem','compras importadas têm')+' pagamento registrado. Desfaça esse pagamento primeiro, para a fatura não ficar errada.'),{ok:'Entendi',fn:()=>{}});return}
 const lg=I.ch.filter(c=>c.val==null).length,at=I.ch.length-lg;ask('Desfazer a última importação?',bloco('Sai deste aparelho','bad',[q1(I.tx.length,'lançamento importado','lançamentos importados'),lg&&q1(lg,'reconhecimento','reconhecimentos')+' (o seu lançamento continua)',at&&q1(at,'valor volta','valores voltam')+' ao que era'].filter(Boolean).join('<br>')+(d.ed?'<br>'+q1(d.ed,'foi editado','foram editados')+' depois, e a edição se perde':''))+bloco('Continua','ok','tudo o que você lançou à mão, antes ou depois')+'<p class="mu">Antes de desfazer, uma cópia fica em <b>Versões salvas</b>.</p>',{ok:'Desfazer importação',fn:()=>{bkSnap('Antes de desfazer a importação');desfazer();X.p=null;X.msg='Importação desfeita.';save();render();scrollTo(0,0)}})};
VW.impb=()=>{const b=X.b,h=b?saude(b):null,p=X.p,I=ultima();
 const top='<section class="c ibx-h"><h3>Importar do banco</h3><p class="mu">'+(b?'Última atualização do banco: '+new Date(b.atualizado).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'})+'. Pode atrasar até um dia.':'Só leitura. Nada é gravado antes de você confirmar.')+'</p>'+(h?h.a.map(x=>'<p class="ibx-a" role="alert">'+x+'</p>').join(''):'')+(X.msg?'<p class="ibx-m" role="status">'+esc(X.msg)+'</p>':'')
 +(p?'':'<div class="ibx-b"><button type="button" class="b" id="ibxb" onclick="f10Buscar()">'+(b?'Buscar de novo':'Buscar lançamentos')+'</button>'+(I?'<button type="button" class="b g2" id="ibxu" onclick="f10Desfazer()">Desfazer importação</button>':'')+'<button type="button" class="b g2" onclick="V=\'dash\';render()">Voltar</button></div>')+'</section>';
 if(!p)return top;
 const mp='<section class="c"><h3>De onde para onde</h3>'+b.contas.map(c=>{const cc=c.type=='CREDIT',d=destino(c);return'<label class="ibx-mp">'+esc(c.nome)+' (banco)<select id="ibxm-'+esc(c.id)+'" onchange="f10Mapa(\''+esc(c.id)+'\',this.value)">'+opt('','Escolha '+(cc?'o cartão':'a conta')+' no app',d?d.id:'')+(cc?S.cards:S.acc).map(a=>opt(a.id,a.n+(cc?' (fecha dia '+a.close+')':''),d?d.id:'')).join('')+'</select></label>'}).join('')+'</section>';
 if(p.sem.length==b.contas.length)return top+mp+'<div class="ibx-b"><button type="button" class="b g2" onclick="f10Sair()">Cancelar</button></div>';
 return top+mp+'<section class="c"><h3>Prévia: nada foi gravado</h3><div class="ibx-t" id="ibxn">'+resumoN()+'</div></section>'+G.map(([g,t,s])=>{const L=p.L.filter(l=>l.g==g).sort((x,y)=>y.d.localeCompare(x.d));return L.length?'<section class="c ibx-g" data-g="'+g+'"><h3>'+t+' ('+L.length+')</h3><p class="mu">'+s+'</p>'+L.map(linha).join('')+'</section>':''}).join('')
 +'<div class="ibx-f"><span id="ibxq">'+(p.L.filter(l=>l.acao!='nada').length?q1(p.L.filter(l=>l.acao!='nada').length,'escolhido','escolhidos'):'Nada escolhido')+'</span><button type="button" class="b g2" onclick="f10Sair()">Cancelar</button><button type="button" class="b" id="ibxok" onclick="f10Confirmar()"'+(p.L.some(l=>l.acao!='nada')?'':' disabled')+'>Revisar</button></div>'};
/* lançamento sem categoria: tira o separador vazio da linha (só texto) */
const dp0=window.dsPost;window.dsPost=function(){const r=dp0.apply(this,arguments);try{document.querySelectorAll('#v .lx-r').forEach(e=>{const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())if(/·\s*·/.test(n.data))n.data=n.data.replace(/·\s*·/g,'·')})}catch(e){}return r};
/* menu: só com a fonte ligada */
const ac0=A.acts;A.acts=function(){const r=ac0.apply(this,arguments);if(window.F10FONTE){const b=[...document.querySelectorAll('#fm .act')].find(x=>/CSV/.test(x.textContent));if(b){const n=document.createElement('button');n.type='button';n.className='act';n.id='ibxmenu';n.textContent='Importar do banco';n.onclick=()=>f10Abrir();b.before(n)}}return r};
window.f10T={X,al0,planejar,aplicar,desfazer,numeros,simula,saude,fatura,diaBR,foto,depois};
})();
