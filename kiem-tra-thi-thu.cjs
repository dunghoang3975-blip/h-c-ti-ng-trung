const assert=require('node:assert/strict');
const fs=require('node:fs');
const data=require('./hsk-mock-data.js');
const {evaluate,createStore,remaining}=require('./hsk-mock.js');
const expected=[[20,20,0,35],[25,25,10,55],[30,30,10,78],[32,32,6,80]];
const ids=new Set();let count=0;
for(let l=1;l<=4;l++){
  const ex=data.build(l);assert.equal(ex.minutes,expected[l-1][3]);assert.match(ex.source,/Tự biên soạn/);assert.equal(ex.specUrl,'https://www.chinesetest.cn/HSK/'+l);
  ['listening','reading','writing'].forEach((s,i)=>{
    const items=ex.items.filter(q=>q.section===s);assert.equal(items.length,expected[l-1][i]);
    for(const [j,n] of (ex.groups[s]||[]).entries())assert.equal(items.filter(q=>q.group===j+1).length,n);
  });
  const correct={},incorrect={};
  for(const q of ex.items){
    count++;assert(!ids.has(q.id));ids.add(q.id);assert(q.prompt.trim());
    if(q.section==='listening')assert(q.audio.trim());
    if(q.type==='choice'){assert.equal(q.options.length,3);assert.equal(new Set(q.options).size,3);assert(q.options.includes(q.answer));correct[q.id]=q.answer;incorrect[q.id]=q.options.find(o=>o!==q.answer);}
    if(q.type==='text'){assert(q.answers.length);correct[q.id]=q.answer+'。';incorrect[q.id]='不同的答案';}
    if(q.type==='essay'){assert(q.model&&q.rubric);correct[q.id]=q.model;}
  }
  const full=evaluate(ex,correct);assert.equal(full.correct,full.auto);
  const blank=evaluate(ex,{});assert.equal(blank.correct,0);assert.equal(blank.details.filter(d=>d.status==='blank').length,ex.items.length);
  assert.equal(evaluate(ex,incorrect).correct,0);
  if(l===4){assert.equal(full.stats.writing.manual,1);assert.equal(full.auto,69);}
  assert.equal(ex.items.length,expected[l-1].slice(0,3).reduce((a,b)=>a+b,0));
}
assert.equal(count,240);assert.equal(data.build(9),null);
assert.equal(remaining({deadline:10001},0),11);assert.equal(remaining({deadline:10000},15000),0);
const items=new Map([['hsk.study.v1:alpha','OLD DATA'],['known','OLD KNOWN']]);
const storage={getItem:k=>items.get(k)||null,setItem:(k,v)=>items.set(k,v)};
const store=createStore(storage);store.use('alpha');store.draft({deadline:123,answers:{a:'答案'}});store.use('beta');assert.equal(store.data.draft,null);
store.draft({deadline:456});store.use('alpha');assert.equal(store.data.draft.deadline,123);
store.finish({id:'a'});assert.equal(store.data.draft,null);assert.equal(store.data.history[0].id,'a');
for(let i=0;i<25;i++)store.record({id:'r'+i});assert.equal(store.data.history.length,20);
store.use('beta');assert.equal(store.data.draft.deadline,456);assert.equal(store.data.history.length,0);
assert.equal(items.get('hsk.study.v1:alpha'),'OLD DATA');assert.equal(items.get('known'),'OLD KNOWN');
const bad=createStore({getItem(){throw Error()},setItem(){throw Error()}});bad.use('x');bad.draft({deadline:1});assert(bad.warning);assert.equal(bad.data.draft.deadline,1);
const html=fs.readFileSync(__dirname+'/index.html','utf8'),app=fs.readFileSync(__dirname+'/app.js','utf8');
assert(html.includes('id="page-mock" hidden'));assert.equal((html.match(/data-page="mock"/g)||[]).length,2);
assert(!html.includes('hsk-mock-data.js')&&!html.includes('hsk-mock.js'));assert(fs.readFileSync(__dirname+'/content-loader.js','utf8').includes('if(kind==="mock")'));assert(app.includes('window.HSKMock?.leave()'));assert(app.includes('window.HSKMock?.reset()'));assert(app.includes('openMockPage()'));
console.log('PASS: 240 câu, 4 cấp, số câu từng nhóm, đáp án/mẫu mở, thời hạn, lịch sử riêng từng UID, không chạm dữ liệu cũ, điều hướng.');

