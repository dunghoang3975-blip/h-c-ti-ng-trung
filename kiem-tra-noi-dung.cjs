// GĐ14 — Kiểm tra phạm vi sửa nội dung và tương thích câu hỏi/tiến độ cũ.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const ledger=JSON.parse(read('kiem-dinh-giai-doan14.json'));
const counts={cue:0,explanation:0,translation:0,syllables:0};
for(const [file,audit] of Object.entries(ledger.files)){
 const current=read(file);
 assert.equal(sha(current),audit.afterSha256,file+': nội dung đã duyệt thay đổi');
 // Offset tính theo code point, không phải UTF-16; khôi phục ngược để kiểm tra từng byte ngoài phạm vi chỉnh sửa.
 let chars=Array.from(current);
 for(const e of [...audit.edits].reverse()){
  const length=Array.from(e.after).length;
  assert.equal(chars.slice(e.offset,e.offset+length).join(''),e.after,file+': sai vùng sửa');
  chars.splice(e.offset,length,...Array.from(e.before));
  if(e.type!=='pinyin')counts[e.type]++;
  if(e.type==='cue'){
   // Nội dung cauhoi gốc, chỉ thêm trường yêu cầu riêng, không thay mã câu hỏi.
   assert(e.after.startsWith(e.before+', "cue": '));
  }
 }
 assert.equal(sha(chars.join('')),audit.beforeSha256,file+': thay đổi ngoài phạm vi được duyệt');
 counts.syllables+=Object.values(audit.terms).reduce((n,x)=>n+x,0);
}
for(const [k,n] of Object.entries(counts))assert.equal(n,ledger.counts[k]);
assert.equal(ledger.counts.cue,69);
assert.equal(ledger.counts.syllables,260);
console.log('PASS: phạm vi 15 file nội dung, 260 âm tiết, 69 yêu cầu, 2 giải thích, 1 nghĩa; khôi phục ngược khớp byte gốc.');
// Mô phỏng DOM, bảo đảm cue hiển thị cả trước khi trả lời, câu đã làm không bị chấm lại hoặc đổi chỉ số.
class E{
 constructor(tag){this.tag=tag;this.children=[];this.style={};this.classList={add(){},remove(){}}}
 append(...items){this.children.push(...items)}
 appendChild(item){this.append(item);return item}
 replaceChildren(...items){this.children=items}
 setAttribute(){}
 all(tag){return [this,...this.children.flatMap(c=>c.all?.(tag)||[])].filter(c=>c.tag===tag)}
}
const records=[];
const document={createElement:t=>new E(t),createTextNode:t=>({textContent:t}),getElementById:()=>new E('div'),addEventListener(){}};
const ctx=vm.createContext({window:{HSKStudy:{record:x=>records.push(x)},matchMedia:()=>({matches:false})},document,console,E,setTimeout,clearTimeout});
const run=s=>vm.runInContext(s,ctx);
run(read('app.js').replace(/^import .*$/m,'').split('\ninitFontScale();')[0]);
run(`globalThis.root=new E('div');state.practice.answers['3-18-nguphap']=[0,null];globalThis.questions=[
 {cauhoi:'______的电话',dapan:['刚才','刚刚','以前','后来'],dung:0,giaithich:'刚刚的电话 cũng gặp trong giao tiếp.',cue:'Dùng danh từ thời gian 刚才.'},
 {cauhoi:'没有歧义',dapan:['甲','乙','丙','丁'],dung:2,giaithich:'解释'}
 ];renderPracticeQuiz(questions,'3-18-nguphap',root,18)`);
assert(run("root.all('p').some(x=>x.textContent==='Yêu cầu: Dùng danh từ thời gian 刚才.')"));
assert.equal(run("JSON.stringify(state.practice.answers['3-18-nguphap'])"),'[0,null]');
assert(run("root.all('input')[0].checked"));
assert.equal(records.length,0);
run("root.all('input')[6].onchange()");
assert.equal(records.length,1);
assert.equal(records[0].prompt,'没有歧义');
assert.equal(records[0].expected,'丙');
assert.equal(run("JSON.stringify(state.practice.answers['3-18-nguphap'])"),'[0,2]');
console.log('PASS: hiển thị yêu cầu, giữ mảng đáp án cũ, không ghi lại lần đã trả lời; đề không có cue vẫn hoạt động.');
