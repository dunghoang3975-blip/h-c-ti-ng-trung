// Kiểm thử riêng HSK3: nạp manifest sản xuất, mô phỏng DOM và Web Speech.
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), assert = require('node:assert/strict');
const read = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
class Element {
  constructor(tag) { this.tag=tag; this.children=[]; this.style={}; this.txt=''; }
  set textContent(value) { this.txt=String(value??''); this.children=[]; }
  get textContent() { return this.txt+this.children.map(x=>x.textContent).join(''); }
  append(...nodes) { this.children.push(...nodes); }
  appendChild(node) { this.append(node); return node; }
  replaceChildren(...nodes) { this.textContent=''; this.append(...nodes); }
  setAttribute(k,v) { this[k]=String(v); }
  all(key) { return [this,...this.children.flatMap(c=>c.all(key))].filter(n=>n.tag===key||n.id===key||n.className?.split(' ').includes(key)); }
}
const elements={}, spoken=[], records=[];
const document={
  getElementById:id=>elements[id]??=new Element('div'),
  createElement:t=>new Element(t),
  createTextNode:t=>Object.assign(new Element('text'),{txt:String(t)})
};
const speechSynthesis={cancel(){},getVoices:()=>[{lang:'zh-CN'}],speak:u=>spoken.push(u)};
class Utterance { constructor(t){this.text=t;} }
const context=vm.createContext({document,speechSynthesis,SpeechSynthesisUtterance:Utterance,
  window:{speechSynthesis,SpeechSynthesisUtterance:Utterance,HSKStudy:{record:r=>records.push(r)}}});
