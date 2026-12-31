// Giai đoạn 8: kiểm tra dữ liệu đang được nạp (không ghi vào dữ liệu học hoặc Firebase).
// node kiem-tra-chat-luong.cjs
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const assert = require('node:assert/strict');
const read = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const runFile = (ctx, f) => vm.runInContext(read(f.split('?')[0]), ctx, { filename: f });
const eager = [...read('index.html').matchAll(/<script[^>]*src="([^"]+)"/g)].map(m => decodeURI(m[1].split('?')[0]));
const dataFiles = eager.filter(f => /^(hsk[1-4]\.js|hsk4-luyentap-bo-sung-bai(?:19|20)\.js|luyentap-hsk3-|chuyen-de\.js|content-loader\.js)/.test(f));
const appCode = read('app.js').replace(/^import .*$/m, '').split('\ninitFontScale();')[0];
function makeContext(document = { getElementById(){ return {}; } }) {
  const ctx = vm.createContext({ window: {document}, document, console, setTimeout, clearTimeout });
  for (const file of dataFiles) runFile(ctx, file);
  return ctx;
}
const normalize = s => String(s ?? '').normalize('NFKC').trim().replace(/\s+/gu, ' ');
const hasText = s => typeof s === 'string' && !!s.trim();
const warnings=[], errors=[];
function warn(location, message) { warnings.push({location,message}); }
function invalid(location, message) { errors.push({location,message}); }
const choiceText=s=>normalize(s).replace(/^[A-D][.．、)）]\s*/u,'');
const tally = { vocab: {}, hsk3: {}, hsk4: {listening:0,grammar:0,reading:0} };
const ctx=makeContext();
const manifest=ctx.window.HSKContent;
const files=new Set(dataFiles);
for(let l=1;l<=20;l++)for(const type of ['grammar','reading','practice'])
  manifest.filesFor(4,l,type).forEach(f=>files.add(f));
