/* ここからナビ｜一般公開向け試験導入 v1.0
   読み込みデータは質問メタデータのみ。相談者の入力を送信・保存しない。 */
(()=>{
"use strict";
if(window.__kokokaraPublicPilot)return;
window.__kokokaraPublicPilot=true;
const BASE="/kodomo-education-support/";
// The public pilot never sends or stores input. All paths stay on the existing site.
const qs=Array.isArray(window.KOK_QA_DB)?window.KOK_QA_DB:[];
const drafts=window.KOK_QA_TRIAL_ORIGINALS||{};
const byId=new Map(qs.map(r=>[r[8],r]));
const allDraftsAvailable=qs.length===500&&qs.every(r=>typeof drafts[r[8]]==="string"&&drafts[r[8]].trim());
const style=String.raw`
:host{all:initial;font:15px/1.65 "BIZ UDPGothic","Noto Sans JP",Meiryo,sans-serif;color:#222b28}
*,*::before,*::after{box-sizing:border-box}
button,input{font:inherit}
button{cursor:pointer}
.launch{position:fixed;z-index:2147482000;right:18px;bottom:18px;padding:14px 18px;border:0;border-radius:28px;background:#2e6b4f;color:white;font-weight:700;box-shadow:0 5px 20px #223b3050}
.launch[hidden]{display:none}
.panel{position:fixed;z-index:2147482001;right:16px;bottom:82px;width:min(440px,calc(100vw - 24px));height:min(640px,calc(100dvh - 104px));display:none;flex-direction:column;border:1px solid #bfd3c8;border-radius:16px;overflow:hidden;background:#f7faf9;box-shadow:0 12px 38px #223b3060}
.panel.open{display:flex}
.head{background:#2e6b4f;color:white;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:12px}
.head strong{font-size:17px;display:block}
.head small{font-size:11px;color:#f3fff8}
.close{background:#fff;color:#22553d;border:0;border-radius:8px;padding:6px 10px;font-size:13px}
.tools{display:flex;flex-wrap:wrap;gap:5px;padding:8px;background:#eaf4fb}
.tools button,.chips button{border:1px solid #bbd4c8;border-radius:8px;padding:7px 9px;background:#fff;color:#22583c;font-size:12px;font-weight:600;text-align:left}
.tools button[aria-pressed=true]{background:#2e6b4f;color:#fff}
.log{min-height:0;flex:1;overflow:auto;display:flex;flex-direction:column;gap:10px;padding:12px}
.bubble{align-self:flex-start;background:white;border:1px solid #d8e3de;padding:11px 12px;border-radius:13px;max-width:97%;overflow-wrap:anywhere;white-space:normal}
.bubble.user{align-self:flex-end;background:#2e6b4f;color:white}
.bubble.warning{background:#fff6f3;border:2px solid #dfb5aa}
.bubble p{margin:0 0 9px}
.bubble p:last-child{margin-bottom:0}
.chips{display:flex;flex-direction:column;gap:6px;margin-top:10px}
.bubble a{color:#145f87;overflow-wrap:anywhere;text-decoration:underline}
.bubble a:focus-visible,.tools button:focus-visible,.chips button:focus-visible,.close:focus-visible,.launch:focus-visible,.send:focus-visible,.field:focus-visible{outline:3px solid #e7ae30;outline-offset:2px}
.linklist{display:flex;flex-direction:column;gap:7px;margin:8px 0}
.linklist a{display:block;padding:8px 10px;border:1px solid #d1e2d9;border-radius:8px;background:#f0f7f3}
form{display:flex;gap:7px;padding:9px;background:white;border-top:1px solid #d7e2db}
.field{flex:1;min-width:0;padding:11px;border:1px solid #c2d3cb;border-radius:9px;background:white;color:#202923;font-size:14px}
.send{border:0;border-radius:9px;background:#2e6b4f;color:white;font-weight:700;padding:9px 14px}
.notice{font-size:11px;color:#56635e;background:#fff;padding:5px 8px;text-align:center}
.tools .human{background:#fff8e8;border-color:#cda94a;color:#654c11}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;transition:none!important}}
.tag{font-size:11px;color:#22583c}
.trial-warning{font-size:12px;color:#7b301c;background:#fff0e7;padding:10px;border-left:4px solid #c67437;border-radius:6px;margin:10px 0}
.trial-original{white-space:pre-wrap;line-height:1.85}
.bubble small{font-size:11px;line-height:1.6}
@media(max-width:600px){.panel{inset:0;width:100vw;height:100dvh;border:0;border-radius:0}.launch{right:12px;bottom:max(12px,env(safe-area-inset-bottom))}.head{padding-top:max(12px,env(safe-area-inset-top))}form{padding-bottom:max(9px,env(safe-area-inset-bottom))}}
`;
const container=document.createElement("div");
container.id="kokokara-public-pilot";
const shadow=container.attachShadow({mode:"open"});
const sheet=document.createElement("style");sheet.textContent=style;shadow.appendChild(sheet);
const launch=document.createElement("button");
launch.className="launch";launch.type="button";launch.textContent="🌱 ここからナビ";
launch.setAttribute("aria-label","ここからナビの相談案内を開く");
launch.setAttribute("aria-expanded","false");
const panel=document.createElement("section");panel.className="panel";
panel.setAttribute("role","dialog");panel.setAttribute("aria-modal","true");
panel.setAttribute("aria-label","ここからナビ（試験版）");
panel.innerHTML='<div class="head"><div><strong>🌱 ここからナビ</strong><small>あなたに合った選択肢を、一緒に探します｜試験版</small></div><button class="close" type="button" data-act="close" aria-label="閉じる">閉じる ×</button></div><div class="tools"><button data-age="すべて" aria-pressed="true">すべて</button><button data-age="小学生" aria-pressed="false">小学生</button><button data-age="中学生" aria-pressed="false">中学生</button><button data-age="高校生" aria-pressed="false">高校生</button><button data-age="保護者" aria-pressed="false">保護者</button><button data-act="region">地域から探す</button><button class="human" data-act="human">人に相談する</button><button data-act="reset">最初から</button></div><div class="log" role="log" aria-live="polite" aria-relevant="additions text"></div><form><input class="field" type="text" maxlength="250" aria-label="困りごとを入力" autocomplete="off" placeholder="不登校、進路、学費など"><button type="submit" class="send">送信</button></form><div class="notice">人による相談・診断ではありません。個人情報は入力しないでください。入力内容は送信・保存されません。</div>';
shadow.append(launch,panel);document.body.appendChild(container);
const log=panel.querySelector(".log"),input=panel.querySelector("input");
let audience="すべて",turns=0,oldBodyOverflow=null,previousFocus=null;
const H=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function add(html,kind=""){
 const d=document.createElement("div");
 d.className="bubble"+(kind?" "+kind:"");
 d.innerHTML=html;log.appendChild(d);log.scrollTop=log.scrollHeight;
}
function links(rows){
 return '<div class="linklist">'+rows.map(r=>'<a href="'+H(r[0])+'"'+(r[0].startsWith("https://")?' target="_blank" rel="noopener noreferrer"':'')+'>'+H(r[1])+'</a>').join("")+'</div>';
}
const pathways=[
 {test:/不登校|登校|学校|欠席|行き渋り|休み明け/,label:"学校生活・不登校",text:"学校への行きづらさには、体調や人間関係などさまざまな背景があります。今すぐ結論を出さなくても構いません。安心できる相談先や学び方の選択肢を探せます。",routes:[["concerns/","困りごとから探す"],["ai-guide/","教育支援ナビ"]] },
 {test:/高校|進路|転校|編入|単位|中退|受験|高卒|将来/,label:"進路・学校選び",text:"高校の転編入や進路の条件は、学校や時期によって異なります。今の在籍状況や希望を整理し、公式情報で確認することが大切です。",routes:[["support/","支援機関・学校を探す"],["consult/","人に相談する"]] },
 {test:/学費|費用|お金|生活費|奨学|就学支援|補助|経済/,label:"学費・生活の支援",text:"費用や支援制度の対象条件は、年度や世帯の状況などによって変わります。公式情報で確認し、必要に応じて学校や自治体の相談窓口を利用しましょう。",routes:[["support/","支援機関を探す"],["consult/","相談方法を見る"]] },
 {test:/いじめ|無視|悪口|友達|人間関係|SNS|LINE|部活/,label:"友人関係・いじめ",text:"つらい状況を一人で抱え込まないことが大切です。安心して話せる大人や相談窓口を探せます。危険や脅迫がある場合には安全を優先してください。",routes:[["concerns/","困りごとから探す"],["consult/","相談方法を見る"]] },
 {test:/発達|特性|障害|忘れ物|勉強|学習|授業|睡眠|眠れ|起きられ/,label:"学び・発達・体調",text:"一つの行動だけで原因や診断を決めることはできません。どんな場面で困るかを整理し、必要に応じて学校や医療・福祉の専門窓口に相談できます。",routes:[["support/","支援機関を探す"],["consult/","相談方法を見る"]] },
 {test:/親|保護者|家庭|子育て|疲れ|限界|家族/,label:"家庭・保護者の悩み",text:"お子さんのことや家庭のことで困っているときは、保護者自身も相談することができます。状況に合った窓口を選ぶところから始められます。",routes:[["consult/","人に相談する"],["concerns/","困りごとから探す"]] }
];
function linkSites(list){return links(list.map(r=>[BASE+r[0],r[1]]));}
function welcome(){
 log.innerHTML="";turns=0;
 if(!allDraftsAvailable){
  add('<p class="trial-warning">500件の回答原稿の読み込みを確認できません。現在は参考情報・相談先案内のみ表示されます。</p>');
 }
 add('<p><strong>ここからナビへようこそ。</strong></p><p>困っていることに近い情報や、相談先の探し方をご案内します。500件のQ&Aの回答原稿を試験表示します。<strong>原稿は専門家による確認前</strong>で、相談体制・守秘・費用・制度などの記述は保証されません。実際の相談受付は、このチャットでは行っていません。</p><div class="chips">'+[
 ["学校に行きづらい","不登校"],["高校・進路について","進路"],["学費や支援制度","学費"],["友達とのこと","いじめ"],["地域の相談先","地域の相談先を探す"],["今すぐ安全の相談","緊急相談"]
 ].map(x=>'<button type="button" data-question="'+H(x[1])+'">'+H(x[0])+'</button>').join("")+'</div>');
}
function crisis(){
 add('<p><strong>まず安全を確保してください。</strong></p><p>いま危険がある、けがをした、薬を大量に飲んだ場合などは、ためらわず119・110に連絡してください。ひとりでいる場合は、信頼できる大人や安全な場所も頼ってください。</p><p>危険が差し迫っていない場合でも、相談窓口につながることができます。</p>'+links([
 ["tel:119","救急 119（けが・急な体調変化）"],["tel:110","警察 110（身の危険）"],["tel:189","児童相談所虐待対応ダイヤル 189"],
 ["tel:0120078310","24時間子供SOSダイヤル 0120-0-78310"],
 ["https://www.mext.go.jp/a_menu/h30gouu7/1407291.htm","文部科学省の相談窓口案内"],
 ["https://www.cfa.go.jp/policies/jidougyakutai/gyakutai-taiou-dial/","こども家庭庁の虐待相談案内"]
 ]),"warning");
}
function human(){
 add('<p><strong>人に相談したいとき</strong></p><p>チャットではなく、人に話したいときはこちらから相談方法を確認できます。緊急の危険がある場合は「今すぐ安全の相談」を選んでください。</p>'+linkSites([["consult/","人への相談方法を確認"],["support/","相談・支援機関を探す"]]));
}
function region(){
 add('<p><strong>地域の相談先を探す</strong></p><p>住んでいる地域を市町村名まで入力する必要はありません。サイト内の一覧で、相談機関・学びの場・学校を探せます。</p>'+linkSites([["support/","相談・支援機関の一覧を見る"],["ai-guide/","教育支援ナビから探す"]])+'<p>相談窓口の対象や受付状況は公式の案内をご確認ください。</p>');
}
function showDraft(row){
 if(!row)return;
 const body=drafts[row[8]];
 if(typeof body!=="string"||!body.trim()){
  add('<p>この番号の回答原稿は読み込めませんでした。お手数ですがページを再読み込みするか、'+linkSites([["consult/","人への相談方法"]])+'をご確認ください。</p>');
  return;
 }
 const claimWarning=/秘密|守秘|匿名|無料|予約|私たち|わたしたち|当センター|相談員|資格|24時間|法律|必ず|絶対|診断|入学できます|進学できます/.test(body);
 add('<p class="tag">参照Q&A：'+H(row[8])+'　対象：'+H(row[0])+'</p>'+
  '<p><strong>'+H(row[2])+'</strong></p>'+
  '<p class="trial-warning"><strong>試験版の回答原稿です（専門家未確認）。</strong><br>原文の表現を保持していますが、個別の助言や正式な相談受付ではありません。実際の相談窓口、守秘、料金、利用条件等は公式情報で確認してください。</p>'+
  '<p class="trial-original">'+H(body)+'</p>'+
  (claimWarning?'<p class="trial-warning">※原稿中の「相談員」「秘密を守る」「無料」などの記述は、サービス提供や守秘・料金の保証ではありません。</p>':'')+
  linkSites([["consult/","人への相談方法を見る"],["support/","支援機関を探す"]]));
}
function searchFaq(q){
 const norm=s=>String(s??"").toLowerCase().replace(/[\s。、・？?!！,，「」（）()]/g,"");
 const n=norm(q);if(!n)return[];
 const chunks=q.split(/[\s。、・？?!！,]+/).map(norm).filter(x=>x.length>=2);
 return qs.map(r=>{
  let score=0,question=norm(r[2]),alternative=norm(r[5]);
  if(n===question)score+=250;
  if(alternative&&n===alternative)score+=170;
  if(n.length>=4&&question.includes(n))score+=50;
  if(n.length>=4&&alternative.includes(n))score+=35;
  const keywords=String(r[3]||"").split(/[、,，・\s;]+/).map(norm).filter(k=>k.length>=2);
  for(const k of keywords)if(n.includes(k))score+=k.length>=4?18:9;
  for(const c of chunks)if(question.includes(c)||alternative.includes(c))score+=6;
  if(audience!=="すべて"&&!r[0].includes(audience))score=0;
  return {r,score};
 }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,4);
}
function answer(raw){
 const q=raw.trim().slice(0,250);if(!q)return;
 add(H(q),"user");
 const directId=q.match(/^Q(00[1-9]|0[1-9][0-9]|[1-4][0-9]{2}|500)$/i);
 if(directId){showDraft(byId.get(q.toUpperCase()));return;}
 if(q==="緊急相談"||/死にたい|消えたい|消えてしまいたい|自殺|自傷|リストカット|リスカ|腕を切|生きていたくない|生きているのがしんどい|生きるのがつらい|命を絶|飛び降り|殴られ|叩かれ|虐待|殺されそう|性的被害|性被害|脅迫|脅され|闇バイト|オーバードーズ|薬を飲みすぎ|薬を大量|薬を一気に|ODした|(?:^|[^\w])OD(?:$|[^\w])/.test(q)){crisis();return;}
 if(/地域|近く|相談窓口|相談先を探す|千葉|埼玉|茨城|東京/.test(q)&&/探|窓口|相談先|施設|学校|地域/.test(q)){region();return;}
 const found=searchFaq(q);
 const preferred=[pathways[3],pathways[2],pathways[4],pathways[5],pathways[1],pathways[0]];
 const category=preferred.find(p=>p.test.test(q))||preferred.find(p=>found.length&&p.test.test(found[0].r[1]+" "+found[0].r[2]));
 turns++;
 if(category){
  add('<p><strong>'+H(category.label)+'</strong></p><p>'+H(category.text)+'</p>'+linkSites(category.routes));
 }else{
  add('<p>入力内容に合う定型の案内は見つかりませんでした。状況に近い項目をサイト内で選ぶか、人への相談方法をご確認ください。</p>'+linkSites([["concerns/","困りごとから探す"],["consult/","人に相談する"]]));
 }
 if(found.length){
  // Show a unique answer. For ambiguous searches, let visitors choose.
  const top=found[0];
  if(found.length===1||top.score>=150&&top.score>found[1].score*1.3){
   showDraft(top.r);
  }else{
   const choices=found.map(x=>'<button type="button" data-qa-id="'+H(x.r[8])+'">'+H(x.r[2])+'</button>').join("");
   add('<p>似た質問が複数あります。近いものを選ぶと、その回答原稿を表示します。</p><div class="chips">'+choices+'</div>');
  }
 }
 if(turns===2){add('<p>お住まいの地域に合わせて相談先を探すこともできます。</p>'+linkSites([["support/","相談・支援機関を探す"]]));}
}
function open(){
 previousFocus=shadow.activeElement||document.activeElement;
 oldBodyOverflow=document.body.style.overflow;
 document.body.style.overflow="hidden";
 panel.classList.add("open");
 launch.hidden=true;
 launch.setAttribute("aria-expanded","true");
 input.focus();
}
function close(){
 panel.classList.remove("open");
 launch.hidden=false;
 launch.setAttribute("aria-expanded","false");
 document.body.style.overflow=oldBodyOverflow===null?"":oldBodyOverflow;
 oldBodyOverflow=null;
 if(previousFocus&&previousFocus!==launch&&typeof previousFocus.focus==="function")previousFocus.focus();
 else launch.focus();
 previousFocus=null;
}
launch.addEventListener("click",open);
panel.addEventListener("click",e=>{
 const btn=e.target.closest("button");if(!btn)return;
 if(btn.dataset.question)answer(btn.dataset.question);
 if(btn.dataset.qaId)showDraft(byId.get(btn.dataset.qaId));
 if(btn.dataset.act==="close")close();
 if(btn.dataset.act==="reset")welcome();
 if(btn.dataset.act==="region")region();
 if(btn.dataset.act==="human")human();
 if(btn.dataset.age){
  audience=btn.dataset.age;
  panel.querySelectorAll("[data-age]").forEach(b=>b.setAttribute("aria-pressed",String(b===btn)));
 }
});
panel.querySelector("form").addEventListener("submit",e=>{e.preventDefault();const q=input.value;input.value="";answer(q)});
document.addEventListener("keydown",e=>{
 if(!panel.classList.contains("open"))return;
 if(e.key==="Escape"){e.preventDefault();close();return;}
 if(e.key!=="Tab")return;
 const focusable=[...panel.querySelectorAll('a[href],button:not([disabled]),input:not([disabled])')].filter(x=>!x.hidden&&x.getClientRects().length);
 if(!focusable.length)return;
 const first=focusable[0],last=focusable[focusable.length-1];
 const active=shadow.activeElement;
 if(e.shiftKey&&(active===first||!panel.contains(active))){e.preventDefault();last.focus();}
 else if(!e.shiftKey&&(active===last||!panel.contains(active))){e.preventDefault();first.focus();}
});
welcome();
})();
