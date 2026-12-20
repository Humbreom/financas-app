// GitHub simulado em memória para testar a sincronização sem rede, sem conta e sem token reais.
// Intercepta só https://api.github.com/repos/<dono>/<repo>[/contents/<arquivo>]; o resto da rede continua bloqueado.
function ghSim(ctx,o={}){const g={private:o.private!==false,file:o.file||null,sha:o.file?'s0':null,status:null,delay:0,puts:0,gets:0,log:[]};let n=0;
 const b64=s=>Buffer.from(s,'utf8').toString('base64');
 ctx.route(/^https:\/\/api\.github\.com\//,async r=>{const q=r.request(),u=new URL(q.url()),m=q.method();g.log.push(m+' '+u.pathname);
  if(g.delay)await new Promise(x=>setTimeout(x,g.delay));
  if(g.status==='offline')return r.abort('internetdisconnected');
  if(g.status)return r.fulfill({status:g.status,contentType:'application/json',body:'{"message":"simulado"}'});
  if(!/\/contents\//.test(u.pathname))return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({private:g.private,full_name:'ficticio/dados'})});
  if(m==='GET'){g.gets++;if(g.file==null)return r.fulfill({status:404,contentType:'application/json',body:'{"message":"Not Found"}'});return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({sha:g.sha,encoding:'base64',content:b64(g.file)})})}
  if(m==='PUT'){const j=JSON.parse(q.postData()||'{}');if(g.sha&&j.sha!==g.sha)return r.fulfill({status:409,contentType:'application/json',body:'{"message":"conflito"}'});g.puts++;g.file=Buffer.from(j.content,'base64').toString('utf8');g.sha='s'+(++n);return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({content:{sha:g.sha}})})}
  return r.fulfill({status:405,body:''})});
 return g}
module.exports={ghSim};