for(const file of [...files].filter(f=>!dataFiles.includes(f)))runFile(ctx,file);
vm.runInContext(appCode,ctx);
const run = s => vm.runInContext(s,ctx);
const words=run('ALL_WORDS');
assert.equal(words.length,2588);
const ids=new Set(), vocabularyGroups=new Map();
for(const w of words) {
  const ref = w.progressId;
  assert(!ids.has(ref), 'Trùng ID: '+ref); ids.add(ref);
  for(const field of ['h','p','m','topicName']) {
    if(!hasText(w[field]))invalid(ref,'Trường trống: '+field);
  }
  if(!/\p{Script=Han}/u.test(w.h))invalid(ref,'Chữ Hán không nhận diện được');
  if(/\p{Script=Han}/u.test(w.p))invalid(ref,'Pinyin chứa chữ Hán');
  const key=JSON.stringify([w.level,normalize(w.h),normalize(w.p).toLowerCase()]);
  const group=vocabularyGroups.get(key)||[];group.push(w);vocabularyGroups.set(key,group);
  tally.vocab[w.level]=(tally.vocab[w.level]||0)+1;
}
for(const group of vocabularyGroups.values())if(group.length>1){
  warn(group.map(w=>w.progressId).join(', '),'Trùng chữ Hán/Pinyin trong cùng cấp: '+group[0].h+' ('+group[0].p+'); có thể khác nghĩa hoặc thuộc bài khác.');
}
function quiz(q,location,context='') {
  const {cauhoi, dapan, dung, giaithich}=q;
  if(!hasText(cauhoi))invalid(location,'Thiếu câu hỏi');
  if(!Array.isArray(dapan)||dapan.length!==4||dapan.some(x=>!hasText(x)))invalid(location,'Phương án không đủ 4 mục có nội dung');
  else if(new Set(dapan.map(choiceText)).size!==4)invalid(location,'Phương án trùng nhau sau chuẩn hóa');
  if(!Number.isInteger(dung)||dung<0||dung>=dapan?.length)invalid(location,'Chỉ số đáp án ngoài phạm vi');
  if(!hasText(giaithich))invalid(location,'Thiếu giải thích');
  return JSON.stringify([normalize(context),normalize(cauhoi),Array.isArray(dapan)?dapan.map(choiceText).sort():[]]);
}
function questions(list,location,passage='',seen=new Map()) {
  if(!Array.isArray(list)){ invalid(location,'Thiếu danh sách câu hỏi'); return 0; }
  list.forEach((q,i)=>{
    const label=location+' câu '+(i+1), key=quiz(q,label,passage);
    const answer=choiceText(q.dapan?.[q.dung]), old=seen.get(key);
    if(old&&answer!==old.answer)invalid(label,'Cùng câu hỏi/bối cảnh/phương án với '+old.label+' nhưng khác đáp án');
    else if(old)warn(label,'Câu trùng với '+old.label);
    if(!old)seen.set(key,{answer,label});
  });
  return list.length;
}
function passages(groups,location,seen) {
  if(!Array.isArray(groups)){invalid(location,'Thiếu đoạn văn');return 0;}
  let count=0;groups.forEach((g,i)=>{
    const label=location+' đoạn '+(i+1);
    if(!hasText(g.doan))invalid(label,'Thiếu đoạn Hán');
    if(!hasText(g.pinyin))invalid(label,'Thiếu Pinyin');
    count+=questions(g.cauhoi,label,g.doan,seen);
  });return count;
}
const hsk3=run('getHsk3PracticeLessons()');
assert.deepEqual(Array.from(hsk3,x=>x.bai),Array.from({length:18},(_,i)=>i+1));
let grammarSeen=new Map();
for(const l of hsk3) {
  const prefix='HSK3 B'+l.bai, seen=new Map();
  let listening=0, sentences=0;
  if(Array.isArray(l.nghe)){
    sentences=l.nghe.length;
    l.nghe.forEach((s,i)=>{for(const k of ['text','pinyin','nghia'])if(!hasText(s[k]))invalid(prefix+' nghe mẫu '+(i+1),'Thiếu '+k);});
  } else listening=passages([l.nghe],prefix+' nghe',seen);
  tally.hsk3[l.bai]={ listening, sentences, grammar:questions(l.nguphap,prefix+' ngữ pháp','',grammarSeen), reading:passages([l.dochieu],prefix+' đọc',seen) };
}
grammarSeen=new Map();
for(let l=1;l<=20;l++)for(let p=1;p<=3;p++){
  const d=run(`getHsk4ExpandedPractice(${l},${p})`)||(l===11&&p===1?run('HSK4B_BAI11_PHAN1'):null);
  assert(d,'Thiếu phần '+l+'/'+p);
  const loc='HSK4 B'+l+' P'+p;
  const seen=new Map();
  const n=passages(d.nghe.passages||[d.nghe],loc+' nghe',seen);
  const g=questions(d.nguphap,loc+' ngữ pháp','',grammarSeen);
  const r=passages(d.dochieu.passages||[d.dochieu],loc+' đọc',seen);
  assert.deepEqual([n,g,r],[30,20,20],loc);
  tally.hsk4.listening+=n;tally.hsk4.grammar+=g;tally.hsk4.reading+=r;
}
// Rà soát đích danh ba chữ đa âm đã xác nhận bằng ví dụ thủ công.
// Chuỗi doan/Pinyin nằm cạnh nhau trong các file bổ sung; đây chỉ là dấu hiệu cần duyệt,
// không phải trình chấm ngôn ngữ và KHÔNG tự thay dữ liệu.
// GĐ14: các lỗi cụ thể từng phát hiện đã được sửa; không cho tái xuất hiện.
const polyphones=[['重新','zhòng xīn','chóng xīn'],['调整','diào zhěng','tiáo zhěng'],['音乐','yīn lè','yīn yuè']];
for(const file of [...files].filter(f=>/^hsk4-luyentap-bo-sung-bai\d+\.js$/.test(f)).sort()){
  const lines=read(file).split('\n');
  for(let i=0;i<lines.length-1;i++){
    if(!lines[i].includes('"doan"')||!lines[i+1].includes('"pinyin"'))continue;
    for(const [han,bad,good] of polyphones)
      if(lines[i].includes(han)&&lines[i+1].includes(bad))
        invalid(file+':'+(i+2),han+' có Pinyin '+bad+'; cần duyệt cách đọc '+good);
  }
}
console.log('Dữ liệu từ vựng:',JSON.stringify(tally.vocab));
console.log('HSK3:',JSON.stringify(tally.hsk3));
console.log('HSK4:',JSON.stringify(tally.hsk4));
console.log('Lỗi cấu trúc:',errors.length);
for(const e of errors)console.error('- '+e.location+': '+e.message);
assert.equal(errors.length,0,'Dữ liệu có lỗi cấu trúc hoặc đáp án xung đột');
console.log('Cảnh báo rà soát:',warnings.length);
for(const w of warnings)console.log('- '+w.location+': '+w.message);
console.log('Lưu ý: kiểm tra trường, cấu trúc và trùng lặp không chứng minh đáp án, bản dịch hoặc Pinyin đúng về ngôn ngữ.');

