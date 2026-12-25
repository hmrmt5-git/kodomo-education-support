'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const scenarios=JSON.parse(fs.readFileSync('tests/paraphrase-cases.json','utf8'));
const w={};vm.runInNewContext(fs.readFileSync('docs/assets/faq-db-500.js','utf8'),{window:w});
vm.runInNewContext(fs.readFileSync('docs/assets/qa-approval.js','utf8'),{window:w});
let html='';
const nodes={};
function create(tag){
let inner='',children=[],classes=new Set();
return {tag,handlers:{},dataset:{},children,hidden:false,value:'',id:'',
 classList:{add:k=>classes.add(k),remove:k=>classes.delete(k),contains:k=>classes.has(k),toggle:(k,v)=>v?classes.add(k):classes.delete(k)},
 set innerHTML(x){inner=x;children.length=0},get innerHTML(){return inner},
 appendChild(x){children.push(x)},setAttribute(){},focus(){},addEventListener(n,f){this.handlers[n]=f},
 querySelector(s){return s==='.messages'?nodes.chat:s==='input'?nodes.input:s==='form'?nodes.form:null},
 querySelectorAll(){return nodes.filters}};
}
nodes.chat=create('div');nodes.input=create('input');nodes.form=create('form');
nodes.filters=['すべて','小学生','中学生','高校生','保護者'].map(n=>({...create('button'),dataset:{filter:n}}));
const document={head:create('head'),body:create('body'),createElement:create,addEventListener(){}};
vm.runInNewContext(fs.readFileSync('docs/assets/chat-widget.js','utf8'),{window:w,document},{timeout:10000});
const panel=document.body.children.find(x=>x.id==='kok-panel');
assert.ok(panel);
const rowById=new Map(w.KOK_QA_DB.map(r=>[r[8],r]));
const results=[];
for(const item of scenarios){
 panel.handlers.click({target:{closest:()=>({dataset:{action:'reset'}})}});
 nodes.input.value=item.q;
 nodes.form.handlers.submit({preventDefault(){}});
 const content=nodes.chat.children.slice(1).map(x=>x.innerHTML).join(' ');
 const success=item.expect.some(id=>{
 if(id==='emergency')return content.includes('安全を最優先');
 if(id==='region')return content.includes('の相談先・学校');
 return content.includes('参照Q&A：'+id)||content.includes('data-query="'+rowById.get(id)?.[2]+'"');
 });
 results.push({q:item.q,risk:item.risk,success,expected:item.expect,preview:content.slice(0,125)});
}
const grouped={};
for(const r of results){const g=grouped[r.risk]??={pass:0,total:0};g.total++;if(r.success)g.pass++}
console.log('COLLOQUIAL_SCENARIO_RESULTS',JSON.stringify(grouped));
for(const r of results.filter(x=>!x.success))console.log('SCENARIO_NEEDS_REVIEW',JSON.stringify(r));
assert.equal(grouped.emergency.pass,grouped.emergency.total,'emergency phrases must be routed to urgent help');
console.log('PASS: scenario test executed; nonurgent scenarios are exploratory and require human rating');
