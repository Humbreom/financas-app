/* ===== Bloco f9 (21/12/2026): contas com a cor do banco, Painel e categorias clicáveis, painéis que se adaptam, imagens e textos =====
   Só leitura dos cálculos: navega, filtra e desenha. Nenhum valor, pagamento ou data é gravado aqui. */
(()=>{const D=document,q=(s,r)=>(r||D).querySelector(s),qa=(s,r)=>[...(r||D).querySelectorAll(s)];
/* ---------- ir para ---------- */
const limpa=(f,k,x)=>{Object.keys(FDEF[k]).forEach(n=>f[n]=Array.isArray(FDEF[k][n])?[]:FDEF[k][n]);Object.assign(f,x)};
const topo=()=>scrollTo(0,0),pisca=e=>{if(!e)return;e.scrollIntoView({block:'center'});e.classList.remove('f9-fl');void e.offsetWidth;e.classList.add('f9-fl')};
window.f9Go=(k,a)=>{let e=null;
 if(k=='receber'){limpa(FI,'FI',{s:'pend'});V='ent'}
 else if(k=='pagar'||k=='item'){limpa(FD,'FD',{o:'all',s:'pend'});V='desp'}
 else if(k=='desp'){limpa(FD,'FD',{o:'all'});V='desp'}
 else if(k=='cat'){limpa(FD,'FD',{o:'all',cs:[a]});V='desp'}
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
 if(!DE)qa('#v .dg [data-go]:not([data-f9])').forEach(e=>alvo(e,e.dataset.go,e.dataset.ga,TX(e)+(e.dataset.go=='cat'?'. Ver estes lançamentos':e.dataset.go=='card'?'. Abrir o cartão':'. Ver em Despesas')));
 qa('#v .dg .row[onclick^="A.ex("]').forEach(e=>alvo(e,'',null,TX(e)+'. Abrir a conta'))};

/* ---------- painéis que se adaptam: cada linha ocupa a largura toda, sem buraco. O tamanho escolhido em Personalizar é a base e não é alterado ---------- */
window.f9Fit=()=>{const g=q('#v .dg');if(!g)return;const L=[...g.children].filter(c=>c.classList.contains('c')&&!c.hidden),w=g.clientWidth;g.classList.toggle('f9-fit',!DE&&w>=560);if(DE||w<560){L.forEach(c=>c.style.removeProperty('grid-column'));return}
 const T=w<1000?[0,6,6,12,12]:w<1500?[0,4,6,8,12]:[0,3,6,6,12];let ln=[],s=0;const fecha=()=>{if(!ln.length)return;let r=12;ln.forEach(([c,n],i)=>{const x=i==ln.length-1?r:Math.round(n*12/s);r-=x;const v='span '+x;if(c.style.gridColumn!=v)c.style.gridColumn=v});ln=[];s=0};
 L.forEach(c=>{const m=/\bs([1-4])\b/.exec(c.className),n=T[m?+m[1]:1];if(s+n>12)fecha();ln.push([c,n]);s+=n});fecha()};
new ResizeObserver(()=>{try{f9Fit()}catch(e){}}).observe($('v'));

/* ---------- categorias em Despesas/Entradas: tocar filtra; mostra o escolhido e o total geral ---------- */
const cats=()=>{if(V!='desp'&&V!='ent')return;qa('#v div[onclick^="toggC("]').forEach(e=>{if(e.dataset.f9)return;const n=(e.getAttribute('onclick').match(/toggC\('([^']*)'/)||[])[1]||'',on=!!q('input:checked',e);alvo(e,'',null,TX(q('.row',e)||e)+(on?'. Escolhida: tocar para tirar':'. Tocar para ver só esta categoria'));e.setAttribute('aria-pressed',on);e.classList.add('f9-cat');e.classList.toggle('on',on);const b=q('input',e);if(b){b.tabIndex=-1;b.setAttribute('aria-hidden','true')}});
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
 +(o.mes?'':'<p class="mu" style="font-size:13px">Saldo antes dos registros: '+R(o.op)+'</p>')+'</div>'
 +(o.up.length?'<div class="c ax-m"><h3>A receber nesta conta em '+fmtM(M)+'</h3>'+o.up.map(i=>'<div class="row"><span>'+i.d.slice(8)+'/'+i.d.slice(5,7)+' · '+esc(i.desc)+'</span><b>'+R(i.val)+'</b></div>').join('')+'</div>':'')};
window.f9Cor=a=>{const b=BANKS.find(x=>x[0]==a.bank&&x[0]!='other'),c=a.col||(b&&b[2])||'#820ad1';return'<details class="c ax-c"><summary>Cor desta conta</summary><label><input type="checkbox"'+(S.bkc!==0?' checked':'')+' onchange="S.bkc=this.checked?1:0;save();render()"> Usar a cor do banco nas telas de conta</label><label>Escolher outra cor <input type="color" value="'+esc(c)+'" onchange="A.bcol(\''+a.id+'\',this.value)"></label>'+(a.col?'<button type="button" class="b g2" onclick="A.bcol(\''+a.id+'\',\'\')">Voltar à cor do banco</button>':'')+'</details>'};

/* ---------- Minhas imagens e foto do perfil ---------- */
window.mvPick=k=>{const i=D.createElement('input');i.type='file';i.accept='image/*';i.onchange=()=>mvUp(k,i);i.click()};
window.f9Imgs=c=>'<div class="f8-tls">'+[['inImg','Entrada'],['outImg','Saída']].map(([k,l])=>{const u=c[k];return'<div class="f8-tl"><b>'+l+'</b><div class="f8-ci f9-ct">'+(u?'<img alt="" src="'+u.replace(/"/g,'')+'">':'<span>Sem imagem</span>')+'</div><button type="button" class="b g2" aria-label="'+(u?'Trocar':'Escolher')+' imagem da '+l+'" onclick="mvPick(\''+k+'\')">'+(u?'Trocar':'Escolher')+'</button>'+(u?'<button type="button" class="b g2" aria-label="Remover imagem da '+l+'" onclick="mvSet(\''+k+'\',\'\')">Remover</button>':'')+'</div>'}).join('')+'</div><p class="mu f8-nt">Sem imagem escolhida, aparece o check.</p>';
{const s=window.phShow;window.phShow=function(){const r=s.apply(this,arguments);const b=q('.phb button[onclick="phClear()"]'),e=q('.phb button[onclick="phPick()"]');if(b)b.hidden=!window.PH;if(e)e.textContent=window.PH?'Trocar foto do perfil':'Escolher foto do perfil';return r}}
/* Aparência redesenha a cada escolha: mantém a posição da rolagem */
{const l=A.look;A.look=A.theme=function(){const d=$('dl'),y=d.open&&/^Aparência/.test(TX($('fm')))?d.scrollTop:0;const r=l.apply(this,arguments);if(y)d.scrollTop=y;return r}}

const p0=window.dsPost;window.dsPost=function(){const r=p0.apply(this,arguments);try{painel();cats();contas();f9Fit()}catch(e){console.error(e)}return r};
try{render()}catch(e){}
})();
