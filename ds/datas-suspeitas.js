// Lista, sem alterar nada, lançamentos que PODEM ter sido gravados com o dia seguinte pelo defeito C1 (hora de Londres no lugar da hora local).
// Regra: o lançamento guarda a hora em que foi criado (cr, ou "at" no pagamento de fatura). É suspeito se a data gravada é a de Londres naquele instante e a data local era outra.
// Só um palpite: quem escolheu de propósito a data de amanhã, à noite, também aparece. Recorrentes, parcelados e pagamentos sem hora guardada não têm como ser verificados.
const dia=(t,tz)=>new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(t));
const nm=m=>{let y=+m.slice(0,4),k=+m.slice(5)+1;if(k>12){k=1;y++}return y+'-'+String(k).padStart(2,'0')},ult=m=>new Date(Date.UTC(+m.slice(0,4),+m.slice(5),0)).getUTCDate();
const fatura=(d,c)=>{const m=d.slice(0,7),D=+d.slice(8);return(c.fx&&d>=c.fx?D>=Math.min(+c.close,ult(m)):D>+c.close)?nm(m):m};
module.exports=(S,tz='America/Sao_Paulo')=>{const o=[],sem={tx:0};
 (S.tx||[]).forEach(t=>{if(!t.cr){sem.tx++;return}const L=dia(t.cr,tz),U=dia(t.cr,'UTC');if(t.d!==U||L===U)return;const c=t.card&&(S.cards||[]).find(x=>x.id==t.card),f=d=>c?fatura(d,c):d.slice(0,7);o.push({tipo:'lançamento',desc:t.desc,val:t.val,gravada:t.d,provavel:L,mudaMes:f(t.d)!==f(L)?f(t.d)+' → '+f(L):''})});
 (S.fp||[]).forEach(p=>{if(!p.at)return;const L=dia(p.at,tz),U=dia(p.at,'UTC');if(p.d===U&&L!==U)o.push({tipo:'pagamento de fatura',desc:p.m,val:p.v,gravada:p.d,provavel:L,mudaMes:''})});
 return{suspeitos:o,semHora:sem.tx}};
