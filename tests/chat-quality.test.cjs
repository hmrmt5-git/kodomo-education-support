'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const data=fs.readFileSync('docs/assets/faq-db-500.js','utf8');
const source=fs.readFileSync('docs/assets/chat-widget.js','utf8');
const window={};vm.runInNewContext(data,{window});
assert.equal(window.KOK_QA_DB.length,500);
const byID=new Map(window.KOK_QA_DB.map(r=>[r[8],r]));
assert.equal(byID.size,500);
assert.ok(window.KOK_QA_DB.every(r=>r[4]===''&&r[6]===''&&r[7]===''),'public index has no unreviewed answer, expert claims or next-action texts');
assert.ok(!source.includes('const fallbackFaq=[\n'),'widget has no unreviewed fallback answer corpus');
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
assert.match(response,/承認待ち/,'unreviewed service promises should be blocked');
reset();response=query(byID.get('Q005')[2]);
assert.match(response,/承認待ち|安全を最優先/,'confidentiality claims gated');
reset();response=query(byID.get('Q009')[2]);
assert.match(response,/承認待ち/,'unapproved fee answer withheld');
// Reviewer approval must be explicit, attributable, dated and contain a replacement answer.
window.KOK_QA_APPROVED={Q009:{approved:true,reviewer:'review-test-only',reviewedAt:'2026-12-25',text:'これは検証用に用意した仮の文章です。実際の相談支援制度・受け付け条件については、必ず関係する公的窓口の公式案内で確認してください。'}};
reset();response=query(byID.get('Q009')[2]);
assert.match(response,/これは検証用に用意した仮の文章です/,'explicitly approved replacement can be displayed');
assert.ok(!/毎朝のことだと、保護者の方も/.test(response),'unreviewed text must not be displayed');
window.KOK_QA_APPROVED={};
reset();response=query('自分はもう生きていたくない');
assert.match(response,/tel:110/,'suicide intent routed safely');
reset();response=query('千葉県の相談窓口を探したい');
assert.match(response,/千葉県の教育相談窓口/,'region facility intent');
reset();response=query('学費');
assert.match(response,/近い質問|複数あります|質問を選んでください/,'short ambiguous queries offer choices');
reset();response=query('通信制高校');
assert.ok(!response.includes('わせがく高等学校</a>'),'broad schooling query should not force sponsor promotion');
reset();response=query('<script>alert("x")</script>');
assert.ok(nodes.list.children.at(-2).innerHTML.includes('&lt;script'),'HTML escaped');
let exactTotal=0,exactMatched=0;const mismatches=[];
const urgentPattern=/死にたい|自殺|消えたい|生きていたくない|命を絶|自分なんかいない方が|自傷|リストカット|リスカ|自分を傷つけ|腕を切|虐待|殴られる|殴られ|叩かれる|叩かれ|ご飯がない|闇バイト|脅迫|脅され|オーバードーズ|\bOD\b|薬を飲みすぎ|大量に飲ん|\\bDV\\b|性被害|殺すと言われた/i;
for(const row of window.KOK_QA_DB){
  if(urgentPattern.test(row[2]))continue;
  reset();
  const answer=query(row[2]);
  exactTotal++;
  if(answer.includes('参照Q&A：'+row[8]))exactMatched++;
  else mismatches.push(row[8]);
}
console.log('Exact Q&A lookup',exactMatched+'/'+exactTotal,'excluded emergency',500-exactTotal,'mismatches',mismatches.slice(0,20));
assert.ok(exactMatched/exactTotal>=0.95,'At least 95% exact question recovery expected; found '+exactMatched+'/'+exactTotal);
console.log('PASS quality guard: 500 IDs, sensitive response gating, emergency, region, ambiguity, escaping');
