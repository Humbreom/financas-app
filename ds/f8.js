/* ===== Bloco f8 (21/12/2026): identidade de bancos e cartões, foto da pessoa na confirmação, sons e bloqueio =====
   Só leitura dos cálculos. Imagens, fotos e preferências ficam em chaves próprias do aparelho (finBancoImg, finFotos, finSom):
   nunca entram em S, então não vão para a nuvem nem para o backup. Do cartão guarda-se só apelido, banco, bandeira e os 4 últimos números. */
(()=>{const D=document,ls=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){toast('Sem espaço neste aparelho para guardar a imagem.');return false}};
const safe=u=>/^data:image\/(png|jpeg|webp|svg\+xml)[;,]/.test(u||'')?u.replace(/"/g,'%22'):'';

/* ---------- bancos ---------- */
const bankOf=n=>{const k=String(n||'').toLowerCase().trim();return k?BANKS.find(x=>x[0]!='other'&&(k==x[0]||k.includes(x[5])))||null:null};
const keyOf=n=>{const b=bankOf(n);return b?b[0]:String(n||'').toLowerCase().trim()};
window.f8Img=n=>{const u=safe(ls('finBancoImg',{})[keyOf(n)]);if(!u)return'';const b=bankOf(n);return'<span class="ic f8-im"><img alt="'+esc(b?b[1]:n)+'" src="'+u+'"></span>'};
const seal=c=>{const h=ico(c.bank||c.n);return h.replace('<span class="ic','<span role="img" aria-label="'+esc((bankOf(c.bank||c.n)||[])[1]||c.n)+'" class="ic')};
window.f8Seal=seal;
const fin=c=>/^\d{4}$/.test(c.fin4||'')?c.fin4:'';
window.f8Fin=c=>fin(c)?' ·· '+fin(c):'';
window.fin4=s=>{const d=String(s||'').replace(/\D/g,'');return d.length>=4?d.slice(-4):''};/* se colarem o número inteiro, só os 4 últimos ficam */
/* cor fiel do banco: a cor não é escurecida para caber texto branco; quem muda é o TEXTO (branco ou preto), sempre com contraste AA (4,5) nos dois pontos do degradê */
const rgb=h=>{const n=parseInt(h.slice(1),16);return[n>>16&255,n>>8&255,n&255]},lum=c=>{const f=c.map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*f[0]+.7152*f[1]+.0722*f[2]},css=c=>'rgb('+c.map(Math.round).join(',')+')';
window.f8SkinHex=h=>{const c=rgb(/^#[0-9a-f]{6}$/i.test(h)?h:'#6b6b8a'),w=1.05/(lum(c)+.05)>=4.5;let a=c;if(!w)while((lum(a)+.05)/.05<4.6)a=a.map(v=>v+(255-v)*.04);return{a:css(a),b:css(w?a.map(v=>v*.74):a.map(v=>v+(255-v)*.16)),i:w?'#ffffff':'#000000',dk:!w}};
const TEX={nubank:'arco',santander:'onda',itau:'arco',caixa:'corte',bradesco:'onda',bb:'corte',inter:'arco',c6:'linhas'},ACC={caixa:'#F7941E'};
const skin=n=>{const b=bankOf(n);if(!b)return null;return Object.assign(f8SkinHex(b[2]),{tx:TEX[b[0]]||['arco','onda','grade','corte','linhas'][b[0].charCodeAt(0)%5],n:b[1],ac:ACC[b[0]]||''})};
window.f8Skin=skin;
/* selo com inicial: letra que contrasta com a cor */
BANKS.forEach(b=>{const L=x=>lum(rgb(x.length==4?'#'+[...x.slice(1)].map(y=>y+y).join(''):x)),p=L(b[2]),t=L(b[3]);if((Math.max(p,t)+.05)/(Math.min(p,t)+.05)<4.5)b[3]=f8SkinHex(b[2]).i});
const BRAND=['Visa','Mastercard','Elo','American Express','Hipercard','Outra'];
window.f8Brands=()=>[['','—']].concat(BRAND.map(x=>[x,x]));
const POP=['nubank','santander','itau','caixa','bradesco','bb','inter','c6','mp','picpay'];
window.f8BankPick=()=>'<div class="chips f8-bks" role="group" aria-label="Bancos mais usados">'+POP.map(k=>{const b=BANKS.find(x=>x[0]==k);return'<button type="button" class="chip" data-n="'+esc(b[1])+'" onclick="f8Pick(this)">'+ico(k)+esc(b[1])+'</button>'}).join('')+'</div><div class="f8-up"><label class="b g2">Usar imagem minha para este banco<input type="file" accept="image/*" onchange="f8Up(this)"></label><button type="button" class="b g2" id="f8rm" onclick="f8Rm()" hidden>Remover imagem</button><small class="mu">Fica só neste aparelho, fora da nuvem e do backup.</small></div>';
const fk=()=>{const F=$('fm').elements;return F.bank&&F.bank.value&&F.bank.value!='other'?F.bank.value:(F.bkn&&F.bkn.value)||(F.n&&F.n.value)||''};
window.f8Pick=b=>{const i=$('fm').elements.bkn;i.value=b.dataset.n;bkPick(i);f8Prev()};
const small=(f,z)=>new Promise((ok,no)=>{const u=URL.createObjectURL(f),im=new Image();im.onerror=no;im.onload=()=>{const k=Math.min(1,z/Math.max(im.width,im.height)),c=D.createElement('canvas');c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/png'))};im.src=u});
window.f8Up=async inp=>{const f=inp.files&&inp.files[0],k=keyOf(fk());if(!f)return;if(!k){toast('Escolha o banco antes da imagem.');return}try{const o=ls('finBancoImg',{});o[k]=await small(f,128);put('finBancoImg',o)}catch(e){toast('Não consegui ler essa imagem.')}inp.value='';f8Prev()};
window.f8Rm=()=>{const o=ls('finBancoImg',{});delete o[keyOf(fk())];put('finBancoImg',o);f8Prev()};
/* cartão visual: usado na aba Cartões e na prévia do cadastro */
const paint=(card,c)=>{const s=skin(c.bank||c.n);card.classList.remove('f8-arco','f8-onda','f8-grade','f8-corte','f8-linhas');card.classList.toggle('f8-sk',!!s);card.classList.toggle('f8-dk',!!(s&&s.dk));card.classList.toggle('f8-ac',!!(s&&s.ac));if(s){card.style.setProperty('--f8i',s.i);card.style.setProperty('--f8x',s.ac||'transparent');card.style.setProperty('--f8a',s.a);card.style.setProperty('--f8b',s.b);card.classList.add('f8-'+s.tx)}
 const ch=card.querySelector('.cc-chip');if(ch&&(s||safe(ls('finBancoImg',{})[keyOf(c.bank||c.n)]))){const t=D.createElement('span');t.innerHTML=seal(c);const e=t.firstElementChild;e.classList.add('f8-lg');ch.replaceWith(e)}
 let l=card.querySelector('.f8-id');const f=fin(c),tx=(s?'<span>'+esc(s.n)+'</span>':'')+(c.brand?'<span>'+esc(c.brand)+'</span>':'')+(f?'<span aria-label="final '+f+'">•••• '+f+'</span>':'');if(tx&&!l){l=D.createElement('div');l.className='f8-id';card.querySelector('.cc-top').after(l)}if(l)l.innerHTML=tx};
window.f8Prev=()=>{const h=$('f8pv');const rm=$('f8rm');if(rm)rm.hidden=!ls('finBancoImg',{})[keyOf(fk())];if(!h)return;const F=$('fm').elements,c={bank:F.bank.value,n:F.n.value||'Meu cartão',brand:F.brand.value,fin4:fin4(F.fin4.value)};h.innerHTML='<div class="cc-card"><div class="cc-top"><span class="cc-chip"></span><span class="cc-n">'+esc(c.n)+'</span></div><div class="cc-meta"><span>Fecha dia <b>'+esc(F.close.value||'—')+'</b></span><span>Vence dia <b>'+esc(F.due.value||'—')+'</b></span></div></div>';paint(h.firstElementChild,c)};
const dress=()=>{D.querySelectorAll('.ds-cc').forEach(w=>{if(w.dataset.f8)return;const id=((w.querySelector('.cc-act [onclick*="A.fat("],.cc-act [onclick*="A.card("]')||D.createElement('i')).getAttribute('onclick')||'').match(/'([^']+)'/),c=id&&S.cards.find(x=>x.id==id[1]);if(!c)return;w.dataset.f8=1;paint(w.querySelector('.cc-card'),c)});
 D.querySelectorAll('#v .lx-h:not([data-f8])').forEach(h=>{h.dataset.f8=1;const s=h.querySelector('span');if(!s||!/^Fatura /i.test(s.textContent))return;const c=S.cards.filter(c=>s.textContent.toLowerCase().startsWith('fatura '+String(c.n).toLowerCase()+' ')).sort((a,b)=>b.n.length-a.n.length)[0];if(c&&bankOf(c.bank||c.n))s.insertAdjacentHTML('afterbegin',seal(c))})};
const p0=window.dsPost;window.dsPost=function(){const r=p0.apply(this,arguments);try{dress()}catch(e){}return r};
/* pagar fatura: mostra de qual cartão é */
const af=A.fat;A.fat=function(cid){const r=af.apply(this,arguments);try{const c=S.cards.find(x=>x.id==cid),h=$('fm').querySelector(':scope>b');if(c&&h&&!$('fm').querySelector('.f8-who'))h.insertAdjacentHTML('afterend','<div class="f8-who">'+seal(c)+'<span>'+esc(c.n)+esc(f8Fin(c))+'</span></div>')}catch(e){}return r};

/* ---------- lançamento rápido: em qual fatura a compra entra ---------- */
window.f8Fat=(cid,d)=>{const c=S.cards.find(x=>x.id==cid);if(!c||!d)return'';const f=+d.slice(8)>+c.close?nm(d.slice(0,7),1):d.slice(0,7),ld=new Date(+f.slice(0,4),+f.slice(5),0).getDate(),v=dueD(c,f),p=x=>String(x).padStart(2,'0');return'Entra na fatura de <b>'+fmtM(f)+'</b> · fecha '+p(Math.min(+c.close,ld))+'/'+f.slice(5)+' · vence '+v.slice(8)+'/'+v.slice(5,7)};

/* ---------- foto da pessoa na confirmação ---------- */
const fotos=()=>ls('finFotos',{});
window.f8Pf=p=>safe((fotos()[p.id]||{}).u)||p.photo||'';
/* 21/12: até três fotos por pessoa: u = perfil, ui = Entrada, uo = Saída. same (padrão, e o que já estava salvo) usa a do perfil nas três.
   Trocar entre "mesma" e "separadas" não apaga as separadas. Tudo só no aparelho. */
let PF={};
window.f8PfSave=(p,url,old,op)=>{const o=fotos(),cur=o[p.id]||{};if(url!==old){if(url)cur.u=url;else delete cur.u;delete p.photo}/* foto nova ou removida: só no aparelho; foto antiga continua como estava */if(op)Object.assign(cur,op);['ui','uo'].forEach(k=>{if(!cur[k])delete cur[k]});if(cur.u||p.photo||cur.ui||cur.uo)o[p.id]=cur;else delete o[p.id];put('finFotos',o)};
const TL=[['ui','Entrada'],['uo','Saída']],im=u=>u?'<img alt="" src="'+u.replace(/"/g,'%22')+'">':'<span>Sem foto</span>';
const tiles=()=>TL.map(([k,l])=>{const t=k=='ui'?'in':'out',u=PF.same?window.PH:safe(PF[k]);return'<div class="f8-tl"><b>'+l+'</b><div class="f8-ci'+(PF.same&&!PF[t]?' off':'')+'">'+im(u)+'</div>'+(PF.same?'<label><input type="checkbox"'+(PF[t]?' checked':'')+' aria-label="Mostrar a foto na '+l+'" onchange="f8PfOn(\''+t+'\',this.checked)"> Mostrar</label>':'<button type="button" class="b g2" aria-label="'+(u?'Trocar':'Escolher')+' foto da '+l+'" onclick="f8PfPick(\''+k+'\')">'+(u?'Trocar':'Escolher')+'</button>'+(u?'<button type="button" class="b g2" aria-label="Remover foto da '+l+'" onclick="f8PfDel(\''+k+'\')">Remover</button>':''))+'</div>'}).join('');
const pfDraw=()=>{const e=$('f8pt');if(!e)return;e.innerHTML=tiles();$('f8pn').textContent=PF.same?'A foto do perfil aparece na confirmação ao salvar.':'Cada confirmação usa a sua foto. Sem foto, aparece a imagem escolhida em Aparência.'};
window.f8PfOn=(t,v)=>{PF[t]=v;pfDraw()};window.f8PfDel=k=>{PF[k]='';pfDraw()};window.f8PfSame=v=>{PF.same=v;pfDraw()};
window.f8PfPick=k=>{const i=D.createElement('input'),pf=PF;i.type='file';i.accept='image/*';i.onchange=()=>{const f=i.files[0];if(!f)return;const g=new Image(),u=URL.createObjectURL(f);g.onerror=()=>{URL.revokeObjectURL(u);toast('Não consegui ler essa imagem.')};g.onload=()=>{const c=D.createElement('canvas'),z=208,q=Math.min(g.width,g.height);c.width=c.height=z;c.getContext('2d').drawImage(g,(g.width-q)/2,(g.height-q)/2,q,q,0,0,z,z);URL.revokeObjectURL(u);pf[k]=c.toDataURL('image/jpeg',.78);pfDraw()};g.src=u};i.click()};
window.f8PfOpts=p=>{const c=fotos()[p.id]||{};PF={same:c.same!==false,in:c.in!==false,out:c.out!==false,ui:safe(c.ui),uo:safe(c.uo)};setTimeout(pfDraw,0);return'<fieldset class="f8-pf"><legend>Fotos ao salvar</legend><label><input type="checkbox" id="f8ps"'+(PF.same?' checked':'')+' onchange="f8PfSame(this.checked)"> Usar a foto do perfil também na Entrada e na Saída</label><div id="f8pt" class="f8-tls"></div><small id="f8pn" class="mu" role="status"></small><small class="mu">As fotos ficam só neste aparelho, fora da nuvem e do backup.</small></fieldset>'};
window.f8PfRead=()=>({same:PF.same,in:PF.in,out:PF.out,ui:PF.ui,uo:PF.uo});
{const s0=window.phShow;window.phShow=function(){const r=s0.apply(this,arguments);pfDraw();return r}}
window.f8Face=(who,t)=>{const p=who&&(S.pp||[]).find(x=>x.id==who);if(!p)return'';const c=fotos()[p.id]||{};let u='';if(c.same===false)u=safe(t=='in'?c.ui:c.uo);else if(c[t]!==false)u=f8Pf(p);return u?'<img class="f8-face" alt="" src="'+u.replace(/"/g,'%22')+'">':''};

/* ---------- sons (sintetizados no aparelho, até 0,4 s; entrada de dinheiro é gravação de 1 s) ---------- */
/* Caixa registradora: o MESMO arquivo padrão da boss&freela (public/sons/dinheiro-kaching.mp3), embutido por ds/inline.py para tocar sem internet. */
const KA='@@SOM_ENTRADA@@';let kaB=null,kaP=null;
window.f8Ka=c=>kaP=kaP||(async()=>{const b=atob(KA),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return kaB=await c.decodeAudioData(u.buffer)})().catch(()=>null);
const SD={on:true,v:40},sc=()=>Object.assign({},SD,ls('finSom',{}));
/* [frequência, início, duração, força, forma] */
const NT={in:[[523.25,0,.16,.8,'sine'],[659.25,.07,.18,.8,'sine'],[783.99,.14,.26,.9,'sine']],out:[[392,0,.12,.9,'triangle'],[293.66,.08,.2,.8,'triangle']],pay:[[587.33,0,.12,.8,'sine'],[880,.09,.28,.8,'sine']],undo:[[493.88,0,.12,.7,'triangle'],[369.99,.09,.12,.7,'triangle'],[293.66,.18,.18,.6,'triangle']],err:[[196,0,.11,.9,'triangle'],[185,.14,.16,.9,'triangle']]};
window.f8Notes=(ac,k,vol,t0)=>{if(k=='in'&&kaB){const o=ac.createBufferSource(),g=ac.createGain();o.buffer=kaB;g.gain.value=.9*vol;/* .9 = mesmo ganho da boss&freela */o.connect(g);g.connect(ac.destination);o.start(t0);return}NT[k].forEach(([f,s,d,g,w])=>{const o=ac.createOscillator(),a=ac.createGain(),t=t0+s;o.type=w;o.frequency.value=f;a.gain.setValueAtTime(0.0001,t);a.gain.linearRampToValueAtTime(g*vol*.35,t+.012);a.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(a);a.connect(ac.destination);o.start(t);o.stop(t+d+.02)})};/* se a gravação não abrir, tocam as três notas */
let ac=null,lastS=0;window.F8LOG=[];
/* iPhone (21/12): o áudio só é liberado no FIM de um toque, clique ou tecla (pointerdown não vale); ligação, bloqueio de tela ou troca de app deixam o contexto em "interrupted"
   e às vezes ele volta travado ou congelado. Por isso: reativa em qualquer estado que não seja "running" e, se não voltar, cria outro sozinho. Nada disso depende de outra opção do app. */
const live=()=>!!ac&&ac.state=='running';
const mk=()=>{try{if(ac&&ac.state!='closed')Promise.resolve(ac.close()).catch(()=>{})}catch(e){}ac=null;try{ac=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}return ac};
const wake=()=>{if(!sc().on||D.hidden)return;try{if(navigator.audioSession)navigator.audioSession.type='ambient'/* iPhone: respeita o modo silencioso */}catch(e){}try{if(!ac||ac.state=='closed')mk();if(!ac)return;f8Ka(ac);if(!live()){const r=ac.resume();if(r&&r.catch)r.catch(()=>{});const o=ac.createBufferSource();o.buffer=ac.createBuffer(1,1,22050);o.connect(ac.destination);o.start(0)}}catch(e){}};
['pointerup','touchend','click','keydown'].forEach(e=>D.addEventListener(e,wake,true));
/* espera o áudio ficar pronto e toca; som atrasado mais de 1,2 s é descartado */
const st=t=>{const e=$('f8st');if(e)e.textContent=t};
const play=(k,vol)=>{const t0=performance.now();let novo=false,fim=false;
 const toca=()=>{const c=ac,at=c.currentTime;f8Notes(c,k,vol,at+.01);setTimeout(()=>{if(c===ac&&!D.hidden&&c.state=='running'&&c.currentTime<=at&&!novo){novo=true;mk();wake();passo()}else st('Tocou agora.')},150)};
 const passo=()=>{if(D.hidden)return;const d=performance.now()-t0;if(live()&&(k!='in'||kaB||d>800))return toca();if(d>1200){st('O aparelho ainda não liberou o som. Toque em um dos botões de novo.');return}if(!live()&&d>350&&!novo){novo=true;mk();wake()}setTimeout(passo,30)};
 wake();passo()};
D.addEventListener('visibilitychange',()=>{try{if(D.hidden){if(ac)ac.suspend()}else if(ac)wake()}catch(e){}});
window.f8Snd=(k,force)=>{const c=sc();if(!c.on||!(c.v>0)||D.hidden)return;const n=performance.now();if(!force&&n-lastS<600)return;/* um som por ação */lastS=n;F8LOG.push(k);if(F8LOG.length>50)F8LOG.shift();try{play(k,c.v/100)}catch(e){}};
/* avisos do app: pagamento, desfazer e erro (salvar toca junto da confirmação) */
const TX=t=>/^(Despesa|Entrada)\b.* salva/.test(t)?'':/^(Recebimento registrado|Recebido)/i.test(t)?'in':/^(Pagamento registrado|Fatura paga|Pago)/i.test(t)?'pay':/desfeit/i.test(t)?'undo':/^(Não |Sem espaço|Informe|Escolha|Cadastre|Valor inválido|Erro)|inválid|incorret/i.test(t)?'err':'';
(()=>{const ts=$('ts');if(!ts)return;let was='';new MutationObserver(()=>{const t=ts.hidden?'':ts.textContent.trim();if(t&&t!==was){const k=TX(t);if(k)f8Snd(k)}was=t}).observe(ts,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['hidden']})})();
if(typeof window.qsSave=='function'){const q=window.qsSave;window.qsSave=function(){const r=q.apply(this,arguments);const d=$('qs'),e=$('qse');if(d&&d.open&&e&&e.textContent)f8Snd('err');return r}}
window.f8Som=(k,v)=>{const o=sc();o[k]=v;put('finSom',o);if(k=='on'){A.look();const e=D.querySelector('.f8-som input[type=checkbox]');if(e)e.focus({preventScroll:true});if(v)f8Snd('in',1)}else{const e=$('f8vv');if(e)e.textContent=v+'%'}};
const somHtml=()=>{const c=sc(),b=(k,l)=>'<button type="button" class="b g2" onclick="f8Snd(\''+k+'\',1)">'+l+'</button>';return'<div class="mv-set f8-som"><b>Sons do app</b><label class="mv-kbt"><input type="checkbox"'+(c.on?' checked':'')+' onchange="f8Som(\'on\',this.checked)"> Sons ligados</label><p class="mu f8-nt">'+(c.on?'Tocam ao salvar, pagar, desfazer e quando falta algo. Não dependem de nenhuma outra opção.':'O app está sem som neste aparelho.')+'</p>'+(c.on?'<label>Volume <output id="f8vv">'+c.v+'%</output><input type="range" min="0" max="100" step="5" value="'+c.v+'" aria-label="Volume dos sons" oninput="f8Som(\'v\',+this.value)" onchange="f8Snd(\'in\',1)"></label><span class="f8-tt">Toque para ouvir</span><div class="f8-bt" role="group" aria-label="Toque para ouvir">'+b('in','Entrada')+b('out','Saída')+b('pay','Pagar')+b('undo','Desfazer')+b('err','Erro')+'</div><p id="f8st" class="f8-nt" role="status"></p><p class="mu f8-nt"><b>Não ouviu?</b> Tire o iPhone do modo silencioso, que cala os sons do app, e aumente o volume do aparelho. Em alguns Android, é o volume de mídia.</p>':'')+'<p class="mu f8-nt">Vale só neste aparelho. Som de entrada: “Cash register kaching”, de DRAGON-STUDIO (Pixabay), o mesmo da boss&amp;freela.</p></div>'};
const kbHtml=()=>'<div class="mv-set f8-kb"><b>Teclado do lançamento rápido</b><label class="mv-kbt"><input type="checkbox"'+(ls('finMv',{}).kb?' checked':'')+' onchange="mvSet(\'kb\',this.checked)"> Digitar o valor com os números do app, em vez do teclado do celular</label><p class="mu f8-nt">Muda só a forma de digitar. Não muda os sons.</p></div>';
const bloqHtml=()=>'<div class="mv-set f8-bq"><b>Fechar o app por inatividade</b><p class="mu" style="font-size:13px;margin:0">'+(f8Lm()?'Pede a senha depois de '+f8LmTxt(f8Lm())+' sem uso.':'Sempre logado neste aparelho.')+'</p><button type="button" class="b g2" onclick="A.autolock()">Mudar tempo</button></div>';
{const l=A.look;A.look=A.theme=function(){const r=l.apply(this,arguments);try{const f=$('fm'),m=f&&f.querySelector('.mv-set');if(m&&!f.querySelector('.f8-som'))m.insertAdjacentHTML('afterend',somHtml()+bloqHtml()+kbHtml())}catch(e){}return r}}

/* ---------- tempo para fechar / ficar sempre logado (só neste aparelho) ---------- */
window.f8Lm=()=>{const v=localStorage.getItem('finLM');return v==null?15:+v};
window.f8LmTxt=m=>m<60?m+(m==1?' minuto':' minutos'):m/60+(m==60?' hora':' horas');
A.autolock=()=>{const c=f8Lm(),o=[1,5,15,30,60,240,720,0];$('dl').style.width='';$('dl').style.removeProperty('--dc');$('fm').innerHTML='<b>Fechar o app por inatividade</b><p class="mu" style="margin:8px 0">Depois de quanto tempo sem usar o app ele pede a senha de novo neste aparelho? Trocar de aba ou de app não bloqueia antes desse tempo.</p><div style="display:flex;flex-direction:column">'+o.map(m=>'<button type="button" class="act" aria-pressed="'+(m==c)+'" '+(m==c?'style="font-weight:700;color:var(--tx)"':'')+' onclick="'+(m?'A.setLock('+m+')':'f8Sempre()')+'">'+(m==c?'✓ ':'')+(m?f8LmTxt(m)+(m==15?' (padrão)':''):'Não fechar / ficar sempre logado')+'</button>').join('')+'</div>';if(!$('dl').open)$('dl').showModal()};
window.f8Sempre=()=>ask('Ficar sempre logado?','<p>O app não vai mais pedir a senha neste aparelho.</p><p><b>Risco:</b> se o aparelho for perdido, roubado ou usado por outra pessoa, quem abrir o app vê e altera suas finanças. Mantenha o bloqueio de tela do aparelho ligado.</p><p class="mu">Você pode voltar atrás quando quiser. Os outros aparelhos não mudam.</p>',{ok:'Ficar sempre logado',fn:()=>A.setLock(0)});
try{render()}catch(e){}/* 1º desenho já com bancos e fotos */
})();