// Mô phỏng thứ tự tải mạng đảo ngược trên ngữ cảnh mới, không dựa vào bài đã mở.
// Nếu bổ sung bị yêu cầu trước phần phụ thuộc thì việc đánh giá script sẽ thất bại.
const tick=()=>new Promise(resolve=>setImmediate(resolve));
async function coldStart(lesson,kind,failFirst=false){
  const pending=[],requests=[];
  const document={getElementById(){return {};},createElement(){return {remove(){}};},
    head:{appendChild(script){const f=decodeURI(script.src);pending.push({script,f});requests.push(f);}}};
  const c=makeContext(document), loader=c.window.HSKContent;
  const supplement='hsk4-luyentap-bo-sung-bai'+String(lesson).padStart(2,'0')+'.js';
  const dependencies=lesson===9?['hsk4a-phan12.js']:['hsk4a-phan12.js','bai-doc-hsk4a.js','ngu-phap-hsk4a.js'];
  async function release({rejectFile}={}){
    for(let i=0;i<20;i++){
      await tick();
      if(!pending.length)return;
      const {script,f}=pending.pop(); // đảo ngược thứ tự yêu cầu
      if(f===rejectFile)script.onerror();
      else{runFile(c,f);script.onload();}
    }
    throw new Error('Không kết thúc tải');
  }
  let promise=loader.ensure(4,lesson,kind);
  const handled=promise.catch(e=>e);
  await tick();
  assert(!requests.includes(supplement),'File bổ sung được tải quá sớm');
  assert(dependencies.every(f=>requests.includes(f)),'Thiếu dependency khi vào thẳng bài');
  if(failFirst){
    await release({rejectFile:dependencies[0]});
    assert((await handled) instanceof Error || (await handled)?.message?.includes('Không tải được'));
    assert(!requests.includes(supplement),'Không tải bổ sung khi dependency lỗi');
    promise=loader.ensure(4,lesson,kind);
  }
  // Hai tab cùng yêu cầu phải dùng chung script.
  const second=loader.ensure(4,lesson,kind);
  await release();
  await Promise.all([promise,second]);
  assert(loader.ready(4,lesson,kind));
  assert.equal(requests.filter(f=>f===supplement).length,1);
  assert(c.window.HSK4_PRACTICE_SUPPLEMENTS[lesson]);
  assert(vm.runInContext(`HSK4A_PHAN12[${lesson}].baidoc.phan1.length===2`,c));
  if(lesson===10){
    assert(vm.runInContext('HSK4A_READINGS[10].texts.length===4',c));
    assert(vm.runInContext('HSK4A_GRAMMAR[10].points[1].structure.includes("有的是")',c));
  }
  console.log('PASS cold start: bài '+lesson+' '+kind+(failFirst?' (lỗi dependency và thử lại)':''));
}
(async()=>{
  for(const kind of ['reading','practice'])await coldStart(9,kind);
  for(const kind of ['grammar','reading','practice'])await coldStart(10,kind);
  await coldStart(10,'practice',true);
})().catch(e=>{ console.error(e);process.exitCode=1;});
