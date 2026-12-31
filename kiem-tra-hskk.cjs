// HSKK intermediate: standalone data, timer, recordings lifecycle, history & DOM smoke.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
let now=1_800_000_000_000;
class TestDate extends Date {static now(){return now;}}
class E{
 constructor(tag){this.tag=tag;this.children=[];this.style={};this.attrs={};this.classList={add(){}};this.txt="";this.disabled=false;this.value="";}
 set textContent(v){this.txt=String(v??"");this.children=[];}
 get textContent(){return this.txt+this.children.map(c=>c.textContent).join("");}
 append(...children){this.children.push(...children);}
 replaceChildren(...children){this.children=children;this.txt="";}
 setAttribute(k,v){this.attrs[k]=v;}
 querySelectorAll(tag){return this.all(e=>e.tag===tag);}
 all(fn){return [this,...this.children.flatMap(c=>c.all(fn))].filter(fn);}
 pause(){this.paused=true;}
}
const document={createElement:tag=>new E(tag)};
const storage=new Map([["hsk.study.v1:old",'{"known":{"legacy":true}}'],["hsk.mock.v1:old",'{"history":[1]}']]);
const original=[...storage]; const intervals=new Map();let seq=0,stops=0,requested=0,speaks=[],pendingMic=null,revoked=[],urlSeq=0;
function makeStream(){return {getTracks(){return [{stop(){stops++;}}];}};}
class Recorder{
 constructor(stream){this.stream=stream;this.state="inactive";this.mimeType="audio/webm";}
 start(){this.state="recording";}
 stop(){if(this.state==="inactive")throw Error("already stopped");this.state="inactive";this.ondataavailable({data:new Blob(["audio"])});this.onstop();}
}
const speech={getVoices:()=>[{lang:"zh-CN"}],speak(u){speaks.push(u);},cancel(){}};
const Utterance=class{constructor(text){this.text=text;}};
const window={document,localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},
 setInterval:fn=>{const id=++seq;intervals.set(id,fn);return id;},clearInterval:id=>intervals.delete(id),
 speechSynthesis:speech,SpeechSynthesisUtterance:Utterance,MediaRecorder:Recorder,Blob,
 URL:{createObjectURL:()=> "blob:fake"+(++urlSeq),revokeObjectURL:u=>revoked.push(u)},
 navigator:{mediaDevices:{getUserMedia(){requested++;return pendingMic?pendingMic:Promise.resolve(makeStream());}}},confirm:()=>true};
