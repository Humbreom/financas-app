/* ===== Interações modernas (bloco mv) =====
   Regra de ouro: aqui só se lê o estado. Nenhuma função deste bloco escreve em S, muda valor, data, conta ou status.
   Toda animação é curta (150–350 ms; confirmação de salvar fica 4 s, some no primeiro toque ou tecla), pode ser interrompida e nunca bloqueia salvar, pagar ou desfazer.
   "Reduzir movimento" do aparelho: sem partículas, sem contagem, só opacidade. */
(()=>{const H=document.documentElement,D=document;
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const LS='finMv',DEF={img:'xadrez',kb:false,inImg:'',outImg:''};
const cfg=()=>{try{return Object.assign({},DEF,JSON.parse(localStorage.getItem(LS)||'{}'))}catch(e){return Object.assign({},DEF)}};
const setCfg=o=>{try{localStorage.setItem(LS,JSON.stringify(Object.assign(cfg(),o)))}catch(e){}};
const later=(f,ms)=>setTimeout(()=>{try{f()}catch(e){}},ms);
const reflow=el=>void el.offsetWidth;
const replay=(el,c,ms)=>{if(!el)return;el.classList.remove(c);reflow(el);el.classList.add(c);clearTimeout(el._mvT&&el._mvT[c]);(el._mvT=el._mvT||{})[c]=setTimeout(()=>el.classList.remove(c),ms)};
let lastInput=0,lastTap=null;
D.addEventListener('input',e=>{if(e.target&&e.target.closest&&e.target.closest('#v,#sbar,header'))lastInput=Date.now()},true);
D.addEventListener('pointerdown',e=>{const c=e.target.closest&&e.target.closest('.qs-c');if(c){const r=c.getBoundingClientRect();lastTap={t:Date.now(),v:c.dataset.v,x:e.clientX-r.left,y:e.clientY-r.top}}},true);

/* ---------- números que contam (só no desenho; o texto real nunca muda) ---------- */
const MONEY=/([−+\-]?)\s*R\$[\s\u00a0]?([\d.]+),(\d{2})/,PCT=/(\d{1,4})%/;
const parse=t=>{t=String(t||'');let m=t.match(MONEY);if(m)return {k:'m',v:(+m[2].replace(/\./g,'')*100+ +m[3])*(m[1]=='−'||m[1]=='-'?-1:1)};m=t.match(PCT);if(m)return {k:'p',v:+m[1]};return null};
const fmtMoney=c=>{const a=Math.abs(Math.round(c));return Math.floor(a/100).toLocaleString('pt-BR')+','+String(a%100).padStart(2,'0')};
const shown=(t,k,v)=>k=='m'?t.replace(MONEY,(s,sg,i,d)=>s.replace(i+','+d,fmtMoney(v))):t.replace(PCT,Math.round(v)+'%');
const plain=el=>[...el.childNodes].every(n=>n.nodeType==3);
/* Contagem (7.5): só a parte inteira conta; os centavos já são os finais desde o 1º quadro.
   Desenho em linha (sem sobreposição possível): o texto real fica com fonte 0 e os pseudo-elementos ocupam o mesmo lugar,
   com a largura final reservada. O texto do DOM nunca muda. */
const INT=/\d[\d.]*/;
const split=tg=>{const ct=tg.querySelector&&tg.querySelector(':scope>.ct');const full=tg.textContent;if(ct)return {r:full.slice(0,full.length-ct.textContent.length),c:ct.textContent};
 if(tg.classList&&tg.classList.contains('mz')){const m=full.match(/^(.*?)(,\d{2})$/);if(m)return {r:m[1],c:m[2]}}return {r:full,c:''}};
const FROZ=['margin-top','margin-right','margin-bottom','margin-left','padding-top','padding-right','padding-bottom','padding-left'];
const unc=tg=>{if(!tg)return;if(tg._mvSt!=null){tg.setAttribute('style',tg._mvSt);if(!tg._mvSt)tg.removeAttribute('style');tg._mvSt=null}tg.classList.remove('mv-c','mv-cp');tg.removeAttribute('data-mvi');tg.removeAttribute('data-mvc');tg.style.removeProperty('--mvfs');tg.style.removeProperty('min-width');tg.style.removeProperty('min-height')};
const count=(el,from,dur)=>{if(RM()||!el||from==null)return;const p=parse(el.textContent);if(!p)return;
 const to=p.k=='m'?Math.trunc(Math.abs(p.v)/100):p.v,fr=p.k=='m'?Math.trunc(Math.abs(from)/100):from;
 if(p.k=='m'&&from!==0&&(from<0)!=(p.v<0))return;if(fr===to)return;
 let tg=null,t0=null;
 const paint=v=>{const n=el.querySelector('.mz')||el;if(n!==tg){unc(tg);tg=n;const cs=getComputedStyle(tg),r=tg.getBoundingClientRect();tg._mvSt=tg.getAttribute('style')||'';if(p.k=='m'){FROZ.forEach(k=>tg.style.setProperty(k,cs.getPropertyValue(k)));/* margens em em não somem com a fonte 0 */tg.style.setProperty('--mvfs',cs.fontSize);tg.style.minWidth=r.width+'px';if(cs.display=='block')tg.style.minHeight=r.height+'px';tg.classList.add('mv-c')}else tg.classList.add('mv-cp')/* percentual: texto real invisível no lugar, desenho preso à caixa dele (não sai nem sobrepõe) */}
  const s=split(tg),txt=s.r.replace(INT,p.k=='m'?Math.round(v).toLocaleString('pt-BR'):String(Math.round(v)));tg.setAttribute('data-mvi',txt);tg.setAttribute('data-mvc',s.c)};
 const go=now=>{if(!el.isConnected){unc(tg);return}if(t0==null)t0=now;const x=Math.min(1,(now-t0)/dur);if(x>=1){unc(tg);return}const e=1-Math.pow(1-x,3);paint(fr+(to-fr)*e);requestAnimationFrame(go)};
 queueMicrotask(()=>{if(!el.isConnected)return;paint(fr);requestAnimationFrame(go)})};
const OPEN_N='.ds-hero .big,.ds-t .v,.gr-p,.ds-health b,.cc-big,.pt-liq b,.pq-n b,.pn-n,.pn-rb b,.pn-T';
const CHG_N=OPEN_N+',.lx-foot b,.foot>span>b,.lx-h>b,.ct-h .v,.mt-h b,.tot b';
const numKey=(el,i)=>i;
const numSnap=()=>{const o=[];D.querySelectorAll('#v :is('+CHG_N+')').forEach(el=>{const p=parse(el.textContent);o.push(p?{s:sel(el),v:p.v}:null)});return o};
const sel=el=>(el.closest('[class]')&&el.className)+'|'+el.tagName+'|'+(el.parentElement&&el.parentElement.className);

/* ---------- gráficos e barras: uma vez ao abrir a tela ---------- */
let io=null;
const charts=()=>{if(io)io.disconnect();const items=[];const v=$('v');if(!v)return;
 v.querySelectorAll('.fx').forEach(g=>g.querySelectorAll('.fx-b').forEach((b,i)=>b.querySelectorAll('i:not(.z)').forEach(x=>items.push([x,'mv-gy',Math.min(i*30,180)]))));
 v.querySelectorAll('.ct-b>i,.bar>i,.cc-pb>*,.pq-pb>*,.pt-bar').forEach((x,i)=>items.push([x,'mv-gx',Math.min(i*25,150)]));
 v.querySelectorAll('svg[viewBox]').forEach(g=>{const vb=g.getAttribute('viewBox');if(/^0 0 24 24$/.test(vb))return;
  g.querySelectorAll('rect:not(.nrb)').forEach((r,i)=>{if(r.closest('clipPath,defs'))return;const w=+r.getAttribute('width')||0,h=+r.getAttribute('height')||0;if(!w||!h)return;items.push([r,w>h*1.5?'mv-gx':'mv-gy',Math.min(i*20,160)])});
  g.querySelectorAll('polyline,path.ln').forEach(l=>items.push([l,'draw',0]));
  g.querySelectorAll('polygon').forEach(l=>items.push([l,'mv-fade',120]));
  g.querySelectorAll('circle.fg').forEach(c=>items.push([c,'ring',0]))});
 v.querySelectorAll('.cg .cd').forEach((c,i)=>items.push([c,'mv-lit',Math.min(i*10,320)]));
 if(!items.length||RM())return;
 const run=([el,k,d])=>{if(k=='draw'){try{const L=el.getTotalLength();if(L>0)el.animate([{strokeDasharray:L,strokeDashoffset:L},{strokeDasharray:L,strokeDashoffset:0}],{duration:350,easing:'cubic-bezier(.2,.8,.2,1)'})}catch(e){}return}
  if(k=='ring'){const da=el.getAttribute('stroke-dasharray')||getComputedStyle(el).strokeDasharray;const m=String(da).match(/[\d.]+/);if(m)el.animate([{strokeDasharray:'0 100'},{strokeDasharray:da}],{duration:350,easing:'cubic-bezier(.2,.8,.2,1)'});return}
  el.style.setProperty('--mvd',d+'ms');el.classList.add(k);later(()=>{el.classList.remove(k);el.style.removeProperty('--mvd')},d+380)};
 const map=new Map();items.forEach(it=>{const host=it[0].closest('.c,section,.cg,.fx,svg')||it[0];if(!map.has(host))map.set(host,[]);map.get(host).push(it)});
 if(!('IntersectionObserver' in window)){items.forEach(run);return}
 io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);(map.get(e.target)||[]).forEach(run)}}),{threshold:.15});
 map.forEach((_,h)=>io.observe(h))};