// DOM interaction simulation; no real Google login, audio or browser-layout claim.
const vm=require('node:vm');
class E{
  constructor(tag){this.tagName=tag;this.children=[];this.dataset={};this.attrs={};this.classes=new Set();this.classList={toggle:(c,on)=>on?this.classes.add(c):this.classes.delete(c),contains:c=>this.classes.has(c)};this._text='';this._value='';}
  set className(x){this.classes=new Set(x.split(' '));}
  get className(){return [...this.classes].join(' ');}
  set textContent(x){this._text=String(x);this.children=[];}
  get textContent(){return this._text+this.children.map(c=>c.textContent).join('');}
  set value(v){this._value=v;}
  get value(){return this._value||this.children[0]?.value||'';}
  append(...children){this.children.push(...children);}
  replaceChildren(...children){this._text='';this.children=children;}
  setAttribute(k,v){this.attrs[k]=v;}
  walk(){return this.children.flatMap(ch=>[ch,...ch.walk()]);}
  querySelectorAll(s){return this.walk().filter(n=>s==='[data-mock-number]'?n.dataset.mockNumber!==undefined:s.startsWith('.')?n.classes.has(s.slice(1)):n.tagName===s);}
  querySelector(s){return this.querySelectorAll(s)[0];}
}
const mem=new Map([['known','keep-this']]),speechLog=[],callbacks=new Map();let now=1000000,serial=0;
class FakeDate extends Date{constructor(...args){super(...(args.length?args:[now]));}static now(){return now;}}
const win={localStorage:{getItem:k=>mem.get(k)||null,setItem:(k,v)=>mem.set(k,v)},confirm:()=>true,
 speechSynthesis:{paused:false,getVoices:()=>[{lang:'zh-CN'}],speak:u=>speechLog.push(u.text),cancel:()=>speechLog.push('cancel'),pause(){this.paused=true;speechLog.push('pause');},resume(){this.paused=false;speechLog.push('resume');}},
 SpeechSynthesisUtterance:function(t){this.text=t;}};
const dom=vm.createContext({window:win,document:{createElement:t=>new E(t)},Date:FakeDate,setInterval:f=>{callbacks.set(++serial,f);return serial;},clearInterval:id=>callbacks.delete(id)});
for(const f of ['hsk-mock-data.js','hsk-mock.js'])vm.runInContext(fs.readFileSync(__dirname+'/'+f,'utf8'),dom);
const host=new E('div'),find=(text)=>host.walk().find(n=>n.tagName==='button'&&n.textContent===text);
const click=text=>{const b=find(text);assert(b,text);assert(!b.disabled,text);b.onclick();};
const jump=n=>{const b=host.querySelectorAll('[data-mock-number]').find(b=>b.textContent===String(n));assert(b);b.onclick();};
win.HSKMock.open(host,'one');
assert.equal(host.querySelectorAll('a').filter(a=>a.href.includes('hsk3demo-intl')).length,1);
host.walk().filter(n=>n.tagName==='button'&&n.textContent==='Bắt đầu thi')[3].onclick();assert(host.textContent.includes('Câu 1/70'));
click('🔊 Nghe');assert(speechLog.length);click('Tạm dừng / tiếp tục');click('Dừng');assert(speechLog.includes('pause')&&speechLog.includes('cancel'));
host.querySelector('.mock-option').onclick();assert.equal(host.querySelector('.mock-progress').textContent,'1/70 đã làm');
win.HSKMock.open(host,'one');assert(host.textContent.includes('Câu 1/70'),'same-tab does not reset');
win.HSKMock.leave();assert.equal(callbacks.size,0);win.HSKMock.open(host,'one');click('Tiếp tục bài');
assert.equal(host.querySelector('.mock-progress').textContent,'1/70 đã làm');
jump(65);const input=host.querySelector('textarea');input.value='我们必须根据实际情况调整计划';input.oninput();
jump(70);const essay=host.querySelector('textarea');essay.value='我学习汉语。';essay.oninput();
click('Nộp bài');assert(host.textContent.includes('Kết quả đối chiếu'));assert.equal(host.querySelectorAll('details').length,70);
assert(host.textContent.includes('Tự đối chiếu 1'));assert.equal(callbacks.size,0);
click('Về danh sách đề');assert.equal(host.querySelectorAll('.mock-history-row').length,1);
win.HSKMock.reset();win.HSKMock.open(host,'two');assert(host.textContent.includes('Chưa có kết quả thi.'));
click('Bắt đầu thi');assert(host.textContent.includes('Câu 1/40'));now+=36*60000;
for(const f of [...callbacks.values()])f();assert(host.textContent.includes('Kết quả đối chiếu'));assert.equal(host.querySelector('.mock-score').textContent,'0/40');
assert.equal(mem.get('known'),'keep-this');
win.HSKMock.reset();win.HSKMock.open(host,'one');assert.equal(host.querySelectorAll('.mock-history-row').length,1);
click('Bắt đầu thi');click('Tạm rời (đồng hồ vẫn chạy)');now+=36*60000;
win.HSKMock.reset();win.HSKMock.open(host,'one');assert(host.textContent.includes('Bài thi đã hết giờ'));click('Tiếp tục bài');assert(host.textContent.includes('Kết quả đối chiếu'));
console.log('PASS VM DOM: nguồn CTI, chọn đề, âm thanh mô phỏng, chuyển câu, lưu/khôi phục, nộp, tự luận, lịch sử, hết giờ, đổi UID.');
