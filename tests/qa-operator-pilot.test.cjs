'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const raw=fs.readFileSync('review/qa-pilot-500.js','utf8');
const scope={window:{}};vm.runInNewContext(raw,scope,{timeout:3500});
const drafts=scope.window.KOK_QA_PILOT;
assert.equal(Object.keys(drafts).length,500,'Operator pilot must cover 500 IDs');
for(let i=1;i<=500;i++){
 const id='Q'+String(i).padStart(3,'0');
 const r=drafts[id];
 assert.ok(r,'missing pilot '+id);
 assert.equal(r.reviewType,'operator-pilot','pilot must NOT be labeled as professionally reviewed');
 assert.ok(typeof r.text==='string'&&r.text.trim().length>20,'empty pilot answer '+id);
 assert.ok(!/(?:私たち|わたしたち|当センター|相談員|公認心理師|臨床心理士|無料|秘密は|守秘|お待ち|予約|必ず|絶対|24時間|ご案内します|ご利用ください|ご相談ください)/.test(r.text),'unsupported service claim in '+id);
}
const main=fs.readFileSync('docs/assets/app.js','utf8');
assert.ok(!main.includes('qa-pilot-500'),'normal site must never load operator pilot answer source');
const widget=fs.readFileSync('docs/assets/chat-widget.js','utf8');
assert.ok(widget.includes("endsWith('/chat-preview.html')"),'pilot display restricted to local preview path');
const preview=fs.readFileSync('docs/chat-preview.html','utf8');
assert.ok(preview.includes('../review/qa-pilot-500.js'),'preview script must be explicitly loaded for local testing');
const publicIndex=fs.readFileSync('docs/assets/faq-db-500.js','utf8');
assert.ok(!publicIndex.includes('毎朝のことだと、保護者の方も'),'unreviewed raw answer cannot be deployed in public index');
console.log('PASS: 500 operator-approved PREVIEW answers, claim screening, no normal-page inclusion');
