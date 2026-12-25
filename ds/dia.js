/* Virada do dia e do mês com o app aberto. No iPhone o app fica dias em segundo plano sem recarregar.
   Só muda o "hoje" e, se a pessoa estava no mês atual, o mês da tela. Nenhuma data gravada é tocada. */
(()=>{const hoje=()=>diaL(new Date());let H=hoje(),T;
/* com formulário aberto ou campo em edição, espera: o lançamento termina no dia em que começou */
const ocupado=()=>{if(document.querySelector('dialog[open]'))return true;const a=document.activeElement;return!!(a&&a.closest&&a.closest('#v,header')&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&!/^(range|checkbox|radio|button)$/.test(a.type))};
const vira=()=>{const h=hoje();if(h===H||ocupado())return false;const a=CUR;H=h;NOW=new Date();CUR=h.slice(0,7);SD=NOW.getDate();
 if(CUR!==a){if(M===a)M=CUR;if(MB===a)MB=CUR}return true};
const r0=render;render=function(){vira();return r0.apply(this,arguments)};
const ver=()=>{const m=M;if(!vira())return;const y=scrollY;render();if(M===m)scrollTo(0,y);const t=$('ts');if(M!==m&&t&&t.hidden)toast('Virou o mês: agora é '+fmtM(M)+'.')};
const arma=()=>{clearTimeout(T);const n=new Date();T=setTimeout(()=>{ver();arma()},new Date(n.getFullYear(),n.getMonth(),n.getDate()+1,0,0,1)-n)};
document.addEventListener('visibilitychange',()=>{if(!document.hidden){ver();arma()}});
for(const e of ['pageshow','focus'])window.addEventListener(e,()=>{ver();arma()});
document.addEventListener('close',()=>setTimeout(ver,0),true);document.addEventListener('focusout',()=>setTimeout(ver,0));arma()})();