/* metas: marco atingido comemora discreto, uma vez por sessão */
const won=new Set();
const wins=()=>{if(RM())return;D.querySelectorAll('#v .c[data-oid]').forEach(c=>{const p=c.querySelector('.gr-p');if(!p)return;const n=parseInt(p.textContent,10);const k=c.dataset.oid;if(n>=100&&!won.has(k)){won.add(k);later(()=>replay(c,'mv-win',720),360)}})};

/* ---------- listas ---------- */
const rowKey=r=>(r.dataset.n||'')+'|'+((r.querySelector('.lx-d')||r).textContent.trim())+'|'+(r.dataset.v||'');
const rowSnap=()=>{const m=new Map(),c={};D.querySelectorAll('#v .lx-r').forEach(r=>{let k=rowKey(r);c[k]=(c[k]||0)+1;k+='#'+c[k];const b=r.getBoundingClientRect();m.set(k,{el:r,top:b.top+scrollY,left:b.left+scrollX,w:b.width,h:b.height,vt:b.top,paid:/\bpaid\b|\bcpaid\b/.test(r.className),wrap:r.parentElement&&r.parentElement.className,cs:null})});return m};
const look=r=>{const c=getComputedStyle(r);return ['display','grid-template-columns','gap','padding','align-items','background-color','border-radius','color','font-size','border-bottom'].map(k=>k+':'+c.getPropertyValue(k)).join(';')};
const lists=(old)=>{if(RM()||!old||!old.size)return;const now=rowSnap();const add=[],gone=[];now.forEach((n,k)=>{const o=old.get(k);if(!o)add.push(n);else if(!o.paid&&n.paid)replay(n.el,'mv-paid',420)});old.forEach((o,k)=>{if(!now.has(k))gone.push(o)});
 if(add.length&&add.length<=6)add.forEach((n,i)=>{n.el.style.animationDelay=(i*30)+'ms';replay(n.el,'mv-in',300+i*30);later(()=>n.el.style.animationDelay='',320+i*30)});
 if(gone.length&&gone.length<=3){gone.forEach(o=>{if(o.vt+o.h<0||o.vt>innerHeight||!o.cs)return;const g=D.createElement('div');g.className='mv-ghost';g.setAttribute('aria-hidden','true');g.style.cssText='left:'+o.left+'px;top:'+o.top+'px;width:'+o.w+'px;height:'+o.h+'px';const w=D.createElement('div');w.className=o.wrap||'lx';const cl=o.el.cloneNode(true);cl.className='mv-gr';cl.style.cssText=o.cs;cl.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));cl.querySelectorAll('button').forEach(b=>{b.removeAttribute('onclick');b.tabIndex=-1});w.append(cl);g.append(w);D.body.append(g);later(()=>g.remove(),300)});
  now.forEach((n,k)=>{const o=old.get(k);if(!o)return;const dy=(o.top)-(n.top);if(Math.abs(dy)>2&&n.vt<innerHeight&&n.vt+n.h>0)try{n.el.animate([{translate:'0 '+dy+'px'},{translate:'0 0'}],{duration:240,easing:'cubic-bezier(.2,.8,.2,1)'})}catch(e){}})}};

