'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const data=fs.readFileSync('docs/assets/faq-db-500.js','utf8');
const source=fs.readFileSync('docs/assets/chat-widget.js','utf8');
const window={};vm.runInNewContext(data,{window});
assert.equal(window.KOK_QA_DB.length,500);
const byID=new Map(window.KOK_QA_DB.map(r=>[r[8],r]));
assert.equal(byID.size,500);
const nodes={};
function element(tag){
 let html='',children=[],attrs={};const classes=new Set();
 return {tag,dataset:{},children,handlers:{},hidden:false,value:'',
   classList:{contains:k=>classes.has(k),add:k=>classes.add(k),remove:k=>classes.delete(k),toggle:(k,b)=>b?classes.add(k):classes.delete(k)},
   set innerHTML(v){html=v;children.length=0},get innerHTML(){return html},setAttribute:(k,v)=>attrs[k]=v,
   appendChild:x=>children.push(x),focus(){},addEventListener(k,f){this.handlers[k]=f},
   querySelector:s=>s==='.messages'?nodes.list:s==='input'?nodes.input:s==='form'?nodes.form:null,
   querySelectorAll:s=>s==='[data-filter]'?nodes.filters:[]};
}
nodes.list=element('div');nodes.input=element('input');nodes.form=element('form');
nodes.filters=['すべて','小学生','中学生','高校生','保護者'].map(k=>({...element('button'),dataset:{filter:k}}));
const document={head:element('head'),body:element('body'),createElement:element,addEventListener(){}};
vm.runInNewContext(source,{window,document},{timeout:4000});
const panel=document.body.children.find(x=>x.id==='kok-panel');
assert.ok(nodes.list.children[0].innerHTML.includes('500件'));
function query(q){
 nodes.input.value=q;nodes.form.handlers.submit({preventDefault(){}});
 return nodes.list.children.at(-1).innerHTML;
}
function reset(){panel.handlers.click({target:{closest:()=>({dataset:{action:'reset'}})}})}
let response=query(byID.get('Q001')[2]);
assert.match(response,/確認中/,'unreviewed service promises should be blocked');
reset();response=query(byID.get('Q005')[2]);
assert.match(response,/確認中|安全を最優先/,'confidentiality claims gated');
reset();response=query(byID.get('Q009')[2]);
assert.match(response,/公的|支援/,'ordinary permitted FAQ');
reset();response=query('自分はもう生きていたくない');
assert.match(response,/tel:110/,'suicide intent routed safely');
reset();response=query('千葉県の相談窓口を探したい');
assert.match(response,/千葉県の教育相談窓口/,'region facility intent');
reset();response=query('学費');
assert.match(response,/近い質問|複数あります|相談に近い質問/,'short ambiguous queries offer choices');
reset();response=query('通信制高校');
assert.ok(!response.includes('わせがく高等学校</a>'),'broad schooling query should not force sponsor promotion');
reset();response=query('<script>alert("x")</script>');
assert.ok(nodes.list.children.at(-2).innerHTML.includes('&lt;script'),'HTML escaped');
console.log('PASS quality guard: 500 IDs, sensitive response gating, emergency, region, ambiguity, escaping');
