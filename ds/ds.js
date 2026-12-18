/* ===== Sistema de design 7.0 · casca e Painel. Só leitura dos cálculos existentes (finMes, items, sumF, avisoList). ===== */
(()=>{const H=document.documentElement;H.dataset.ds='7';
const modo=()=>{H.dataset.mode=H.style.colorScheme=='light'?'c':'e'};const a0=applyTheme;applyTheme=function(){const x=a0.apply(this,arguments);modo();return x};modo();
const NB='\u00a0',isZ=v=>Math.abs(v)<.005,sgn=(v,pos)=>isZ(v)?R(0):(v<0?'−':pos?'+':'')+R(Math.abs(v)),zc=(v,c)=>isZ(v)?'zero':c;
window.dsHero=m=>{const f=finMes(m),rc=f.rcT,dc=f.dcT,so=rc-dc,pc=rc>0?Math.round(dc/rc*100):null,hot=pc!=null&&pc>=90;
 const ring=pc==null?'':'<svg viewBox="0 0 46 46" aria-hidden="true"><circle class="bg" cx="23" cy="23" r="19" pathLength="100"/><circle class="fg'+(hot?' hot':'')+'" cx="23" cy="23" r="19" pathLength="100" stroke-dasharray="'+Math.min(100,pc)+' 100"/></svg>';
 const hp=pc==null?'<p><b>Sem receitas lançadas</b><br>Lance as receitas do mês para ver a saúde.</p>':'<p><b>'+pc+'%'+NB+'das'+NB+'receitas</b>'+NB+'já foi para despesas'+(so>=0?' · sobra'+NB+R(so):' · faltam'+NB+R(-so))+'</p>';
 const t=(cl,l,v,s,vc)=>'<div class="ds-t '+cl+'"><div class="l">'+l+'</div><div class="v '+(vc||'')+'">'+v+'</div>'+(s?'<div class="s">'+s+'</div>':'')+'</div>';
 const more=[['Agendado (já pago, cai na data)',f.ag,Math.abs(f.ag)>.004],['A receber de pessoas (parte deles)',f.meD,1],['Se todos me pagarem',f.todos,1]].filter(x=>x[2]).map(x=>'<div class="r"><span>'+x[0]+'</span><b class="'+(x[1]<0?'bad':'')+'">'+sgn(x[1])+'</b></div>').join('');
 return'<section class="ds-hero" aria-label="Situação do mês">'
 +'<div class="top"><span>Saldo hoje nas contas<button class="ds-eye" type="button" aria-label="Ocultar ou mostrar valores" onclick="document.getElementById(\'veye\').click()"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></button></span><span class="live">ao vivo · '+fmtM(m)+'</span></div>'
 +'<div class="big'+(f.sal<0?' neg':'')+'">'+sgn(f.sal)+'</div>'
 +'<div class="ds-health">'+ring+hp+'</div>'
 +'<div class="ds-tiles">'
 +t('in','+ Ainda vai entrar',sgn(f.eP,1),isZ(f.eP)?'nada a receber':'receitas a receber',zc(f.eP,'ok'))
 +t('out','− Ainda vai sair',sgn(-f.sA),f.fA>0?'contas'+NB+R(f.cA)+' · faturas'+NB+R(f.fA):isZ(f.sA)?'nada a pagar':'contas a pagar',zc(f.sA,'bad'))
 +t('res','Resultado do mês',sgn(so,1),'receitas − despesas',zc(so,so<0?'bad':'ok'))
 +t('fim'+(f.fim<0?' neg':''),'Saldo no fim do mês',sgn(f.fim),'se tudo acontecer')
 +'</div>'
 +'<details class="ds-more"><summary>Mais detalhes do mês</summary>'+more
 +'<div class="n">Caixa do mês (inclui resgates, aportes, ajustes e dívidas): entradas'+NB+R(f.eT)+' − saídas'+NB+R(f.sT)+' ='+NB+'<b>'+R(f.res)+'</b></div>'+foraTxt(f)+'</details>'
 +'</section>'};
window.DSA=false;
window.dsAlert=()=>{const l=avisoList();if(!l.length)return'';const a=l[0][1],dest=/atrasad|vence|pagar/i.test(a)?'desp':/Cartão/i.test(a)?'cart':'';
 const act=l.length>1?'DSA=!DSA;render()':dest?"V='"+dest+"';render();scrollTo(0,0)":'';const go=l.length>1?(DSA?'Fechar':'Ver todos'):dest=='desp'?'Ver contas':dest=='cart'?'Ver cartão':'';
 return'<button type="button" class="ds-al" '+(act?'onclick="'+act+'"':'')+' aria-label="Aviso: '+esc(a)+'"><span class="dot" aria-hidden="true">!</span><span class="tx">'+esc(a)+(l.length>1?'<small>e mais '+(l.length-1)+' aviso'+(l.length>2?'s':'')+'</small>':'')+'</span>'+(go?'<span class="go">'+go+' ›</span>':'')+'</button>'
 +(l.length>1&&DSA?'<div class="ds-al-l c">'+l.map(x=>'<div class="row"><span class="'+x[0]+'">'+esc(x[1])+'</span></div>').join('')+'</div>':'')};
/* gráfico de fluxo: barras por mês, toque mostra o valor */
window.DSF=null;
window.dsFlux=()=>{const ms=[...Array(6)].map((_,k)=>nm(M,k-5)),E=ms.map(m=>sumF(items(m),'in')),Sd=ms.map(m=>sumF(items(m),'out')),top=Math.max(1,...E,...Sd),sel=ms.includes(DSF)?DSF:M;
 const ND=ms.map(m=>!items(m).length);const bar=(v,c)=>'<i class="'+c+(isZ(v)?' z':'')+'" style="height:'+(v/top*100).toFixed(1)+'%"></i>';
 const bars=ms.map((m,i)=>'<button class="fx-b'+(ND[i]?' nd':'')+'" type="button" aria-pressed="'+(m==sel)+'" aria-label="'+fmtM(m)+(ND[i]?': sem registro':': receitas '+R(E[i])+', despesas '+R(Sd[i]))+'" onclick="dsFluxSel(\''+m+'\')"><span class="p">'+(ND[i]?'':bar(E[i],'in')+bar(Sd[i],'out'))+'</span><em>'+(ND[i]?'s/ reg.':fmtM(m).slice(0,3))+'</em></button>').join('');
 const k=ms.indexOf(sel),so=E[k]-Sd[k],empty=ND[k],vv=(v,c,sg)=>isZ(v)?'<b class="z">'+R(0)+'</b>':'<b class="'+c+'">'+sg+R(Math.abs(v))+'</b>';
 return'<div class="fx" role="group" aria-label="Receitas e despesas dos últimos 6 meses">'+bars+'</div><div class="fx-r" aria-live="polite"><span class="k">'+fmtM(sel)+'</span>'+(empty?'<span>Sem registro neste mês: nenhum lançamento, receita ou despesa (o app ainda não tinha dados aqui).</span>':'<span>Receitas'+NB+vv(E[k],'ok','+')+'</span><span>Despesas'+NB+vv(Sd[k],'bad','−')+'</span><span>Sobra'+NB+vv(so,so<0?'bad':'ok',so<0?'−':'+')+'</span>')+'</div><div class="fx-lg"><span style="--c:var(--ok)">Receitas</span><span style="--c:var(--bad)">Despesas</span><span>Toque num mês para ver os valores</span></div>'};
window.dsFluxSel=m=>{DSF=m;const c=document.querySelector('.k-fx');if(c){const h=c.querySelector('h3');c.innerHTML='';c.append(h);c.insertAdjacentHTML('beforeend',dsFlux());dsPost(c)}};
/* gastos por categoria: cor da própria categoria */
const hx=c=>{const m=/^#?([0-9a-f]{6})$/i.exec(c||'');if(!m)return null;const n=parseInt(m[1],16),r=(n>>16&255)/255,g=(n>>8&255)/255,b=(n&255)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;let h=0,s2=0;if(d){s2=d/(1-Math.abs(2*l-1));h=mx==r?((g-b)/d)%6:mx==g?(b-r)/d+2:(r-g)/d+4;h=(h*60+360)%360}return[h,s2,l]};
const catCol=n=>{const c=((S.cats||[]).find(c=>c.n==n)||{}).col,v=hx(c);if(!v)return'var(--info)';let[h,s2,l]=v;if(h>=62&&h<=100&&s2>.5)h=44;const dk=H.dataset.mode=='e';l=dk?Math.max(l,.6):Math.min(l,.44);s2=Math.min(s2,.75);return'hsl('+h.toFixed(0)+','+(s2*100).toFixed(0)+'%,'+(l*100).toFixed(0)+'%)'};window.catCol=catCol;
window.dsCats=c=>{const by={};c.L.filter(i=>i.type=='out'&&nat(i)=='fluxo').forEach(i=>by[i.cat]=(by[i.cat]||0)+vEf(i));const D=Object.entries(by).sort((a,b)=>b[1]-a[1]).slice(0,6),T=D.reduce((s,x)=>s+x[1],0);
 return D.map(x=>'<div class="ct-r" style="--c:'+esc(catCol(x[0]))+'"><div class="ct-h"><span class="n"><i aria-hidden="true"></i>'+esc(x[0])+'</span><span class="v"><small>'+Math.round(x[1]/T*100)+'%</small>'+R(x[1])+'</span></div><div class="ct-b"><i style="width:'+(x[1]/D[0][1]*100).toFixed(1)+'%"></i></div></div>').join('')||'<span class="mu">Sem despesas neste mês.</span>'};
if(typeof WG!='undefined'){WG.fluxo.f=dsFlux;WG.cats.f=dsCats;
 WG.pagar.f=c=>c.L.filter(i=>i.type=='out'&&!i.paid&&!i.card).sort((a,b)=>a.d.localeCompare(b.d)).slice(0,5).map(i=>{const late=i.d<td(),z=isZ(i.val);return'<div class="row"><span>'+esc(i.desc)+'<div class="'+(late?'bad':'mu')+'" style="font-size:12.5px">'+(late?'Atrasada · ':'Vence ')+i.d.slice(8)+'/'+i.d.slice(5,7)+'</div></span><span style="display:flex;align-items:center;gap:8px"><b>'+R(i.val)+'</b>'+(z?'<span class="ds-wait" title="Recorrente sem valor no mês">aguardando valor</span>':stb(i))+'</span></div>'}).join('')||'<span class="mu">Nada pendente neste mês.</span>';
 WG.metas.f=()=>S.goals.map(g=>{const p=g.tgt>0?Math.min(100,Math.round(g.sv/g.tgt*100)):0;return'<div class="mt-r"><div class="mt-h"><span>'+(g.em?g.em+' ':'')+esc(g.n)+'</span><b>'+R(g.sv)+' de'+NB+R(g.tgt)+'</b></div>'+prog(g.sv,g.tgt,'var(--ok)')+'<div class="mt-s">'+p+'% guardado · falta'+NB+R(Math.max(0,g.tgt-g.sv))+'</div></div>'}).join('')||'<span class="mu">Nenhuma meta.</span>';const ah=WG.avisos.hide;WG.avisos.hide=c=>V=='dash'?true:(ah?ah(c):false)}
if(typeof DW1!='undefined'){DW1.splice(0,DW1.length,...[['pagar',1],['fluxo',3],['cats',1],['cartoes',1],['contas',1],['metas',1]].map(x=>({id:x[0],s:x[1]})))}
/* Painel reorganizado: aviso discreto → herói → blocos */
const _d=VW.dash;VW.dash=()=>{const x=_d();const i=x.indexOf('<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px">');const rest=i>=0?x.slice(i):x;return dsAlert()+dsHero(M)+rest.replace('<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px">','<div class="ds-bar" style="display:flex;justify-content:space-between;align-items:center;gap:12px">')};
/* iniciais únicas por conta/cartão */
const i0=ini,h0=hcol;let UQ={},DUP=new Set();const uq=()=>{UQ={};DUP=new Set();const used={};[...(S.acc||[]),...(S.cards||[])].forEach(a=>{const n=String(a.n||'').trim();if(!n)return;let b=i0(n);if(used[b]){DUP.add(n);const L=n.replace(/\s+/g,'');for(let k=1;k<L.length;k++){const c=(L[0]+L[k]).toUpperCase();if(!used[c]){b=c;break}}}used[b]=1;UQ[n]=b})};
ini=n=>UQ[String(n).trim()]||i0(n);hcol=n=>{if(!DUP.has(String(n).trim()))return h0(n);const m=/hsl\((\d+)/.exec(h0(n));return'hsl('+((+m[1]+150)%360)+',55%,40%)'};
/* centavos menores e marca do gráfico */
const CT=/^(.*?)(,\d{2})$/;window.dsPost=root=>{['v','ds-saldos'].forEach(id=>{const e=document.getElementById(id);if(e)nbsp(e)});const hd=document.querySelector('header');if(hd)nbsp(hd);(root||document).querySelectorAll('.mz:not([data-ct])').forEach(e=>{const t=e.textContent,m=t.match(CT);e.dataset.ct=1;if(m&&e.childNodes.length==1){e.textContent=m[1];const s=document.createElement('span');s.className='ct';s.textContent=m[2];e.append(s)}});
 const v=document.getElementById('v');if(v&&V=='dash')v.querySelectorAll('.dg>.c').forEach(c=>{const h=(c.querySelector('h3')||{}).textContent||'';c.classList.toggle('k-fx',/^Receitas e despesas/.test(h))})};
const nbsp=root=>{const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const L=[];while(tw.nextNode())L.push(tw.currentNode);L.forEach(n=>{let t=n.nodeValue;if(!t)return;if(n.previousSibling&&n.previousSibling.nodeType==1&&/^ /.test(t))t='\u00a0'+t.slice(1);if(n.nextSibling&&n.nextSibling.nodeType==1&&/ $/.test(t))t=t.slice(0,-1)+'\u00a0';if(t!==n.nodeValue)n.nodeValue=t})};window.dsNbsp=nbsp;
const saldos=()=>{const sx=document.querySelector('#tot .saldos'),old=document.getElementById('ds-saldos');if(old)old.remove();if(sx){sx.id='ds-saldos';sx.className='';document.querySelector('header').after(sx)}};
const sbw=()=>{const b=document.getElementById('sbar');if(b&&!b.parentElement.classList.contains('sbw')){const w=document.createElement('div');w.className='sbw';b.before(w);w.append(b);b.addEventListener('scroll',()=>w.classList.toggle('fim',b.scrollLeft+b.clientWidth>=b.scrollWidth-4),{passive:true})}};
const r0=render;render=function(){uq();const x=r0.apply(this,arguments);H.dataset.v=V;modo();saldos();sbw();dsPost();requestAnimationFrame(()=>dsPost());return x};
new MutationObserver(()=>{clearTimeout(window._dsT);window._dsT=setTimeout(()=>dsPost(),30)}).observe(document.body,{childList:true,subtree:true});
/* Aparência: identidade fixa, só claro, escuro ou sistema */
const a1=applyTheme;applyTheme=function(){const t=S.th||{};if(t.p=='Sistema'){const k=S.th;S.th={p:matchMedia('(prefers-color-scheme: dark)').matches?'Minimal escuro':'Minimal'};try{a1()}finally{S.th=k}}else a1();modo()};
try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{if((S.th||{}).p=='Sistema')applyTheme()})}catch(e){}
const cur=()=>{const p=(S.th||{}).p;return p=='Sistema'?'s':H.dataset.mode};
A.look=A.theme=()=>{const o=[['c','Claro','Fundo claro, números em petróleo'],['e','Escuro','Fundo carvão com superfícies petróleo'],['s','Sistema','Segue o modo claro ou escuro do aparelho']];$('dl').style.width='min(420px,94vw)';
 $('fm').innerHTML='<b>Aparência</b><p class="mu" style="margin:6px 0 12px">A identidade do app é fixa. Escolha só o modo.</p><div class="ds-ap">'+o.map(x=>'<button type="button" class="ds-apb" aria-pressed="'+(cur()==x[0])+'" onclick="dsAp(\''+x[0]+'\')"><b>'+x[1]+'</b><small>'+x[2]+'</small></button>').join('')+'</div><div style="margin-top:14px;text-align:right"><button type="button" class="b" onclick="$(\'dl\').close()">Concluir</button></div>';$('dl').showModal()};
window.dsAp=k=>{S.th={p:k=='s'?'Sistema':k=='e'?'Minimal escuro':'Minimal'};save();applyTheme();render();A.look()};
})();
