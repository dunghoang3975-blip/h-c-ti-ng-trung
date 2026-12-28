// Kiểm thử nâng cấp học thông minh bằng DOM, lưu trữ và TTS/ASR mô phỏng.
const fs=require("node:fs"),vm=require("node:vm"),path=require("node:path"),assert=require("node:assert/strict");
const read=f=>fs.readFileSync(path.join(__dirname,f),"utf8");
class E {
  constructor(tag){this.tag=tag;this.children=[];this._text="";this.value="";this.style={};this.className="";this.hidden=false;this.disabled=false;this.attrs={};
    this.classList={add:c=>{this.className+=" "+c;},remove:c=>{this.className=this.className.split(" ").filter(x=>x!==c).join(" ")}};}
  get childElementCount(){return this.children.length;}
  set textContent(v){this._text=String(v);this.children=[];}
  get textContent(){return this._text+this.children.map(c=>c.textContent).join("");}
  append(...n){this.children.push(...n);}
  appendChild(n){this.append(n);return n;}
  replaceChildren(...n){this.children=[];this._text="";this.append(...n);}
  setAttribute(k,v){this.attrs[k]=String(v);}
  focus(){}
  all(){return [this,...this.children.flatMap(c=>c.all())];}
  querySelectorAll(s){return this.all().filter(x=>s.split(",").map(v=>v.trim()).some(q=>q.startsWith(".")?x.className.split(" ").includes(q.slice(1)):q===x.tag));}
}
const storage=new Map(),fakeStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)};
const doc={createElement:t=>new E(t),addEventListener(){},head:new E("head")};
let spoken="",utterance,stopped=0;
const speech={getVoices:()=>[{voiceURI:"zh",lang:"zh-CN",name:"test"}],addEventListener(){},removeEventListener(){},
  cancel(){this.speaking=false;this.paused=false;stopped++;},resume(){this.paused=false;},pause(){this.paused=true;},
  speak(u){utterance=u;spoken=u.text;this.speaking=true;u.onstart?.();}};
class Utterance{constructor(t){this.text=t;}}
const window={document:doc,localStorage:fakeStorage,speechSynthesis:speech,SpeechSynthesisUtterance:Utterance};
const context=vm.createContext({window,document:doc,console,setTimeout,clearTimeout,requestAnimationFrame:f=>f(),SpeechSynthesisUtterance:Utterance});
for(const file of ["learning-progress.js","translation-practice.js","game-dich-cau.js","game-ky-nang.js","learning-dashboard.js"])vm.runInContext(read(file),context,{filename:file});
const store=window.HSKStudy,analytics=window.HSKStudyAnalytics,host=new E("div"),screen=new E("div");
const plain=x=>JSON.parse(JSON.stringify(x));
const getButton=(area,text,exact=true)=>{const b=area.all().find(n=>n.tag==="button"&&(exact?n.textContent===text:n.textContent.startsWith(text)));assert(b,text);return b;};
const click=(area,text,exact=true)=>getButton(area,text,exact).onclick();
const today=store.dayKey(Date.now());
const old={version:1,known:{legacy:true,"id:a":true},localOnly:true,reviews:{a:{step:0,intervalDays:1,lastReviewAt:12,dueAt:Date.now()-1000,lapses:0}},
  mistakes:{old:{id:"old",kind:"Pinyin từ",level:2,prompt:"女",expected:"nǚ",actual:"nu3",count:2,lastWrongAt:12,firstWrongAt:12,resolvedAt:null,answerType:"pinyin"}},
  daily:{[today]:{attempts:9,correct:7,reviews:2,timeMs:1234}}};