const ctx=vm.createContext({window,Date:TestDate,console});
for(const f of ["hskk-data.js","hskk.js"])vm.runInContext(read(f),ctx,{filename:f});
const data=window.HSKKData,app=window.HSKK,t=app._test;
const plain=x=>JSON.parse(JSON.stringify(x));
assert.equal(data.exams.length,3);assert.equal(data.examSeconds,1260);assert.equal(data.prepSeconds,600);
const ids=new Set(),photos=new Set();
for(const exam of data.exams){
 assert.equal(exam.items.length,14);
 assert.deepEqual(plain(exam.items.map(q=>q.number)),Array.from({length:14},(_,i)=>i+1));
 assert.equal(exam.items.reduce((n,q)=>n+q.seconds,0),660);
 for(const [name,count] of [["repeat",10],["picture",2],["answer",2]])assert.equal(exam.items.filter(q=>q.section===name).length,count);
 for(const q of exam.items){
  assert(!ids.has(q.id));ids.add(q.id);assert(/\p{Script=Han}/u.test(q.zh));assert(q.vi);
  if(q.section==="repeat"||q.section==="answer")assert(q.py);
  if(q.section!=="repeat"){assert(q.outline&&q.model&&q.translation);assert(q.model.length>90);}
  if(q.section==="picture"){assert(!photos.has(q.imageIndex));photos.add(q.imageIndex);assert(q.words&&q.image);}
 }
}
assert.equal(ids.size,42);assert.deepEqual([...photos].sort(),[0,1,2,3,4,5]);
const img=fs.readFileSync(path.join(__dirname,"images/hskk/scenes.webp"));
assert.equal(img.subarray(0,4).toString(),"RIFF");assert.equal(img.subarray(8,12).toString(),"WEBP");assert(img.length<500000);
assert(read("hskk.css").includes('background-size:300% 200%'));
const initial=now,s=t.makeSession(data.exams[0],"mock","picture",now);
assert.equal(s.items.length,14);assert.equal(s.phase,"prep");assert.equal(t.remaining(s,now),600);
t.catchUp(s,now+600000);assert.equal(s.phase,"question");assert.equal(s.index,0);assert.equal(t.remaining(s,now+600000),18);
t.catchUp(s,now+780000);assert.equal(s.index,10);assert.equal(t.remaining(s,now+780000),120);
t.catchUp(s,now+1020000);assert.equal(s.index,12);assert.equal(t.remaining(s,now+1020000),120);
t.catchUp(s,now+1260000);assert.equal(s.phase,"review");assert.equal(s.completedAt,now+1260000);assert.equal(t.summary(s).attempted,0);
assert(t.saveHistory("timer",s));assert.equal(t.readHistory("timer").length,1);assert.equal(t.readHistory("other").length,0);
assert(t.saveHistory("timer",s));assert.equal(t.readHistory("timer").length,1);
console.log("PASS dữ liệu: 3 đề × 14 câu, 6 ảnh, mốc thời gian 21 phút, kết thúc khi hết hạn, lưu riêng theo UID.");
const host=new E("div");
const button=(label)=>{const found=host.all(x=>x.tag==="button"&&x.textContent===label);assert.equal(found.length,1,"button "+label+" ; "+host.textContent.slice(0,300));return found[0];};
const click=label=>button(label).onclick();
const turn=()=>{for(const fn of [...intervals.values()])fn();};
const selectSection=section=>{const sel=host.all(x=>x.tag==="select")[0];assert(sel);sel.value=section;sel.onchange();};
(async()=>{
 app.open(host,"old");assert(host.textContent.includes("42 câu"));assert.equal(requested,0);assert.equal(intervals.size,0);
 selectSection("picture");click("Bắt đầu luyện");assert(host.textContent.includes("Câu 11 / 14"));assert.equal(host.all(x=>x.className==="hskk-scene").length,1);assert(!host.textContent.includes(data.exams[0].items[10].model));
 await click("Thu âm câu này");assert.equal(requested,1);assert(host.textContent.includes("Đang thu âm"));
 click("Dừng thu âm");assert(stops>0);assert.equal(host.all(x=>x.tag==="audio").length,1);
 click("Xem gợi ý và bài mẫu");assert(host.textContent.includes(data.exams[0].items[10].model));click("Tự tin");
 click("Câu tiếp theo →");assert(host.textContent.includes("Câu 12 / 14"));assert(!host.textContent.includes(data.exams[0].items[10].model));
 click("Hoàn thành");assert(host.textContent.includes("Hoàn thành lượt luyện"));assert.equal(t.readHistory("old")[0].questions,2);assert.equal(t.readHistory("old")[0].recorded,1);assert.equal(t.readHistory("old")[0].ratings[data.exams[0].items[10].id],"confident");
 assert(host.all(x=>x.tag==="audio").length);click("Cần luyện lại");assert.equal(t.readHistory("old")[0].ratings[data.exams[0].items[10].id],"again");
 click("Quay lại danh sách đề");assert(revoked.length>0);assert(host.textContent.includes("bản thu"));
 // Exam hides reference until end, TTS playback one time, no microphone permission without click.
 now+=10000;click("Bắt đầu thi thử");assert(host.textContent.includes("10:00"));assert(!host.textContent.includes(data.exams[0].items[0].zh));
 assert.equal(host.all(x=>x.className==="hskk-scene").length,2);assert(!host.textContent.includes(data.exams[0].items[10].model));
 click("Bắt đầu ngay (bỏ qua thời gian còn lại)");assert(host.textContent.includes("00:18"));assert(!host.textContent.includes(data.exams[0].items[0].zh));
 const originalSpeak=speaks.length;click("Phát câu (1 lần)");assert.equal(speaks.length,originalSpeak+1);assert.equal(speaks.at(-1).lang,"zh-CN");
 assert(button("Thu âm câu này").disabled);speaks.at(-1).onend();assert(button("Phát câu (1 lần)").disabled);
 click("Phát câu (1 lần)");assert.equal(speaks.length,originalSpeak+1);
 now+=18000;turn();assert(host.textContent.includes("Câu 2 / 14"));
 // Permission resolution after navigation must stop the acquired microphone.
 let resolve;pendingMic=new Promise(r=>{resolve=r;});
 const p=click("Thu âm câu này");const oldStops=stops;app.leave();resolve(makeStream());await p;pendingMic=null;
 assert(stops>oldStops);assert.equal(intervals.size,0);
 now+=36000;app.open(host,"old");assert(host.textContent.includes("Câu 4 / 14"));
 // Hidden tab releases mic and real-time deadlines continue, as does a return from another page.
 await click("Thu âm câu này");const before=stops;app.suspend();assert(stops>before);assert.equal(intervals.size,0);
 now+=1260000;app.resume();assert(host.textContent.includes("Hoàn thành lượt luyện"));
 const result=t.readHistory("old")[0];assert(result.prepSkipped&&result.questions===14);
 // Account A must not expose pending audio or saved history to B.
 app.open(host,"new");assert(!host.textContent.includes("bản thu đã thao tác"));assert(host.textContent.includes("Chưa có lượt luyện hoàn thành"));
 assert.equal(t.readHistory("new").length,0);
 assert(original.every(([k,v])=>storage.get(k)===v),"old study and mock storage changed");
 assert([...storage.keys()].filter(k=>!original.some(([old])=>old===k)).every(k=>k.startsWith("hsk.hskk.v1:")));
 app.reset();assert.equal(intervals.size,0);
 // Production integration remains lazy and has login/account/navigation teardown hooks.
 const html=read("index.html"),source=read("app.js"),loader=read("content-loader.js");
 assert(html.includes('data-page="hskk"')&&html.includes('id="page-hskk"')&&html.includes('id="open-hskk"'));
 assert(!/<script[^>]*src="hskk(?:-data)?\.js/.test(html));
 assert(loader.includes('"hskk-data.js?v=1","hskk.js?v=2"'));
 assert(source.includes('state.activePage === "hskk" && page !== "hskk"')&&source.includes('window.HSKK?.reset()')&&source.includes('window.HSKK?.suspend()'));
 console.log("PASS DOM: luyện tranh/đề thi, giấu lời mẫu, TTS 1 lần, timeout, bỏ qua chuẩn bị, ghi bản thu, đánh giá, tách UID, hủy mic đang chờ, thu hồi URL và không chạm dữ liệu cũ.");
})().catch(err=>{console.error(err);process.exitCode=1;});
