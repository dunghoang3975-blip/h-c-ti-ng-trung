// Kiểm thử sản xuất: manifest tải lười, điều hướng nhanh, phân trang, dữ liệu gốc và hoạt ảnh.
// Chạy bằng Node, mô phỏng DOM/script/RAF (không cần đăng nhập Firebase hoặc Chromium).
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const tick=()=>new Promise(resolve=>setImmediate(resolve));
class E {
  constructor(tag='div',id=''){
    this.tag=tag;this.id=id;this.children=[];this.style={};this.value='';this.hidden=false;this.disabled=false;this.dataset={};this.attrs={};this._text='';
    this.classes=new Set();
    this.classList={contains:c=>this.classes.has(c),add:c=>this.classes.add(c),remove:c=>this.classes.delete(c),toggle:(c,on)=>on?this.classes.add(c):this.classes.delete(c)};
  }
  get childElementCount(){return this.children.length}
  get options(){return this.children}
  set textContent(v){this._text=String(v??'');this.children=[]}
  get textContent(){return this._text+this.children.map(c=>c.textContent).join('')}
  append(...n){for(const c of n){if(c.tag==='fragment')this.append(...c.children);else this.children.push(c);}}
  appendChild(n){this.append(n);return n}
  replaceChildren(...n){this.children=[];this._text='';this.append(...n)}
  setAttribute(k,v){this.attrs[k]=String(v)}
  removeAttribute(k){delete this.attrs[k]}
  remove(){this.removed=true}
  focus(){document.activeElement=this}
  contains(el){return this===el||this.children.some(c=>c.contains?.(el))}
  scrollIntoView(){}
}
const els=new Map(), get=id=>{if(!els.has(id))els.set(id,new E(id.startsWith('vocab-page-select')?'select':'div',id));return els.get(id)};
const pending=[],requests=[],logs=[];
const head=new E('head');
head.appendChild=script=>{const name=decodeURI(script.src);requests.push(name);pending.push({name,script});return script};
const document={head,body:new E('body'),getElementById:get,createElement:t=>new E(t),createDocumentFragment:()=>new E('fragment'),querySelectorAll:()=>[],activeElement:null};
let mobile=false;
const window={document,matchMedia:()=>({matches:mobile}),scrollTo(){},speechSynthesis:{cancel(){}}};
const ctx=vm.createContext({window,document,console:{...console,warn:()=>{}},setTimeout,clearTimeout,logs});
const run=s=>vm.runInContext(s,ctx);
const html=read('index.html');
const eager=[...html.matchAll(/<script[^>]*src="([^"]+)"/g)].map(m=>decodeURI(m[1].split('?')[0]));
const bytes=eager.reduce((n,f)=>n+fs.statSync(path.join(__dirname,f)).size,0);
assert(bytes<1000000,'Budget JS ban đầu dưới 1 MB chưa nén');
assert.deepEqual(eager.filter(f=>/^hsk4-luyentap-bo-sung/.test(f)),['hsk4-luyentap-bo-sung-bai19.js','hsk4-luyentap-bo-sung-bai20.js']);
assert.equal(eager.filter(f=>f==='luyentap-hsk3-bai7-9.js').length,1);
assert(eager.indexOf('content-loader.js')<eager.indexOf('app.js'));
// Only evaluate initial vocabulary, roadmap titles and the loader, as in browser startup.
for(const f of eager.filter(f=>/^hsk[1-4]\.js$|^hsk4-luyentap-bo-sung-bai(?:19|20)\.js$|^luyentap-hsk3-|^chuyen-de\.js$|^content-loader\.js$/.test(f)))run(read(f));
const content=window.HSKContent;
for(let lesson=1;lesson<=20;lesson++){
 for(const kind of ['grammar','reading','practice','sentences']){
  const files=Array.from(content.filesFor(4,lesson,kind));
  files.forEach(f=>{assert(fs.existsSync(path.join(__dirname,f)),f);if(!/hsk4-luyentap-bo-sung-bai(?:19|20)\.js$/.test(f))assert(!eager.includes(f),f)});
  if(['reading','practice'].includes(kind)){
   assert.equal(files.filter(f=>f.startsWith('hsk4-luyentap-bo-sung')).length,1);
   assert(files.includes('hsk4-luyentap-bo-sung-bai'+String(lesson).padStart(2,'0')+'.js'));
  }
 }
}
assert.equal(content.filesFor(4,null,'sentences').length,8);
assert.equal(content.filesFor(4,1,'vocab').length,0);
assert.equal(content.filesFor(1,1,'reading')[0],'bai-doc .js');
assert.equal(content.filesFor(3,7,'grammar')[0],'ngu-phap-hsk3.js');
function complete(name,ok=true){
 const i=pending.findIndex(p=>p.name===name);assert(i>=0,name);
 const {script}=pending.splice(i,1)[0];
 if(ok){run(read(name));script.onload();}else script.onerror();
}
function completeAll(){while(pending.length)complete(pending[0].name);}
(async()=>{
 const first=content.ensure(4,1,'reading'),second=content.ensure(4,1,'practice');
 await tick();assert.equal(pending.length,4);assert.equal(new Set(requests).size,4);
 completeAll();await Promise.all([first,second]);
 assert(content.ready(4,1,'reading'));assert(!content.ready(4,2,'practice'));
 assert.equal(Object.keys(window.HSK4_PRACTICE_SUPPLEMENTS).length,3);assert.equal(run("HSK4.length"),833);
 const failed=content.ensure(4,15,'practice');
 await tick();const failFile='hsk4-luyentap-bo-sung-bai15.js';
 complete(failFile,false);completeAll();await assert.rejects(failed,/Không tải được/);
 const retry=content.ensure(4,15,'practice');await tick();
 assert.deepEqual(pending.map(x=>x.name),[failFile]);completeAll();await retry;
 assert(content.ready(4,15,'practice'));
 const before=requests.length;await content.ensure(4,15,'practice');assert.equal(before,requests.length);
 const vBefore=run('HSK4.length'); const b20=content.ensure(4,20,'practice');await tick();assert(!pending.some(x=>x.name=== 'hsk4-luyentap-bo-sung-bai20.js'));completeAll();await b20;assert.equal(run('HSK4.length'),vBefore);
 console.log('PASS: manifest đúng 20 bài, tải theo tab/bài, chia sẻ yêu cầu đồng thời, chỉ retry file lỗi; JS đầu trang '+bytes+' byte.');
 run(read('app.js').replace(/^import .*$/m,'').split('\ninitFontScale();')[0]);
 // Preserve ordering, full search recall, and progress on every one of the 54 pages.
 get('vocab-search').value='';get('vocab-level').value='all';get('vocab-lesson').value='all';
 run('state.user={uid:"A"};state.activePage="vocab";globalThis.clicked=[];openVocabModal=w=>clicked.push(w.progressId);renderVocabList()');
 const expected=JSON.parse(run('JSON.stringify(ALL_WORDS.map(w=>w.progressId))'));
 assert(run('vocabularyReadyForBoot()'));
 assert(run('(()=>{const saved=WORDS_BY_LEVEL[4];WORDS_BY_LEVEL[4]=saved.filter(w=>Number(w.bai)!==20);const ok=!vocabularyReadyForBoot();WORDS_BY_LEVEL[4]=saved;return ok})()'));

 assert.equal(expected.length,2588);assert.equal(get('vocab-list').children.length,48);
 assert.equal(get('vocab-page-select').options.length,54);
 for(let page=0;page<54;page++){
  run('vocabPage='+page+';renderVocabList()');
  const cards=get('vocab-list').children;assert(cards.length<=48);cards.forEach(b=>b.onclick());
 }
 assert.deepEqual(JSON.parse(run('JSON.stringify(clicked)')),expected);
 assert(get('vocab-page-next').disabled);
 run('state.known[wordKey(ALL_WORDS.at(-1))]=true;renderVocabList()');
 assert.equal(run('vocabPage'),53);assert(get('vocab-list').children.at(-1).className.includes('known'));
 // Search semantics identical to old filter including accents and lesson keys.
 for(const query of ['女','nǚ','hoc','học','学校','HỌC','điện','']){
  const check=run(`(()=>{const qRaw=${JSON.stringify(query)},qNorm=normalizeText(qRaw);
    const old=ALL_WORDS.filter(w=>!qRaw||w.h.includes(qRaw)||normalizeText(w.p).includes(qNorm)||normalizeText(w.m).includes(qNorm));
    return JSON.stringify(old.map(w=>w.progressId))===JSON.stringify(getVocabMatches(ALL_WORDS,qRaw,"all").map(w=>w.progressId));})()`);
  assert(check,query);
 }
 get('vocab-search').value='女';run('renderVocabList()');assert.equal(run('vocabPage'),0);
 assert(get('vocab-count').textContent.includes('kết quả'));
 // Counts in selection are still the exact original lessonKey totals.
 for(const level of [1,2,3,4]){
  assert(run(`(()=>{const field=document.createElement("select");populateLessonSelect(field,"${level}",true);return field.options.slice(1).every(o=>o.textContent.endsWith("("+WORDS_BY_LEVEL[${level}].filter(w=>lessonKey(w)===o.value).length+" từ)"));})()`));
 }
 console.log('PASS: 2.588 từ truy cập được qua 54 trang, tối đa 48 thẻ DOM, lọc/đếm/ID/trạng thái đã thuộc không đổi.');
 // Test actual tab coordinator with render spies; heavy renderers separately tested by kiem-tra-hsk4.cjs.
 run(`state.activePage="home";state.homeView="topic";state.roadmapLevel=4;state.activeTopicId="18";state.activeLessonTab="vocab";
 renderTopicVocabTable=()=>logs.push("vocab");renderLessonGrammar=(l,n)=>logs.push("grammar-"+n);
 renderLessonReading=(l,n)=>logs.push("reading-"+n);renderLessonPractice=(l,n)=>logs.push("practice-"+n);renderTopicDetail()`);
 assert.deepEqual(logs,['vocab']);assert.equal(pending.length,0);
 run('setLessonTab("reading");setLessonTab("grammar")');await tick();
 assert(pending.some(x=>x.name==='bai-doc-hsk4b.js'));
 complete('ngu-phap-hsk4b.js');await tick();assert.deepEqual(logs,['vocab','grammar-18']);
 completeAll();await tick();assert.deepEqual(logs,['vocab','grammar-18']);
 run('setLessonTab("reading");setLessonTab("grammar");setLessonTab("reading")');
 assert.deepEqual(logs,['vocab','grammar-18','reading-18']);
 run('setLessonTab("practice")');assert(logs.includes('practice-18'));
 // Stale result after switching lesson cannot draw into the current lesson.
 run('state.activeTopicId="17";state.activeLessonTab="practice";renderTopicDetail()');await tick();
 run('state.activeTopicId="16";state.activeLessonTab="vocab";renderTopicDetail()');completeAll();await tick();
 assert(!logs.includes('practice-17'));assert.equal(logs.at(-1),'vocab');
 // Drawer mobile visibility/inert and desktop restoration.
 mobile=true;run('setSidebarOpen(false)');assert(get('sidebar').inert);assert.equal(get('menu-toggle').attrs['aria-expanded'],'false');
 run('setSidebarOpen(true,true)');assert(!get('sidebar').inert);assert(document.body.classList.contains('mobile-menu-open'));assert.equal(document.activeElement,get('menu-close'));
 run('setSidebarOpen(false,true)');assert(get('sidebar').inert);assert.equal(document.activeElement,get('menu-toggle'));
 mobile=false;run('setSidebarOpen(false)');assert(!get('sidebar').inert);assert(!document.body.classList.contains('mobile-menu-open'));
 const css=read('mobile-performance.css');
 assert(css.includes('grid-template-areas:"han stt" "pin pin" "mean mean" "listen know"'));
 assert(css.includes('env(safe-area-inset-bottom)'));assert(css.includes('max-width:100%'));assert(css.includes('nen-dang-nhap.svg'));assert(css.includes('nen-sau-dang-nhap.svg'));
 assert(html.includes('class="mobile-nav"')&&html.includes('aria-label="Trang kết quả từ vựng"'));
 console.log('PASS: chỉ dựng tab đang mở, hủy render kết quả cũ, giữ tab đã dựng, drawer/focus và quy tắc responsive.');
 // Petal canvas: no animation on mobile, 30 FPS rendering cap on desktop, stop/release on hidden.
 const queryMap=new Map(),events=new Map(),frames=new Map();let rafId=0,clears=0;
 const canvas={hidden:false,style:{},setAttribute(){},getContext:()=>({setTransform(){},clearRect(){clears++},save(){},translate(){},rotate(){},beginPath(){},moveTo(){},bezierCurveTo(){},quadraticCurveTo(){},closePath(){},fill(){},restore(){}})};
 const d={hidden:false,createElement:()=>canvas,body:{prepend(){}},addEventListener:(e,f)=>events.set(e,f)};
 const w={innerWidth:390,innerHeight:844,devicePixelRatio:3,navigator:{},matchMedia:q=>{
   if(!queryMap.has(q))queryMap.set(q,{matches:q.includes('859px'),addEventListener:(e,f)=>queryMap.get(q).change=f});return queryMap.get(q);
 },addEventListener(){},requestAnimationFrame:f=>{frames.set(++rafId,f);return rafId},cancelAnimationFrame:id=>frames.delete(id)};
 vm.runInContext(read('petals.js'),vm.createContext({window:w,document:d}));
 assert(canvas.hidden);assert.equal(frames.size,0);assert.equal(canvas.width,1);
 w.innerWidth=1280;const mq=queryMap.get('(max-width: 859px)');mq.matches=false;mq.change();
 assert(!canvas.hidden);assert.equal(frames.size,1);assert.equal(canvas.width,1920);
 const frame=t=>{const [id,f]=frames.entries().next().value;frames.delete(id);f(t)};
 frame(100);const count=clears;frame(116);assert.equal(clears,count);frame(140);assert(clears>count);
 d.hidden=true;events.get('visibilitychange')();assert.equal(frames.size,0);assert.equal(canvas.width,1);
 console.log('PASS: mobile không chạy canvas nền; desktop giới hạn DPR 1,5 và redraw khoảng 30 FPS; dừng khi ẩn.');
})().catch(e=>{console.error(e);process.exitCode=1});
