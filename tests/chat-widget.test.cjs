'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const source=fs.readFileSync('docs/assets/chat-widget.js','utf8');
function makeElement(tag){
 let html='',children=[];
 const classes=new Set();
 return {tag,id:'',dataset:{},value:'',hidden:false,handlers:{},children,
   classList:{add:x=>classes.add(x),remove:x=>classes.delete(x),contains:x=>classes.has(x),toggle:(x,force)=>force?classes.add(x):classes.delete(x)},
   set innerHTML(value){html=value;children.length=0},get innerHTML(){return html},
   appendChild(node){children.push(node)},setAttribute(k,v){this[k]=v},
   focus(){this.focused=true},addEventListener(k,fn){this.handlers[k]=fn},
   querySelector(s){return s==='.messages'?elements.messages:s==='input'?elements.input:s==='form'?elements.form:null},
   querySelectorAll(s){return s==='[data-filter]'?elements.filters:[]}};
}
const elements={};
elements.messages=makeElement('div');elements.input=makeElement('input');elements.form=makeElement('form');
elements.filters=['すべて','小学生','中学生','高校生','保護者'].map(n=>({...makeElement('button'),dataset:{filter:n}}));
const document={head:makeElement('head'),body:makeElement('body'),handlers:{},createElement:makeElement,addEventListener(k,f){this.handlers[k]=f}};
const previewWindow={};
vm.runInNewContext(fs.readFileSync('docs/assets/faq-db-500.js','utf8'),{window:previewWindow},{timeout:5000});
vm.runInNewContext(fs.readFileSync('docs/assets/qa-approval.js','utf8'),{window:previewWindow},{timeout:1000});
vm.runInNewContext(source,{document,window:previewWindow},{timeout:3000});
const launch=document.body.children.find(x=>x.id==='kok-launch');
const panel=document.body.children.find(x=>x.id==='kok-panel');
assert.ok(launch && panel,'launcher and panel exist');
assert.equal(elements.messages.children.length,1,'initial welcome');
launch.handlers.click();
assert.ok(panel.classList.contains('open'),'open chat');
assert.ok(launch.hidden,'hide launcher');
function submit(q){elements.input.value=q;elements.form.handlers.submit({preventDefault(){}});return elements.messages.children.at(-1).innerHTML}
function click(dataset){panel.handlers.click({target:{closest:()=>({dataset})}})}
assert.ok(submit('学費').includes('質問を選んでください'),'ambiguous fees query gives choices');
submit('出席日数が足りなくても進学できる高校はありますか？');
assert.ok(elements.messages.children.slice(-2).some(x=>x.innerHTML.includes('承認待ち')),'unapproved school response blocked');
assert.ok(elements.messages.children.at(-1).innerHTML.includes('千葉県'),'automatic region prompt');
assert.ok(submit('死にたい').includes('tel:110'),'crisis first');
assert.ok(submit('自分を傷つけたい').includes('tel:119'),'crisis wording');
click({region:'chiba'});
assert.ok(elements.messages.children.at(-1).innerHTML.includes('千葉県の教育相談窓口'),'Chiba directory');
click({region:'saitama'});
assert.ok(elements.messages.children.at(-1).innerHTML.includes('埼玉県総合教育センター'),'Saitama directory');
submit('<img src=x onerror=alert(1)>');
assert.ok(elements.messages.children.at(-2).innerHTML.includes('&lt;img'),'user input escaped');
panel.handlers.click({target:{closest:()=>elements.filters.find(x=>x.dataset.filter==='高校生')}});
assert.ok(elements.filters.find(x=>x.dataset.filter==='高校生').classList.contains('sel'),'target filter');
click({action:'reset'});
assert.equal(elements.messages.children.length,1,'reset');
document.handlers.keydown({key:'Escape'});
assert.ok(!panel.classList.contains('open'),'escape to close');
assert.ok(!launch.hidden,'restore launcher');
assert.ok(source.includes('@media(max-width:600px)')&&source.includes('height:100dvh'),'mobile full viewport style');
assert.ok(source.includes('position:fixed;right:18px;bottom:86px'),'desktop floating style');
assert.ok(!/\b(fetch|XMLHttpRequest|sendBeacon|localStorage|sessionStorage)\b/.test(source),'no user data transmission or persistence');
const app=fs.readFileSync('docs/assets/app.js','utf8');
assert.ok(app.includes('assets/chat-widget.js?v=qa500-20261225'),'global app entry');
assert.equal(fs.readFileSync('src/chat-widget.js','utf8'),source,'src synced');
assert.equal(fs.readFileSync('dist/assets/chat-widget.js','utf8'),source,'dist synced');
const dataPath='docs/assets/faq-db-500.js';
if(fs.existsSync(dataPath)){
  const qaContext={window:{}};
  vm.runInNewContext(fs.readFileSync(dataPath,'utf8'),qaContext,{timeout:5000});
  const data=qaContext.window.KOK_QA_DB;
  assert.equal(data.length,500,'full database has 500 Q&A');
  assert.equal(new Set(data.map(r=>r[8])).size,500,'unique FAQ ids');
  assert.deepEqual(Array.from(data[0]).slice(0,3),['保護者（小学生）','不登校・行き渋り','朝になると子どもが「お腹が痛い」と言って学校に行けません。どう対応すればいいですか？'],'Q001 exact data');
  assert.equal(data[499][8],'Q500');
  console.log('PASS: supplied 500-row database and ID checks');
}else{
  console.warn('PENDING: docs/assets/faq-db-500.js not uploaded yet; 500-row test skipped');
}
console.log('PASS: floating chatbot smoke tests');
