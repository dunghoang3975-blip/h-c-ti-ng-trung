// Kịch bản xác định thời gian và DOM mô phỏng; không kết nối tài khoản thật.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const normal=v=>JSON.parse(JSON.stringify(v));
class E{
  constructor(tag){this.tag=tag;this.children=[];this._text='';this.value='';this.checked=false;this.attrs={};}
  set textContent(v){this._text=String(v);this.children=[];}
  get textContent(){return this._text+this.children.map(n=>n.textContent).join('');}
  append(...children){this.children.push(...children);}
  replaceChildren(...children){this._text='';this.children=children;}
  setAttribute(k,v){this.attrs[k]=v;}
  all(){return [this,...this.children.flatMap(c=>c.all())];}
}
let now=new Date(2026,11,31,12).getTime();
class FakeDate extends Date{constructor(...args){super(...(args.length?args:[now]));}static now(){return now;}}
const data=new Map([['hsk:study:v1:A','old-data'],['known','unchanged'],['hsk.grammardeep.v1:A','grammar'],['hsk.hskk.v1:A','hskk']]);
const document={createElement:t=>new E(t)};
const window={document,localStorage:{getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v)}};
const ctx=vm.createContext({window,document,Date:FakeDate,console});
vm.runInContext(read('study-plan.js'),ctx);
const api=window.HSKStudyPlan,t=api._test,today=t.dayKey(now);
assert.equal(today,'2026-12-31');
assert.equal(t.shift('2026-12-31',1),'2027-01-01');
assert.equal(t.shift('2028-02-28',1),'2028-02-29');
assert.equal(t.parseDay('2027-02-29'),null);
assert.equal(t.dates(today,t.shift(today,29)).length,30);
assert.equal(t.dates(today,t.shift(today,59)).length,60);
assert.equal(t.dates(today,t.shift(today,89)).length,90);
assert.equal(t.dates(today,t.shift(today,364)).length,365);
assert.equal(t.eligible('2027-01-02',5),false);
assert.equal(t.eligible('2027-01-02',6),true);
assert.equal(t.eligible('2027-01-03',6),false);
assert.equal(t.eligible('2027-01-03',7),true);
const words=Array.from({length:4},(_,i)=>Array.from({length:30},(_,j)=>({level:i+1,progressId:(i+1)+'-'+j,known:j<10}))).flat();
const snap={reviews:{'4-1':{dueAt:now-1},'4-11':{dueAt:now},'4-12':{dueAt:now+1},'2-12':{dueAt:now-1}},mistakes:{
  a:{level:4,resolvedAt:null},b:{level:4,resolvedAt:now},c:{level:2,resolvedAt:null},
},daily:{[today]:{skills:{grammar:{4:{attempts:5,correct:1}},listening:{4:{attempts:4,correct:0}},reading:{4:{attempts:10,correct:8}},writing:{4:{attempts:20,correct:0}},translation:{2:{attempts:5,correct:0}}}},
  [t.shift(today,-30)]:{skills:{listening:{4:{attempts:100,correct:0}}}}}};
