const fs=require('fs'),assert=require('node:assert/strict'),vm=require('vm');
class E {
 constructor(tag){this.tag=tag;this.children=[];this.style={};this.txt=''}
 set textContent(t){this.txt=String(t??'');this.children=[]}
 get textContent(){return this.txt+this.children.map(x=>x.textContent).join('')}
 append(...a){a.forEach(x=>{x.parent=this;this.children.push(x)})}
 appendChild(a){this.append(a);return a}
 replaceChildren(...a){this.children=[];this.txt='';this.append(...a)}
 remove(){this.parent?.children.splice(this.parent.children.indexOf(this),1)}
 setAttribute(k,v){this[k]=v}
 all(k){return [this,...this.children.flatMap(x=>x.all(k))].filter(x=>!k||x.className?.split(' ').includes(k)||x.tag===k||x.id===k)}
}
const els={},spoken=[],document={getElementById:id=>els[id]??=new E('div'),createElement:t=>new E(t),createTextNode:t=>Object.assign(new E('text'),{txt:t})};
const speechSynthesis={paused:false,cancelled:0,cancel(){this.cancelled++;this.paused=false},pause(){this.paused=true},resume(){this.paused=false},getVoices(){return [{lang:'zh-CN'}]},speak(u){spoken.push(u)}};
const Utterance=class{constructor(s){this.text=s}};
const ctx=vm.createContext({document,speechSynthesis,window:{speechSynthesis,SpeechSynthesisUtterance:Utterance},SpeechSynthesisUtterance:Utterance});
const run=s=>vm.runInContext(s,ctx);
const read=f=>fs.readFileSync(require('node:path').join(__dirname,f),'utf8');
// Nạp đúng manifest sản xuất, không phụ thuộc việc các script còn được tải lúc mở trang.
run(read('content-loader.js'));
const files=new Set(['hsk4.js']);
for(let lesson=1;lesson<=20;lesson++){
  for(const tab of ['reading','practice','grammar'])ctx.window.HSKContent.filesFor(4,lesson,tab).forEach(f=>files.add(f));
}
files.forEach(f=>run(read(f)));
assert.equal(Object.keys(ctx.window.HSK4_PRACTICE_SUPPLEMENTS||{}).length,20);
run(read('app.js').replace(/^import .*$/m,'').split('\ninitFontScale();')[0]);
const p=els['lesson-practice-content']??(els['lesson-practice-content']=new E('div')),r=els['lesson-reading-content']??(els['lesson-reading-content']=new E('div'));
const done=Object.keys(ctx.window.HSK4_PRACTICE_SUPPLEMENTS||{}).map(Number);done.push(11);
for(const i of new Set(done)){
 if(i===9||i===10){
 const expected=i===9?40:41;
 assert(run('getTopicsForLevel(4)').some(x=>x.id===String(i)&&x.volume==="4A"&&x.count===expected));
 const ext=run('HSK4A_PHAN12')[i];
 for (const part of [1,2]) assert(ext.baidoc['phan'+part].every(x=>x.zhBlock&&x.pyBlock)&&ext.baidoc['phan'+part].length===2);
 const texts=run('HSK4A_READINGS')[i].texts;
 assert(texts.length===4&&texts.every(x=>x.zhBlock&&x.pyBlock&&!x.zhBlock.includes("OCR")));
 const points=run('HSK4A_GRAMMAR')[i].points;
 assert(points.length===4&&points.every(x=>x.structure&&x.explanation&&x.examples.length));
}
 const pcount=ctx.window.HSK4_PRACTICE_SUPPLEMENTS?.[i]||{};
 for(let part=1;part<=3;part++){
 const d=run(`getHsk4ExpandedPractice(${i},${part})`) || (i===11&&part===1?run('HSK4B_BAI11_PHAN1'):null);
 if(!d)continue;
 run(`state.hsk4Parts.practicePart=${part};state.hsk4Parts.readingPart=${part};state.practice.lessonKey="";renderLessonReading(4,${i});renderLessonPractice(4,${i})`);
 const names=new Set(),prompts=new Set();
 function check(root,qs,expected){
 const cards=root.all('grammar-point-card');assert.equal(cards.length,expected);
 cards.forEach((c,j)=>{
 const q=qs[j];prompts.add(JSON.stringify([q.cauhoi,q.dapan]));const opts=c.all('input');assert.equal(opts.length,4);assert(!names.has(opts[0].name));names.add(opts[0].name);
 assert.equal(new Set(q.dapan).size,4);assert([0,1,2,3].includes(q.dung));assert(q.giaithich&&c.textContent.includes(q.cauhoi));
 for(const k of [0,1,2,3,q.dung]){
 opts[k].onchange();const fb=c.children.at(-1);
 assert(!fb.hidden&&fb.textContent.startsWith(k===q.dung?'Chính xác':'Chưa chính xác')&&fb.textContent.includes(q.giaithich));}
 });
 }
 function checkGrouped(root,groups,expected){
 const cards=root.all('reading-card').filter(c=>c.all('grammar-point-card').length);
 assert.equal(cards.length,groups.length);assert.equal(groups.reduce((n,g)=>n+g.cauhoi.length,0),expected);
 cards.forEach((c,j)=>{const q=groups[j].cauhoi;assert(c.textContent.includes(q[0].cauhoi));check(c,q,q.length);assert(c.all('sub').some(x=>x.textContent.includes(`Đúng ${q.length}/${q.length}`)));});
 }
 checkGrouped(p,d.nghe.passages,30);
 const controls=p.all('reading-card')[0].all('reading-listen-btn');
 assert.equal(controls.length,3);controls[0].onclick();assert.equal(spoken.at(-1).lang,'zh-CN');assert.equal(spoken.at(-1).text,d.nghe.passages[0].doan);assert(!controls[1].disabled);
 controls[1].onclick();assert(speechSynthesis.paused);assert.equal(controls[1].textContent,'Tiếp tục');controls[1].onclick();assert(!speechSynthesis.paused);
 controls[2].onclick();assert(controls[1].disabled&&controls[2].disabled&&!speechSynthesis.paused);
 p.all('practice-tab-nguphap')[0].onclick();check(p,d.nguphap,20);
 p.all('practice-tab-dochieu')[0].onclick();checkGrouped(p,d.dochieu.passages,20);
 checkGrouped(r,d.dochieu.passages,20);
 assert.equal(prompts.size,70,`Bài ${i} phần ${part}`);
 assert.equal(names.size,90);
 console.log('PASS',i,part,'30/20/20 · 90 chỗ chấm · playback pause/resume/stop');
 }
}
// Verify untouched legacy lesson still renders, part3 legacy validation remains operative.
const untouched=[2,3,4,5,6,7,8,12,13,14,15,16,17,18].find(i=>!done.includes(i));
if(untouched)run(`state.hsk4Parts.practicePart=3;state.practice.lessonKey="";renderLessonPractice(4,${untouched})`);
console.log('All verified');
