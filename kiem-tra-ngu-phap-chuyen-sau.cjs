// Giai đoạn 10: kiểm tra dữ liệu, cấu trúc bài luyện, DOM, lịch sử độc lập và UID.
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const read=f=>fs.readFileSync(path.join(__dirname,f),"utf8");
class E{
 constructor(tag){this.tag=tag;this.children=[];this.style={};this.attrs={};this.className="";this.classList={add:c=>{this.className+=" "+c;}};this.txt="";this.disabled=false;this.value="";}
 set textContent(v){this.txt=String(v??"");this.children=[];}
 get textContent(){return this.txt+this.children.map(c=>c.textContent).join("");}
 append(...xs){this.children.push(...xs);}
 replaceChildren(...xs){this.children=xs;this.txt="";}
 setAttribute(k,v){this.attrs[k]=v;}
 all(fn){return [this,...this.children.flatMap(c=>c.all(fn))].filter(fn);}
}
const original=[["hsk.study.v1:A",'{"known":{"old":true}}'],["hsk.mock.v1:A",'{"history":[1]}'],["hsk.hskk.v1:A",'{"history":[2]}']];
const storage=new Map(original);let blocked=false;
const window={document:{createElement:tag=>new E(tag)},localStorage:{
 getItem:k=>{if(blocked)throw Error("blocked");return storage.get(k)??null;},
 setItem:(k,v)=>{if(blocked)throw Error("blocked");storage.set(k,v);}
},confirm:()=>true};
const ctx=vm.createContext({window,console});
for(const file of ["grammar-deep-data.js","grammar-deep.js"])vm.runInContext(read(file),ctx,{filename:file});
const topics=window.HSKGrammarDeepData.topics,app=window.HSKGrammarDeep,t=app._test;
const plain=v=>JSON.parse(JSON.stringify(v)),norm=s=>s.normalize("NFKC").replace(/[\s\p{P}]/gu,"").toLowerCase();
assert.equal(topics.length,32);
assert.deepEqual(plain([1,2,3,4].map(l=>topics.filter(x=>x.level===l).length)),[6,7,9,10]);
const topicIds=new Set(),questionIds=new Set(),questionTexts=new Set();
let choices=0,orders=0,examples=0;
// Solve ordered prompts by finding a complete token permutation that spells each answer.
function solve(tokens,target,chosen=[]){
 if(!tokens.length)return target===""?chosen:null;
 for(let i=0;i<tokens.length;i++){
  const token=norm(tokens[i]);if(!target.startsWith(token))continue;
  const out=solve(tokens.filter((_,j)=>j!==i),target.slice(token.length),[...chosen,tokens[i]]);
  if(out)return out;
 }return null;
}
for(const topic of topics){
 assert(!topicIds.has(topic.id));topicIds.add(topic.id);
 for(const field of ["title","category","pattern","explanation"])assert(typeof topic[field]==="string"&&topic[field].length>5,topic.id+" "+field);
 assert.equal(topic.contrast.length,2);topic.contrast.forEach(x=>assert(x.length===2&&x.every(Boolean)));
 assert.equal(topic.examples.length,2);examples+=topic.examples.length;
 topic.examples.forEach(e=>{assert(/\p{Script=Han}/u.test(e.zh));assert(e.py&&e.vi&&e.analysis);});
 assert(topic.mistake.length===3&&topic.mistake.every(Boolean)&&topic.mistake[0]!==topic.mistake[1]);
 assert.equal(topic.questions.length,4);
 for(const q of topic.questions){
  assert.equal(q.topicId,topic.id);assert(!questionIds.has(q.id));questionIds.add(q.id);assert(q.prompt&&q.explanation);
  assert(!questionTexts.has(q.prompt),"duplicate "+q.prompt);questionTexts.add(q.prompt);
  if(q.type==="choice"){
   choices++;assert.equal(q.options.length,4);assert.equal(new Set(q.options.map(norm)).size,4);
   assert(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4);
   for(let i=0;i<4;i++)assert.equal(t.chooseCorrect(q,i),i===q.answer);
  }else{
   orders++;assert.equal(q.type,"order");assert(q.tokens.length>=3&&q.tokens.every(Boolean));assert(q.answers.length);
   for(const a of q.answers){const solved=solve(plain(q.tokens),norm(a));assert(solved,topic.id+" unsolvable: "+a);assert(t.chooseCorrect(q,solved));}
   assert(!t.chooseCorrect(q,[]));
  }
 }
}
assert.equal(questionIds.size,128);assert.equal(choices,96);assert.equal(orders,32);assert.equal(examples,64);
const jiu=topics.find(x=>x.id==="g2-jiu-cai"),de=topics.find(x=>x.id==="g3-three-de"),s=t.empty();
assert(t.matchTopic(jiu,"就/才"));assert(t.matchTopic(jiu,"sớm muộn"));assert(t.matchTopic(de,"tro tu"));assert(!t.matchTopic(de,"abcdefgh"));
assert.equal(t.stat(jiu,s).status,"new");s.read[jiu.id]=true;assert.equal(t.stat(jiu,s).status,"learning");
s.attempts[jiu.questions[0].id]={correct:false,count:1,at:1};assert.equal(t.stat(jiu,s).status,"needs");
assert.equal(t.questionsFor([jiu],s,true).length,1);
for(const q of jiu.questions)s.attempts[q.id]={correct:true,count:2,at:2};
assert.equal(t.stat(jiu,s).status,"passed");assert.equal(t.questionsFor([jiu],s,true).length,0);
const mix=t.mixed(topics,12);assert.equal(mix.length,12);assert.equal(new Set(mix.map(q=>q.topicId)).size,12);assert.equal(t.mixed([jiu],12).length,4);
assert(t.writeStore("test",s));assert.equal(t.stat(jiu,t.readStore("test")).status,"passed");assert.equal(t.stat(jiu,t.readStore("B")).status,"new");
console.log("PASS: 32 chuyên đề, 64 ví dụ, 96 trắc nghiệm + 32 sắp xếp; mã duy nhất, đáp án/tokens hợp lệ, tìm kiếm và trạng thái.");
const host=new E("div");
const buttons=()=>host.all(x=>x.tag==="button");
const get=(name)=>{const b=buttons().find(x=>x.textContent===name);assert(b,"missing "+name+" in "+host.textContent.slice(0,400));return b;};
const click=name=>{const b=get(name);assert(!b.disabled,"disabled "+name);b.onclick();};
const field=label=>{const e=host.all(x=>x.attrs["aria-label"]===label)[0];assert(e,label);return e;};
function filter(label,value){const e=field(label);e.value=value;e.onchange();}
function cards(){return buttons().filter(x=>x.className.split(" ").includes("gd-topic"));}
function choice(q,index){
 const b=buttons().find(x=>x.className.split(" ").includes("gd-option")&&x.textContent.slice(3)===q.options[index]);
 assert(b,q.id);assert(!b.disabled);b.onclick();
}
function selectToken(text){
 const b=buttons().find(x=>x.className.includes("gd-token")&&!x.className.includes("selected")&&x.textContent===text);
 assert(b,"missing token "+text);b.onclick();
}
app.open(host,"A");assert.equal(cards().length,32);
filter("Lọc cấp HSK","2");assert.equal(cards().length,7);
const search=field("Tìm chuyên đề");search.value="就/才";search.oninput();assert.equal(cards().length,1);cards()[0].onclick();
assert(host.textContent.includes(jiu.pattern)&&host.textContent.includes(jiu.examples[0].py)&&host.textContent.includes(jiu.mistake[1]));
click("Đánh dấu đã đọc lý thuyết");assert(t.readStore("A").read[jiu.id]);click("Luyện 4 câu");
assert(host.textContent.includes("Câu 1/4"));const q1=jiu.questions[0];
assert(!host.textContent.includes("Đáp án mẫu"));choice(q1,(q1.answer+1)%4);
assert(host.textContent.includes("Chưa chính xác")&&host.textContent.includes(q1.explanation));
assert(t.readStore("A").attempts[q1.id].correct===false);assert.equal(t.readStore("A").attempts[q1.id].count,1);
assert(buttons().filter(x=>x.className.includes("gd-option")).every(x=>x.disabled));
click("Câu tiếp theo →");choice(jiu.questions[1],jiu.questions[1].answer);
app.leave();app.open(host,"A");assert(host.textContent.includes("Câu 2/4")&&host.textContent.includes("Chính xác!"));
click("Câu tiếp theo →");choice(jiu.questions[2],jiu.questions[2].answer);click("Câu tiếp theo →");
const order=jiu.questions[3],tokens=solve(plain(order.tokens),norm(order.answers[0]));
assert(get("Chấm câu").disabled);selectToken(tokens[0]);click("Làm lại");
for(const token of tokens)selectToken(token);
click("Chấm câu");assert(host.textContent.includes("Chính xác!"));click("Xem kết quả");assert(host.textContent.includes("3/4"));
click("Luyện lại 1 câu sai");choice(q1,q1.answer);click("Xem kết quả");assert(host.textContent.includes("1/1"));
assert.equal(t.stat(jiu,t.readStore("A")).status,"passed");assert.equal(t.readStore("A").attempts[q1.id].count,2);
click("Về danh sách");filter("Lọc tiến độ","passed");assert.equal(cards().length,1);assert(cards()[0].textContent.includes("4/4"));
const wrongBtn=buttons().find(x=>x.textContent==="Ôn câu sai (0)");assert(wrongBtn.disabled);
app.open(host,"B");assert.equal(cards().length,32);assert.equal(t.questionsFor(topics,t.readStore("B"),true).length,0);
assert.equal(t.stat(jiu,t.readStore("B")).status,"new");
// Duplicate tokens are distinct buttons, and both valid clause orders are accepted.
app.reset();app.open(host,"duplicate");filter("Lọc cấp HSK","3");
const simultaneous=topics.find(x=>x.id==="g3-simultaneous");
cards().find(x=>x.textContent.includes(simultaneous.title)).onclick();click("Luyện 4 câu");
for(let i=0;i<3;i++){choice(simultaneous.questions[i],simultaneous.questions[i].answer);click("Câu tiếp theo →");}
const two=simultaneous.questions[3];const alternate=solve(plain(two.tokens),norm(two.answers[1]));
for(const word of alternate)selectToken(word);
assert(!get("Chấm câu").disabled);click("Chấm câu");assert(host.textContent.includes("Chính xác!"));click("Xem kết quả");assert(host.textContent.includes("4/4"));
click("Về danh sách");click("Luyện hỗn hợp");assert(host.textContent.includes("Câu 1/12"));click("← Dừng lượt");assert(cards().length===9);
app.reset();app.open(host,"A");assert(cards().some(x=>x.textContent.includes("Đạt bộ câu luyện")));
assert(original.every(([k,v])=>storage.get(k)===v));assert([...storage.keys()].filter(k=>!original.some(([old])=>old===k)).every(k=>k.startsWith("hsk.grammardeep.v1:")));
blocked=true;app.open(host,"blocked");assert(host.textContent.includes("Không truy cập hoặc lưu được"));cards()[0].onclick();click("Đánh dấu đã đọc lý thuyết");assert(host.textContent.includes("Đã đọc lý thuyết"));blocked=false;app.reset();
const html=read("index.html"),loader=read("content-loader.js"),source=read("app.js");
assert(html.includes('data-page="grammardeep"')&&html.includes('id="open-grammardeep"')&&html.includes('id="page-grammardeep"'));
assert(!/<script[^>]*src="grammar-deep(?:-data)?\.js/.test(html));
assert(loader.includes('"grammar-deep-data.js?v=1","grammar-deep.js?v=1"'));
assert(source.includes('state.activePage === "grammardeep" && page !== "grammardeep"')&&source.includes('window.HSKGrammarDeep?.reset()'));
console.log("PASS DOM: lọc, xem lý thuyết, luyện/sắp xếp, chấm ngay, sửa câu sai, lưu theo UID, phục hồi sau đổi trang, khóa lưu cũ không đổi và lỗi storage.");