const base={level:4,scope:'target',minutes:45,days:7,start:today,end:t.shift(today,29)};
const snapshotJSON=JSON.stringify(snap),wordsJSON=JSON.stringify(words);
const calc=c=>t.metrics(c,words,w=>w.known,snap,now);
assert(t.validConfig(base,today));
assert(!t.validConfig({...base,end:t.shift(today,-1)},today));
assert(!t.validConfig({...base,end:t.shift(today,365)},today));
assert(!t.validConfig({...base,minutes:14},today));
const m=calc(base);
assert.deepEqual([m.total,m.known,m.remaining,m.due,m.mistakes,m.studyDays],[30,10,20,2,1,30]);
assert.deepEqual(normal(m.weak),[{id:'grammar',level:4,attempts:5,correct:1,rate:.2}]);
assert.equal(calc({...base,scope:'foundation'}).remaining,80);
assert.equal(calc({...base,scope:'foundation'}).weak[0].level,2);
assert.equal(calc({...base,scope:'foundation'}).due,3);
assert.equal(calc({...base,days:5}).studyDays,t.dates(today,base.end).filter(d=>t.eligible(d,5)).length);
const todayTasks=t.tasksFor(base,m,today);
assert.equal(todayTasks.reduce((n,x)=>n+x.minutes,0),45);
assert(todayTasks.some(x=>x.id==='review'&&x.count===2));
assert(todayTasks.some(x=>x.id==='new'&&x.count===1));
assert(todayTasks.some(x=>x.id==='mistakes'&&x.count===1));
assert(todayTasks.some(x=>x.id==='grammar'&&x.level===4));
assert.equal(t.tasksFor({...base,days:5},m,'2027-01-02').length,0);
assert(t.tasksFor(base,m,t.shift(today,6)).some(x=>x.id==='mock'));
assert.equal(t.tasksFor(base,m,t.shift(base.end,1)).length,0);
const urgent={...base,end:today,minutes:15};
assert(calc(urgent).capacity<calc(urgent).remaining);
for(const minutes of [15,20,30,45,60,90,120])for(const days of [5,6,7]){
  for(const scope of ['target','foundation'])for(const level of [1,2,3,4]){
    const c={...base,minutes,days,scope,level};
    for(const d of t.dates(today,c.end)){
      const tasks=t.tasksFor(c,calc(c),d);
      if(t.eligible(d,days)){
        assert.equal(tasks.reduce((s,x)=>s+x.minutes,0),minutes);
        assert(tasks.every(x=>x.minutes>0&&x.level<=level&&x.count>=0));
        assert(tasks.some(x=>!['review','new','mistakes'].includes(x.id)));
      }else assert.equal(tasks.length,0);
    }
  }
}
assert.equal(JSON.stringify(snap),snapshotJSON);assert.equal(JSON.stringify(words),wordsJSON);
// UI: không tính sai khi đang tải tiến độ; xác nhận ngày, mục tiêu, checklist và khóa độc lập.
let loaded=false,opened=null;const screen=new E('main');
const config=uid=>({uid,words,isKnown:w=>w.known,study:{snapshot:()=>snap},progressReady:()=>loaded,onTask:x=>opened=x});
const find=(tag,label)=>screen.all().find(n=>n.tag===tag&&(!label||n.textContent.startsWith(label)));
const click=label=>{const e=find('button',label);assert(e,label);e.onclick();};
const submit=()=>find('form').onsubmit({preventDefault(){}});
api.open(screen,config('A'));assert(screen.textContent.includes('Tạo lộ trình'));
click('30 ngày');assert.equal(find('input').value,base.end);submit();
assert(screen.textContent.includes('Chờ tiến độ'));
assert(!screen.textContent.includes('Từ đã đánh dấu thuộc'));
let stored=()=>JSON.parse(data.get('hsk.studyplan.v1:A'));
assert.equal(Object.keys(stored().entries).length,0);
loaded=true;click('Cập nhật số liệu');
assert(screen.textContent.includes('10 / 30'));assert(screen.textContent.includes('2/'));
const entry=stored().entries[today];assert(entry.tasks.length);
const cb=screen.all().find(n=>n.tag==='input'&&n.type==='checkbox');
cb.checked=true;cb.onchange();
assert.equal(stored().entries[today].done[entry.tasks[0].key],true);
click('Mở bài luyện');assert.equal(opened.key,entry.tasks[0].key);
const oldCheck=cb.onchange;api.leave();assert.equal(screen.children.length,0);
oldCheck();api.open(screen,config('A'));
assert(screen.all().find(n=>n.tag==='input'&&n.type==='checkbox').checked);
assert.deepEqual(stored().entries[today].tasks,entry.tasks);
now=new Date(2027,0,1,12).getTime();api.open(screen,config('A'));
assert(screen.textContent.includes('Lịch sử 30 ngày đã lập'));
assert(stored().entries[today].done[entry.tasks[0].key]);
assert(stored().entries['2027-01-01']);
click('90 ngày');submit();
assert(stored().entries[today].done[entry.tasks[0].key]);
api.reset();api.open(screen,config('B'));
assert(screen.textContent.includes('Tạo lộ trình'));
assert(!data.has('hsk.studyplan.v1:B'));submit();assert(data.has('hsk.studyplan.v1:B'));
assert.equal(data.get('hsk:study:v1:A'),'old-data');assert.equal(data.get('known'),'unchanged');
assert.equal(data.get('hsk.grammardeep.v1:A'),'grammar');assert.equal(data.get('hsk.hskk.v1:A'),'hskk');
const broken=t.createStore({getItem:()=>null,setItem:()=>{throw Error('quota');}},'C');
broken.change(s=>{s.config=base;});assert(broken.error());assert.equal(broken.read().config.level,4);
let wrote=false;
const corrupt=t.createStore({getItem:()=>'{bad',setItem:()=>{wrote=true;}},'D');
corrupt.change(s=>{s.config=base;});assert(corrupt.error());assert.equal(wrote,false);
const corruptEntry=t.createStore({getItem:()=>JSON.stringify({version:1,entries:{[today]:{tasks:null}}}),setItem:()=>{wrote=true;}},'E');
corruptEntry.read();assert(corruptEntry.error());
assert.equal(JSON.stringify(snap),snapshotJSON);assert.equal(JSON.stringify(words),wordsJSON);
// Tích hợp điều hướng, lazy-load và chống callback tải muộn sau đổi tài khoản.
const js=read('app.js'),html=read('index.html'),loader=read('content-loader.js');
assert(html.includes('data-page="studyplan"')&&html.includes('id="page-studyplan"')&&html.includes('id="open-studyplan"'));
assert(!html.includes('<script defer src="study-plan.js'));
assert(loader.includes('kind==="studyplan")return ["study-plan.js?v=2"]'));
assert(js.includes('if (page === "studyplan") openStudyPlanPage()'));
assert(js.includes('window.HSKStudyPlan?.leave()'));
assert.equal((js.match(/window\.HSKStudyPlan\?\.reset\(\)/g)||[]).length,2);
const nav=[];const routeElements=new Map(),$=id=>{if(!routeElements.has(id))routeElements.set(id,new E('div'));return routeElements.get(id);};
let pResolve,opens=0,focus;
const routeWindow={HSKContent:{ensure:()=>new Promise(r=>{pResolve=r})},HSKStudy:{},HSKDashboard:{focus:(id,lv)=>focus=[id,lv]}};
const routeState={user:{uid:'A'},activePage:'studyplan',flashWords:words};
const routeCtx=vm.createContext({window:routeWindow,document,state:routeState,ALL_WORDS:words,isKnown:w=>w.known,
  progressSession:{uid:'A',ready:true},$: $,navigate:p=>nav.push(p),populateLessonSelect(){},refreshFlashWords(){},
  openStudyPractice:(id,lv)=>nav.push([id,lv])});
