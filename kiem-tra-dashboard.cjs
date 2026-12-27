// Kiểm thử luồng dashboard bằng DOM mô phỏng, sử dụng bộ chấm thật.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
class E {
  constructor(tag){this.tag=tag;this.children=[];this.style={};this.hidden=false;this.disabled=false;this._text='';}
  set textContent(v){this._text=String(v);this.children=[]}
  get textContent(){return this._text+this.children.map(c=>c.textContent).join('')}
  append(...nodes){this.children.push(...nodes)}
  replaceChildren(...nodes){this._text='';this.children=nodes}
  setAttribute(){}
  all(){return [this,...this.children.flatMap(c=>c.all())]}
  querySelectorAll(selector){return this.all().filter(c=>selector.split(',').map(s=>s.trim()).includes(c.tag))}
}
const storage=new Map();
const document={createElement:t=>new E(t),addEventListener(){}};
const window={document,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}};
const ctx=vm.createContext({window,document,console});
for(const file of ['learning-progress.js','learning-dashboard.js','game-pinyin.js','game-dich-cau.js','game-nguphap.js']){
  vm.runInContext(fs.readFileSync(path.join(__dirname,file),'utf8'),ctx,{filename:file});
}
const store=window.HSKStudy, dashboard=window.HSKDashboard;
store.useAccount('A');
const words=[{h:'女',p:'nǚ',m:'nữ',level:4,progressId:'a'},{h:'男',p:'nán',m:'nam',level:4,progressId:'b'}];
store.seedKnown(['a']);
store.record({kind:'Pinyin từ',level:4,wordId:'a',prompt:'女',expected:'nǚ',actual:'nu3',answerType:'pinyin',correct:false});
const screen=new E('main');
let spoke='',stops=0,paused=0;
dashboard.render(screen,{uid:'A',store,words,isKnown:w=>w.progressId==='a',speak:t=>{spoke=t},stopAudio:()=>stops++,pauseAudio:()=>paused++});
const button=label=>{const b=screen.all().find(e=>e.tag==='button'&&e.textContent.startsWith(label));assert(b,label);return b;};
const click=label=>button(label).onclick();
assert(screen.textContent.includes('1 / 2'));
assert(screen.textContent.includes('0/1 lượt trả lời'));
click('Ôn từ ngay');assert(screen.textContent.includes('女'));
click('Nghe phát âm');assert.equal(spoke,'女');
click('Hiện Pinyin và nghĩa');
assert.equal(screen.all().find(e=>e.className==='study-answer').hidden,false);
click('Nhớ');assert.equal(store.dueIds().length,0);assert(screen.textContent.includes('Đã ôn hết'));
const mode=screen.all().filter(e=>e.tag==='select')[1];mode.value='new';mode.onchange();
assert(screen.textContent.includes('男'));click('Hiện Pinyin và nghĩa');click('Quên');
assert(store.snapshot().reviews.b.dueAt>Date.now());
click('Sổ lỗi');click('Ôn câu này');
let input=screen.all().find(e=>e.tag==='input');input.value='nu3';click('Chấm đáp án');
assert(input.disabled);assert.equal(Object.values(store.snapshot().mistakes)[0].count,2);
click('Về sổ lỗi');click('Ôn câu này');input=screen.all().find(e=>e.tag==='input');input.value='nv3';
const submit=button('Chấm đáp án');submit.onclick();submit.onclick();
assert(Object.values(store.snapshot().mistakes)[0].resolvedAt);
assert(screen.textContent.includes('Chính xác.'));
click('Về sổ lỗi');assert(screen.textContent.includes('Không có câu lỗi'));
store.record({kind:'Nghe hiểu',level:4,prompt:'回答问题',context:'你好。',expected:'正确',actual:'错误',options:['正确','错误'],answerType:'choice',correct:false});
click('Tiến độ');click('Sổ lỗi');click('Ôn câu này');
click('Nghe đoạn văn');assert.equal(spoke,'你好。');click('Tạm dừng');assert.equal(paused,1);
click('Dừng âm thanh');assert(stops>0);click('正确');assert(screen.textContent.includes('Chính xác.'));
assert.equal(dashboard.gradeRetry('我今天去学校',{answerType:'sentence-hanzi',expected:'今天我去学校'}),true);
assert.equal(dashboard.gradeRetry('jin1 tian1 wo3 qu4 xue2 xiao4',{answerType:'sentence-hanzi',expected:'今天我去学校'}),false);
assert.equal(dashboard.gradeRetry('nv3',{answerType:'sentence-pinyin',expected:'nǚ'}),true);
assert.equal(dashboard.gradeRetry('我去学校',{answerType:'grammar-exact',expected:'我去上学',accepted:['我去学校']}),true);
dashboard.reset();assert.equal(screen.children.length,0);
store.useAccount('B');dashboard.render(screen,{uid:'B',store,words,isKnown:()=>false});
assert(screen.textContent.includes('0 / 2'));assert.equal(Object.keys(store.snapshot().mistakes).length,0);
console.log('PASS: dashboard, thống kê thật, lịch ôn đến hạn/từ mới, lưu kết quả ôn, luyện lại Pinyin và câu nghe, tách tài khoản, bộ chấm dùng chung.');

// Kiểm thử bộ đếm thời gian: chỉ tab nhìn thấy/tương tác gần đây.
const clockCalls=[];
const clockWindow={HSKStudy:{recordTime:ms=>clockCalls.push(ms)}};
const clockDoc={visibilityState:'visible'};
const clockCtx=vm.createContext({window:clockWindow,document:clockDoc,console});
vm.runInContext(fs.readFileSync(path.join(__dirname,'app.js'),'utf8').replace(/^import .*$/m,'').split('\ninitFontScale();')[0],clockCtx);
vm.runInContext('state.user={uid:"test"};studyLastTick=100000;studyLastActive=100000;tickStudyTime(115000);tickStudyTime(130000);',clockCtx);
assert.deepEqual(clockCalls,[15000,15000]);
vm.runInContext('studyLastTick=185000;tickStudyTime(200000);tickStudyTime(215000);',clockCtx);
assert.deepEqual(clockCalls,[15000,15000,5000]);
clockDoc.visibilityState='hidden';
vm.runInContext('studyLastActive=215000;tickStudyTime(230000);',clockCtx);
assert.deepEqual(clockCalls,[15000,15000,5000]);
clockDoc.visibilityState='visible';
vm.runInContext('state.user=null;tickStudyTime(245000);',clockCtx);
assert.deepEqual(clockCalls,[15000,15000,5000]);
console.log('PASS: thời gian hoạt động giới hạn thời gian rảnh, không đếm khi tab ẩn hoặc chưa đăng nhập.');
