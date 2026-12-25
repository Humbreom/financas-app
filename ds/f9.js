/* ===== Bloco f9 (21/12/2026): contas com a cor do banco, Painel e categorias clicáveis, painéis que se adaptam, imagens e textos =====
   Só leitura dos cálculos: navega, filtra e desenha. Nenhum valor, pagamento ou data é gravado aqui. */
(()=>{const D=document,q=(s,r)=>(r||D).querySelector(s),qa=(s,r)=>[...(r||D).querySelectorAll(s)];
/* ---------- ir para ---------- */
const limpa=(f,k,x)=>{Object.keys(FDEF[k]).forEach(n=>f[n]=Array.isArray(FDEF[k][n])?[]:FDEF[k][n]);Object.assign(f,x)};
const topo=()=>scrollTo(0,0),pisca=e=>{if(!e)return;e.scrollIntoView({block:'center'});e.classList.remove('f9-fl');void e.offsetWidth;e.classList.add('f9-fl')};
let CTD=null;window.f9Ctd=v=>v===undefined?CTD:(CTD=v);
window.f9Go=(k,a)=>{let e=null;
 if(k=='receber'){limpa(FI,'FI',{s:'pend'});V='ent'}
 else if(k=='pagar'||k=='item'){limpa(FD,'FD',{o:'all',s:'pend'});V='desp'}
 else if(k=='desp'){limpa(FD,'FD',{o:'all'});V='desp'}
 else if(k=='cat'){limpa(FD,'FD',{o:'all',cs:[a]});V='desp'}
 else if(k=='catd'){CTD={n:a,de:V=='catd'?(CTD||{}).de||'desp':V,y:scrollY,m:'',t:0};V='catd'}
 else if(k=='mes'){const [m,n,d]=JSON.parse(a);limpa(FD,'FD',{o:'all',cs:[n]});M=m;V='desp';a=d;k='item'}
 else if(k=='card')V='cart';
 else V=k;
 render();topo();
 if(k=='item'){e=qa('#v .lx-r').find(r=>{const d=q('.lx-d',r);return d&&d.textContent.trim().startsWith(a)})}
 if(k=='card'){const c=qa('#v .ds-cc').find(w=>q('[onclick*="\''+a+'\'"]',w));e=c&&c.closest('.c');if(e){e.scrollIntoView({block:'start'});return}}
 if(k=='contas')e=null;
 if(e)pisca(e)};
const FORA='button,a,input,select,textarea,label,summary,[contenteditable]';
const vai=(t,ev)=>{const g=t.closest&&t.closest('[data-go]');if(!g||!g.closest('#v')||(typeof DE!='undefined'&&DE&&V=='dash'))return;const x=t.closest(FORA);if(x&&x!==g&&g.contains(x))return;ev.preventDefault();f9Go(g.dataset.go,g.dataset.ga)};
D.addEventListener('click',e=>{if(String(getSelection&&getSelection())&&!getSelection().isCollapsed)return;vai(e.target,e)});
D.addEventListener('keydown',e=>{if(e.key!='Enter'&&e.key!=' ')return;const t=e.target;if(!t.matches||!t.matches('[data-f9]'))return;if(t.dataset.go)vai(t,e);else{e.preventDefault();t.click()}});
const alvo=(e,go,ga,lb)=>{if(!e||e.dataset.f9)return;e.dataset.f9=1;if(go){e.dataset.go=go;if(ga!=null)e.dataset.ga=ga}e.setAttribute('role','button');e.tabIndex=0;if(lb)e.setAttribute('aria-label',lb.replace(/\s+/g,' ').trim());e.classList.add('f9-t')};
const TX=e=>e?e.textContent.replace(/\s+/g,' ').trim():'';
/* destino do título de cada painel */
const PN={resumo:['rel','Relatório'],pagar:['pagar','Despesas pendentes'],fluxo:['rel','Relatório'],cats:['desp','Despesas'],cartoes:['cart','Cartões'],contas:['pat','Patrimônio'],metas:['meta','Metas'],parc:['parc','Parcelas'],patr:['pat','Patrimônio'],saldo:['pat','Patrimônio'],proj:['prev','Previsão'],caixa:['prev','Previsão'],faturas:['cart','Cartões'],pxr:['rel','Relatório'],sdev:['parc','Parcelas'],tipo:['rel','Relatório'],maior:['desp','Despesas'],comp:['rel','Relatório'],media:['rel','Relatório'],reserva:['pat','Patrimônio'],prox:['pagar','Despesas pendentes'],devem:['pes','Pessoas e dívidas'],assin:['desp','Despesas']};
const painel=()=>{if(V!='dash')return;const h=q('#v .ds-hero');if(h){
  alvo(q('.big',h),'pat',null,'Saldo hoje nas contas: '+TX(q('.big',h))+'. Abrir contas');alvo(q('.ds-health',h),'desp',null,TX(q('.ds-health',h))+'. Abrir Despesas');
  [['in','receber','Abrir Entradas a receber'],['out','pagar','Abrir Despesas pendentes'],['res','rel','Abrir Relatório'],['fim','prev','Abrir Previsão']].forEach(([c,g,l])=>{const t=q('.ds-t.'+c,h);if(t)alvo(t,g,null,TX(q('.l',t))+': '+TX(q('.v',t))+'. '+l)})}
 const l=dwl2();qa('#v .dg>.c[data-wi]').forEach(c=>{const w=l[+c.dataset.wi],p=w&&PN[w.id],t=q('h3',c);if(p&&t&&!DE)alvo(t,p[0],null,TX(t)+'. Abrir '+p[1])});
 if(!DE)qa('#v .dg [data-go]:not([data-f9])').forEach(e=>alvo(e,e.dataset.go,e.dataset.ga,TX(e)+(e.dataset.go=='catd'?'. Abrir o detalhe da categoria':e.dataset.go=='card'?'. Abrir o cartão':'. Ver em Despesas')));
 qa('#v .dg .row[onclick^="A.ex("]').forEach(e=>alvo(e,'',null,TX(e)+'. Abrir a conta'))};

/* ---------- painéis que se adaptam: cada linha ocupa a largura toda, sem buraco. O tamanho escolhido em Personalizar é a base e não é alterado ---------- */
window.f9Fit=()=>{const g=q('#v .dg');if(!g)return;const L=[...g.children].filter(c=>c.classList.contains('c')&&!c.hidden),w=g.clientWidth;g.classList.toggle('f9-fit',!DE&&w>=560);if(DE||w<560){L.forEach(c=>c.style.removeProperty('grid-column'));return}
 const T=w<1000?[0,6,6,12,12]:w<1500?[0,4,6,8,12]:[0,3,6,6,12];let ln=[],s=0;const fecha=()=>{if(!ln.length)return;let r=12;ln.forEach(([c,n],i)=>{const x=i==ln.length-1?r:Math.round(n*12/s);r-=x;const v='span '+x;if(c.style.gridColumn!=v)c.style.gridColumn=v});ln=[];s=0};
 L.forEach(c=>{const m=/\bs([1-4])\b/.exec(c.className),n=T[m?+m[1]:1];if(s+n>12)fecha();ln.push([c,n]);s+=n});fecha()};
new ResizeObserver(()=>{try{f9Fit()}catch(e){}}).observe($('v'));

/* ---------- categorias em Despesas: tocar na linha abre o detalhe; a caixinha filtra a lista ---------- */
const nCat=e=>(e.getAttribute('onclick').match(/toggC\('([^']*)'/)||[])[1]||'';
D.addEventListener('click',e=>{const t=e.target,l=t.closest&&t.closest('#v .f9-cat');if(!l||t.closest('button')||t.matches('input'))return;e.preventDefault();e.stopPropagation();if(t.closest('.f9-ck'))toggC(nCat(l));else f9Go('catd',nCat(l))},true);
const cats=()=>{if(V!='desp')return;qa('#v div[onclick^="toggC("]').forEach(e=>{if(e.dataset.f9)return;const n=nCat(e),on=!!q('input:checked',e);alvo(e,'',null,n+': '+TX(q('.row>span:last-child',e))+'. Abrir o detalhe da categoria');e.classList.add('f9-cat');e.classList.toggle('on',on);const b=q('input',e);if(b){b.setAttribute('aria-label','Filtrar a lista por '+n);const w=D.createElement('span');w.className='f9-ck';b.before(w);w.append(b)}});
 const v=q('#v .f9-ver');if(v&&!v.dataset.f9){v.dataset.f9=1;v.onclick=()=>{const l=q('#v .lx-r')||q('#v .c');if(l)scrollTo({top:Math.max(0,l.getBoundingClientRect().top+scrollY-120),behavior:'smooth'})}}};

/* ---------- contas ---------- */
/* cor da conta: a escolhida pela pessoa, a do banco ou, sem banco, painel neutro */
window.f9Conta=a=>{const b=BANKS.find(x=>x[0]==a.bank&&x[0]!='other');const s=a.col?f8SkinHex(a.col):b?f8Skin(b[0]):f8Skin(a.n);return s?{cls:' f8-sk '+(s.dk?'f8-dk ':'')+(s.ac?'f8-ac ':'')+(s.tx?'f8-'+s.tx:''),st:'--f8a:'+s.a+';--f8b:'+s.b+';--f8i:'+s.i+(s.ac?';--f8x:'+s.ac:''),n:s.n||(b?b[1]:'')}:{cls:'',st:'',n:''}};
window.f9Mov=(a,m)=>(S.mv||[]).filter(x=>x.a==a.id&&!x.fut&&(x.d||'').slice(0,7)==m).reduce((o,x)=>{o[x.v<0?1:0]+=x.v;o[2]++;return o},[0,0,0]);
const contas=()=>{if(V!='pat')return;const L=qa('#v .prow').filter(r=>q('[onclick^="A.ex("]',r)&&!r.classList.contains('ac-k'));if(!L.length)return;let g=L[0].parentElement.classList.contains('ac-g')?L[0].parentElement:null;if(!g){g=D.createElement('div');g.className='ac-g';L[0].before(g)}
 L.forEach(r=>{const id=q('[onclick^="A.ex("]',r).getAttribute('onclick').match(/'([^']+)'/)[1],a=S.acc.find(x=>x.id==id);if(!a)return;const k=f9Conta(a),mv=f9Mov(a,M);r.className='prow ac-k'+k.cls;r.style.cssText=k.st;const nm=r.firstElementChild;nm.classList.add('ac-n');
  if(k.n&&k.n.toLowerCase()!=a.n.toLowerCase())nm.insertAdjacentHTML('beforeend','<small>'+esc(k.n)+'</small>');
  r.insertAdjacentHTML('beforeend','<div class="ac-m">'+(mv[2]?'<span>Entrou '+R(mv[0])+'</span><span>Saiu '+R(-mv[1])+'</span>':'<span>Sem movimentação em '+fmtM(M)+'</span>')+'</div>');
  const x=q('[onclick^="A.ex("]',r);x.textContent='Abrir conta';x.setAttribute('aria-label','Abrir '+a.n);
  r.addEventListener('click',e=>{if(!e.target.closest('button'))A.ex(id)});g.append(r)})};
{const ex=A.ex;A.ex=function(){const r=ex.apply(this,arguments);topo();return r}}
/* tela da conta */
window.f9Ext=(a,o)=>{const k=S.bkc===0?{cls:'',st:'',n:f9Conta(a).n}:f9Conta(a),sg=v=>(v<0?'−':v>0?'+':'')+R(Math.abs(v)),dt=d=>d?d.slice(8)+'/'+d.slice(5,7)+(d.slice(0,4)!=M.slice(0,4)?'/'+d.slice(2,4):''):'';
 return'<section class="ax'+k.cls+'" style="'+k.st+'" aria-label="Conta '+esc(a.n)+'"><div class="ax-t"><button type="button" class="ax-b" aria-label="Voltar para Patrimônio" onclick="V=\'pat\';render();scrollTo(0,0)"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>'+ico(a.bank||a.n,a.em)+'<div class="ax-n"><b>'+esc(a.n)+'</b>'+(k.n&&k.n.toLowerCase()!=a.n.toLowerCase()?'<small>'+esc(k.n)+'</small>':'')+'</div>'+atl(a)+'</div>'
 +'<div class="ax-l">Saldo atual</div><div class="ax-s">'+(a.b<0?'−':'')+R(Math.abs(a.b))+'</div>'+lisTag(a)
 +'<div class="ax-g"><div><span>Entradas '+(o.mes?fmtM(M):'(tudo)')+'</span><b>'+R(o.en)+'</b></div><div><span>Saídas '+(o.mes?fmtM(M):'(tudo)')+'</span><b>'+sg(o.sa)+'</b></div></div>'
 +'<div class="ax-a"><button type="button" onclick="A.trf()">Transferir</button><button type="button" onclick="A.bal(\''+a.id+'\')">Editar conta</button></div></section>'
 +'<div class="c ax-m"><h3>Movimentações<span><select aria-label="Período" onchange="EXM=+this.value;render()"><option value="1"'+(o.mes?' selected':'')+'>Só '+fmtM(M)+'</option><option value="0"'+(o.mes?'':' selected')+'>Tudo</option></select></span></h3>'
 +(o.sh.map(x=>'<div class="mvx"><div><b>'+esc(x.n||KN[x.t]||'Movimentação')+'</b><small>'+[dt(x.d),KN[x.t]].filter(Boolean).join(' · ')+'</small></div><div class="mvx-v"><b class="'+(x.v<0?'bad':'ok')+'">'+sg(x.v)+'</b><small>saldo '+(x.bal<0?'−':'')+R(Math.abs(x.bal))+'</small></div>'+(['trf','aj','meta'].includes(x.t)?'<button class="x" aria-label="Desfazer '+esc(x.n||KN[x.t]||'')+'" onclick="A.mvDel(\''+x.id+'\')">🗑</button>':'')+'</div>').join('')||'<p class="mu">Nenhuma movimentação registrada.</p>')
 +(o.mes?'':'<p class="mu" style="font-size:14px">Saldo antes dos registros: '+R(o.op)+'</p>')+'</div>'
 +(o.up.length?'<div class="c ax-m"><h3>A receber nesta conta em '+fmtM(M)+'</h3>'+o.up.map(i=>'<div class="row"><span>'+i.d.slice(8)+'/'+i.d.slice(5,7)+' · '+esc(i.desc)+'</span><b>'+R(i.val)+'</b></div>').join('')+'</div>':'')};
window.f9Cor=a=>{const b=BANKS.find(x=>x[0]==a.bank&&x[0]!='other'),c=a.col||(b&&b[2])||'#820ad1';return'<details class="c ax-c"><summary>Cor desta conta</summary><label><input type="checkbox"'+(S.bkc!==0?' checked':'')+' onchange="S.bkc=this.checked?1:0;save();render()"> Usar a cor do banco nas telas de conta</label><label>Escolher outra cor <input type="color" value="'+esc(c)+'" onchange="A.bcol(\''+a.id+'\',this.value)"></label>'+(a.col?'<button type="button" class="b g2" onclick="A.bcol(\''+a.id+'\',\'\')">Voltar à cor do banco</button>':'')+'</details>'};

/* ---------- Minhas imagens e foto do perfil ---------- */
window.mvPick=k=>{const i=D.createElement('input');i.type='file';i.accept='image/*';i.onchange=()=>mvUp(k,i);i.click()};
window.f9Imgs=c=>'<div class="f8-tls">'+[['inImg','Entrada'],['outImg','Saída']].map(([k,l])=>{const u=c[k];return'<div class="f8-tl"><b>'+l+'</b><div class="f8-ci f9-ct">'+(u?'<img alt="" src="'+u.replace(/"/g,'')+'">':'<span>Sem imagem</span>')+'</div><button type="button" class="b g2" aria-label="'+(u?'Trocar':'Escolher')+' imagem da '+l+'" onclick="mvPick(\''+k+'\')">'+(u?'Trocar':'Escolher')+'</button>'+(u?'<button type="button" class="b g2" aria-label="Remover imagem da '+l+'" onclick="mvSet(\''+k+'\',\'\')">Remover</button>':'')+'</div>'}).join('')+'</div><p class="mu f8-nt">Sem imagem escolhida, aparece o check.</p>';
{const s=window.phShow;window.phShow=function(){const r=s.apply(this,arguments);const b=q('.phb button[onclick="phClear()"]'),e=q('.phb button[onclick="phPick()"]');if(b)b.hidden=!window.PH;if(e)e.textContent=window.PH?'Trocar foto do perfil':'Escolher foto do perfil';return r}}
/* Aparência redesenha a cada escolha: mantém a posição da rolagem */
{const l=A.look;A.look=A.theme=function(){const d=$('dl'),y=d.open&&/^Aparência/.test(TX($('fm')))?d.scrollTop:0;const r=l.apply(this,arguments);if(y)d.scrollTop=y;return r}}

/* ---------- detalhe da categoria: total dela em todo o período, evolução mês a mês e lançamentos ----------
   Soma o mesmo valor de Despesas (vEf), cartão pela fatura que FECHA no mês. Parcela de dívida atrasada reaparece no mês atual como lembrete: aqui conta uma vez só, no mês em que venceu. */
window.f9CatDados=n=>{const cat=i=>(i.cat||'Outros')==n;let a=CUR;const v=m=>{if(m&&/^\d{4}-\d{2}/.test(m)&&m.slice(0,7)<a)a=m.slice(0,7)};(S.tx||[]).forEach(t=>v(t.d));(S.rec||[]).concat(S.inst||[]).forEach(t=>v(t.start));(S.dv||[]).forEach(d=>v(d.dt||d.cd));
 const ja=new Set(),pega=m=>itemsF(m).filter(i=>i.type=='out'&&cat(i)).filter(i=>{if(i.src!='dv')return true;if(ja.has(i.id))return false;ja.add(i.id);return true}),so=l=>Math.round(l.reduce((s,i)=>s+vEf(i),0)*100)/100;let ms=[];for(let m=a;m<=CUR;m=nm(m,1)){const l=pega(m);if(l.length||ms.length)ms.push({m,l,t:so(l)})}
 while(ms.length&&!ms[0].l.length)ms.shift();
 let fim=CUR;(S.inst||[]).forEach(p=>{const u=nm(p.start,(+p.n||1)+1);if(u>fim)fim=u});(S.dv||[]).forEach(d=>{const u=nm((d.dt||d.cd||CUR).slice(0,7),+d.np||1);if(u>fim)fim=u});(S.tx||[]).forEach(t=>{const u=nm(t.d.slice(0,7),1);if(u>fim)fim=u});
 const dep=[];for(let m=nm(CUR,1),k=0;m<=fim&&k<240;m=nm(m,1),k++){const l=pega(m).filter(i=>i.src!='rec');if(l.length)dep.push({m,l,t:so(l)})}
 const T=Math.round(ms.reduce((s,x)=>s+x.t,0)*100)/100;return{n,ms,dep,T,q:ms.reduce((s,x)=>s+x.l.length,0),med:ms.length?T/ms.length:0,max:ms.reduce((b,x)=>!b||x.t>b.t?x:b,null),dT:Math.round(dep.reduce((s,x)=>s+x.t,0)*100)/100}};
window.f9CatM=m=>{CTD.m=CTD.m==m?'':m;CTD.t=0;const y=scrollY,b=q('.cd-b'),x=b?b.scrollLeft:0;render();scrollTo(0,y);const c=q('.cd-b');if(c)c.scrollLeft=x};
window.f9CatT=()=>{CTD.t=1;const y=scrollY;render();scrollTo(0,y)};
window.f9CatV=()=>{const y=CTD.y;V=CTD.de;render();scrollTo(0,y)};
const curto=v=>v>=100000?Math.round(v/1000)+' mil':v>=10000?(v/1000).toFixed(1).replace('.',',')+' mil':Math.round(v).toLocaleString('pt-BR');
VW.catd=()=>{if(!CTD)return VW.desp();const d=f9CatDados(CTD.n),n=CTD.n,at=d.ms[d.ms.length-1],c=(S.cats||[]).find(x=>x.n==n),SVGV='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
 const top=Math.max(1,...d.ms.map(x=>x.t)),sel=d.ms.find(x=>x.m==CTD.m)||null,vis=(sel?[sel]:d.ms.slice().reverse()).filter(x=>x.l.length),k=d.ms.indexOf(sel||at),ant=k>0?d.ms[k-1]:null,ref=sel||at,df=ref&&ant?ref.t-ant.t:0;
 let sobra=CTD.t?1e9:60;const li=i=>{const cd=S.cards.find(x=>x.id==i.card),ac=S.acc.find(x=>x.id==i.acc);return[i.d.slice(8)+'/'+i.d.slice(5,7)+'/'+i.d.slice(2,4),cd?cd.n:ac?ac.n:'',cd?'na fatura':i.paid?'pago':'pendente'].filter(Boolean).join(' · ')};
 return'<section class="ax cd-h" style="--c:'+esc(catCol(n))+'" aria-label="Categoria '+esc(n)+'"><div class="ax-t"><button type="button" class="ax-b" aria-label="Voltar para '+(CTD.de=='dash'?'o Painel':'Despesas')+'" onclick="f9CatV()">'+SVGV+'</button><i class="cd-p" aria-hidden="true"></i><div class="ax-n"><b>'+esc(n)+'</b><small>Categoria</small></div></div>'
 +'<div class="ax-l">Total geral de '+esc(n)+'</div><div class="ax-s">'+R(d.T)+'</div><div class="cd-s">'+(d.ms.length?(d.ms.length>1?'De '+fmtM(d.ms[0].m)+' a '+fmtM(at.m):'Em '+fmtM(at.m))+' · '+d.q+(d.q==1?' lançamento':' lançamentos'):'Nenhum gasto até '+fmtM(CUR))+'</div>'
 +(d.ms.length?'<div class="ax-g cd-g"><div><span>Média por mês</span><b>'+R(d.med)+'</b></div><div><span>Maior mês · '+fmtM(d.max.m)+'</span><b>'+R(d.max.t)+'</b></div><div><span>'+fmtM(CUR)+'</span><b>'+R(at.t)+'</b></div>'+(c&&c.lim?'<div><span>Limite por mês</span><b>'+R(c.lim)+'</b></div>':'')+'</div>':'')+'</section>'
 +(d.ms.length?'<div class="c ax-m"><h3>Evolução mês a mês</h3><div class="cd-b" role="group" aria-label="Gasto por mês em '+esc(n)+'" style="--c:'+esc(catCol(n))+'">'+d.ms.map(x=>'<button type="button" class="cd-m" aria-pressed="'+(sel===x)+'" aria-label="'+fmtM(x.m)+': '+R(x.t).replace(/<[^>]+>/g,'')+'" onclick="f9CatM(\''+x.m+'\')"><span class="cd-n">'+curto(x.t)+'</span><span class="cd-t">'+(x.t>.004?'<i style="height:'+(x.t/top*100).toFixed(1)+'%"></i>':'')+'</span><em>'+fmtM(x.m)+'</em></button>').join('')+'</div>'
 +'<div class="cd-r" aria-live="polite"><b>'+fmtM(ref.m)+'</b><span>'+R(ref.t)+'</span>'+(ant?'<span class="'+(df>.004?'bad':df<-.004?'ok':'mu')+'">'+(Math.abs(df)<.005?'igual a '+fmtM(ant.m):R(Math.abs(df))+(df>0?' a mais que ':' a menos que ')+fmtM(ant.m))+'</span>':'')+'</div><p class="mu f8-nt"><span class="cd-dica" hidden>Arraste o gráfico para o lado para ver os meses anteriores. </span>Toque num mês para ver só os lançamentos dele. Compra no cartão conta no mês em que a fatura fecha.</p></div>':'')
 +'<div class="c ax-m cd-l"><h3>Lançamentos'+(sel?' de '+fmtM(sel.m):'')+(sel?'<button type="button" class="b g2" onclick="f9CatM(\''+sel.m+'\')">Ver todos</button>':'')+'</h3>'
 +(vis.map(x=>{if(sobra<=0)return'';const l=x.l.slice().sort((a,b)=>b.d.localeCompare(a.d));sobra-=l.length;return'<div class="cd-mh"><span>'+fmtM(x.m)+'</span><b>'+R(x.t)+'</b></div>'+l.map(i=>'<div class="mvx" data-go="mes" data-ga="'+esc(JSON.stringify([x.m,n,i.desc]))+'"><div><b>'+esc(i.desc)+'</b><small>'+esc(li(i))+'</small></div><div class="mvx-v"><b>'+R(vEf(i))+'</b></div></div>').join('')}).join('')||'<p class="mu">Nenhum lançamento nesta categoria.</p>')
 +(sobra<=0&&vis.reduce((s,x)=>s+x.l.length,0)>qtd(vis)?'<button type="button" class="b g2 cd-tt" onclick="f9CatT()">Mostrar todos os '+vis.reduce((s,x)=>s+x.l.length,0)+' lançamentos</button>':'')+'</div>'
 +(d.dep.length?'<div class="c ax-m"><h3>Já lançado para depois de '+fmtM(CUR)+'<b>'+R(d.dT)+'</b></h3><p class="mu f8-nt">Parcelas e compras que caem nos próximos meses. Não entram no total geral acima. Gastos fixos futuros não são somados.</p>'+d.dep.map(x=>'<div class="row"><span>'+fmtM(x.m)+'</span><b>'+R(x.t)+'</b></div>').join('')+'</div>':'')
 +'<button type="button" class="b g2 cd-f" data-go="cat" data-ga="'+esc(n)+'">Ver em Despesas de '+fmtM(M)+'</button>'};
/* quantos lançamentos cabem na 1ª leva (meses inteiros até passar de 60) */
const qtd=v=>{let s=60,c=0;for(const x of v){if(s<=0)break;s-=x.l.length;c+=x.l.length}return c};
const catd=()=>{if(V!='catd')return;const b=q('.cd-b');if(b&&!b.dataset.f9){b.dataset.f9=1;b.scrollLeft=b.scrollWidth}const dc=q('.cd-dica');if(dc&&b){const h=b.scrollWidth<=b.clientWidth+1;if(dc.hidden!=h)dc.hidden=h}qa('#v .mvx[data-go]').forEach(e=>alvo(e,e.dataset.go,e.dataset.ga,TX(e)+'. Abrir no mês dele'));const n=qa('#nav button').find(x=>/V='desp'/.test(x.getAttribute('onclick')||''));if(n&&!n.classList.contains('on'))n.classList.add('on')};

const p0=window.dsPost;window.dsPost=function(){const r=p0.apply(this,arguments);try{catd();painel();cats();contas();f9Fit()}catch(e){console.error(e)}return r};
try{render()}catch(e){}
})();
