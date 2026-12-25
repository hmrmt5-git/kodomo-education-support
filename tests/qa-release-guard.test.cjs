'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const compiler=require('../scripts/compile-qa-approvals.cjs');
const index=compiler.loadPublicIndex();
const source=fs.readFileSync('review/qa-approval-template.csv','utf8');
const expected=compiler.compile(source,index);
for(const filename of ['src/qa-approval.js','docs/assets/qa-approval.js','dist/assets/qa-approval.js']){
 const script=fs.readFileSync(filename,'utf8'),scope={window:{}};
 vm.runInNewContext(script,scope,{timeout:3000});
 const actual=JSON.parse(JSON.stringify(scope.window.KOK_QA_APPROVED));
 assert.deepEqual(actual,JSON.parse(JSON.stringify(expected.approved)),filename+' approvals must match individually reviewed CSV');
}
assert.equal(index.size,500);
assert.equal(new Set(index.keys()).size,500);
const deployed=fs.readFileSync('dist/assets/faq-db-500.js','utf8');
const scope={window:{}};vm.runInNewContext(deployed,scope,{timeout:3000});
assert.equal(scope.window.KOK_QA_DB.length,500);
assert.ok(scope.window.KOK_QA_DB.every(row=>row[4]===''&&row[6]===''&&row[7]===''),'No unreviewed response bodies may deploy');
console.log('PASS published QA manifest exactly matches reviewed CSV; approved='+expected.counts.approved);
