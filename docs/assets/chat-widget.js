(function(){
"use strict";
if(window.__kokokaraInstalled)return;window.__kokokaraInstalled=true;
const BASE="/kodomo-education-support/";
const fallbackFaq=[
["保護者","不登校・行き渋り","朝になるとお腹が痛いと言って学校に行けません。","不登校 行き渋り 腹痛 朝","体の不調がある場合は医療機関にも相談してください。学校に行きづらい理由を急いで決めつけず、本人の気持ちを聞き、学校や地域の相談先と対応を考えていきましょう。"],
["小学生","いじめ","クラスのみんなから無視されて学校が怖いです。","いじめ 無視 学校 怖い 仲間外れ","話してくれてありがとう。信頼できる大人に伝えてください。学校の先生以外にも相談できる窓口があります。"],
["中学生","不登校","何か月も学校を休んでいます。将来が心配です。","不登校 ひとりぼっち 孤独 不安","学び方や人とつながる方法は一つではありません。今困っていることから、利用できる支援と選択肢を整理していきましょう。"],
["保護者","高校進学","出席日数が足りなくても進学できる高校はありますか？","出席日数 高校 受験 進路 通信制","通信制高校や定時制高校なども選択肢です。出願条件や選考方法は学校によって違うため、最新の募集要項を確認してください。"],
["中学生","家庭の悩み","家のことで毎日悲しくなります。","家族 家 親 つらい 居場所","つらい思いを一人で抱えなくて大丈夫です。学校や地域の相談窓口など、安心して話せる大人に伝えましょう。この画面は人が相談を受け付ける場所ではありません。"],
["高校生","進路","将来やりたいことが見つからず焦ります。","将来 進路 大学 就職 仕事","進路の希望がまだ決まっていなくても大丈夫です。興味や得意なこと、負担に感じることを整理し、学校の進路担当などにも相談できます。"],
["保護者","転校・単位","単位が足りず留年しそうです。退学しかないですか？","単位 留年 転校 転入 編入 退学","退学を決める前に在籍校と候補校に相談してください。転入学などが可能な場合もありますが、修得単位や受入時期によって条件が異なります。"],
["保護者","経済的支援","教育費や医療費の支援制度を知りたいです。","学費 補助金 就学支援金 医療費 支援","教育費の公的支援には対象条件があります。年度や地域によって制度が変わるため、学校や自治体の最新情報で確認してください。"],
["保護者","保護者自身の相談","子どもの不登校が続き、親自身が限界です。","親 疲れた 限界 保護者","保護者の方も相談できます。困っている場面や日々の負担を学校・地域の相談窓口に伝え、利用できる支援を確認してください。"],
["保護者","発達の特性","忘れ物が多く、発達障害ではないか心配です。","発達障害 忘れ物 落ち着き 特性","普段の様子だけで診断はできません。学校や発達相談の窓口、必要に応じて医療機関へ相談してください。"],
["中学生","SNS・いじめ","LINEのグループで悪口を書かれています。","SNS LINE 悪口 ネットいじめ","無理に返信せず、やり取りの記録を保存して、保護者や学校など信頼できる大人に相談してください。"],
["保護者","学習の遅れ","学校を休んでいる間に勉強が遅れました。","勉強 学習 遅れ 不登校","本人の状態に合わせ、わかるところから学び直す方法があります。学校と今後の計画を相談しましょう。"],
["高校生","生活リズム","夜眠れず、朝起きられません。","昼夜逆転 起きられない 睡眠 眠れない","睡眠や体調の悩みが続く場合は、医療機関にも相談してください。怠けと決めつけずに生活の状況を整理しましょう。"],
["保護者","ゲーム・スマホ","ゲームを取り上げると激しく怒ります。","ゲーム スマホ 動画 依存","親子で話し合えるときに、利用する時間や目的、困っていることを整理しましょう。衝突が続く場合は第三者に相談できます。"],
["高校生","人間関係","学校やアルバイト先でなじめません。","対人関係 バイト 人間関係","負担になる場面を整理し、環境や接し方の調整について学校などの相談先と考えてみましょう。"],
["保護者","合理的配慮","発達特性への配慮を学校で受けられますか？","合理的配慮 発達支援 サービス","学校と合理的配慮について相談できます。具体的な内容や利用できる制度は学校・自治体に確認しましょう。"],
["小学生","勉強","授業がわからなくてつらいです。","勉強 授業 わからない テスト","わからないことがあってもあなたの価値は変わりません。先生や家の人と、一つずつ確認できる方法を考えましょう。"],
["高校生","高校中退","高校を中退しました。今から学び直せますか？","中退 高卒認定 編入 進路","編入学や高卒認定試験などを検討できます。ただし高卒認定は高校卒業そのものではありません。目的に合わせて制度を確認しましょう。"],
["保護者","居場所","フリースクールと教育支援センターの違いは？","フリースクール 教育支援センター 居場所","運営主体や活動内容、費用が異なります。出席扱いの条件などは、在籍校と施設の双方に確認してください。"],
["中学生","学校の先生","担任の先生が怖いです。","担任 先生 怖い 学校","保健室の先生やスクールカウンセラーなど、別の大人を通じて伝える方法もあります。"],
["保護者","ICT出席扱い","ICT教材で自宅学習すると出席扱いになりますか？","ICT 出席扱い 自宅学習","一定の要件を満たす場合、校長の判断で指導要録上の出席扱いになることがあります。事前に在籍校へ確認してください。"],
["中学生","部活","部活を辞めたら内申点に響きますか？","部活 退部 内申点","扱いは自治体や学校の入試制度によって異なります。進路担当へ確認し、心身の負担も含めて考えましょう。"],
["保護者","通信制高校の学費","通信制高校で就学支援金は使えますか？","通信制高校 学費 就学支援金","制度の対象となる場合があります。適用条件や学校ごとの費用は最新の公的情報と学校案内で確認してください。"],
["高校生","SNS・脅迫","SNSで写真を送ったら脅されています。","SNS 個人情報 写真 恐喝","追加の写真やお金は送らず、やり取りを保存して警察に相談してください。差し迫った危険があれば110番してください。"],
["保護者","相談の利用案内","小さな悩みでも相談していいですか？","相談 些細 悩み 小さい","困りごとがはっきりしていなくても相談できます。受付対象や条件についてはセンターの相談案内ページで確認してください。"],
["高校生","学費・アルバイト","学費を払うためアルバイトをしないといけません。","学費 アルバイト 奨学金 経済","高校生向けの公的支援や奨学金の対象になる場合があります。学校と自治体の窓口で条件を確認してください。"],
["保護者","長期休み明け","休み明けに学校へ行きたくないと泣きます。","新学期 休み明け 行き渋り","体調や学校生活で負担になっていることを整理し、本人の気持ちを聞いたうえで学校と対応を相談しましょう。"],
["中学生","自傷行為","自分の腕を切ってしまいます。","自傷 リスカ リストカット","今の安全を最優先にし、近くの大人や専門窓口に伝えてください。けがをしている場合は医療機関への相談が必要です。"],
["小学生","家庭内の安全","家の人から叩かれてご飯がもらえません。","虐待 殴る ご飯がない","あなたが悪いわけではありません。児童相談所虐待対応ダイヤル189に相談してください。緊急の場合は110番です。"],
["高校生","危険なアルバイト","闇バイトに応募して脅されています。","闇バイト 脅迫","相手に従わず証拠を保存し、警察に相談してください。差し迫った危険なら110番に連絡してください。"],
["中学生","定時制高校","午後や夜に通える定時制高校に興味があります。","定時制 夜間 午後","定時制高校は学校により通学時間帯や修業年限が異なります。地域の学校の最新の募集要項を確認してください。"],
["保護者","放課後の居場所","放課後に安心して過ごせる居場所を探しています。","放課後 居場所 フリースクール","地域の居場所事業やフリースクールなどを探すことができます。対象年齢・費用・利用条件は各施設に確認してください。"],
["保護者","早めの進路情報","中学1・2年生から通信制高校の情報を集めたいです。","中学生 進路 高校 情報","公立・私立を含め、多様な学校の学び方や通学頻度、費用を比較できます。本人の希望を大切にしてください。"],
["高校生","発達特性・対人関係","周囲の空気が読めず学校でなじめません。","空気 対人 発達 バイト","周囲に合わせ続けてつらい場合、具体的に困っている場面を整理して学校の相談担当などと環境調整を考えましょう。"],
["保護者","子育ての悩み","月曜日だけ学校に行きたくないと言います。","月曜 月曜日 行き渋り","週明けの様子と心身の状態を確認し、負担の原因を決めつけずに学校との連絡や相談を考えましょう。"]
];
const qa500Loaded=Array.isArray(window.KOK_QA_DB)&&window.KOK_QA_DB.length===500;
const faq=qa500Loaded?window.KOK_QA_DB:fallbackFaq;
const area={
chiba:["千葉県",[["公的相談","千葉県の教育相談窓口","https://www.pref.chiba.lg.jp/kyouiku/shidou/soudan/soudan11.html"]],[["通信制高校","わせがく高等学校","https://www.wasegaku.ac.jp/"],["通信制高校","中山学園高等学校","https://nakayama-gakuen.ac.jp/ngh/"],["県立通信制","千葉大宮高等学校","https://cms1.chiba-c.ed.jp/chibaohmiya-h/"],["全日制・通信制","麗澤高等学校","https://www.hs.reitaku.jp/"],["全日制・通信制","敬愛大学八日市場高等学校","https://keiai8.ed.jp/"]]],
saitama:["埼玉県",[["公的相談","埼玉県総合教育センター","https://www.pref.saitama.lg.jp/soshiki/g2205/index.html"]],[["通信制高校","わせがく夢育高等学校","https://www.yumeiku.wasegaku.ac.jp/"],["通信制高校","国際学院高等学校","https://cr.kgef.ac.jp/"],["県立通信制","大宮中央高等学校","https://ohmiyachuo-h.spec.ed.jp/"],["通信制高校","清和学園高等学校","https://www.sgh.ed.jp/"],["通信制高校","志学会高等学校","https://shigakukai.ed.jp/"]]],
ibaraki:["茨城県",[],[["通信制高校","わせがくPURE高等学校","https://www.pure.wasegaku.ac.jp/"],["通信制高校","晃陽学園高等学校","https://www.koyo-gakuen.ac.jp/hs/"],["県立通信制","水戸南高等学校","https://www.mitominami-h.ibk.ed.jp/"],["全日制・通信制","明秀学園日立高等学校","https://www.meishu.ac.jp/"]]],
tokyo:["東京都",[["公的相談","東京都教育相談センター","https://e-sodan.metro.tokyo.lg.jp/"]],[["通信制高校","NHK学園高等学校","https://www.n-gaku.jp/sch/"],["都立通信制","新宿山吹高等学校","https://www.metro.ed.jp/shinjukuyamabuki-h/"],["通信制高校","わせがくPURE高等学校早稲田キャンパス","https://www.pure.wasegaku.ac.jp/waseda"],["全日制・通信制","科学技術学園高等学校","https://kagiko.ed.jp/"]]],
other:["全国・その他",[],[]]
};
const common=[["公的相談","こども家庭庁の相談窓口","https://www.cfa.go.jp/children-inquiries/"],["発達支援","発達障害者支援センター一覧","https://www.rehab.go.jp/ddis/action/center/"],["学びの多様化学校","文部科学省の案内","https://www.mext.go.jp/a_menu/shotou/seitoshidou/1387004.htm"],["訪問相談","早野智則先生","https://futoukou123.com/"],["カウンセリング","マインドヘルスパーソナリティーセンター","https://mhpc.jp/"],["学習教室","WISH個別指導教室","https://www.wishkobetsu.jp/"],["フリースクール","早稲田自由スクール","https://www.fswaseda.jp/"]];
const escape=s=>String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const css="#kok-launch{position:fixed;right:20px;bottom:20px;z-index:2147482000;border:0;border-radius:30px;padding:15px 19px;background:#2e6b4f;color:white;font:700 15px sans-serif;box-shadow:0 6px 22px #263c3159;cursor:pointer}#kok-panel{box-sizing:border-box;padding:0;margin:0;max-width:none;position:fixed;right:18px;bottom:86px;width:min(430px,calc(100vw - 24px));height:min(660px,calc(100dvh - 110px));display:none;flex-direction:column;background:#f7faf9;border:1px solid #c5d7cf;border-radius:16px;overflow:hidden;box-shadow:0 12px 42px #223b3059;z-index:2147482001;color:#222b28;font:14px/1.65 'BIZ UDPGothic','Noto Sans JP',Meiryo,sans-serif}#kok-panel.open{display:flex}#kok-panel *{box-sizing:border-box}#kok-panel .hd{display:flex;align-items:center;justify-content:space-between;padding:12px;background:#2e6b4f;color:white}#kok-panel .hd strong{font-size:16px}#kok-panel .hd small{display:block;font-size:11px;color:#e5fff2}#kok-panel button{cursor:pointer}#kok-panel .hd button{background:transparent;color:white;border:1px solid white;border-radius:8px;padding:5px 8px}#kok-panel .tools{display:flex;flex-wrap:wrap;gap:5px;padding:8px;background:#eaf4fb}#kok-panel .tools button,#kok-panel .choices button{border:1px solid #b5d3c5;border-radius:8px;padding:6px 9px;background:white;color:#225b43;font:600 12px sans-serif}#kok-panel .tools .sel{background:#2e6b4f;color:white}#kok-panel .messages{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:10px;padding:12px}#kok-panel .bubble{background:white;border:1px solid #d9e2de;border-radius:12px;padding:12px;max-width:95%;overflow-wrap:anywhere;white-space:pre-wrap}#kok-panel .bubble.user{background:#2e6b4f;color:white;align-self:flex-end}#kok-panel .bubble.danger{background:#fff1f2;border:2px solid #f5bbbb}#kok-panel p{margin:0 0 9px}#kok-panel .choices{display:flex;flex-wrap:wrap;gap:5px}#kok-panel .refs{display:flex;flex-direction:column;gap:6px}#kok-panel .refs a{display:block;border:1px solid #d9e2de;border-radius:7px;background:#f4f8f6;color:#196082;padding:7px;font-size:12px}#kok-panel form{display:flex;padding:9px;gap:5px;background:white;border-top:1px solid #d9e2de}#kok-panel form input{flex:1;min-width:0;padding:10px;border:1px solid #b8ccc3;border-radius:8px;font-size:14px}#kok-panel form button{padding:8px 14px;border:0;border-radius:8px;background:#2e6b4f;color:white}#kok-panel .notice{font-size:10px;text-align:center;padding:4px 7px;background:#fff;color:#59675d}#kok-panel button:focus-visible,#kok-launch:focus-visible{outline:3px solid #e2ad3c;outline-offset:2px}@media(max-width:600px){#kok-panel{inset:0;width:100vw;height:100dvh;border:0;border-radius:0}#kok-launch{right:12px;bottom:12px}}";
const style=document.createElement("style");style.textContent=css;document.head.appendChild(style);
const launch=document.createElement("button");launch.id="kok-launch";launch.textContent="🌱 ここからナビ";launch.type="button";launch.setAttribute("aria-label","相談チャットを開く");launch.setAttribute("aria-expanded","false");document.body.appendChild(launch);
const panel=document.createElement("section");panel.id="kok-panel";panel.setAttribute("role","dialog");panel.setAttribute("aria-label","ここからナビ・相談チャット");
panel.innerHTML='<div class="hd"><div><strong>🌱 ここからナビ</strong><small>あなたに合った選択肢を、一緒に探します</small></div><button type="button" data-action="close">閉じる ×</button></div><div class="tools"><button class="sel" data-filter="すべて">すべて</button><button data-filter="小学生">小学生</button><button data-filter="中学生">中学生</button><button data-filter="高校生">高校生</button><button data-filter="保護者">保護者</button><button data-action="regions">地域から探す</button><button data-action="reset">リセット</button></div><div class="messages" role="log" aria-live="polite"></div><form><input maxlength="300" autocomplete="off" aria-label="困りごとを入力" placeholder="困りごとを入力（個人情報は書かないでください）"><button type="submit">送信</button></form><div class="notice">定型Q&Aの案内です。人による相談ではありません。入力は外部送信・保存しません。</div>';
document.body.appendChild(panel);
const list=panel.querySelector(".messages"),input=panel.querySelector("input");let target="すべて",turns=0,regionShown=false;
function msg(x,kind){const d=document.createElement("div");d.className="bubble"+(kind?" "+kind:"");d.innerHTML=x;list.appendChild(d);list.scrollTop=list.scrollHeight}
function opts(items){return '<div class="choices">'+items.map(a=>'<button type="button" data-query="'+escape(a[1])+'">'+escape(a[0])+'</button>').join("")+'</div>'}
function refs(items){return '<div class="refs">'+items.map(a=>'<a target="_blank" rel="noopener noreferrer" href="'+escape(a[2])+'">'+escape(a[0])+'：'+escape(a[1])+'</a>').join("")+'</div>'}
function welcome(){turns=0;regionShown=false;list.innerHTML="";msg('<p><strong>ここからナビ試験版：'+faq.length+'件のQ&Aを検索できます。</strong></p>'+(!qa500Loaded?'<p><strong>注意：</strong>500件データがまだ設置されていないため、以前の少数サンプルで動作しています。公開前にデータファイルの追加が必要です。</p>':'<p>登録Q&Aは検索用の試験データです。承認されていない原稿は回答として表示しません。個人に応じた診断や助言ではありません。</p>')+'<p>こんにちは。学校生活・進路・家庭のことなど、気になることを選ぶか、短い言葉で入力してください。</p><p>登録済みのQ&Aを探す試験版です。診断や個別相談はできません。氏名・連絡先・住所などは入力しないでください。</p>'+opts([["不登校・行き渋り","不登校"],["通信制高校・進路","通信制高校"],["学費・公的支援","学費"],["発達の特性","発達特性"],["保護者の疲れ","親 疲れた"],["緊急SOS","緊急相談"]]))}
function regions(){regionShown=true;msg('<p><strong>地域の相談先・学校</strong></p><p>地域を選んでください。学校名の掲載順はおすすめ順位ではありません。</p><div class="choices">'+Object.keys(area).map(k=>'<button data-region="'+k+'">'+escape(area[k][0])+'</button>').join("")+'</div>')}
function showRegion(key){const r=area[key]||area.other;msg('<p><strong>'+escape(r[0])+'の相談先・学校</strong></p><p>掲載内容は選択肢の例です。対象・費用・受付状況は公式サイトでご確認ください。</p><p><strong>相談機関・支援施設</strong></p>'+refs(r[1].concat(common))+'<p><strong>学校</strong></p>'+(r[2].length?refs(r[2]):'<p>自治体の学校一覧をご参照ください。</p>')+'<p><a href="'+BASE+'support/">サイト内の相談・支援機関検索</a></p>')}
function urgent(){msg('<p><strong>安全を最優先にしてください。</strong></p><p>差し迫った危険がある場合は、近くの安全な場所へ移り、警察110・救急119に連絡してください。身近な信頼できる大人にも伝えてください。</p>'+refs([["緊急","警察110","tel:110"],["緊急","救急119","tel:119"],["児童相談所","虐待対応189","tel:189"],["学校の悩み","24時間子供SOS 0120-0-78310","tel:0120078310"],["警察への相談","警察相談専用電話 #9110","tel:%239110"],["心や生活の相談","よりそいホットライン 0120-279-338","tel:0120279338"]]),"danger")}
function answer(q){
q=q.trim().slice(0,300);if(!q)return;
msg(escape(q),"user");
if(q==="緊急相談"||/死にたい|自殺|消えたい|生きていたくない|命を絶|自分なんかいない方が|自傷|リストカット|リスカ|自分を傷つけ|腕を切|虐待|殴られる|殴られ|叩かれる|叩かれ|ご飯がない|闇バイト|脅迫|脅され|オーバードーズ|\bOD\b|薬を飲みすぎ|大量に飲ん|\bDV\b|性被害|殺すと言われた/i.test(q)){urgent();return}
const regionKey=Object.keys(area).find(k=>k!=="other"&&q.includes(area[k][0].replace("県","").replace("都","")));
const exactFaq=faq.some(row=>row[2]===q || row[5]===q);
const wantsResources=/相談できる(場所|ところ|所)|相談.*(場所|窓口|相談先)|近くの(相談|学校|施設)|地域(の|から|別).*(相談|施設|窓口|学校)|(?:施設|学校|高校|窓口|相談先|フリースクール|通信制高校).*(探し|探して|一覧|紹介|知りたい)|(?:探し|一覧|紹介).*(施設|学校|窓口)/.test(q);
if(!exactFaq&&regionKey&&(wantsResources||q.replace(/[^\p{L}]/gu,"").length<=4)){showRegion(regionKey);return}
if(!exactFaq&&wantsResources){regions();return}
turns++;
const normalized=x=>String(x||"").toLowerCase().replace(/[！!？?。、，,・\s「」（）()]/g,"");
const inputText=normalized(q),tokens=q.toLowerCase().split(/[\s、。？！?,!・]+/).filter(x=>x.length>=2);
const intentRules=[
[/塾代.*学費|学費.*払え|教育費.*足りない/, "Q009"],
[/中学.*(欠席|休ん).*(高校|受験)|(欠席|出席日数).*(高校|進学)|高校.*(行ける|入れる)/, "Q004"],
[/疲れき|親.*(疲れ|限界)|子ども.*(疲れ|限界)/, "Q010"],
[/寝られない.*(朝|起き)|眠れない.*(朝|起き)|昼夜逆転/, "Q014"],
[/学校行かなくなっ|学校.*半年.*友達|友達.*いない.*学校/, "Q003"],
[/自宅.*(タブレット|ICT|出席扱い)/, "Q129"],
[/フリースクール.*(教育支援センター|適応指導)/, "Q046"],
[/クラス.*無視|無視され/, "Q002"],
[/LINE.*悪口|SNS.*悪口/, "Q012"],
[/高校.*(単位.*(足り|落とし)|留年)|単位.*転校/, "Q008"]
];
const hintId=inputText.length>=6 ? intentRules.find(([re])=>re.test(q))?.[1] : null;
const ranked=faq.map((row,i)=>{
 const question=normalized(row[2]), alternative=normalized(row[5]||"");
 const keywords=String(row[3]||"").split(/[,，、・;\s]+/).map(normalized).filter(x=>x.length>=2);
 let score=0;
 if(inputText===question)score+=250;
 if(hintId && row[8]===hintId)score+=175;
 if(alternative&&inputText===alternative)score+=160;
 if(inputText.length>=5&&question.includes(inputText))score+=60;
 if(inputText.length>=5&&alternative.includes(inputText))score+=40;
 for(const k of keywords){if(inputText.includes(k))score+=k.length>=4?24:13}
 for(const word of tokens){const t=normalized(word);if(t.length>=2&&(question.includes(t)||alternative.includes(t)))score+=6}
 if(score&&target!=="すべて"&&!row[0].includes(target))return {i,score:0};
 if(score&&target!=="すべて")score+=8;
 return {i,score};
}).filter(x=>x.score>0).sort((a,b)=>b.score-a.score||a.i-b.i);
const makeChoices=items=>opts(items.map(x=>[faq[x.i][2],faq[x.i][2]]));
if(!ranked.length){
 msg('<p>登録済みのQ&Aに近い回答が見つかりませんでした。困っていることをもう少し具体的に書くか、下記の相談案内をご覧ください。</p><p><a href="'+BASE+'concerns/">困りごとから探す</a> ／ <a href="'+BASE+'consult/">人に相談する</a></p>');
}else if(ranked[0].score<140&&(inputText.length<=5||ranked.length>1&&ranked[1].score>=ranked[0].score*0.82)){
 msg('<p>似たテーマのQ&Aが複数あります。ご相談に近い質問を選んでください。質問の内容が違うときは、言葉を追加して検索できます。</p>'+makeChoices(ranked.slice(0,5))+'<p><a href="'+BASE+'consult/">人に相談する</a></p>');
}else{
 const a=faq[ranked[0].i];
 const approval=window.KOK_QA_APPROVED?.[a[8]];
 const ready=approval&&approval.approved===true&&typeof approval.text==='string'&&approval.text.trim().length>=20&&typeof approval.reviewer==='string'&&approval.reviewer.trim()&&/^\\d{4}-\\d{2}-\\d{2}$/.test(approval.reviewedAt||'');
 if(!ready){
  msg('<p><small>参照Q&A：'+escape(a[8]||'')+'</small></p><p><strong>'+escape(a[1])+'：回答は専門家の承認待ちです。</strong></p><p>近いテーマが見つかりましたが、原稿は未確認のため回答本文を表示しません。今の状況が切迫している場合は、ためらわず人に相談してください。</p><p><a href="'+BASE+'consult/">人への相談方法を見る</a> ／ <a href="'+BASE+'concerns/">困りごとを探す</a></p>');
 }else{
  msg('<p><small>参照Q&A：'+escape(a[8]||'')+'／確認日：'+escape(approval.reviewedAt)+'</small></p><p><strong>'+escape(a[1])+'（'+escape(a[0])+'向け）</strong></p><p>'+escape(approval.text)+'</p><p><a href="'+BASE+'consult/">人への相談方法を見る</a></p>'+(ranked.length>1?'<p>関連する質問：</p>'+makeChoices(ranked.slice(1,4)):''));
 }
}
if(turns===2&&!regionShown)regions();
}
function hide(){panel.classList.remove("open");launch.hidden=false;launch.setAttribute("aria-expanded","false");launch.focus()}
launch.addEventListener("click",()=>{panel.classList.add("open");launch.hidden=true;launch.setAttribute("aria-expanded","true");input.focus()});
panel.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.query)answer(b.dataset.query);else if(b.dataset.region)showRegion(b.dataset.region);else if(b.dataset.action==="regions")regions();else if(b.dataset.action==="reset")welcome();else if(b.dataset.action==="close")hide();else if(b.dataset.filter){target=b.dataset.filter;panel.querySelectorAll("[data-filter]").forEach(x=>x.classList.toggle("sel",x===b))}});
panel.querySelector("form").addEventListener("submit",e=>{e.preventDefault();const q=input.value;input.value="";answer(q)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&panel.classList.contains("open"))hide()});
welcome();
})();