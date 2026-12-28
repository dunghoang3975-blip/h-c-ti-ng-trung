const assert=require('node:assert/strict');
const fs=require('node:fs');
const data=require('./hsk-mock-data.js');
const {evaluate,createStore,remaining,hanCount}=require('./hsk-mock.js');
const extra=require('./hsk4-mock-bank.js');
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
// Verify legacy question file byte-for-byte against phase 7 published Git blob.
const legacy=fs.readFileSync(__dirname+'/hsk-mock-data.js');
assert.equal(require('node:crypto').createHash('sha1').update('blob '+legacy.length+'\0').update(legacy).digest('hex'),'ccc65ef08970388ae38e5f14c04b9d02a18e9d9b');
const signatures=new Set(),topics=new Set();
const old4=data.build(4);
for(const q of old4.items)signatures.add([q.section,q.audio,q.context,q.prompt,q.word].join('|'));
for(let n=2;n<=10;n++){
  const ex=extra.build(n),no=String(n).padStart(2,'0');
  assert.equal(ex.id,'hsk4-mock-'+no+'-v1');assert.deepEqual(extra.byId(ex.id),ex);
  assert.equal(ex.level,4);assert.equal(ex.minutes,80);assert.equal(ex.items.length,70);assert.equal(ex.sampleUrl,extra.sampleUrl);
  assert.match(ex.source,/Tự biên soạn/);assert.match(ex.source,new RegExp(no));assert(!topics.has(ex.theme));topics.add(ex.theme);
  const expectedGroups={listening:[14,18],reading:[10,15,7],writing:[5,1]};
  assert.deepEqual(ex.groups,expectedGroups);
  for(const [s,nums] of Object.entries(expectedGroups)){nums.forEach((k,i)=>assert.equal(ex.items.filter(q=>q.section===s&&q.group===i+1).length,k));}
  const correct={},wrong={},wordBanks=new Map(),sentBanks=new Map(),passages=new Map();
  for(const [i,q] of ex.items.entries()){
    assert.equal(q.id,'hsk4-'+no+'-'+(i+1));assert(!ids.has(q.id));ids.add(q.id);count++;
    const sig=[q.section,q.audio,q.context,q.prompt,q.word].join('|');
    assert(!signatures.has(sig),'Duplicate item '+q.id);signatures.add(sig);
    assert(q.prompt.trim());
    if(q.type==='choice'){
      const expectedLength=q.section==='listening'||q.group===2?4:q.group===1?6:i<60?3:4;
      assert.equal(q.options.length,expectedLength,q.id);assert.equal(new Set(q.options).size,expectedLength);assert(q.options.includes(q.answer));assert(q.options.every(s=>s.trim()));
      correct[q.id]=q.answer;wrong[q.id]=q.options.find(s=>s!==q.answer);
      if(q.section==='listening'){assert(q.audio.trim()&&q.listenQuestion);if(q.group===2){assert(q.passageId);const a=passages.get(q.passageId)||[];a.push(q);passages.set(q.passageId,a);}}
      if(q.section==='reading'&&q.group===1){assert(q.prompt.includes('____'));const a=wordBanks.get(q.bankId)||[];a.push(q);wordBanks.set(q.bankId,a);}
      if(q.section==='reading'&&q.group===2)assert(q.context.trim().length>12);
      if(q.section==='reading'&&q.group===3){assert(q.context.includes('['+(i+1)+']'));const a=sentBanks.get(q.bankId)||[];a.push(q);sentBanks.set(q.bankId,a);}
    }else if(q.type==='sentence'){assert(q.illustration&&q.word&&q.model.includes(q.word));correct[q.id]=q.model;}
    else if(q.type==='essay'){assert.equal(q.minHan,80);assert(hanCount(q.model)>=80);correct[q.id]=q.model;}
    else assert.fail('Unsupported question type');
  }
  assert.equal(wordBanks.size,2);assert.equal(sentBanks.size,2);assert.equal(passages.size,9);
  for(const group of [...wordBanks.values(),...sentBanks.values()]){
    assert.equal(new Set(group.map(q=>q.answer)).size,group.length);
    assert(group.every(q=>JSON.stringify(q.options)===JSON.stringify(group[0].options)));
  }
  for(const group of wordBanks.values())assert.equal(group.length,5);
  assert.deepEqual([...sentBanks.values()].map(g=>g.length),[3,4]);
  for(const group of passages.values())assert.equal(group.length,2);
  const full=evaluate(ex,correct);assert.equal(full.correct,64);assert.equal(full.auto,64);assert.equal(full.stats.writing.manual,6);
  assert.equal(evaluate(ex,wrong).correct,0);assert.equal(evaluate(ex,{}).details.filter(d=>d.status==='blank').length,70);
  assert(ex.items.slice(64).every(q=>q.type==='essay'||q.type==='sentence'));
  console.log('PASS HSK4 đề '+no+': 32/32/6, 80 phút, 4 lựa chọn nghe/đọc, 2 nhóm điền từ, 2 nhóm điền câu, 5 câu viết minh họa + bài văn 80 chữ, đáp án, mã riêng.');
}
assert.equal(count,870);assert.equal(old4.items.length+9*70,700);assert.equal(extra.byId(old4.id),null);assert.equal(extra.build(11),null);
assert.equal(hanCount('你好，朋友！abc 123'),4);
assert.equal(remaining({deadline:10001},0),11);assert.equal(remaining({deadline:10000},15000),0);
const items=new Map([['hsk.study.v1:alpha','OLD DATA'],['known','OLD KNOWN']]);
const storage={getItem:k=>items.get(k)||null,setItem:(k,v)=>items.set(k,v)};
const store=createStore(storage);store.use('alpha');store.draft({deadline:123,answers:{a:'答案'}});store.use('beta');assert.equal(store.data.draft,null);
store.draft({deadline:456});store.use('alpha');assert.equal(store.data.draft.deadline,123);
store.finish({id:'a'});assert.equal(store.data.draft,null);assert.equal(store.data.history[0].id,'a');
for(let i=0;i<65;i++)store.record({id:'r'+i});assert.equal(store.data.history.length,60);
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
for(const f of ['hsk-mock-data.js','hsk4-mock-bank.js','hsk-mock.js'])vm.runInContext(fs.readFileSync(__dirname+'/'+f,'utf8'),dom);
const host=new E('div'),find=(text)=>host.walk().find(n=>n.tagName==='button'&&n.textContent===text);
const click=text=>{const b=find(text);assert(b,text);assert(!b.disabled,text);b.onclick();};
const jump=n=>{const b=host.querySelectorAll('[data-mock-number]').find(b=>b.textContent===String(n));assert(b);b.onclick();};
win.HSKMock.open(host,'one');
assert.equal(host.querySelectorAll('a').filter(a=>a.href.includes('hsk3demo-intl')).length,1);
assert.equal(host.walk().filter(n=>n.tagName==='button'&&n.textContent==='Bắt đầu thi').length,10);
const pick=id=>{const b=host.walk().find(n=>n.tagName==='button'&&n.dataset.examId===id);assert(b,id);assert(!b.disabled,id);b.onclick();};
pick('hsk4-mock-01-v1');assert(host.textContent.includes('Câu 1/70'));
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
click('HSK 1 · 1 đề');click('Bắt đầu thi');assert(host.textContent.includes('Câu 1/40'));now+=36*60000;
for(const f of [...callbacks.values()])f();assert(host.textContent.includes('Kết quả đối chiếu'));assert.equal(host.querySelector('.mock-score').textContent,'0/40');
assert.equal(mem.get('known'),'keep-this');
win.HSKMock.reset();win.HSKMock.open(host,'one');assert.equal(host.querySelectorAll('.mock-history-row').length,1);
click('HSK 1 · 1 đề');click('Bắt đầu thi');click('Tạm rời (đồng hồ vẫn chạy)');now+=36*60000;
win.HSKMock.reset();win.HSKMock.open(host,'one');assert(host.textContent.includes('Bài thi đã hết giờ'));click('Tiếp tục bài');assert(host.textContent.includes('Kết quả đối chiếu'));
console.log('PASS VM DOM: nguồn CTI, chọn đề, âm thanh mô phỏng, chuyển câu, lưu/khôi phục, nộp, tự luận, lịch sử, hết giờ, đổi UID.');

