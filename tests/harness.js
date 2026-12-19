// Abre o app com dados fictícios, relógio fixo e rede externa bloqueada (nada sincroniza).
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const FIX0=fs.readFileSync(path.join(__dirname,'fixture.json'),'utf8');
async function open({file='index.html',width=390,dark=false,browser,height=844,fixture,time='2026-12-17T12:00:00-03:00'}={}){
  const FIX=fixture?fs.readFileSync(path.resolve(fixture),'utf8'):FIX0;
  const b=browser||await chromium.launch();
  const mob=width<700,ctx=await b.newContext({viewport:{width,height:mob?height:800},deviceScaleFactor:1,isMobile:mob,hasTouch:mob});
  await ctx.route(/^https?:/,r=>r.abort());
  const page=await ctx.newPage();
  await page.clock.install({time:new Date(time)});
  await page.addInitScript(([fx,dk])=>{localStorage.setItem('fin',fx);localStorage.setItem('finVer','999');localStorage.setItem('finDark',dk?'1':'0')},[FIX,dark]);
  page.errors=[];page.on('pageerror',e=>page.errors.push(String(e)));
  await page.goto('file://'+path.resolve(__dirname,'..',file));
  await page.waitForTimeout(400);
  await page.evaluate(dk=>{S.lock=S.lock||{u:'teste'};LKD=true;const l=document.getElementById('lk');if(l)l.hidden=true;try{setMode(dk?1:0)}catch(e){}try{render()}catch(e){}},dark);
  await page.waitForTimeout(200);
  return {b,ctx,page};
}
module.exports={open};