/* ---------- estados vazios ---------- */
const EMPTY=/^(Nenhum|Nenhuma|Sem lançamentos)/;
const ILL='<svg class="mv-empty" viewBox="0 0 64 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="8" width="44" height="32" rx="6"/><path d="M18 18h20M18 25h28M18 32h12"/><circle cx="48" cy="34" r="7" fill="var(--pn)"/><path d="M45 34h6"/></svg>';
const empties=()=>{D.querySelectorAll('#v p,#v div.mu,#v td,#v div.c>div').forEach(e=>{if(e.children.length||e.querySelector('.mv-empty'))return;const t=e.textContent.trim();if(t.length<90&&EMPTY.test(t)){e.insertAdjacentHTML('afterbegin',ILL);e.style.textAlign=e.style.textAlign||'center'}})};

/* ---------- aba ativa desliza ---------- */
const navRect=()=>{const i=D.querySelector('#nav button.on i'),n=$('nav');if(!i||!n||!n.offsetParent)return null;const a=i.getBoundingClientRect(),b=n.getBoundingClientRect();return {x:a.left-b.left+n.scrollLeft,y:a.top-b.top+n.scrollTop,w:a.width,h:a.height}};
const navSlide=o=>{const n=$('nav'),r=navRect();if(!o||!r||RM()||(Math.abs(o.x-r.x)<1&&Math.abs(o.y-r.y)<1))return;const g=D.createElement('span');g.className='mv-tab';g.style.cssText='left:'+o.x+'px;top:'+o.y+'px;width:'+o.w+'px;height:'+o.h+'px';n.append(g);n.classList.add('mv-navs');reflow(g);g.style.left=r.x+'px';g.style.top=r.y+'px';g.style.width=r.w+'px';g.style.height=r.h+'px';later(()=>{n.classList.remove('mv-navs');g.remove()},260)};

/* ---------- render: antes guarda, depois anima ---------- */
let pV=null,pM=null;const last={};
const _r=render;render=function(){let pre=null;try{pre={V:pV,M:pM,rows:rowSnap(),nums:numSnap(),nav:navRect()};pre.rows.forEach(o=>{if(o.vt+o.h>0&&o.vt<innerHeight)o.cs=look(o.el)})}catch(e){}
 const res=_r.apply(this,arguments);
 try{const opened=pre.V!==V,typing=Date.now()-lastInput<300,same=!opened&&pre.M===M;
  if(opened){navSlide(pre.nav);charts();if(!RM())D.querySelectorAll('#v :is('+OPEN_N+')').forEach(el=>{const p=parse(el.textContent);if(p&&el.getBoundingClientRect().top<innerHeight)count(el,0,350)});wins()}
  else if(!typing){const now=[...D.querySelectorAll('#v :is('+CHG_N+')')];now.forEach((el,i)=>{const o=pre.nums[i],p=parse(el.textContent);if(o&&p&&o.s==sel(el)&&o.v!==p.v)count(el,o.v,300)});if(same)lists(pre.rows);wins()}
  empties()}catch(e){}
 pV=V;pM=M;return res};

