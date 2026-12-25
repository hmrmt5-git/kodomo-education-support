'use strict';
/*
 * Run a real local copy of the website (not the simplified chat-preview fixture).
 * Serve docs at the same /kodomo-education-support/ path as GitHub Pages.
 * Compare content with and without the widget, then exercise booking, navigator and support.
 */
const {chromium}=require('playwright');
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const ROOT=path.resolve('docs'),PREFIX='/kodomo-education-support/';
const ARTIFACTS=path.resolve('test-artifacts/full-site');
fs.mkdirSync(ARTIFACTS,{recursive:true});
const MIME={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.ico':'image/x-icon','.woff2':'font/woff2'};
function server(){
 return http.createServer((req,res)=>{
  let url;try{url=new URL(req.url,'http://localhost');}catch{res.writeHead(400);res.end();return;}
  if(!url.pathname.startsWith(PREFIX)){res.writeHead(404);res.end();return;}
  let p=decodeURIComponent(url.pathname.slice(PREFIX.length));
  if(p.includes('\0')||p.split('/').includes('..')){res.writeHead(403);res.end();return;}
  let abs=path.resolve(ROOT,p||'index.html');
  if(!abs.startsWith(ROOT+path.sep)&&abs!==path.join(ROOT,'index.html')){res.writeHead(403);res.end();return;}
  try{
   if(fs.statSync(abs).isDirectory())abs=path.join(abs,'index.html');
   const buf=fs.readFileSync(abs);
   res.writeHead(200,{'content-type':MIME[path.extname(abs)]||'application/octet-stream','cache-control':'no-store'});
   res.end(buf);
  }catch{res.writeHead(404);res.end('not found')}
 });
}
function compareSnapshots(a,b,page){
 assert.deepEqual(b,a,'Original content changed after loading chatbot: '+page);
}
async function capture(page){
 return page.evaluate(()=>{
  const main=document.querySelector('main'),head=document.querySelector('.site-header'),foot=document.querySelector('footer');
  return {
   title:document.title,
   mainText:main?.innerText||'',
   mainHTML:main?.innerHTML||'',
   headerHTML:head?.innerHTML||'',
   footerHTML:foot?.innerHTML||'',
   mainLinks:[...main?.querySelectorAll('a')||[]].map(a=>[a.textContent.trim(),a.getAttribute('href')]),
   mainImages:[...main?.querySelectorAll('img')||[]].map(x=>[x.getAttribute('src'),x.getAttribute('alt')]),
   mainControls:main?.querySelectorAll('button,input,select,textarea').length||0,
  };
 });
}
async function prepare(browser,base,route,mobile,withWidget){
 const context=await browser.newContext({viewport:mobile?{width:390,height:844}:{width:1440,height:900},isMobile:mobile,hasTouch:mobile});
 const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 if(!withWidget)await page.route('**/assets/chat-widget.js*',r=>r.fulfill({status:200,contentType:'application/javascript',body:''}));
 await page.goto(base+route,{waitUntil:'load'});
 await page.locator('#main').waitFor({state:'visible',timeout:10000});
 if(withWidget)await page.locator('#kok-launch').waitFor({state:'visible',timeout:10000});
 else await page.waitForTimeout(200);
 return {page,context,errors};
}
async function book(page){
 const days=page.locator('#booking-calendar button:not([disabled])');
 assert.ok(await days.count()>0,'booking dates exist');
 await days.nth(Math.min(1,(await days.count())-1)).click();
 const times=page.locator('#booking-times input[type=radio]:not([disabled])');
 assert.ok(await times.count()>0,'booking time selection enabled');
 await times.first().check();
 assert.equal(await times.first().isChecked(),true,'booking time selected');
 return [await page.locator('#booking-date-status').innerText(),await times.first().getAttribute('value')];
}
async function nav(page){
 const start=page.locator('button[data-nav="topics"]');
 await start.click();
 assert.ok((await page.locator('#nav-current').innerText()).length>0,'navigator provided next step');
 const before=await page.locator('#nav-current').innerText();
 await page.locator('button[data-nav="reset"]').click();
 assert.ok(await page.locator('#nav-start').count()===0 || await start.isVisible(),'navigator reset control works');
 return before.slice(0,90);
}
async function support(page){
 const region=page.locator('#region');
 await region.selectOption('chiba');
 assert.equal(await region.inputValue(),'chiba','region change works');
 await page.locator('#category').selectOption('education');
 assert.equal(await page.locator('#category').inputValue(),'education','category change works');
 return await page.locator('#support-status').innerText();
}
(async()=>{
 const s=server();await new Promise(r=>s.listen(0,'127.0.0.1',r));
 const base='http://127.0.0.1:'+s.address().port+PREFIX;
 const browser=await chromium.launch({headless:true});
 const routes=['','booking/','ai-guide/','support/','concerns/','about/'];
 try{
  for(const mobile of [false,true]){
   for(const route of routes){
    const id=(mobile?'mobile':'desktop')+'-'+(route.replace(/\//g,'-')||'home');
    const a=await prepare(browser,base,route,mobile,false),b=await prepare(browser,base,route,mobile,true);
    const before=await capture(a.page),after=await capture(b.page);
    compareSnapshots(before,after,id);
    assert.equal(await b.page.locator('#kok-launch').count(),1,'exactly one floating launch button');
    assert.equal(await b.page.locator('#kok-panel').count(),1,'exactly one chat panel');
    await b.page.locator('#kok-launch').click();
    const panel=await b.page.locator('#kok-panel.open').boundingBox();
    assert.ok(panel,'panel opens');
    assert.ok(panel.x>=-1&&panel.y>=-1&&panel.x+panel.width<= (mobile?391:1441),'panel inside viewport '+id);
    if(route===''){
     await b.page.screenshot({path:path.join(ARTIFACTS,id+'-chat-open.png')});
     await b.page.locator('#kok-panel form input').fill('教育費や医療費の負担が重く、利用できる公的な支援制度があれば知りたいです。');
     await b.page.locator('#kok-panel form button').click();
     await b.page.getByText('回答は専門家の承認待ちです。',{exact:false}).waitFor();
    }
    await b.page.locator('#kok-panel button[data-action="close"]').click();
    assert.ok(await b.page.locator('#kok-launch').isVisible());
    if(route==='booking/'){
      assert.deepEqual(await book(a.page),await book(b.page),'booking selections same as baseline');
      await b.page.screenshot({path:path.join(ARTIFACTS,id+'-booking.png')});
    }
    if(route==='ai-guide/'){
      assert.equal(await nav(a.page),await nav(b.page),'educational navigator response matches baseline');
      await b.page.screenshot({path:path.join(ARTIFACTS,id+'-navigator.png')});
    }
    if(route==='support/'){
      assert.equal(await support(a.page),await support(b.page),'support filters respond as baseline');
      await b.page.screenshot({path:path.join(ARTIFACTS,id+'-support.png')});
    }
    assert.deepEqual(a.errors,[],'baseline JavaScript error: '+id);
    assert.deepEqual(b.errors,[],'widget integration JavaScript error: '+id);
    console.log('PASS real page integration '+id);
    await a.context.close();await b.context.close();
   }
  }
  // On localhost only, exercise all 500 operator-authorized provisional responses
  // on the real homepage without ever changing public source HTML or deployment.
  const pilotContext=await browser.newContext({viewport:{width:1440,height:900}});
  const pilotPage=await pilotContext.newPage();
  await pilotPage.addInitScript({content:fs.readFileSync('review/qa-pilot-500.js','utf8')+'\nwindow.KOK_ENABLE_LOCAL_PILOT=true;'});
  await pilotPage.goto(base,{waitUntil:'load'});
  await pilotPage.locator('#kok-launch').waitFor();
  await pilotPage.locator('#kok-launch').click();
  await pilotPage.locator('#kok-panel form input').fill('教育費や医療費の負担が重く、利用できる公的な支援制度があれば知りたいです。');
  await pilotPage.locator('#kok-panel form button').click();
  await pilotPage.getByText('試験用の参考回答（専門家監修前）',{exact:false}).waitFor();
  assert.equal(await pilotPage.evaluate(()=>Object.keys(window.KOK_QA_PILOT).length),500);
  await pilotPage.screenshot({path:path.join(ARTIFACTS,'desktop-real-home-500-pilot.png')});
  console.log('PASS localhost real homepage displays operator-authorized 500-item provisional answers');
  await pilotContext.close();
 }finally{await browser.close();await new Promise(r=>s.close(r));}
})().catch(err=>{console.error(err);process.exit(1)});