storage.set("hsk:study:v1:A",JSON.stringify(old));
store.useAccount("A");
assert.deepEqual(plain(store.snapshot()),old);
assert(analytics.skillSummary(store.snapshot(),[today]).every(x=>x.attempts===0),"Không suy ra tỷ lệ theo kỹ năng từ dữ liệu cũ");
const word={progressId:"a",h:"女",p:"nǚ",m:"nữ",level:2};
for(let i=0;i<6;i++){
  store.record({kind:"Nghe chép chính tả",level:2,prompt:"Nghe câu "+i,expected:"你好",actual:i<2?"你好":"你",correct:i<2,context:"你好"});
  store.record({kind:"Pinyin từ",level:2,prompt:"女"+i,expected:"nǚ",actual:"nǚ",correct:true});
}
store.record({kind:"Ngữ pháp",level:3,prompt:"Câu",expected:"A",actual:"A",correct:true});
store.recordSkill("writing",{checked:true,mistakes:0,level:2});
store.recordSkill("writing",{checked:true,mistakes:2,level:2});
store.recordSkill("writing",{checked:false,mistakes:0,level:2});
store.recordSkill("speaking",{matched:true,level:2});
store.recordSkill("speaking",{matched:false,level:2});
let rows=analytics.skillSummary(store.snapshot(),[today]);
const row=id=>rows.find(r=>r.id===id);
assert.equal(row("listening").attempts,6);assert.equal(row("listening").correct,2);
assert.equal(row("pinyin").rate,1);
assert.equal(row("writing").attempts,2);assert.equal(row("writing").correct,1);
assert.equal(row("speaking").attempts,2);assert.equal(row("speaking").correct,1);
assert.equal(analytics.skillSummary(store.snapshot(),[today],"3").find(r=>r.id==="listening").attempts,0);
assert.deepEqual(plain(store.snapshot().known),old.known);
assert.deepEqual(plain(store.snapshot().reviews),old.reviews);
assert.equal(store.snapshot().daily[today].attempts,22);
assert.equal(store.snapshot().daily[today].correct,16);
const choices=[];
window.HSKDashboard.render(screen,{uid:"A",store,words:[word,{progressId:"b",h:"男",p:"nán",m:"nam",level:2}],isKnown:w=>w.progressId==="a",onPractice:(skill,level)=>choices.push([skill,level])});
assert(screen.textContent.includes("Đề xuất ôn hôm nay"));
assert(screen.textContent.includes("Nghe hiểu / chính tả · HSK 2"));
click(screen,"Luyện ngay");assert.deepEqual(choices.pop(),["listening",2]);
click(screen,"Kỹ năng");assert(screen.textContent.includes("Điểm mạnh"));assert(screen.textContent.includes("Cần cải thiện"));
assert(screen.textContent.includes("33%"));assert(screen.textContent.includes("100%"));
assert(screen.textContent.includes("không đo thanh điệu"));
const levelSelect=screen.all().filter(n=>n.tag==="select")[1];levelSelect.value="3";levelSelect.onchange();assert(!screen.textContent.includes("33%"));
click(screen,"Ôn từ");click(screen,"Hiện Pinyin và nghĩa");
assert(getButton(screen,"Quên",false).textContent.includes("10 phút"));
const step=store.previewRating("a","good");click(screen,"Nhớ",false);
const afterReview=store.snapshot();assert.equal(afterReview.reviews.a.intervalDays,step);
assert.deepEqual(plain(afterReview.known),old.known);
assert(afterReview.reviews.a.dueAt>Date.now());
window.HSKDashboard.reset();
console.log("PASS: dữ liệu v1 cũ không mất; phân loại kỹ năng, gợi ý theo cấp, lọc, SRS xem trước khoảng cách và giữ known.");

