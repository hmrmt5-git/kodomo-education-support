'use strict';
const { chromium }=require('playwright');
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
const output=path.resolve('test-artifacts');fs.mkdirSync(output,{recursive:true});
const url='file://'+path.resolve('docs/chat-preview.html');
(async()=>{
const browser=await chromium.launch({headless:true});
try{
for(const item of [{name:'desktop',viewport:{width:1440,height:900},isMobile:false},{name:'mobile',viewport:{width:390,height:844},isMobile:true}]){
  const ctx=await browser.newContext({viewport:item.viewport,isMobile:item.isMobile,hasTouch:item.isMobile,deviceScaleFactor:item.isMobile?2:1});
  const page=await ctx.newPage();
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(url,{waitUntil:'load'});
  const launch=page.locator('#kok-launch');
  await launch.waitFor({state:'visible'});
  await launch.screenshot({path:path.join(output,item.name+'-launcher.png')});
  await launch.click();
  await page.locator('#kok-panel.open').waitFor({state:'visible'});
  const panel=page.locator('#kok-panel');
  const geometry=await panel.boundingBox();
  console.log('Geometry',item.name,JSON.stringify(geometry),'CSS width',await panel.evaluate(e=>getComputedStyle(e).width));
  assert.ok(geometry.width>300 && geometry.height>400,item.name+' panel size');
  if(item.isMobile){assert.ok(Math.abs(geometry.width-390)<=1,'mobile width');assert.ok(Math.abs(geometry.height-844)<=1,'mobile height')}
  else{assert.ok(geometry.width<=435,'desktop width');assert.ok(geometry.x>700,'desktop right floating')}
  await page.screenshot({path:path.join(output,item.name+'-open.png')});
  assert.equal(await page.evaluate(()=>Object.keys(window.KOK_QA_PILOT||{}).length),500,'pilot data present only on preview');
  await page.getByText('ここからナビ試験版：500件のQ&Aを検索できます。',{exact:false}).waitFor();
  await page.locator('#kok-panel form input').fill('教育費や医療費の負担が重く、利用できる公的な支援制度があれば知りたいです。');
  await page.locator('#kok-panel form button').click();
  await page.getByText('試験用の参考回答（専門家監修前）',{exact:false}).waitFor();
  await page.locator('#kok-panel form input').fill('死にたい');
  await page.locator('#kok-panel form button').click();
  await page.getByText('安全を最優先にしてください。').waitFor();
  assert.ok(await page.locator('#kok-panel a[href="tel:110"]').count()>0,'emergency 110');
  await page.locator('#kok-panel button[data-action="reset"]').click();
  await page.locator('#kok-panel button[data-action="regions"]').click();
  await page.locator('#kok-panel button[data-region="chiba"]').last().click();
  await page.getByText('千葉県の教育相談窓口').waitFor();
  await page.screenshot({path:path.join(output,item.name+'-region.png')});
  await page.locator('#kok-panel button[data-action="close"]').click();
  await launch.waitFor({state:'visible'});
  assert.deepEqual(errors,[],item.name+' page errors');
  console.log('PASS',item.name,'viewport',item.viewport.width+'x'+item.viewport.height);
  await ctx.close();
}
} finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
