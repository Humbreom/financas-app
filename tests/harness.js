// Abre o app com dados fictícios, relógio fixo e rede externa bloqueada (nada sincroniza).
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const FIX0=fs.readFileSync(path.join(__dirname,'fixture.json'),'utf8');
async function open({file='index.html',width=390,dark=false,browser,height=844,fixture,time='2026-12-17T12:00:00-03:00',iframe=false,tz}={}){
  const FIX=fixture?fs.readFileSync(path.resolve(fixture),'utf8'):FIX0;
  const b=browser||await chromium.launch();
  const mob=width<700,ctx=await b.newContext({viewport:{width,height:mob?height:800},deviceScaleFactor:1,isMobile:mob,hasTouch:mob,...(tz?{timezoneId:tz}:{})});
  await ctx.route(/^https?:/,r=>r.abort());
  const page=await ctx.newPage();
  await page.clock.install({time:new Date(time)});
  await page.addInitScript(([fx,dk])=>{localStorage.setItem('fin',fx);localStorage.setItem('finVer','999');localStorage.setItem('finDark',dk?'1':'0')},[FIX,dark]);
  page.errors=[];page.on('pageerror',e=>page.errors.push(String(e)));
  let tgt=page;
  if(iframe){/* como a prévia: o app dentro de um quadro de OUTRA origem (o Chrome recusa showPicker aí) */
    const html=fs.readFileSync(path.resolve(__dirname,'..',file),'utf8');
    await ctx.route(/^https:\/\/(pai|app)\.test\//,r=>r.request().url().startsWith('https://pai.test/')?r.fulfill({contentType:'text/html',body:'<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><body style="margin:0"><iframe src="https://app.test/" style="border:0;display:block;width:100vw;height:100vh"></iframe>'}):r.fulfill({contentType:'text/html',body:html}));
    await page.goto('https://pai.test/');await page.waitForTimeout(400);
    const fr=page.frames().find(f=>f.url().startsWith('https://app.test'));
    tgt=new Proxy(fr,{get:(o,k)=>['mouse','keyboard','setViewportSize','clock','screenshot','touchscreen','on','reload'].includes(k)?(typeof page[k]=='function'?page[k].bind(page):page[k]):k=='errors'?page.errors:(typeof o[k]=='function'?o[k].bind(o):o[k])});
  } else await page.goto('file://'+path.resolve(__dirname,'..',file));
  await page.waitForTimeout(400);
  await tgt.evaluate(dk=>{S.lock=S.lock||{u:'teste'};LKD=true;const l=document.getElementById('lk');if(l)l.hidden=true;try{setMode(dk?1:0)}catch(e){}try{render()}catch(e){}},dark);
  await page.waitForTimeout(200);
  return {b,ctx,page:tgt};
}
module.exports={open};