const run=s=>vm.runInContext(s,context);
const scripts=[...read('index.html').matchAll(/<script[^>]*src="([^"]+)"/g)].map(m=>decodeURI(m[1].split('?')[0]));
const file='luyentap-hsk3-bai7-9.js';
assert.equal(scripts.filter(f=>f===file).length,1);
assert(scripts.indexOf(file)<scripts.indexOf('app.js'));
scripts.filter(f=>/^hsk[1-4]\.js$|^hsk4-luyentap-bo-sung-bai(?:19|20)\.js$|^luyentap-hsk3-/.test(f)).forEach(f=>run(read(f)));
run(read('app.js').replace(/^import .*$/m,'').split('\ninitFontScale();')[0]);
const data=run('getHsk3PracticeLessons()');
assert.deepEqual(Array.from(data,x=>x.bai),Array.from({length:18},(_,i)=>i+1));
assert.equal(run('HSK3.length'),483);
assert.equal(run('ALL_WORDS.length'),2588);
run('state.known[wordKey(ALL_WORDS[0])]=true;state.known[wordKey(WORDS_BY_LEVEL[3][0])]=true;state.practice.answers["3-6-nguphap"]=[1,0,2]');
const knownBefore=run('JSON.stringify(state.known)'), otherAnswersBefore=run('JSON.stringify(state.practice.answers["3-6-nguphap"])');
const root=document.getElementById('lesson-practice-content');
const allNames=new Set(), allPrompts=new Set();
let count=0;
function checkQuiz(questions,kind,bai) {
  const cards=root.all('grammar-point-card');
  assert.equal(cards.length,questions.length);
  assert(root.all('sub').some(s=>s.textContent.includes('Đã trả lời 0/'+questions.length)));
  const before=records.length;
  cards.forEach((card,i)=>{
    const q=questions[i], inputs=card.all('input'), answer=q.dung;
    assert(q.cauhoi&&q.giaithich&&q.dapan.every(a=>typeof a==='string'&&a.trim()));
    assert.equal(q.dapan.length,4);
    assert.equal(new Set(q.dapan).size,4);
    assert(Number.isInteger(answer)&&answer>=0&&answer<4);
    assert(!allPrompts.has(q.cauhoi),q.cauhoi); allPrompts.add(q.cauhoi);
    assert.equal(inputs.length,4);
    assert(inputs.every((input,j)=>input.type==='radio'&&input.value===String(j)&&input.name===inputs[0].name));
    assert(!allNames.has(inputs[0].name));allNames.add(inputs[0].name);
    assert(card.textContent.includes(q.cauhoi));
    const fb=card.children.at(-1);assert(fb.hidden);
    const wrong=(answer+1)%4;
    inputs[wrong].onchange();
    assert(!fb.hidden&&fb.textContent.startsWith('Chưa chính xác')&&fb.textContent.includes(q.dapan[answer]));
    assert.equal(records.at(-1).correct,false);
    assert.equal(records.at(-1).level,3);
    assert.equal(records.at(-1).kind,kind);
    assert.equal(records.at(-1).expected,q.dapan[answer]);
    assert.equal(records.at(-1).actual,q.dapan[wrong]);
    for(let j=0;j<4;j++){
      inputs[j].onchange();
      assert(fb.textContent.startsWith(j===answer?'Chính xác':'Chưa chính xác')&&fb.textContent.includes(q.giaithich));
    }
    inputs[answer].onchange();
  });
  assert.equal(records.length-before,questions.length,'Sổ lỗi chỉ ghi lần trả lời đầu');
  assert(root.all('sub').some(s=>s.textContent.includes('Đúng '+questions.length+'/'+questions.length)));
  count+=questions.length;
}
for(const bai of [7,8,9]){
  const lesson=data.find(x=>x.bai===bai);
  assert.equal(lesson.tieude,run('HSK3_LESSONS['+bai+'].vi'));
  assert.equal(lesson.sach,'HSK3');
  assert.equal(lesson.nghe.cauhoi.length,10);assert.equal(lesson.nguphap.length,10);assert.equal(lesson.dochieu.cauhoi.length,7);
  for(const p of [lesson.nghe,lesson.dochieu]) {
    assert(p.doan&&p.pinyin&&/\p{Script=Han}/u.test(p.doan)&&! /\p{Script=Han}/u.test(p.pinyin));
    assert.equal(p.doan.split(/[。！？]/).filter(Boolean).length,p.pinyin.split(/[.!?]/).filter(s=>s.trim()).length,'Số câu Hán/Pinyin khớp');
  }
  assert(lesson.nghe.nghia);
  run('renderLessonPractice(3,'+bai+')');
  assert(!root.all('lesson-coming').length);
  assert(root.textContent.includes(lesson.nghe.doan)&&root.textContent.includes(lesson.nghe.pinyin)&&root.textContent.includes(lesson.nghe.nghia));
  root.all('reading-listen-btn')[0].onclick();assert.equal(spoken.at(-1).text,lesson.nghe.doan);assert.equal(spoken.at(-1).lang,'zh-CN');
  checkQuiz(lesson.nghe.cauhoi,'Nghe hiểu',bai);
  root.all('practice-tab-nguphap')[0].onclick();checkQuiz(lesson.nguphap,'Ngữ pháp',bai);
  root.all('practice-tab-dochieu')[0].onclick();
  assert(root.textContent.includes(lesson.dochieu.doan)&&root.textContent.includes(lesson.dochieu.pinyin));
  checkQuiz(lesson.dochieu.cauhoi,'Đọc hiểu',bai);
  // Chuyển tab rồi quay lại: không mất kết quả và không ghi sổ lỗi thêm.
  root.all('practice-tab-nghe')[0].onclick();
  assert(root.all('sub').some(s=>s.textContent.includes('Đúng 10/10')));
  assert(root.all('grammar-point-card').every((c,i)=>c.all('input')[lesson.nghe.cauhoi[i].dung].checked));
  assert.equal(run('JSON.stringify(state.known)'),knownBefore);
  assert.equal(run('JSON.stringify(state.practice.answers["3-6-nguphap"])'),otherAnswersBefore);
  console.log('PASS HSK3 bài '+bai+': 10 nghe / 10 ngữ pháp / 7 đọc hiểu, chấm từng đáp án, TTS, giữ trạng thái');
}
assert.equal(count,81);assert.equal(allNames.size,81);assert.equal(records.length,81);
console.log('PASS: đủ 18 bài HSK3, 81 câu mới, 2.588 từ và tiến độ cũ giữ nguyên trong kiểm thử.');
