// Kiểm thử 3 kỹ năng, API mic/giọng đọc/Hanzi Writer được mô phỏng; không gửi âm thanh thật.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
class E{
 constructor(tag){this.tag=tag;this.children=[];this.style={};this._text='';this.value='';this.hidden=false;this.disabled=false;this.clientWidth=300;}
 set textContent(v){this._text=String(v);this.children=[]}get textContent(){return this._text+this.children.map(c=>c.textContent).join('')}
 append(...n){this.children.push(...n)}replaceChildren(...n){this._text='';this.children=n}
 setAttribute(){}removeAttribute(){}pause(){}load(){}remove(){}
 all(){return [this,...this.children.flatMap(c=>c.all())]}
 querySelectorAll(s){return this.all().filter(c=>s.split(',').map(x=>x.trim()).includes(c.tag))}
 getContext(){return {clearRect(){},beginPath(){},moveTo(){},lineTo(){},stroke(){}}}
 getBoundingClientRect(){return {left:0,top:0,width:320,height:320}}
 setPointerCapture(){}
}
const storage=new Map(),requests=[],revoked=[],timers=new Map();
let serial=0,spoken,recognition,writer,recorder;
class Utterance{constructor(text){this.text=text}}
class Recognition{constructor(){recognition=this}start(){this.onstart?.()}stop(){this.onend?.()}abort(){this.aborted=true}}
class Recorder{constructor(stream){this.stream=stream;this.state='inactive';this.mimeType='audio/webm';recorder=this}start(){this.state='recording'}stop(){this.state='inactive';this.ondataavailable?.({data:new Blob(['test'],{type:this.mimeType})});this.onstop?.()}}
const audio={
 paused:false,speaking:false,getVoices:()=>[{lang:'zh-CN',name:'test',voiceURI:'cn'}],
 addEventListener(){},removeEventListener(){},speak(u){spoken=u;this.speaking=true;u.onstart?.()},
 cancel(){this.speaking=false},pause(){this.paused=true},resume(){this.paused=false}
};
const document={createElement:t=>new E(t),addEventListener(){},head:new E('head')};
const window={document,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},
 speechSynthesis:audio,SpeechSynthesisUtterance:Utterance,SpeechRecognition:Recognition,MediaRecorder:Recorder,
 navigator:{mediaDevices:{getUserMedia:()=>new Promise(resolve=>requests.push(resolve))}},
 URL:{createObjectURL:()=> 'blob:test',revokeObjectURL:u=>revoked.push(u)},
 HanziWriter:{loadCharacterData:async()=>({strokes:['mock']}),create:(board,char)=>{writer={char,cancelQuiz(){},pauseAnimation(){},animateCharacter(){},quiz(callbacks){this.cb=callbacks}};return writer;}}
};
const ctx=vm.createContext({window,document,console,Blob,setTimeout:fn=>{timers.set(++serial,fn);return serial},clearTimeout:id=>timers.delete(id)});
for(const f of ['learning-progress.js','game-ky-nang.js','learning-dashboard.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,f),'utf8'),ctx,{filename:f});
const store=window.HSKStudy,skills=window.HSKSkills;
const words=[
 {h:'女',m:'nữ',p:'nǚ',progressId:'w1',level:1},
 {h:'男',m:'nam',p:'nán',progressId:'w2',level:1},
 {h:'你',m:'bạn',p:'nǐ',progressId:'w3',level:1},
 {h:'妳',m:'em',p:'nǐ',progressId:'w4',level:1},
 {h:'我',m:'tôi',p:'wǒ',progressId:'w5',level:1}
];
const host=new E('div');
const button=label=>{const b=host.all().find(e=>e.tag==='button'&&e.textContent===label);assert(b,label);return b;};
const click=label=>button(label).onclick();
const start=(mode,source=[words[0]])=>skills.start({mode,words:source,allWords:words,summary:'HSK 1',host,onBack(){},store});
const snapshot=()=>store.snapshot(),daily=()=>snapshot().daily[store.dayKey(Date.now())];
const flush=()=>new Promise(resolve=>setImmediate(resolve));
(async()=>{
  store.useAccount('A');store.enterLocalMode({'legacy':true});store.patchKnown({'id:w1':true});
  const oldKnown=snapshot().known;
  assert.equal(skills.gradeHanzi(' 女。 ','女'),true);assert.equal(skills.gradeHanzi('nǚ','女'),false);
  assert.equal(skills.gradeHanzi('男','女'),false);assert.equal(skills.gradeHanzi('','女'),false);
  const opts=Array.from(skills.makeChoices(words[2],words,()=>0.5));assert(opts.includes('bạn'));assert(!opts.includes('em'));assert.equal(new Set(opts).size,opts.length);
  assert.equal(skills.getPracticeWords([...words,words[0]],10).length,words.length);
  start('listening');let input=host.all().find(e=>e.tag==='input');input.value='男';
  click('Chấm đáp án');assert(host.textContent.includes('Hãy phát'));assert(!daily()?.attempts);
  click('▶ Nghe mẫu');assert.equal(spoken.text,'女');click('Tạm dừng / Tiếp tục');assert(audio.paused);click('Tạm dừng / Tiếp tục');assert(!audio.paused);
  const grade=button('Chấm đáp án');grade.onclick();grade.onclick();assert.equal(daily().attempts,1);
  const mistake=Object.values(snapshot().mistakes)[0];assert.equal(mistake.context,'女');assert.equal(mistake.answerType,'listening-hanzi');
  assert.equal(window.HSKDashboard.gradeRetry(' 女。',mistake),true);
  assert.equal(window.HSKDashboard.gradeRetry('nv3',mistake),false);
  click('Từ tiếp theo');assert(host.textContent.includes('Hoàn thành'));
  start('listening');const select=host.all().find(e=>e.tag==='select');select.value='meaning';select.onchange();
  click('▶ Nghe mẫu');click('nữ');assert.equal(daily().correct,1);assert.equal(daily().attempts,2);
  const w={...words[0],h:'男女',progressId:'multi',m:'nam nữ'};
  start('writing',[w]);await flush();
  assert.equal(writer.char,'男');writer.cb.onMistake({totalMistakes:1});assert(host.textContent.includes('Sai nét'));
  const first=writer.cb;first.onComplete({totalMistakes:1});first.onComplete({totalMistakes:1});assert.equal(daily().writingChars,1);assert.equal(daily().writingMistakes,1);
  click('Chữ tiếp theo');await flush();assert.equal(writer.char,'女');writer.cb.onComplete({totalMistakes:0});assert.equal(daily().writingChecked,2);
  click('Từ tiếp theo');assert(host.textContent.includes('Hoàn thành'));
  // Fallback tự luyện không cộng lượt được kiểm tra nét.
  start('writing');await flush();click('Tập viết tự do');
  const canvas=host.all().find(e=>e.tag==='canvas');assert(canvas);
  assert(button('Đã tự đối chiếu').disabled);canvas.onpointerdown({pointerId:1,clientX:30,clientY:40});canvas.onpointerup({pointerId:1});
  click('Đã tự đối chiếu');assert.equal(daily().writingChars,3);assert.equal(daily().writingChecked,2);
  // Khi dữ liệu nét không tải được, vẫn có canvas và không tính điểm giả.
  const previousLoader=window.HanziWriter.loadCharacterData;window.HanziWriter.loadCharacterData=async()=>{throw Error('missing')};
  start('writing');await flush();assert(host.all().some(e=>e.tag==='canvas'));window.HanziWriter.loadCharacterData=previousLoader;
  start('speaking');assert(!recognition);click('Nhận dạng lời nói');assert(recognition);
  recognition.onresult({resultIndex:0,results:[Object.assign([{transcript:'女。'}],{isFinal:true})]});
  recognition.onresult({resultIndex:0,results:[Object.assign([{transcript:'男'}],{isFinal:true})]});
  assert.equal(daily().speakingAttempts,1);assert.equal(daily().speakingMatches,1);recognition.onend();
  click('Nhận dạng lời nói');const stale=recognition.onresult;skills.suspend();assert(recognition.aborted);stale({results:[[{transcript:'女'}]]});assert.equal(daily().speakingAttempts,1);
  const track={stopped:false,stop(){this.stopped=true}};
  const pending=click('Thu âm để nghe lại');assert.equal(requests.length,1);requests.shift()({getTracks:()=>[track]});await pending;
  click('Dừng micrô');assert(track.stopped);assert(host.textContent.includes('Đã thu âm'));
  skills.stop();assert(revoked.includes('blob:test'));
  start('speaking');const pending2=click('Thu âm để nghe lại');const staleTrack={stopped:false,stop(){this.stopped=true}};
  skills.stop();requests.shift()({getTracks:()=>[staleTrack]});await pending2;assert(staleTrack.stopped);
  // Mic recording actively running is discarded on leave; no callback persists cross-account.
  start('speaking');const pending3=click('Thu âm để nghe lại');const third={stopped:false,stop(){this.stopped=true}};
  requests.shift()({getTracks:()=>[third]});await pending3;skills.stop();assert(third.stopped);assert.equal(recorder.state,'inactive');
  const sentence={zh:"今天我去学校。",py:"jīntiān wǒ qù xuéxiào",vi:"Hôm nay tôi đi học"};
  assert.equal(skills.sentencePractice([sentence,sentence,{zh:"123",py:"abc"}]).length,1);
  skills.start({mode:"speaking",words:[words[0]],allWords:words,sentences:[sentence],host,store});
  const contentChoice=host.all().find(e=>e.tag==="select");contentChoice.value="sentences";contentChoice.onchange();
  assert(host.textContent.includes("今天我去学校。"));assert(button("Câu tiếp theo"));skills.stop();
  assert.deepEqual(JSON.parse(JSON.stringify(snapshot().known)),JSON.parse(JSON.stringify(oldKnown)));
  assert.equal(daily().attempts,2);assert.equal(daily().correct,1);
  store.useAccount('B');assert.equal(Object.keys(snapshot().known).length,0);assert.equal(Object.keys(snapshot().daily).length,0);
  window.SpeechRecognition=undefined;window.MediaRecorder=undefined;start('speaking');assert(button('Nhận dạng lời nói').disabled);assert(button('Thu âm để nghe lại').disabled);skills.suspend();assert(button('Nhận dạng lời nói').disabled);skills.stop();
  console.log('PASS: nghe nhập Hán/chọn nghĩa, chấm chống trùng, sổ lỗi, giọng và pause/stop, viết nhiều chữ, fallback không chấm giả, ASR, thu âm và giải phóng mic khi rời bài/đổi tab, tách UID và không sửa known.');
})().catch(e=>{console.error(e);process.exitCode=1});
