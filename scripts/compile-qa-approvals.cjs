#!/usr/bin/env node
"use strict";
/**
 * Compile an explicitly completed QA review CSV into the public, reviewed-only response manifest.
 * Preview by default. --write updates src and docs; the Git diff still requires human PR review.
 * No contact identifiers or raw source answers are copied into the result.
 */
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const assert=require("node:assert/strict");
const ROOT=path.resolve(__dirname,"..");
const HEADER=[
 "ID","対象者","カテゴリ","登録済み質問","判定（承認／要修正／非公開）",
 "確認者","承認日（YYYY-MM-DD）","公開用回答本文（校閲済み）","根拠URL・確認メモ"
];
function parseCsv(s){
 s=s.replace(/^\uFEFF/,"");
 const rows=[];let row=[],cell="",quoted=false;
 for(let i=0;i<s.length;i++){
  const ch=s[i],nx=s[i+1];
  if(quoted){
   if(ch==='"'&&nx==='"'){cell+='"';i++}
   else if(ch==='"')quoted=false;
   else cell+=ch;
  }else if(ch==='"'){
   if(cell.length)throw Error("Unexpected quotation mark near character "+i);
   quoted=true;
  }else if(ch===","){row.push(cell);cell=""}
  else if(ch==="\n"){row.push(cell.replace(/\r$/,""));cell="";rows.push(row);row=[]}
  else if(ch==="\r"&&nx==="\n"){} 
  else cell+=ch;
 }
 if(quoted)throw Error("Unclosed CSV quote");
 if(cell!==""||row.length){row.push(cell.replace(/\r$/,""));rows.push(row)}
 return rows.filter(r=>r.some(v=>v!==""));
}
function dateIsValid(text){
 if(!/^\d{4}-\d\d-\d\d$/.test(text))return false;
 const [y,m,d]=text.split("-").map(Number);
 const dt=new Date(Date.UTC(y,m-1,d));
 return dt.getUTCFullYear()===y&&dt.getUTCMonth()===m-1&&dt.getUTCDate()===d&&dt.getTime()<=Date.now();
}
function loadPublicIndex(file=path.join(ROOT,"docs/assets/faq-db-500.js")){
 const w={};
 vm.runInNewContext(fs.readFileSync(file,"utf8"),{window:w},{timeout:3000});
 const a=w.KOK_QA_DB;
 assert.ok(Array.isArray(a)&&a.length===500,"Public search index must have 500 entries");
 assert.ok(a.every(x=>x.length===9&&x[4]===""&&x[6]===""&&x[7]===""),"Public index must exclude unreviewed answers");
 return new Map(a.map(r=>[r[8],r]));
}
function compile(source,index){
 const rows=parseCsv(source),header=rows.shift();
 assert.deepEqual(header,HEADER,"Header is not the approved 9-column template");
 assert.equal(rows.length,500,"Each review must include exactly 500 rows");
 const found=new Set(),approved=Object.create(null),counts={approved:0,needsRevision:0,nonpublic:0,pending:0};
 for(const row of rows){
  assert.equal(row.length,9,"Review record must have exactly 9 columns");
  const [id,target,category,question,statusRaw,reviewerRaw,dateRaw,textRaw,notes]=row;
  const status=statusRaw.trim(),reviewer=reviewerRaw.trim(),reviewedAt=dateRaw.trim(),answer=textRaw.trim();
  if(found.has(id))throw Error("Repeated Q&A ID: "+id);
  found.add(id);
  const original=index.get(id);
  if(!original)throw Error("Unknown Q&A ID: "+id);
  if(original[0]!==target||original[1]!==category||original[2]!==question)
   throw Error("Question or metadata altered in "+id+"; only review columns may be edited");
  if(!["","承認","要修正","非公開"].includes(status))throw Error("Invalid review status for "+id+": "+status);
  if(status==="承認"){
   if(!reviewer||reviewer.length<2||reviewer.length>100)throw Error("Named reviewer required for "+id);
   if(!dateIsValid(reviewedAt))throw Error("Valid nonfuture approval date required for "+id);
   if(answer.length<20||answer.length>2400)throw Error("Approved answer must contain 20–2400 characters for "+id);
   if(/(?:氏名|住所|電話番号|学校名|生年月日)を(?:入力|教えて)|秘密は(?:必ず|絶対)|完全に秘密|無料(?:相談|面談)を(?:保証|実施)/.test(answer))
    throw Error("Answer needs manual review for unsafe privacy/fee claim: "+id);
   if(/<\s*\/?\s*(script|iframe|img|a)\b/i.test(answer))throw Error("HTML markup is forbidden in an approved answer: "+id);
   if(!notes.trim())throw Error("Evidence and review note required for "+id);
   approved[id]={approved:true,reviewer,reviewedAt,text:answer};
   counts.approved++;
  }else{
   if(answer)throw Error("Unapproved record contains a publishable answer: "+id);
   if(reviewer||reviewedAt)throw Error("Reviewer/date must be blank unless status is 承認: "+id);
   if(status==="要修正")counts.needsRevision++;
   else if(status==="非公開")counts.nonpublic++;
   else counts.pending++;
  }
 }
 assert.equal(found.size,index.size,"Missing Q&A ID");
 return {approved,counts};
}
function render(approved){
 const json=JSON.stringify(approved).replace(/</g,"\\u003c").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029");
 return "// Generated from a human-reviewed CSV. No automatic AI approval.\n"+
  "// Confirm reviewer identity and evidence outside this tool before publishing.\n"+
  "window.KOK_QA_APPROVED=Object.freeze("+json+");\n";
}
function main(argv){
 const file=argv[0];if(!file||argv.some(x=>!["--write","--check",file].includes(x))||argv.includes("--write")&&argv.includes("--check")){
  throw Error("Usage: node scripts/compile-qa-approvals.cjs review/filled-review.csv [--check | --write]");
 }
 const full=path.resolve(file);
 if(!fs.existsSync(full))throw Error("Review CSV not found: "+file);
 const result=compile(fs.readFileSync(full,"utf8"),loadPublicIndex());
 process.stdout.write("REVIEW_STATUS "+JSON.stringify(result.counts)+"\n");
 if(argv.includes("--write")){
  const content=render(result.approved);
  for(const p of ["src/qa-approval.js","docs/assets/qa-approval.js"])
   fs.writeFileSync(path.join(ROOT,p),content,"utf8");
  process.stdout.write("Generated reviewed-only manifest in src and docs. Review the Git diff before release.\n");
 }else process.stdout.write("Validation only. No files changed. Use --write after independent review.\n");
 return result;
}
if(require.main===module){
 try{main(process.argv.slice(2))}catch(e){console.error("BLOCKED:",e.message);process.exitCode=1}
}
module.exports={parseCsv,dateIsValid,compile,render,loadPublicIndex,main,HEADER};
