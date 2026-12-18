/* ===== Sistema de design 7.0 · casca e Painel. Só leitura dos cálculos existentes (finMes, items, sumF, avisoList). ===== */
(()=>{const H=document.documentElement;H.dataset.ds='7';
const modo=()=>{H.dataset.mode=H.style.colorScheme=='light'?'c':'e'};const a0=applyTheme;applyTheme=function(){const x=a0.apply(this,arguments);modo();return x};modo();
const sgn=(v,pos)=>(v<0?'−':pos?'+':'')+R(Math.abs(v));
window.dsHero=m=>{const f=finMes(m),rc=f.rcT,dc=f.dcT,so=rc-dc,pc=rc>0?Math.round(dc/rc*100):null,hot=pc!=null&&pc>=90;
 const ring=pc==null?'':'<svg viewBox="0 0 46 46" aria-hidden="true"><circle class="bg" cx="23" cy="23" r="19" pathLength="100"/><circle class="fg'+(hot?' hot':'')+'" cx="23" cy="23" r="19" pathLength="100" stroke-dasharray="'+Math.min(100,pc)+' 100"/></svg>';
 const hp=pc==null?'<p><b>Sem receitas lançadas</b><br>Lance as receitas do mês para ver a saúde.</p>':'<p><b>'+pc+'% das receitas</b> já foi para despesas'+(so>=0?' · sobra '+R(so):' · faltam '+R(-so))+'</p>';
 const t=(cl,l,v,s,vc)=>'<div class="ds-t '+cl+'"><div class="l">'+l+'</div><div class="v '+(vc||'')+'">'+v+'</div>'+(s?'<div class="s">'+s+'</div>':'')+'</div>';
 const more=[['Agendado (já pago, cai na data)',f.ag,Math.abs(f.ag)>.004],['A receber de pessoas (parte deles)',f.meD,1],['Se todos me pagarem',f.todos,1]].filter(x=>x[2]).map(x=>'<div class="r"><span>'+x[0]+'</span><b class="'+(x[1]<0?'bad':'')+'">'+sgn(x[1])+'</b></div>').join('');
 return'<section class="ds-hero" aria-label="Situação do mês">'
 +'<div class="top"><span>Saldo hoje nas contas</span><span class="live">ao vivo · '+fmtM(m)+'</span></div>'
 +'<div class="big'+(f.sal<0?' neg':'')+'">'+sgn(f.sal)+'</div>'
 +'<div class="ds-health">'+ring+hp+'</div>'
 +'<div class="ds-tiles">'
 +t('in','+ Ainda vai entrar',sgn(f.eP,1),'receitas a receber','ok')
 +t('out','− Ainda vai sair',sgn(-f.sA),f.fA>0?'contas '+R(f.cA)+' · faturas '+R(f.fA):'contas a pagar','bad')
 +t('res','Resultado do mês',sgn(so,1),'receitas − despesas',so<0?'bad':'ok')
 +t('fim'+(f.fim<0?' neg':''),'Saldo no fim do mês',sgn(f.fim),'se tudo acontecer')
 +'</div>'
 +'<details class="ds-more"><summary>Mais detalhes do mês</summary>'+more
 +'<div class="n">Caixa do mês (inclui resgates, aportes, ajustes e dívidas): entradas '+R(f.eT)+' − saídas '+R(f.sT)+' = <b>'+R(f.res)+'</b></div>'+foraTxt(f)+'</details>'
 +'</section>'};
window.dsAlert=()=>{const l=avisoList();if(!l.length)return'';const a=l[0][1];
 return'<div class="ds-al" role="status"><span class="dot" aria-hidden="true"></span>'+(l.length==1?'<span class="tx">'+esc(a)+'</span>':'<details><summary><span class="tx">'+esc(a)+'<small>e mais '+(l.length-1)+' aviso'+(l.length>2?'s':'')+'</small></span></summary><ul>'+l.slice(1).map(x=>'<li class="'+x[0]+'">'+esc(x[1])+'</li>').join('')+'</ul></details>')+'</div>'};
/* gráfico de fluxo: barras por mês, toque mostra o valor */
window.DSF=null;
window.dsFlux=()=>{const ms=[...Array(6)].map((_,k)=>nm(M,k-5)),E=ms.map(m=>sumF(items(m),'in')),Sd=ms.map(m=>sumF(items(m),'out')),top=Math.max(1,...E,...Sd),sel=ms.includes(DSF)?DSF:M;
 const bars=ms.map((m,i)=>'<button class="fx-b" type="button" aria-pressed="'+(m==sel)+'" aria-label="'+fmtM(m)+': receitas '+R(E[i])+', despesas '+R(Sd[i])+'" onclick="dsFluxSel(\''+m+'\')"><span class="p"><i class="in" style="height:'+(E[i]/top*100).toFixed(1)+'%"></i><i class="out" style="height:'+(Sd[i]/top*100).toFixed(1)+'%"></i></span><em>'+fmtM(m).slice(0,3)+'</em></button>').join('');
 const k=ms.indexOf(sel),so=E[k]-Sd[k],empty=!E[k]&&!Sd[k];
 return'<div class="fx" role="group" aria-label="Receitas e despesas dos últimos 6 meses">'+bars+'</div><div class="fx-r" aria-live="polite"><span class="k">'+fmtM(sel)+'</span>'+(empty?'<span class="mu">Sem registro neste mês</span>':'<span>Receitas <b class="ok">+'+R(E[k])+'</b></span><span>Despesas <b class="bad">−'+R(Sd[k])+'</b></span><span>Sobra <b class="'+(so<0?'bad':'ok')+'">'+(so<0?'−':'+')+R(Math.abs(so))+'</b></span>')+'</div><div class="fx-lg"><span style="--c:var(--ok)">Receitas</span><span style="--c:var(--bad)">Despesas</span><span>toque num mês</span></div>'};
window.dsFluxSel=m=>{DSF=m;const c=document.querySelector('.k-fx');if(c){const h=c.querySelector('h3');c.innerHTML='';c.append(h);c.insertAdjacentHTML('beforeend',dsFlux());dsPost(c)}};
/* gastos por categoria: cor da própria categoria */
const catCol=n=>((S.cats||[]).find(c=>c.n==n)||{}).col||'var(--info)';
window.dsCats=c=>{const by={};c.L.filter(i=>i.type=='out'&&nat(i)=='fluxo').forEach(i=>by[i.cat]=(by[i.cat]||0)+vEf(i));const D=Object.entries(by).sort((a,b)=>b[1]-a[1]).slice(0,6),T=D.reduce((s,x)=>s+x[1],0);
 return D.map(x=>'<div class="ct-r" style="--c:'+esc(catCol(x[0]))+'"><div class="ct-h"><span class="n"><i aria-hidden="true"></i>'+esc(x[0])+'</span><span class="v"><small>'+Math.round(x[1]/T*100)+'%</small>'+R(x[1])+'</span></div><div class="ct-b"><i style="width:'+(x[1]/D[0][1]*100).toFixed(1)+'%"></i></div></div>').join('')||'<span class="mu">Sem despesas neste mês.</span>'};
if(typeof WG!='undefined'){WG.fluxo.f=dsFlux;WG.cats.f=dsCats;const ah=WG.avisos.hide;WG.avisos.hide=c=>V=='dash'?true:(ah?ah(c):false)}
/* Painel reorganizado: aviso discreto → herói → blocos */
const _d=VW.dash;VW.dash=()=>{const x=_d();const i=x.indexOf('<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px">');const rest=i>=0?x.slice(i):x;return dsAlert()+dsHero(M)+rest.replace('<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px">','<div class="ds-bar" style="display:flex;justify-content:space-between;align-items:center;gap:12px">')};
/* centavos menores e marca do gráfico */
const CT=/^(.*?)(,\d{2})$/;window.dsPost=root=>{(root||document).querySelectorAll('.mz:not([data-ct])').forEach(e=>{const t=e.textContent,m=t.match(CT);e.dataset.ct=1;if(m&&e.childNodes.length==1){e.textContent=m[1];const s=document.createElement('span');s.className='ct';s.textContent=m[2];e.append(s)}});
 const v=document.getElementById('v');if(v&&V=='dash')v.querySelectorAll('.dg>.c').forEach(c=>{const h=(c.querySelector('h3')||{}).textContent||'';c.classList.toggle('k-fx',/^Receitas e despesas/.test(h))})};
const r0=render;render=function(){const x=r0.apply(this,arguments);modo();requestAnimationFrame(()=>dsPost());return x};
new MutationObserver(()=>{clearTimeout(window._dsT);window._dsT=setTimeout(()=>dsPost(),30)}).observe(document.body,{childList:true,subtree:true});
})();