// Mọi câu bổ sung và biến thể đều phải nhận diện; pinyin và phủ định sai không được công nhận.
const ids=new Set();
for(let level=1;level<=4;level++){
  const rows=window.HSKExtraTranslations[level];assert.equal(rows.length,12);
  for(const r of rows){
    assert(r.vi&&r.zh&&r.py&&r.explanation);assert(!ids.has(r.id));ids.add(r.id);
    assert.equal(window.HSKGradeSentence(r.zh,r,"vi-zh"),2,r.id);
    for(const alt of r.zhAlternatives)assert.equal(window.HSKGradeSentence(alt,r,"vi-zh"),2,r.id);
    assert.equal(window.HSKGradeSentence(r.py,r,"vi-zh"),0,r.id);
    assert.equal(window.HSKGradeSentence("不"+r.zh,r,"vi-zh"),0,r.id);
  }
}
for(let level=1;level<=4;level++){
  window.startSentenceGame({level,extraOnly:true,host,summary:"test",onChooseLesson(){}});
  const first=window.HSKExtraTranslations[level][0];
  assert(host.textContent.includes(first.vi));
  const input=host.all().find(n=>n.tag==="input"),before=store.snapshot().daily[today].attempts;
  const submit=()=>host.all().find(n=>n.tag==="form").onsubmit({preventDefault(){}});
  submit();assert.equal(store.snapshot().daily[today].attempts,before);
  input.value=first.zh;submit();submit();
  assert(host.textContent.includes(first.explanation));
  assert.equal(store.snapshot().daily[today].attempts,before+1);
}
console.log("PASS: 48 câu dịch HSK1–4, đáp án/biến thể, không ghi câu trống hay đếm trùng, giải thích.");

// Kỹ năng nghe câu: không lộ chữ Hán, bắt buộc phát, cho pause/stop, sổ lỗi dùng lại bộ chấm.
const sentence={zh:"今天我去学校。",py:"Jīntiān wǒ qù xuéxiào.",vi:"Hôm nay tôi đi học."};
window.HSKSkills.start({mode:"listening",words:[word],allWords:[word],sentences:[sentence],level:2,listeningSource:"sentences",host,store});
assert(host.textContent.includes("Chép chính tả"));
assert(!host.textContent.includes(sentence.zh));
const before=store.snapshot().daily[today].attempts;
let input=host.all().find(n=>n.tag==="input");input.value="今天我去";
click(host,"Chấm đáp án");assert.equal(store.snapshot().daily[today].attempts,before);
click(host,"▶ Nghe mẫu");assert.equal(spoken,sentence.zh);
click(host,"Tạm dừng / Tiếp tục");assert(speech.paused);
click(host,"Tạm dừng / Tiếp tục");assert(!speech.paused);
click(host,"Dừng âm thanh");assert(!speech.speaking);
click(host,"Chấm đáp án");click(host,"Chấm đáp án");
assert.equal(store.snapshot().daily[today].attempts,before+1);
const wrong=Object.values(store.snapshot().mistakes).find(m=>m.expected===sentence.zh);
assert(wrong&&wrong.kind==="Nghe chép chính tả"&&wrong.level===2&&!wrong.wordId);
assert.equal(window.HSKDashboard.gradeRetry("今天我去学校",wrong),true);
assert.equal(window.HSKDashboard.gradeRetry("今天我不去学校",wrong),false);
click(host,"Câu tiếp theo");assert(host.textContent.includes("Hoàn thành"));window.HSKSkills.stop();
assert.deepEqual(plain(store.snapshot().known),old.known);
store.useAccount("B");assert.equal(Object.keys(store.snapshot().daily).length,0);
store.useAccount("A");assert.equal(store.snapshot().daily[today].attempts,before+1);
console.log("PASS: nghe câu, chấm đúng/sai, điều khiển âm thanh, sổ lỗi, không sửa tiến độ thuộc và tách UID.");

// Đối chiếu giao diện sản xuất và cầu nối đề xuất.
const html=read("index.html"),app=read("app.js");
assert(html.includes('id="ent-choose-translation"'));
assert(html.indexOf("translation-practice.js")<html.indexOf("game-dich-cau.js"));
assert(app.includes('onPractice:openStudyPractice'));
assert(app.includes('["sentence","speaking","listening"].includes(mode)'));
assert(app.includes('extraOnly:state.ent.mode==="translation"'));
console.log("PASS: manifest và cầu nối tính năng mới.");
