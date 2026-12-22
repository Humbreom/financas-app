/* Dados FICTÍCIOS para prévia e testes da importação. Nunca entra no index.html. */
window.F10D=(()=>{const T=(id,date,description,amount,type,x)=>Object.assign({id,providerId:'of-'+id,date,description,amount,type,currencyCode:'BRL',status:'POSTED'},x),P=(a,b)=>({creditCardMetadata:{installmentNumber:a,totalInstallments:b}});
return{atualizado:'2026-12-21T10:00:00Z',expira:'2027-12-20T12:00:00Z',chaveExpira:'2027-06-10T12:00:00Z',contas:[{id:'pg-conta',nome:'Conta corrente',type:'BANK',saldo:4930,transactions:[
T('b1','2026-12-05T12:00:00.000Z','CREDITO DE SALARIO',6000,'CREDIT',{operationType:'FOLHA_PAGAMENTO'}),
T('b2','2026-12-18T15:20:00.000Z','PIX ENVIADO M S OLIVEIRA',-150,'DEBIT',{operationType:'PIX'}),
T('b3','2026-12-15T13:00:00.000Z','CONTA DE LUZ',-180.3,'DEBIT',{operationType:'BOLETO'}),
T('b4','2026-12-05T11:00:00.000Z','PAGAMENTO DE FATURA',-150,'DEBIT'),
T('b5','2026-12-01T01:30:00.000Z','PIX RECEBIDO J PEREIRA',80,'CREDIT',{operationType:'PIX'}),
T('b6','2026-12-28T12:00:00.000Z','PIX AGENDADO',-300,'DEBIT',{operationType:'PIX',status:'PENDING'}),
T('b7','2026-12-10T12:00:00.000Z','ALUGUEL IMOBILIARIA',-1500,'DEBIT',{operationType:'BOLETO'})]},
{id:'pg-cartao',nome:'Cartão de crédito',type:'CREDIT',transactions:[
T('c1','2026-12-11T18:00:00.000Z','CINEMA CENTRAL',60,'DEBIT',{status:'PENDING'}),
T('c2','2026-12-18T12:00:00.000Z','CAFE DA PRACA',12,'DEBIT',{status:'PENDING'}),T('c3','2026-12-18T19:00:00.000Z','CAFE DA PRACA',12,'DEBIT',{status:'PENDING'}),
T('c4','2026-12-13T15:00:00.000Z','SUPERMERCADO BOM DIA',45.9,'DEBIT',{status:'PENDING'}),
T('c5','2026-11-25T15:00:00.000Z','LOJA XPTO 8812',89.99,'DEBIT',{status:'PENDING'}),
T('c6','2026-12-23T15:00:00.000Z','MOVEIS LAR',120,'DEBIT',Object.assign({status:'PENDING'},P(3,6))),T('c7','2027-01-23T15:00:00.000Z','MOVEIS LAR',120,'DEBIT',Object.assign({status:'PENDING'},P(4,6))),
T('c8','2026-12-17T15:00:00.000Z','LOJA AZUL',-59.9,'CREDIT',{operationType:'ESTORNO'}),
T('c10','2026-12-05T15:00:00.000Z','Pagamento recebido',-150,'CREDIT',{operationType:'PAGAMENTO_FATURA'}),
T('c11','2026-12-16T15:00:00.000Z','APP ONLINE USD',10,'DEBIT',{currencyCode:'USD',amountInAccountCurrency:56.8,status:'PENDING'}),
T('c12','2026-11-24T15:00:00.000Z','PADARIA DA ESQUINA',18.5,'DEBIT'),T('c13','2026-12-26T15:00:00.000Z','ASSINATURA MUSICA',39.9,'DEBIT',{status:'PENDING'})]}]}})();
window.F10FONTE=()=>new Promise(r=>setTimeout(()=>r(JSON.parse(JSON.stringify(window.F10D))),150));