vm.runInContext(js.slice(js.indexOf('async function openStudyPlanPage()'),js.indexOf('// Mở đúng khu luyện tập từ đề xuất/thống kê')),routeCtx);
async function integration(){
  const pending=vm.runInContext('openStudyPlanPage()',routeCtx);
  routeState.user={uid:'B'};routeWindow.HSKStudyPlan={open:()=>opens++};pResolve();await pending;assert.equal(opens,0);
  await vm.runInContext('openStudyPlanPage()',routeCtx);assert.equal(opens,1);
  vm.runInContext('openPlanTask({id:"review",level:3})',routeCtx);assert.deepEqual(focus,['review',3]);
  vm.runInContext('openPlanTask({id:"mistakes",level:2})',routeCtx);assert.deepEqual(focus,['mistakes',2]);
  vm.runInContext('openPlanTask({id:"new",level:4})',routeCtx);
  assert.equal(routeState.flashLevel,4);assert.equal($('vocab-level').value,'4');assert.equal(routeState.flashIndex,10);
  vm.runInContext('openPlanTask({id:"reading",level:3})',routeCtx);
  vm.runInContext('openPlanTask({id:"mock",level:4})',routeCtx);
  assert.deepEqual(nav,['summary','summary','vocab',['reading',3],'mock']);
  console.log('PASS: ngày/tháng/năm, lịch 30/60/90, phạm vi HSK, SRS, lỗi, kỹ năng, ngân sách, ngày nghỉ/thi thử, checklist, UID, lỗi lưu, DOM, lazy-load/điều hướng.');
}
integration().catch(e=>{console.error(e);process.exitCode=1;});