/* ---------- peças de xadrez (desenho original) ---------- */
let gid=0;
const king=()=>{const i='mvg'+(++gid);return '<svg class="mv-piece" viewBox="0 0 100 116" aria-hidden="true"><defs><linearGradient id="'+i+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--gold-1)"/><stop offset=".45" stop-color="var(--gold-2)"/><stop offset="1" stop-color="var(--gold-3)"/></linearGradient></defs><g fill="url(#'+i+')" stroke="#6B4708" stroke-width="1.6" stroke-linejoin="round"><path d="M46 3h8v8h8v8h-8v6h-8v-6h-8v-8h8z"/><path d="M50 25c-12 0-21 7-21 17 0 6 3 10 8 14h26c5-4 8-8 8-14 0-10-9-17-21-17z"/><rect x="33" y="56" width="34" height="7" rx="3.5"/><path d="M38 63h24l5 31H33z"/><rect x="28" y="94" width="44" height="7" rx="3.5"/><rect x="21" y="101" width="58" height="12" rx="5"/></g><path d="M40 36c2-4 6-6 10-6" stroke="#FFF7DA" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".8"/><path d="M42 68l-3 22" stroke="#FFF7DA" stroke-width="2.5" stroke-linecap="round" opacity=".6"/></svg>'};
const knight=()=>{const i='mvg'+(++gid);return '<svg class="mv-piece" viewBox="0 0 100 116" aria-hidden="true"><defs><linearGradient id="'+i+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--silver-1)"/><stop offset=".5" stop-color="var(--silver-2)"/><stop offset="1" stop-color="var(--silver-3)"/></linearGradient></defs><g fill="url(#'+i+')" stroke="#3E4A50" stroke-width="1.6" stroke-linejoin="round"><path d="M34 93c0-14 5-22 13-30-7 1-15 2-21-3-5-4-6-10-2-15l20-19c2-6 4-10 8-12l3-9 6 11c13 4 22 17 20 40-1 15-7 27-11 37z"/><rect x="28" y="93" width="44" height="7" rx="3.5"/><rect x="21" y="100" width="58" height="13" rx="5"/></g><circle cx="49" cy="33" r="2.8" fill="#26323A"/><path d="M27 52c2 1 4 1 6 0" stroke="#26323A" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M62 24c7 6 11 15 11 27M66 40c3 6 4 13 3 20" stroke="#FFFFFF" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".75"/></svg>'};
const CK='<svg class="mv-ck" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="19"/><path d="M13 22.5l6 6 12-13"/></svg>';
const pieceFor=t=>{const c=cfg();if(c.img=='check')return '';if(c.img=='minha'){const u=t=='in'?c.inImg:c.outImg;return u?'<img alt="" src="'+u.replace(/"/g,'')+'">':''}return t=='in'?king():knight()};

/* ---------- confirmação "Registrado" ---------- */
const OK_MS=4000;let okEl=null,okT=[];
const okBye=fast=>{const el=okEl;if(!el)return;const hit=el._hit;okEl=null;okT.forEach(clearTimeout);okT=[];D.removeEventListener('pointerdown',okTap,true);D.removeEventListener('keydown',okTap,true);if(fast){el.remove();if(hit)hit.remove();return}el.classList.add('mv-bye');setTimeout(()=>{el.remove();if(hit)hit.remove()},190)};
/* Toque fora do cartão: fecha e o toque segue para onde foi (não bloqueia Desfazer nem o próximo lançamento).
   Toque no cartão: fecha e o toque morre ali. O cartão fica invisível no lugar até o clique sintetizado chegar nele mesmo. */
const own=(el,t)=>!!t&&(el.contains(t)||(el._hit&&(t===el._hit||el._hit.contains(t))));
addEventListener('resize',()=>{if(okEl&&okEl._pos)okEl._pos()});
const okTap=e=>{const el=okEl;if(el&&e&&e.type=='pointerdown'&&own(el,e.target)){e.preventDefault();e.stopPropagation();okEl=null;okT.forEach(clearTimeout);okT=[];D.removeEventListener('pointerdown',okTap,true);D.removeEventListener('keydown',okTap,true);el.classList.add('mv-gone');el.setAttribute('aria-hidden','true');
 const eat=ev=>{if(own(el,ev.target)){ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();if(ev.type=='click')setTimeout(kill,0);else if(ev.type=='pointerup'||ev.type=='touchend')setTimeout(kill,80)}};const kill=()=>{['click','pointerup','mouseup','touchend','dblclick','contextmenu'].forEach(t=>D.removeEventListener(t,eat,true));el.remove();if(el._hit)el._hit.remove()};
 ['click','pointerup','mouseup','touchend','dblclick','contextmenu'].forEach(t=>D.addEventListener(t,eat,true));setTimeout(kill,800);return}
 okBye(true)};
const celebrate=({t,v,cat,desc,who})=>{okBye(true);if(window.f8Snd)f8Snd(t,1);const pc=(window.f8Face&&f8Face(who,t))||pieceFor(t),rm=RM(),gold=t=='in';
 const el=D.createElement('div');el.className='mv-ok';el.setAttribute('aria-hidden','true');el.dataset.t=t;
 el.style.setProperty('--mva',gold?'rgba(233,185,73,.55)':'rgba(214,226,232,.45)');el.style.setProperty('--mvpc',gold?'#F3C94F':'#DDE6EA');
 let parts='';if(!rm&&pc)for(let k=0;k<14;k++){const a=k/14*Math.PI*2+(k%2?.2:0),r=96+(k%3)*22;parts+='<i class="mv-p" style="--dx:'+Math.round(Math.cos(a)*r)+'px;--dy:'+Math.round(Math.sin(a)*r)+'px"></i>'}
 el.innerHTML=(pc?'<div class="mv-pc"><span class="mv-aura"></span>'+parts+pc+'</div><div class="mv-rg">'+CK.replace('mv-ck','mv-ck mv-sm')+'Registrado</div>':'<div class="mv-pc" style="height:auto;width:auto">'+CK+'</div><div class="mv-rg">Registrado</div>')
  +'<div class="mv-v '+(gold?'in':'out')+'">'+(gold?'+':'−')+'R$ '+fmtMoney(Math.round(v*100))+'</div>'+(cat||desc?'<div class="mv-k"><i style="background:'+(typeof catCol=='function'&&cat?catCol(cat):'var(--hero-mu)')+'"></i>'+esc(cat||desc)+'</div>':'')
  +'<div class="mv-tm"><i></i></div><div class="mv-tq">Toque para fechar</div>';
 el.style.setProperty('--mvms',OK_MS+'ms');D.body.append(el);okEl=el;
 /* 7.5: área de toque fixa, sem animação, no tamanho FINAL do cartão + 14px de cada lado (cobre cantos arredondados e o início da mola, quando o cartão ainda está menor) */
 /* Cartão grande: ocupa o espaço livre ACIMA da barra do Desfazer (nunca por cima dela); valor longo diminui até caber inteiro. Refeito se a tela mudar (girar, teclado fechando). */
 {const hit=D.createElement('div');hit.className='mv-hit';hit.setAttribute('aria-hidden','true');D.body.append(hit);el._hit=hit;
 el._pos=()=>{if(okEl!==el)return;const m=14,vh=innerHeight,ts=$('ts'),tr=ts&&!ts.hidden&&ts.getBoundingClientRect(),nr=$('nav')&&$('nav').getBoundingClientRect(),nav=nr&&nr.top>vh/2?vh-nr.top:0,fim=Math.min(tr&&tr.height&&ts.offsetTop>vh/2?ts.offsetTop:vh,vh-nav-64)-m,liv=fim-m;
  const V=el.querySelector('.mv-v'),alto=()=>el.offsetHeight>liv;let ph,fs;const cab=()=>el.style.setProperty('--mvph',Math.round(ph)+'px'),tenta=lado=>{el.classList.toggle('mv-lado',lado);ph=lado?Math.min(170,liv-28):Math.min(230,liv*.45);cab();fs=innerWidth>=700&&!lado?68:58;V.style.fontSize=fs+'px';while(fs>18&&V.scrollWidth>V.clientWidth)V.style.fontSize=(--fs)+'px';V.style.fontSize=(--fs)+'px';while(ph>(lado?44:96)&&alto()){ph-=6;cab()}while(fs>24&&alto())V.style.fontSize=(--fs)+'px'};
  tenta(false);if(alto())tenta(true);/* tela deitada: peça ao lado do valor */
  const w=el.offsetWidth,h=el.offsetHeight,cy=Math.max(m+h/2,Math.min(fim-h/2,vh*.42));el.style.top=cy+'px';hit.style.cssText='left:'+(innerWidth/2-w/2-m)+'px;top:'+(cy-h/2-m)+'px;width:'+(w+2*m)+'px;height:'+Math.min(h+2*m,fim+m-(cy-h/2-m))+'px'};
 el._pos();requestAnimationFrame(el._pos);const ts=$('ts');if(ts){const mo=new MutationObserver(()=>okEl===el?el._pos():mo.disconnect());mo.observe(ts,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']})}/* o aviso pode crescer ou chegar um instante depois */}
 D.addEventListener('pointerdown',okTap,true);D.addEventListener('keydown',okTap,true);/* desde o 1º instante */
 okT.push(setTimeout(()=>okBye(false),OK_MS-(rm?150:180)));return el};/* fica 4 s no total (saída incluída); toque ou tecla fecha na hora */

/* ---------- lançamento rápido ---------- */
const itemsNow=()=>new Set([...(S.tx||[]).map(x=>'t'+x.id),...(S.rec||[]).map(x=>'r'+x.id)]);
const whoOf=x=>x.who||((x.sp||[]).length==1?x.sp[0].p:'');
const newItem=b0=>{const t=(S.tx||[]).find(x=>!b0.has('t'+x.id));if(t)return {t:t.type,v:+t.val,cat:t.cat,desc:t.desc,who:whoOf(t)};const r=(S.rec||[]).find(x=>!b0.has('r'+x.id));if(r)return {t:r.t,v:+r.v,cat:r.cat,desc:r.d,who:whoOf(r)};return null};
const qs=()=>D.getElementById('qs');
const qsSafe=()=>!String(QS.v||'').replace(/[^\d]/g,'').replace(/^0+/,'')&&!String(QS.desc||'').trim()&&!(QS.cat&&!QS.auto);
const sumHtml=()=>QS.cat?'<i style="background:'+(typeof catCol=='function'?catCol(QS.cat):'var(--mu)')+'"></i>'+esc(QS.cat):'';
const sumPaint=()=>{const d=qs(),s=d&&d.querySelector('.mv-sum');if(s)s.innerHTML=sumHtml()};
const kbHtml=()=>'<div class="mv-kb" role="group" aria-label="Teclado numérico">'+['1','2','3','4','5','6','7','8','9','00','0','⌫'].map(k=>'<button type="button" data-k="'+k+'"'+(k=='⌫'?' class="mv-bk" aria-label="Apagar"':'')+'>'+k+'</button>').join('')+'</div>';
window.mvKey=k=>{const i=$('qsv');if(!i)return;let d=String(i.value||'').replace(/\D/g,'');d=k=='⌫'?d.slice(0,-1):(d+k);i.value=d;qsV(i)};
const segSlide=(d,from)=>{const s=d.querySelector('.qs-seg');if(!s||RM())return;const bs=s.querySelectorAll('button');if(bs.length<2)return;const a=bs[from=='out'?0:1],b=bs[QS.t=='out'?0:1];s.style.setProperty('--mvx',a.offsetLeft+'px');s.style.setProperty('--mvw',a.offsetWidth+'px');s.classList.add('mv-sl');reflow(s);s.style.setProperty('--mvx',b.offsetLeft+'px');s.style.setProperty('--mvw',b.offsetWidth+'px');clearTimeout(s._t);s._t=setTimeout(()=>s.classList.remove('mv-sl'),280)};
const fillFrom=d=>{const tp=lastTap;if(!tp||Date.now()-tp.t>500||RM())return;const c=[...d.querySelectorAll('.qs-c.on')].find(x=>x.dataset.v==tp.v);if(!c)return;c.style.setProperty('--mvpx',tp.x+'px');c.style.setProperty('--mvpy',tp.y+'px');replay(c,'mv-fill',280);lastTap=null};
let lastT=null;
if(typeof window.qsDraw=='function'){const q0=window.qsDraw;window.qsDraw=function(){const from=lastT;const r=q0.apply(this,arguments);try{const d=qs();if(d){const sp=d.querySelector('.qs-vl>span');if(sp&&!sp.querySelector('.mv-sum')){sp.insertAdjacentHTML('beforeend','<span class="mv-sum" aria-hidden="true"></span>');sumPaint()}
 if(cfg().kb){const vl=d.querySelector('.qs-vl'),i=$('qsv');if(vl&&!d.querySelector('.mv-kb')){vl.insertAdjacentHTML('afterend',kbHtml());const kb=d.querySelector('.mv-kb');kb.addEventListener('pointerdown',e=>{if(e.target.closest('button'))e.preventDefault()});kb.addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(b)mvKey(b.dataset.k)})}if(i)i.setAttribute('inputmode','none')}
 if(from&&from!==QS.t)segSlide(d,from);fillFrom(d)}lastT=QS.t}catch(e){}return r}}
if(typeof window.qsV=='function'){const v0=window.qsV;window.qsV=function(i){const r=v0.apply(this,arguments);try{const qe=$('qse');if(qe&&/valor/i.test(qe.textContent)&&/[1-9]/.test(String(QS.v||'')))qe.textContent='';if(!RM())replay(i.closest('.qs-vw'),'mv-tick',170)}catch(e){}return r}}
if(typeof window.qsCats=='function'){const c0=window.qsCats;window.qsCats=function(){const prev=window._mvCat;const r=c0.apply(this,arguments);try{const qe=$('qse');if(qe&&QS.cat&&/categoria/i.test(qe.textContent))qe.textContent='';/* 7.5: aviso some ao escolher */const d=qs();window._mvCat=QS.cat;sumPaint();if(QS.cat&&QS.cat!==prev&&d&&!RM()){const c=[...d.querySelectorAll('.qs-c.on')].find(x=>x.dataset.v==QS.cat);const s=d.querySelector('.mv-sum'),si=s&&s.querySelector('i');if(c){replay(c,'mv-pop',280);fillFrom(d);const ci=c.querySelector('i');if(ci&&si){const a=ci.getBoundingClientRect(),b=si.getBoundingClientRect();if(a.width&&b.width){si.style.opacity='0';const f=D.createElement('span');f.className='mv-fly';f.style.cssText='left:'+a.left+'px;top:'+a.top+'px;background:'+getComputedStyle(ci).backgroundColor;d.append(f);reflow(f);f.style.transform='translate('+(b.left-a.left)+'px,'+(b.top-a.top)+'px) scale(.8)';later(()=>{f.remove();si.style.opacity='';replay(s,'mv-land',260)},340)}}}}}catch(e){}return r}}
/* 7.5: a folha de lançamento abre no topo, com a alça visível. Na 7.4 o showModal focava o 1º campo sem preventScroll e rolava ~72px.
   O diálogo recebe o foco inicial (autofocus nele mesmo) e o valor continua focado logo depois, sem rolar. */
/* Abrindo no topo, a linha "Quando" não pode ficar cortada pelo rodapé (regra da 7.4): se ficar, a folha cresce para cima o
   bastante para mostrá-la inteira; sem espaço em cima (mín. 16px), encolhe até ela ficar inteira atrás do rodapé. */
const fitQ=d=>{const q=d.querySelector('.qs-date'),f=d.querySelector('.qs-foot');if(!q||!f)return;const row=q.closest('.qs-l')||q,dr=d.getBoundingClientRect(),rr=row.getBoundingClientRect(),fr=f.getBoundingClientRect();
 const rt=rr.top-dr.top,rb=rr.bottom-dr.top,ft=fr.top-dr.top;if(!(rt<ft-.5&&rb>ft+.5))return;const h=d.offsetHeight,topNow=innerHeight-h,grow=rb-ft+2;
 if(topNow-grow>=16)d.style.setProperty('max-height',(h+grow)+'px','important');else d.style.setProperty('max-height',(h-(ft-rt)-2)+'px','important')};
(()=>{const P=HTMLDialogElement.prototype,sm=P.showModal;P.showModal=function(){if(this.id!=='qs')return sm.apply(this,arguments);this.setAttribute('autofocus','');if(!this.hasAttribute('tabindex'))this.tabIndex=-1;const r=sm.apply(this,arguments);const d=this;d.style.removeProperty('max-height');const top=()=>{if(d.open){d.scrollTop=0;fitQ(d)}};top();requestAnimationFrame(top);setTimeout(top,0);if(!d._mvFit){d._mvFit=1;d.addEventListener('close',()=>d.style.removeProperty('max-height'))}setTimeout(()=>{top();const i=$('qsv'),a=D.activeElement;if(i&&d.open&&(a===d||!d.contains(a)))i.focus({preventScroll:true})},90);return r}})();
if(typeof window.dsQuick=='function'){const q1=window.dsQuick;window.dsQuick=function(){lastT=null;window._mvCat='';const r=q1.apply(this,arguments);try{bindSheet()}catch(e){}return r}}
if(typeof window.qsSave=='function'){const s0=window.qsSave;window.qsSave=function(){const b0=itemsNow(),e0=($('qse')||{}).textContent;const r=s0.apply(this,arguments);try{const d=qs(),n=newItem(b0);if(n&&!(d&&d.open))celebrate(n);else{const e=$('qse');if(e&&e.textContent){const t=e.textContent;shake(/valor/i.test(t)?d.querySelector('.qs-vw'):/categoria/i.test(t)?d.querySelector('.qs-g'):e)}}}catch(e){}return r}}
/* formulário completo: Nova despesa / Nova entrada também confirmam */
/* 7.5: formulário completo (Novo lançamento / + Despesa / + Entrada) mostra o mesmo aviso com Desfazer da folha rápida, 10 s.
   Desfazer volta exatamente o estado de antes de salvar (inclusive o pagamento feito junto), igual ao da folha. */
/* 7.5 (rev.): o pagamento/recebimento marcado no formulário completo é gravado alguns ms DEPOIS do salvar (A.baixa em seguida).
   Por isso: o texto vem do que foi escolhido no formulário (estado real), e o Desfazer só "fecha" a referência depois que o
   pagamento terminou e o estado parou de mudar. Tocar em Desfazer antes disso espera terminar e então desfaz tudo junto. */
const fullUndo=(snap,n,fv)=>{const tt=$('ts');if(!tt)return;const o=n.t=='out',acc=fv.pac||'',card=o&&fv.card||'',rep=fv.rep=='s';
 const how=acc?(o?' e paga com ':' e recebida em ')+esc(((S.acc||[]).find(a=>a.id==acc)||{n:acc}).n):o?(card?' no cartão':' como pendente'):' a receber';
 const html=(o?'Despesa':'Entrada')+(rep?' recorrente':'')+' salva'+how+': '+esc(n.desc||n.cat||'')+' '+R(n.v)+' <button class="b" style="min-height:44px" onclick="_fuU()">Desfazer</button>';
 let ts=null,ready=false,pend=false,last=S.ts,same=0,tries=0;
 const doUndo=()=>{if(S.ts!==ts){toast('Houve outra alteração depois; use Desfazer do menu.');return}const ob=JSON.parse(snap);ob.lock=S.lock;S=ob;mig();save();render();toast('Lançamento desfeito.')};
 window._fuU=()=>{if(ready)doUndo();else pend=true};
 const show=()=>{tt.innerHTML=html;tt.hidden=false};show();clearTimeout(window._tt);const t0=Date.now();window._tt=setTimeout(()=>tt.hidden=true,10000);
 const paidNow=()=>{if(!acc)return true;const x=(S.tx||[]).find(x=>x.desc==n.desc&&+x.val==+n.v&&x.type==n.t&&!snap.includes('"id":"'+x.id+'"'));return !x||rep||!!x.paid};
 const poll=()=>{tries++;if(S.ts===last)same++;else{same=0;last=S.ts}
  if((paidNow()&&same>=3)||tries>100){ts=S.ts;ready=true;if(!tt.querySelector('button[onclick="_fuU()"]')&&Date.now()-t0<10000){show()}/* o aviso do pagamento não apaga o do lançamento */if(pend){pend=false;doUndo()}return}setTimeout(poll,25)};
 setTimeout(poll,25)};
const f1=form;form=function(t,f,ok){if(/^Nova (despesa|entrada)$/.test(t)&&typeof ok=='function'){const o0=ok;ok=function(){const b0=itemsNow(),snap=JSON.stringify(S),F=$('fm'),fv={};try{['pac','card','rep'].forEach(k=>{const e=F&&F.elements[k];if(e)fv[k]=e.value})}catch(e){}const r=o0.apply(this,arguments);try{const n=newItem(b0);if(n){let k=0;const go=()=>{if($('dl').open&&k++<60)return setTimeout(go,25);/* pagamento junto abre e fecha o diálogo de baixa logo em seguida */if(!$('dl').open){try{fullUndo(snap,n,fv)}catch(e){}celebrate(n)}};setTimeout(go,0)}}catch(e){}return r}}const res=f1.call(this,t,f,ok);try{if(/^Nova (despesa|entrada)$/.test(t)&&matchMedia('(min-width:700px) and (pointer:fine)').matches)setTimeout(()=>{const F=$('fm'),v=F&&F.elements.val;if(v&&$('dl').open&&D.activeElement!==v)v.focus({preventScroll:true})},60)}catch(e){}return res};/* 7.5: no computador, Novo lançamento já abre com o cursor no valor */

/* ---------- folha: arrastar para baixo fecha quando é seguro; com dados, pergunta ---------- */
const confirmBar=d=>{if(d.querySelector('.mv-cf'))return;const h=d.querySelector('.qs-head');if(!h)return;h.insertAdjacentHTML('afterend','<div class="mv-cf" role="alertdialog" aria-label="Descartar lançamento"><span>Descartar este lançamento? O que você preencheu se perde.</span><button type="button" class="mv-keep">Continuar</button><button type="button" class="mv-drop">Descartar</button></div>');const b=d.querySelector('.mv-cf');b.querySelector('.mv-keep').onclick=()=>b.remove();b.querySelector('.mv-drop').onclick=()=>{b.remove();d.close()};shake(b);b.querySelector('.mv-keep').focus({preventScroll:true});d.scrollTop=0};
const bindSheet=()=>{const d=qs();if(!d||d.dataset.mv)return;d.dataset.mv=1;
 let moved=false;
 d.addEventListener('click',e=>{if(moved){moved=false;e.stopImmediatePropagation();e.preventDefault();return}if(e.target===d&&!qsSafe()){e.stopImmediatePropagation();confirmBar(d)}},true);
 d.addEventListener('cancel',e=>{if(!qsSafe()){e.preventDefault();confirmBar(d)}});
 let y0=null,dy=0,t0=0,pid=null,on=false;
 d.addEventListener('pointerdown',e=>{const top=e.clientY-d.getBoundingClientRect().top;if(e.target.closest('input,select,textarea,a')||!(e.target.closest('.qs-head,.qs-grab')||(top>=0&&top<36)))return;moved=false;on=false;y0=e.clientY;dy=0;t0=Date.now();pid=e.pointerId;if(e.pointerType=='mouse'&&!e.target.closest('button'))e.preventDefault()});
 d.addEventListener('mousedown',e=>{if(y0!=null&&!e.target.closest('button'))e.preventDefault()});
 d.addEventListener('selectstart',e=>{if(y0!=null)e.preventDefault()});
 d.addEventListener('pointermove',e=>{if(y0==null||e.pointerId!==pid)return;dy=Math.max(0,e.clientY-y0);if(!on){if(dy<=8)return;on=moved=true;try{d.setPointerCapture(pid)}catch(x){}d.classList.add('mv-drag')}try{if(!getSelection().isCollapsed)getSelection().removeAllRanges()}catch(x){}d.style.translate='0 '+dy+'px'});
 const end=()=>{if(y0==null)return;y0=null;if(!on)return;on=false;const clr=()=>{try{getSelection().removeAllRanges()}catch(x){}};clr();setTimeout(clr,0);setTimeout(clr,60);d.classList.remove('mv-drag');const fast=dy>40&&dy/(Date.now()-t0+1)>.6;if(dy>90||fast){if(qsSafe()){if(RM()){d.style.translate='';d.close();return}d.classList.add('mv-away');d.style.translate='';setTimeout(()=>{d.classList.remove('mv-away');d.close()},200);return}confirmBar(d)}d.classList.add('mv-back');d.style.translate='';setTimeout(()=>d.classList.remove('mv-back'),240)};
 d.addEventListener('pointerup',end);d.addEventListener('pointercancel',end);
 d.addEventListener('close',()=>{const b=d.querySelector('.mv-cf');if(b)b.remove();d.style.translate='';d.classList.remove('mv-away','mv-drag','mv-back')})};

/* ---------- erro: tremida só no campo errado ---------- */
const shake=el=>{if(!el||RM())return;replay(el,'mv-shake',300)};
(()=>{const fm=$('fm');if(!fm)return;fm.addEventListener('click',e=>{if(!e.target.closest('#sv'))return;setTimeout(()=>{if(!e.defaultPrevented)return;const a=D.activeElement;if(a&&fm.contains(a))shake(a.closest('label')||a)},0)},true)})();

/* ---------- "+" gira ao abrir ---------- */
(()=>{const f=$('fab');if(f)f.addEventListener('pointerdown',()=>{if(!RM())replay(f,'mv-spin',360)})})();

/* ---------- grupos (details) abrem e fecham suaves ---------- */
D.addEventListener('toggle',e=>{const d=e.target;if(d.tagName!='DETAILS'||!d.open||RM())return;replay(d,'mv-dt',260)},true);
D.addEventListener('click',e=>{const s=e.target.closest&&e.target.closest('summary');if(!s||RM())return;const d=s.parentElement;if(!d||d.tagName!='DETAILS'||!d.open||d.classList.contains('mv-closing'))return;e.preventDefault();d.classList.add('mv-closing');setTimeout(()=>{d.classList.remove('mv-closing');d.open=false},180)});

/* ---------- Aparência: imagem ao salvar e teclado (fica só neste aparelho) ---------- */
const shrink=file=>new Promise((ok,no)=>{const fr=new FileReader();fr.onerror=no;fr.onload=()=>{const im=new Image();im.onerror=no;im.onload=()=>{const k=Math.min(1,256/Math.max(im.width,im.height)),c=D.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);ok(c.toDataURL('image/png'))};im.src=fr.result};fr.readAsDataURL(file)});
window.mvSet=(k,v)=>{setCfg({[k]:v});A.look()};
window.mvUp=async(k,inp)=>{const f=inp.files&&inp.files[0];if(!f)return;try{setCfg({[k]:await shrink(f),img:'minha'})}catch(e){toast('Não consegui ler essa imagem.')}A.look()};
window.mvDemo=t=>celebrate({t,v:120,cat:'',desc:'Exemplo'});
const setHtml=()=>{const c=cfg(),th=u=>u?'<img alt="" src="'+u.replace(/"/g,'')+'">':CK.replace('mv-ck','mv-ck');
 const opt=(k,l,ic)=>'<button type="button" aria-pressed="'+(c.img==k)+'" onclick="mvSet(\'img\',\''+k+'\')"><span class="mv-th">'+ic+'</span>'+l+'</button>';
 return '<div class="mv-set"><b>Ao salvar um lançamento</b><p class="mu" style="margin:0;font-size:12px">Entrada mostra a primeira imagem; saída, a segunda. Fica salvo só neste aparelho.</p><div class="mv-opts">'+opt('xadrez','Peças de xadrez',king()+knight())+opt('check','Só o check',CK)+opt('minha','Minhas imagens',th(c.inImg)+th(c.outImg))+'</div>'
 +(c.img=='minha'?f9Imgs(c):'')
 +'<div style="display:flex;gap:8px;margin-top:8px"><button type="button" class="b g2" onclick="mvDemo(\'in\')">Ver entrada</button><button type="button" class="b g2" onclick="mvDemo(\'out\')">Ver saída</button></div>'
 +'</div>'/* o teclado do app tem bloco próprio (f8.js) */};
if(typeof A!='undefined'&&typeof A.look=='function'){const l0=A.look;A.look=A.theme=function(){const r=l0.apply(this,arguments);try{const fm=$('fm'),ft=fm&&fm.querySelector('.ds-apf');if(ft&&!fm.querySelector('.mv-set'))ft.insertAdjacentHTML('beforebegin',setHtml())}catch(e){}return r}}

/* 7.5: no topo, "Novo lançamento" abre Nova entrada quando você está em Entradas (antes era sempre Nova despesa) */
(()=>{const b=[...D.querySelectorAll('header button')].find(x=>/^Novo lançamento$/.test(x.textContent.trim()));if(b)b.setAttribute('onclick',"A.tx(V=='ent'?'in':'out')")})();
window.MV={cfg,setCfg,celebrate,count,parse,RM,okEl:()=>okEl};
pV=typeof V!='undefined'?V:null;pM=typeof M!='undefined'?M:null;
})();
