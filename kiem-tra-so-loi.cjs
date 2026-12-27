const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
class E {
 constructor(tag){this.tag=tag;this.children=[];this.style={};this.dataset={};this.classList={add(){},remove(){}};}
 append(...a){this.children.push(...a)}
 appendChild(a){this.append(a);return a}
 replaceChildren(...a){this.children=a}
 setAttribute(){}
 querySelector(){return new E('button')}
 querySelectorAll(){return []}
 all(tag){return [this,...this.children.flatMap(c=>c.all?.(tag)||[])].filter(c=>c.tag===tag)}
}
const records=[];
function game(file) {
 const c=vm.createContext({window:{HSKStudy:{record:x=>records.push(JSON.parse(JSON.stringify(x)))},matchMedia:()=>({matches:false})},document:{addEventListener(){},getElementById(){return new E('div')},createElement:t=>new E(t),createTextNode:t=>({textContent:t})},console,E,setTimeout:()=>1,clearTimeout(){}});
 const source=file==='app.js'?read(file).replace(/^import .*$/m,'').split('\ninitFontScale();')[0]:read(file);
 vm.runInContext(source,c);
 return s=>vm.runInContext(s,c);
}
const w={uid:'4-1',progressId:'w4-0002',h:'女',p:'nǚ',m:'nữ',level:4,topicId:'1',topicName:'Bài 1'};
let run=game('game-pinyin.js');
run(`updatePinyinHud=()=>{}; pinyinGame={words:[${JSON.stringify(w)}],index:0,input:{value:'nu3'},feedback:new E('div'),wrongByUid:new Map(),score:0,toneCorrectCount:0,host:new E('div'),hintText:{},nextButton:{}};checkPinyinAnswer();checkPinyinAnswer()`);
assert.equal(records.length,1);assert.equal(records[0].correct,false);assert.equal(records[0].wordId,w.progressId);
run=game('game-dich-cau.js');
run("updateSentenceHud=()=>{}; sentenceGame={sentences:[{zh:'今天我去学校',py:'jīntiān wǒ qù xuéxiào',vi:'Hôm nay tôi đi học'}],index:0,mode:'vi-zh',level:4,input:{value:'我今天去学校'},feedback:new E('div'),hintText:{},correctCount:0,toneWarnCount:0,wrongItems:[]};checkSentenceAnswer()");
assert.equal(records.at(-1).correct,true);assert.equal(records.at(-1).answerType,'sentence-hanzi');
run=game('game-nghia.js');
run(`updateHud=()=>{};currentGame={type:'classic',mode:'han-to-meaning',level:4,questions:[{word:${JSON.stringify(w)},options:[${JSON.stringify(w)},{uid:'x',m:'nam',h:'男'}]}],questionIndex:0,optionButtons:new Map(),wrongByUid:new Map(),attempts:0};answerQuestion('x');answerQuestion('x')`);
assert.equal(records.at(-1).actual,'nam');assert.equal(records.at(-1).correct,false);assert.equal(records.length,3);
run=game('game-xep.js');
run(`renderSortBoard=()=>{};sortGame={rounds:[{words:[${JSON.stringify(w)}],groups:[{id:'1',name:'Bài 1'},{id:'2',name:'Bài 2'}]}],roundIndex:0,assigned:new Map(),wrongByUid:new Map(),config:{level:4},host:new E('div')};placeSortWord('4-1','2')`);
assert.equal(records.at(-1).kind,'Phân loại từ');assert.equal(records.at(-1).correct,false);
run=game('game-nguphap.js');
run("renderGrammarStage=()=>{};grammarState={level:4,typedValue:'错误',doneCount:0,correctCount:0};submitTranslateInput({debai:'Tôi đi học',dapanMau:'我去上学',chapNhan:['我去学校']})");
assert.equal(records.at(-1).kind,'Dịch tự điền');assert.equal(records.at(-1).correct,false);
run=game('app.js');
run("globalThis.root=new E('div');renderPracticeQuiz([{cauhoi:'选答案',dapan:['甲','乙','丙','丁'],dung:0,giaithich:'解释'}],'4-1-p1-nghe-1',root,1,'一段课文');root.all('input')[1].onchange();root.all('input')[0].onchange()");
assert.equal(records.at(-1).kind,'Nghe hiểu');assert.equal(records.at(-1).context,'一段课文');assert.equal(records.at(-1).correct,false);assert.equal(records.length,6);
run(`updateEntMatchHud=()=>{};state.ent.match={selectedLeft:{word:${JSON.stringify(w)},button:new E('button')},selectedRight:{word:{uid:'x',m:'nam'},button:new E('button')},roundWords:[${JSON.stringify(w)},{uid:'x',m:'nam'}],wrongByUid:{},wrongCount:0};resolveMatchSelection()`);
assert.equal(records.at(-1).kind,'Ghép từ');assert.equal(records.at(-1).correct,false);
assert.equal(records.length,7);
console.log('PASS: các trò Pinyin, dịch câu, chọn nghĩa, phân loại, dịch ngữ pháp, luyện tập và ghép từ ghi lỗi/đáp án đúng; câu đã chấm không đếm lặp.');