// All nine new papers selectable; one draft and history preserve versioned IDs.
click('Về danh sách đề');click('HSK 4 · 10 đề');
pick('hsk4-mock-10-v1');assert(host.textContent.includes('Đề mô phỏng 10'));
assert(!host.textContent.includes(extra.build(10).items[0].prompt),'Listening question is spoken, not shown');
click('🔊 Nghe');assert(speechLog.at(-1).includes(extra.build(10).items[0].prompt));
host.querySelector('.mock-option').onclick();
jump(33);assert.equal(host.querySelectorAll('.mock-option').length,6);host.querySelector('.mock-option').onclick();
jump(58);assert.equal(host.querySelectorAll('.mock-option').length,3);
jump(61);assert.equal(host.querySelectorAll('.mock-option').length,4);
jump(65);assert(host.querySelector('.mock-illustration'));const sentence=host.querySelector('textarea');sentence.value='我想学习怎样表达。';sentence.oninput();
jump(70);const essay2=host.querySelector('textarea');essay2.value='我学习汉语。';essay2.oninput();assert(host.textContent.includes('5/80 chữ Hán'));
win.HSKMock.leave();win.HSKMock.open(host,'one');click('Tiếp tục bài');assert(host.textContent.includes('Đề mô phỏng 10'));assert(host.textContent.includes('4/70 đã làm'));
click('Nộp bài');assert(host.textContent.includes('6 câu tự đối chiếu'));assert(host.textContent.includes('chưa đủ độ dài yêu cầu'));assert.equal(host.querySelectorAll('details').length,70);
click('Về danh sách đề');assert(host.textContent.includes('Đề mô phỏng 01 · HSK 4'));assert(host.textContent.includes('Đề mô phỏng 10 · HSK 4'));
const saved=JSON.parse(mem.get('hsk.mock.v1:one'));assert(saved.history.some(r=>r.examId==='hsk4-mock-01-v1'));assert(saved.history.some(r=>r.examId==='hsk4-mock-10-v1'));
assert.equal(mem.get('known'),'keep-this');
console.log('PASS DOM: 10 đề HSK4, chọn đề 10, giữ đề 01, câu nghe ẩn lời hỏi, nhóm điền từ/điền câu, viết tự đối chiếu, đếm chữ, khôi phục đúng đề, nộp và lưu riêng.')

