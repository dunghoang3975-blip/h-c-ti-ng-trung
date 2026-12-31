// Test using real HSKStudy store, mock storage and DOM. Never reads Firebase.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const normal=x=>JSON.parse(JSON.stringify(x));
const N=1767200000000,day="2025-12-31",uid="abc/123",other="other";
class E{
  constructor(tag){this.tag=tag;this.children=[];this._text="";this.attrs={};}
  set textContent(t){this._text=String(t);this.children=[]}
  get textContent(){return this._text+this.children.map(c=>c.textContent).join("")}
  append(...c){this.children.push(...c)} appendChild(c){this.append(c)}
  replaceChildren(...c){this._text="";this.children=c}
  setAttribute(k,v){this.attrs[k]=v}
  click(){this.clicked=true} remove(){this.removed=true}
  all(){return [this,...this.children.flatMap(c=>c.all())]}
}
const doc={body:new E("body"),createElement:t=>new E(t)};
const db=new Map(),storage={getItem:k=>db.get(k)??null,setItem:(k,v)=>db.set(k,String(v)),removeItem:k=>db.delete(k)};
const win={document:doc,localStorage:storage,URL:{createObjectURL(blob){downloads.push(blob);return "blob:safe";},revokeObjectURL(){}},setTimeout:fn=>fn()};
let downloads=[];
const ctx=vm.createContext({window:win,document:doc,Blob,console});
for(const f of ['learning-progress.js','study-backup.js'])vm.runInContext(read(f),ctx,{filename:f});
const api=win.HSKBackup,t=api._test,store=win.HSKStudy;
const key=k=>t.storageKey(k,uid);
const pairs=[{stable:"id:a",legacy:"old-a"},{stable:"id:b",legacy:"old-b"},{stable:"id:c",legacy:"old-shared"},{stable:"id:d",legacy:"old-shared"},{stable:"id:e",legacy:"old-e"}];
const makeContext=(known,local=true)=>({uid,known,local,ready:true,pending:false,error:"",pairs});
let currentContext=makeContext({"id:a":false,"old-b":true,"id:c":false});
db.set("firebase:authUser:secret","private-token");db.set("hsk:study:v1:other","other-private");db.set("web-font-scale","1.1");
const originalUnrelated=[...db.entries()];
store.useAccount(uid);store.enterLocalMode(currentContext.known);
store.record({id:"old-mistake",kind:"Chọn nghĩa",level:4,wordId:"a",prompt:"你",expected:"bạn",actual:"tôi",answerType:"choice",options:["bạn","tôi"],correct:false});
store.rateWord("a","good");store.recordSkill("writing",{checked:true,mistakes:0,level:4});store.recordTime(1000);
const curStudy=store.snapshot();
const mock=(id,date=N)=>({id,kind:"mock",level:4,examId:"hsk4-mock-01-v1",date,started:date-1000,expired:false,answers:{q:"你好"}});
const draft=(id)=>({id,examId:"hsk4-mock-01-v1",level:4,started:N-1000,deadline:N+1000,answers:{q:"你"},position:1});
const hskk=id=>({version:1,id,examId:"hskk-intermediate-01",mode:"practice",section:"repeat",completedAt:N,questions:10,attempted:2,recorded:1,ratings:{q:"ok"},prepSkipped:false});
const grammar={version:1,read:{topic:true},attempts:{q:{correct:true,count:2,at:N}}};
const goal={level:4,scope:"target",minutes:45,days:7,start:day,end:"2026-01-30"};
const entry={level:4,tasks:[{id:"grammar",key:"0:grammar:4",level:4,minutes:45,count:0}],done:{"0:grammar:4":true}};
const plan={version:1,config:goal,entries:{[day]:entry}};
for(const [k,v] of Object.entries({mock:{draft:draft("current-draft"),history:[mock("current-finished")]},hskk:{version:1,history:[hskk("current-hskk")]},grammar,plan}))storage.setItem(key(k),JSON.stringify(v));
storage.setItem("meaning-survival-best-4","70");
const cap=t.capture(storage,currentContext,false,N);
assert.equal(cap.bundle.uid,uid);assert.equal(Object.keys(cap.bundle.modules).length,5);
assert.equal(cap.bundle.modules.study.known["id:a"],false);
assert.equal(cap.bundle.modules.study.mistakes["old-mistake"].actual,"tôi");
assert(!JSON.stringify(cap.bundle).includes("private-token")&&!JSON.stringify(cap.bundle).includes("other-private"));
assert.deepEqual(normal(cap.bundle.deviceRecords),{});
assert.equal(t.capture(storage,currentContext,true,N).bundle.deviceRecords["4"],70);
assert.equal(t.parseFile(JSON.stringify(cap.bundle),uid).format,t.FORMAT);
assert.throws(()=>t.parseFile(JSON.stringify(cap.bundle),other),/tài khoản/);
assert.throws(()=>t.parseFile("not a json",uid),/JSON/);
assert.throws(()=>t.parseFile('{"__proto__":{"x":1}}',uid),/không an toàn/);
assert.throws(()=>t.parseFile(JSON.stringify({...normal(cap.bundle),version:99}),uid),/phiên bản/);
assert.throws(()=>t.parseFile(JSON.stringify({...normal(cap.bundle),password:"x"}),uid),/ngoài danh mục/);
assert.throws(()=>t.capture(storage,{...currentContext,pending:true},false),/Chờ tải/);
assert.throws(()=>t.capture(storage,{...currentContext,error:"quota"},false),/an toàn/);
const legacy=normal(cap.bundle);delete legacy.modules.mock.history[0].started;delete legacy.modules.mock.history[0].expired;assert(t.validateBundle(legacy,uid));
const invalid=normal(cap.bundle);invalid.modules.plan.entries[day].tasks[0].minutes=999;
assert.throws(()=>t.validateBundle(invalid,uid),/checklist/);
const invalid2=normal(cap.bundle);invalid2.modules.hskk.history[0].ratings.q="fake";
assert.throws(()=>t.validateBundle(invalid2,uid),/HSKK/);
const b=normal(cap.bundle);
b.createdAt=N-1000;b.deviceRecords={"4":100,"1":10};
b.modules.study.known={"id:a":true,"id:b":false,"old-shared":true,"id:e":true,"old-e":true};
b.modules.study.mistakes["old-mistake"].count=999;
b.modules.study.mistakes["new-mistake"]={...b.modules.study.mistakes["old-mistake"],id:"new-mistake"};
b.modules.study.reviews["b"]={...b.modules.study.reviews.a};
b.modules.study.daily["2025-12-30"]={attempts:4,correct:3,reviews:0,timeMs:2000};
const sharedDay=Object.keys(b.modules.study.daily).find(k=>k!=="2025-12-30");
b.modules.study.daily[sharedDay].attempts=999;
b.modules.mock.history=[mock("current-finished",N-1),mock("new-finished"),mock("current-draft")];b.modules.mock.draft=draft("other-draft");
b.modules.hskk.history=[hskk("current-hskk"),hskk("new-hskk")];
b.modules.grammar.read.topic2=true;b.modules.grammar.attempts.q.correct=false;b.modules.grammar.attempts.q2={correct:false,count:1,at:N};
b.modules.plan.config.minutes=90;b.modules.plan.entries[day].done={};b.modules.plan.entries["2025-12-30"]=entry;
const originalCurrent=JSON.stringify(cap.bundle),originalSource=JSON.stringify(b);
const merged=t.merge(cap.bundle,b,{pairs});
assert.equal(merged.next.modules.study.known["id:a"],false);
assert.equal(merged.next.modules.study.known["old-b"],true);
assert(!Object.hasOwn(merged.next.modules.study.known,"id:b"));
assert.equal(merged.next.modules.study.known["id:c"],false);
assert.equal(merged.next.modules.study.known["id:d"],true);
assert.equal(merged.next.modules.study.known["id:e"],true);
assert.equal(merged.next.modules.study.mistakes["old-mistake"].count,curStudy.mistakes["old-mistake"].count);
assert(merged.next.modules.study.mistakes["new-mistake"]);
assert(merged.next.modules.study.reviews.b);
assert.equal(merged.next.modules.study.daily[sharedDay].attempts,cap.bundle.modules.study.daily[sharedDay].attempts);
assert.equal(merged.next.modules.mock.draft.id,"current-draft");
assert.deepEqual(normal(merged.next.modules.mock.history.map(r=>r.id)),["current-finished","new-finished"]);
assert.equal(merged.next.modules.mock.history[0].date,N);
assert.equal(merged.next.modules.hskk.history.length,2);assert.equal(merged.next.modules.grammar.attempts.q.correct,true);
assert.equal(merged.next.modules.plan.config.minutes,45);assert.equal(merged.next.modules.plan.entries[day].done["0:grammar:4"],true);
assert.deepEqual(normal(merged.next.deviceRecords),{});
assert.equal(JSON.stringify(cap.bundle),originalCurrent);assert.equal(JSON.stringify(b),originalSource);
assert.deepEqual(normal(t.merge(merged.next,b,{pairs}).next),normal(merged.next)); // nhập lặp không nhân đôi
const cloud=t.capture(storage,{...currentContext,local:false},false,N);
let cloudMerge=t.merge(cloud.bundle,b,{pairs});assert.equal(cloudMerge.next.modules.study.localOnly,false);
assert.deepEqual(normal(cloudMerge.next.modules.study.known),currentContext.known);assert(cloudMerge.knownKeysAvailable>0);assert.equal(cloudMerge.switchLocal,false);
cloudMerge=t.merge(cloud.bundle,b,{pairs,restoreKnown:true});assert.equal(cloudMerge.switchLocal,true);assert.equal(cloudMerge.next.modules.study.known["id:e"],true);
const withDevice=t.capture(storage,currentContext,true,N);
const scores=t.merge(withDevice.bundle,b,{pairs,includeDevice:true});assert.equal(scores.next.deviceRecords["4"],100);
assert.equal(t.merge(withDevice.bundle,{...b,deviceRecords:{"4":1}},{pairs,includeDevice:true}).next.deviceRecords["4"],70);
const full=normal(cap.bundle);full.modules.mock.history=Array.from({length:60},(_,i)=>mock("m"+i));full.modules.hskk.history=Array.from({length:50},(_,i)=>hskk("k"+i));
const fullMerged=t.merge(full,b,{pairs});
assert.equal(fullMerged.next.modules.mock.history.length,60);assert.deepEqual(normal(fullMerged.next.modules.mock.history),full.modules.mock.history);
assert.equal(fullMerged.next.modules.hskk.history.length,50);assert(fullMerged.rows.find(r=>r.id==="hskk").limited>0);
const noDraft=normal(cap.bundle);noDraft.modules.mock.draft=null;
const finishedDraft=normal(b);finishedDraft.modules.mock.draft=draft("current-finished");assert.equal(t.merge(noDraft,finishedDraft,{pairs}).next.modules.mock.draft,null);
const writes=t.changesFor(withDevice,scores);
const before=new Map(db);
let writesMade=0;
const fault={...storage,setItem(k,v){if(++writesMade===2)throw Error("quota");storage.setItem(k,v);}};
const rollback=t.commit(fault,writes);assert.equal(rollback.ok,false);assert.equal(rollback.rollbackFailed.length,0);assert.deepEqual([...db], [...before]);
const concurrent={...storage};storage.setItem(key("plan"),JSON.stringify({...plan,config:{...goal,minutes:60}}));
assert.equal(t.commit(concurrent,writes).ok,false);assert.equal(JSON.parse(storage.getItem(key("plan"))).config.minutes,60);
storage.setItem(key("plan"),before.get(key("plan")));
const badRollback={...storage,setItem(k,v){if(++writesMade===2)throw Error("quota");if(writesMade>2)throw Error("rollback blocked");storage.setItem(k,v);}};
writesMade=0;const bad=t.commit(badRollback,writes);assert(!bad.ok&&bad.rollbackFailed.length===1);
db.clear();for(const [k,v] of before)db.set(k,v);
const done=t.commit(storage,writes);assert(done.ok);assert.equal(store.snapshot().known["id:e"],true);
assert.equal(JSON.parse(storage.getItem(key("plan"))).entries[day].done["0:grammar:4"],true);
assert.equal(storage.getItem("meaning-survival-best-4"),"100");for(const [k,v] of originalUnrelated)assert.equal(storage.getItem(k),v);
// IDs are preserved and restore on a blank browser recovers all five stores.
const freshStorage=new Map(),freshAPI={getItem:k=>freshStorage.get(k)??null,setItem:(k,v)=>freshStorage.set(k,v),removeItem:k=>freshStorage.delete(k)};
const fresh=t.capture(freshAPI,makeContext({}),false,N);
const freshResult=t.merge(fresh.bundle,cap.bundle,{pairs});
assert(t.commit(freshAPI,t.changesFor(fresh,freshResult)).ok);
for(const k of ["study","mock","hskk","grammar","plan"])assert(freshStorage.has(key(k)));
assert.deepEqual(normal(JSON.parse(freshStorage.get(key("study")))),normal(cap.bundle.modules.study));
// UI: file read guard, preview, mandatory recovery export + acknowledgment, account switch.
db.clear();for(const [k,v] of before)db.set(k,v);
let active=true,after=0,switched=false;const host=new E("main");
const config={uid,isCurrent:()=>active,context:()=>currentContext,afterRestore:v=>{after++;switched=v;}};
const button=label=>host.all().find(n=>n.tag==="button"&&n.textContent.startsWith(label));
const fileEl=()=>host.all().find(n=>n.type==="file");
const choose=async(payload,name="sao-luu.json")=>{const f=fileEl();f.files=[{name,size:JSON.stringify(payload).length,text:async()=>JSON.stringify(payload)}];await f.onchange()};
(async()=>{
 api.open(host,config);button("Tải bản sao tiến độ").onclick();assert.equal(downloads.length,1);
 const downloaded=JSON.parse(await downloads[0].text());assert.equal(downloaded.uid,uid);assert.equal(downloaded.modules.study.known["id:a"],false);
 await choose({...b,uid:other});assert(host.textContent.includes("không thuộc tài khoản"));
 await choose(b);assert(host.textContent.includes("Xem trước"));assert(!button("Xác nhận khôi phục"));
 button("Tải bản sao an toàn").onclick();assert.equal(downloads.length,2);assert(button("Xác nhận khôi phục").disabled);
 const ack=host.all().find(n=>n.tag==="label"&&n.textContent.includes("Tôi đã lưu")).children[0];ack.checked=true;ack.onchange();assert(!button("Xác nhận khôi phục").disabled);
 button("Xác nhận khôi phục").onclick();assert.equal(after,1);assert.equal(switched,false);assert(host.textContent.includes("Khôi phục thành công"));
 api.open(host,config);let resolve;const input=fileEl();input.files=[{name:"late.json",size:10,text:()=>new Promise(r=>resolve=r)}];const pending=input.onchange();active=false;api.reset();resolve(JSON.stringify(b));await pending;assert.equal(host.children.length,0);assert.equal(after,1);
 // App integration: getContext only reads progress; cloud -> local only explicit,
 // no Firebase setDoc, keeps in-memory HSKK/grammar/plan untouched.
 const app=read("app.js"),html=read("index.html"),loader=read("content-loader.js");
 assert(html.includes('data-page="backup"')&&html.includes('id="open-backup"')&&html.includes('id="page-backup"'));
 assert(loader.includes('kind==="backup")return ["study-backup.js?v=1"]'));
 assert(app.includes("window.HSKBackup?.leave()"));assert.equal((app.match(/window\.HSKBackup\?\.reset\(\)/g)||[]).length,2);
 const route=app.slice(app.indexOf("function backupContext(uid)"),app.indexOf("// Mở đúng khu luyện tập từ đề xuất/thống kê"));
 const state={user:{uid},known:{"id:a":false},activePage:"backup"};let unsub=0,refresh=0,mockReset=0,opened=0;
 const sess={uid,ready:true,pending:new Map(),local:false,remoteKnown:state.known,unsubscribe:()=>unsub++};
 const routeWin={HSKStudy:{snapshot:()=>({}),error:()=>"",useAccount:()=>({known:{"id:a":false,"id:e":true}})},HSKMock:{reset:()=>mockReset++},HSKBackup:{open:()=>opened++}};
 const elem=new E("div");
 const appCtx=vm.createContext({window:routeWin,state,progressSession:sess,ALL_WORDS:[{stable:"id:a",legacy:"old-a"}],wordKey:w=>w.stable,legacyWordKey:w=>w.legacy,
  applyProgressSnapshot:s=>state.known=s.remoteKnown,setSyncNote(){},refreshProgressViews:()=>refresh++,$:()=>elem,document:doc,clearTimeout});
 vm.runInContext(route,appCtx);
 const c=vm.runInContext("backupContext(state.user.uid)",appCtx);assert(c.ready&&!c.pending&&!c.local);
 await vm.runInContext("openBackupPage()",appCtx);assert.equal(opened,1);
 vm.runInContext("reloadRestoredProgress(state.user.uid,false)",appCtx);assert.equal(unsub,0);assert.equal(state.known["id:e"],undefined);assert.equal(mockReset,1);
 vm.runInContext("reloadRestoredProgress(state.user.uid,true)",appCtx);assert.equal(unsub,1);assert(sess.local);assert.equal(state.known["id:e"],true);assert.equal(refresh,2);
 assert(!route.includes("setDoc(")&&!route.includes("saveProgressToFirestore("));
 console.log("PASS: danh mục dữ liệu, round-trip 5 kho, UID, không token, JSON hỏng, legacy/stable true/false, gộp không mất dữ liệu, giới hạn lịch sử, cloud không ghi, quota/rollback và tab đồng thời, UI xác nhận, điều hướng.");
})().catch(e=>{console.error(e);process.exitCode=1;});