// Simulate a draft and submitted result written by the v1 published implementation before upgrading.
win.HSKMock.reset();
const oldExamId='hsk4-mock-01-v1',oldAnswerId='hsk4-01-1',oldAnswer=data.build(4).items[0].answer;
const fixture={draft:{id:oldExamId+'-from-v1',examId:oldExamId,level:4,started:now-1000,deadline:now+79*60000,answers:{[oldAnswerId]:oldAnswer},position:4},history:[{id:'prior-result-v1',kind:'mock',examId:oldExamId,level:4,date:now-100000,answers:{[oldAnswerId]:oldAnswer}}]};
mem.set('hsk.mock.v1:legacy',JSON.stringify(fixture));
win.HSKMock.open(host,'legacy');
assert(host.textContent.includes('Bài thi chưa nộp'));assert.equal(host.querySelectorAll('.mock-history-row').length,1);
assert(host.walk().filter(n=>n.dataset.examId).every(b=>b.disabled),'Cannot overwrite legacy draft by starting another paper');
click('Tiếp tục bài');assert(host.textContent.includes('Câu 5/70'));assert(host.textContent.includes('1/70 đã làm'));
win.HSKMock.leave();assert.deepEqual(JSON.parse(mem.get('hsk.mock.v1:legacy')),fixture);
assert.equal(mem.get('known'),'keep-this');
console.log('PASS: mã đề, đáp án, vị trí và lịch sử v1 giữ nguyên khi nâng cấp.');
