// Original grammar practice; independent of HSKStudy, Firebase and the old grammar games.
(function(root){
"use strict";
const data=()=>root.HSKGrammarDeepData.topics;
const key=uid=>"hsk.grammardeep.v1:"+encodeURIComponent(uid);
const $=(tag,text,cls)=>{const el=root.document.createElement(tag);if(text!=null)el.textContent=text;if(cls)el.className=cls;return el;};
const button=(text,fn,cls="")=>{const b=$("button",text,"gd-btn "+cls);b.type="button";b.onclick=fn;return b;};
const norm=s=>String(s??"").normalize("NFKC").replace(/[\s\p{P}]/gu,"").toLowerCase();
const searchNorm=s=>String(s??"").normalize("NFD").replace(/\p{M}/gu,"").replace(/đ/gi,"d").toLowerCase();
const empty=()=>({version:1,read:{},attempts:{}});
function readStore(uid){
  try{
    const raw=JSON.parse(root.localStorage.getItem(key(uid))||"null");
    if(!raw||raw.version!==1)return empty();
    const state=empty();
    for(const t of data()){
      if(raw.read?.[t.id]===true)state.read[t.id]=true;
      for(const q of t.questions){
        const x=raw.attempts?.[q.id];
        if(x&&typeof x.correct==="boolean"&&Number.isSafeInteger(x.count)&&x.count>0&&Number.isFinite(x.at))
          state.attempts[q.id]={correct:x.correct,count:x.count,at:x.at};
      }
    }
    return state;
  }catch{return null;}
}
function writeStore(uid,state){
  try{root.localStorage.setItem(key(uid),JSON.stringify(state));return true;}catch{return false;}
}
function stat(topic,store){
  const entries=topic.questions.map(q=>store.attempts[q.id]).filter(Boolean);
  const correct=entries.filter(x=>x.correct).length,wrong=entries.length-correct;
  return {total:topic.questions.length,attempted:entries.length,correct,wrong,read:!!store.read[topic.id],
    status:wrong?"needs":correct===topic.questions.length?"passed":entries.length||store.read[topic.id]?"learning":"new"};
}
const labels={new:"Chưa học",learning:"Đang học",needs:"Cần ôn",passed:"Đạt bộ câu luyện"};
function matchTopic(t,query){
  if(!query.trim())return true;
  const hay=searchNorm([t.title,t.category,t.pattern,t.explanation,...t.contrast.flat(),...t.examples.flatMap(x=>[x.zh,x.py,x.vi])].join(" "));
  return searchNorm(query.trim()).replace(/[\p{P}\p{S}]+/gu," ").split(/\s+/).filter(Boolean).every(word=>hay.includes(word));
}
function questionsFor(topics,store,wrongOnly=false){
  return topics.flatMap(t=>t.questions).filter(q=>!wrongOnly||store.attempts[q.id]?.correct===false);
}
function chooseCorrect(q,response){
  if(q.type==="choice")return Number.isInteger(response)&&response===q.answer;
  return Array.isArray(response)&&response.length===q.tokens.length&&q.answers.some(a=>norm(a)===norm(response.join("")));
}
function shuffled(items,random=Math.random){
  const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;
}
function mixed(topics,limit=12){
  const groups=shuffled(topics).map(t=>shuffled(t.questions));
  const out=[];
  while(out.length<limit&&groups.some(g=>g.length)){
    for(const g of groups){if(g.length&&out.length<limit)out.push(g.shift());}
  }
  return out;
}
let uid=null,host=null,active=false,store=empty(),storageError=false,view="home",selectedTopic=null,session=null;
let filters={level:"all",status:"all",search:""};
const topicById=id=>data().find(t=>t.id===id);
function refreshStore(){const latest=readStore(uid);if(latest&&!storageError)store=latest;else if(!latest)storageError=true;}
function update(mutator){
  refreshStore();mutator(store);
  storageError=!writeStore(uid,store);
}
function record(q,correct){
  update(s=>{const prev=s.attempts[q.id];s.attempts[q.id]={correct,count:(prev?.count||0)+1,at:Date.now()};});
}
function select(values,current,onChange,label){
  const e=$("select");e.setAttribute("aria-label",label);
  for(const [value,text] of values){const o=$("option",text);o.value=value;e.append(o);}
  e.value=current;e.onchange=()=>onChange(e.value);return e;
}
function panel(cls=""){const p=$("section",null,"gd-panel "+cls);host.append(p);return p;}
function heading(title,subtitle){
  const row=$("header",null,"gd-header");row.append($("h1",title),$("p",subtitle,"gd-muted"));host.append(row);
}
function badge(text,status=""){return $("span",text,"gd-badge "+status);}
function note(parent){if(storageError)parent.append($("p","Không truy cập hoặc lưu được tiến độ trên trình duyệt này. Kết quả chỉ giữ tạm trong phiên hiện tại.","gd-warning"));}
function filtered(){return data().filter(t=>(filters.level==="all"||String(t.level)===filters.level)&&(filters.status==="all"||stat(t,store).status===filters.status)&&matchTopic(t,filters.search));}
function goHome(){session=null;view="home";refreshStore();render();}
function openLesson(topic){selectedTopic=topic;session=null;view="lesson";render();}
function home(){
  heading("Ngữ pháp chuyên sâu HSK 1–4","Học theo chủ điểm, phân biệt cách dùng và luyện đến khi nắm được cấu trúc.");
  const all=data(),metrics=panel("gd-metrics");
  for(const [number,label] of [[all.length,"Chuyên đề"],[questionsFor(all,store).length,"Câu luyện"],[all.filter(t=>stat(t,store).status==="passed").length,"Chuyên đề đạt"],[questionsFor(all,store,true).length,"Câu cần ôn"]]){
    const d=$("div",null,"gd-metric");d.append($("strong",String(number)),$("span",label));metrics.append(d);
  }
  const tools=panel();const controls=$("div",null,"gd-filters");
  const input=$("input");input.type="search";input.placeholder="Tìm: 就, 才, bổ ngữ…";input.value=filters.search;input.setAttribute("aria-label","Tìm chuyên đề");
  const level=select([["all","Tất cả cấp"],...Array.from({length:4},(_,i)=>[String(i+1),"HSK "+(i+1)])],filters.level,v=>{filters.level=v;drawList();},"Lọc cấp HSK");
  const status=select([["all","Mọi trạng thái"],...Object.entries(labels)],filters.status,v=>{filters.status=v;drawList();},"Lọc tiến độ");
  input.oninput=()=>{filters.search=input.value;drawList();};controls.append(input,level,status);tools.append(controls);
  const actions=$("div",null,"gd-actions");
  const mixBtn=button("Luyện hỗn hợp",()=>start(mixed(filtered()),"Luyện hỗn hợp"),"primary");
  const wrongBtn=button("Ôn câu sai",()=>start(shuffled(questionsFor(filtered(),store,true)),"Ôn câu sai"),"secondary");
  actions.append(mixBtn,wrongBtn);tools.append(actions);
  const count=$("p",null,"gd-muted");count.setAttribute("aria-live","polite");tools.append(count);
  note(tools);
  const list=$("div",null,"gd-topic-grid");host.append(list);
  function drawList(){
    const topics=filtered(),wrong=questionsFor(topics,store,true).length;
    count.textContent=topics.length+" chuyên đề phù hợp · "+wrong+" câu sai cần ôn theo bộ lọc";
    mixBtn.disabled=!topics.length;wrongBtn.disabled=!wrong;wrongBtn.textContent="Ôn câu sai ("+wrong+")";
    list.replaceChildren();
    if(!topics.length){list.append($("p","Không tìm thấy chuyên đề phù hợp. Hãy đổi từ khóa hoặc bộ lọc.","gd-muted"));return;}
    for(const t of topics){
      const s=stat(t,store),b=button("",()=>openLesson(t),"gd-topic");
      const top=$("div",null,"gd-topic-head");top.append(badge("HSK "+t.level),badge(labels[s.status],s.status));
      const bottom=$("div",null,"gd-topic-foot");bottom.append($("span",t.category),$("span",s.correct+"/"+s.total+" câu đạt"));
      const bar=$("div",null,"gd-progress");bar.setAttribute("aria-label",s.correct+"/"+s.total+" câu đúng gần nhất");
      const span=$("span");span.style.width=(s.correct/s.total*100)+"%";bar.append(span);
      b.append(top,$("strong",t.title),$("p",t.pattern,"gd-muted"),bar,bottom);list.append(b);
    }
  }
  drawList();
  const info=panel("gd-info");info.append($("p","Các chuyên đề tự biên soạn, cấp HSK dùng để gợi ý độ khó chứ không phải toàn bộ danh mục thi chính thức. Trạng thái “Đạt” nghĩa là đúng cả 4 câu luyện ở lần trả lời gần nhất, không đồng nghĩa đã thành thạo mọi cách dùng. Tiến độ chỉ lưu trên trình duyệt theo tài khoản."));
}
function lesson(){
  const t=selectedTopic,s=stat(t,store);
  heading(t.title,"HSK "+t.level+" · "+t.category);
  const top=panel("gd-lesson-top");top.append(button("← Danh sách chuyên đề",goHome,"secondary"),badge(labels[s.status],s.status),$("span",s.correct+"/"+s.total+" câu đạt","gd-muted"));
  const theory=panel();theory.append($("h2","Cấu trúc và cách dùng"),$("div",t.pattern,"gd-pattern"),$("p",t.explanation));
  const compare=panel();compare.append($("h2","Phân biệt"));
  for(const [form,meaning] of t.contrast){
    const row=$("div",null,"gd-compare");row.append($("strong",form),$("p",meaning));compare.append(row);
  }
  const examples=panel();examples.append($("h2","Ví dụ phân tích"));
  for(const ex of t.examples){
    const card=$("article",null,"gd-example");card.append($("p",ex.zh,"gd-zh"),$("p",ex.py,"gd-py"),$("p",ex.vi),$("p",ex.analysis,"gd-analysis"));examples.append(card);
  }
  const mistakes=panel();mistakes.append($("h2","Lỗi thường gặp"),$("p","✗ "+t.mistake[0],"gd-wrong"),$("p","✓ "+t.mistake[1],"gd-correct"),$("p",t.mistake[2],"gd-muted"));
  const act=panel("gd-actions");const read=button(s.read?"Đã đọc lý thuyết ✓":"Đánh dấu đã đọc lý thuyết",()=>{update(x=>{x.read[t.id]=true;});render();},"secondary");
  read.disabled=s.read;act.append(read,button("Luyện 4 câu",()=>start(t.questions,"Luyện "+t.title,t),"primary"));
  const wrong=button("Ôn câu sai ("+s.wrong+")",()=>start(questionsFor([t],store,true),"Ôn lỗi "+t.title,t),"secondary");wrong.disabled=!s.wrong;act.append(wrong);note(act);
}
function start(items,title,topic=null){
  if(!items.length)return;
  session={title,topic,items:items.slice(),index:0,results:[],choice:null,bank:[],chosen:[],feedback:null};
  view="quiz";prepareQuestion();render();
}
function prepareQuestion(){
  const q=session.items[session.index];
  session.feedback=null;session.chosen=[];
  session.choice=q.type==="choice"?shuffled(q.options.map((text,index)=>({text,index}))):null;
  session.bank=q.type==="order"?shuffled(q.tokens.map((text,index)=>({text,index}))):[];
  // Make sorting meaningful: avoid showing the solved arrangement on first render.
  if(q.type==="order"&&chooseCorrect(q,session.bank.map(x=>x.text))&&session.bank.length>1){
    let fixed=false;for(let i=1;i<session.bank.length;i++){
      const bank=session.bank.slice();[bank[0],bank[i]]=[bank[i],bank[0]];
      if(!chooseCorrect(q,bank.map(x=>x.text))){session.bank=bank;fixed=true;break;}
    }
    if(!fixed&&session.bank.length>2)session.bank.reverse();
  }
}
function answer(response){
  if(!active||!session||view!=="quiz"||session.feedback)return;
  const q=session.items[session.index];
  if(q.type==="order"){
    if(!Array.isArray(response)||response.length!==q.tokens.length)return;
    if(response.slice().sort().join("\0")!==q.tokens.slice().sort().join("\0"))return;
  }else if(!Number.isInteger(response)||response<0||response>=q.options.length)return;
  const correct=chooseCorrect(q,response);
  session.feedback={response,correct};session.results.push({q,correct});
  record(q,correct);render();
}
function next(){
  if(!session?.feedback)return;
  if(session.index+1===session.items.length){view="result";render();return;}
  session.index++;prepareQuestion();render();
}
function abort(){
  if(!root.confirm("Dừng lượt luyện? Kết quả những câu đã chấm vẫn được lưu."))return;
  const t=session?.topic;
  if(t)openLesson(t);else goHome();
}
function quiz(){
  const q=session.items[session.index],t=topicById(q.topicId),feedback=session.feedback;
  heading(session.title,"HSK "+t.level+" · "+t.title);
  const top=panel("gd-quiz-head");top.append(button("← Dừng lượt",abort,"secondary"),$("strong","Câu "+(session.index+1)+"/"+session.items.length),$("span",session.results.filter(x=>x.correct).length+" câu đúng","gd-muted"));
  const box=panel();box.append(badge(q.type==="choice"?"Chọn đáp án":"Sắp xếp từ"),$("h2",q.prompt));
  if(q.type==="choice"){
    const options=$("div",null,"gd-options");
    for(const [i,choice] of session.choice.entries()){
      const b=button(String.fromCharCode(65+i)+". "+choice.text,()=>answer(choice.index),"gd-option");
      if(feedback){
        b.disabled=true;
        if(choice.index===q.answer)b.className+=" gd-choice-correct";
        else if(choice.index===feedback.response)b.className+=" gd-choice-wrong";
      }
      options.append(b);
    }
    box.append(options);
  }else{
    const ordered=$("div",null,"gd-sentence");ordered.setAttribute("aria-label","Câu đang ghép");
    if(!session.chosen.length)ordered.append($("span","Bấm các từ bên dưới để ghép câu.","gd-muted"));
    for(const id of session.chosen){
      const token=session.bank.find(x=>x.index===id);
      const b=button(token.text,()=>{if(!feedback){session.chosen=session.chosen.filter(n=>n!==id);render();}},"gd-token selected");b.disabled=!!feedback;ordered.append(b);
    }
    const bank=$("div",null,"gd-bank");
    for(const x of session.bank.filter(x=>!session.chosen.includes(x.index))){
      const b=button(x.text,()=>{if(!feedback&&!session.chosen.includes(x.index)){session.chosen.push(x.index);render();}},"gd-token");b.disabled=!!feedback;bank.append(b);
    }
    const actions=$("div",null,"gd-actions");
    const reset=button("Làm lại",()=>{session.chosen=[];render();},"secondary");reset.disabled=!!feedback||!session.chosen.length;
    const submit=button("Chấm câu",()=>answer(session.chosen.map(id=>session.bank.find(x=>x.index===id).text)),"primary");submit.disabled=!!feedback||session.chosen.length!==q.tokens.length;
    actions.append(reset,submit);box.append(ordered,bank,actions);
  }
  if(feedback){
    const result=$("div",null,"gd-feedback "+(feedback.correct?"correct":"wrong"));result.setAttribute("role","status");
    result.append($("h3",feedback.correct?"Chính xác!":"Chưa chính xác"),$("p","Đáp án mẫu: "+(q.type==="choice"?q.options[q.answer]:q.answers.join(" / ")),"gd-zh"),$("p",q.explanation));box.append(result);
    box.append(button(session.index+1===session.items.length?"Xem kết quả":"Câu tiếp theo →",next,"primary"));
  }
  note(box);
}
function result(){
  const right=session.results.filter(x=>x.correct).length,wrong=session.results.filter(x=>!x.correct);
  heading("Kết quả luyện ngữ pháp",session.title);
  const p=panel();p.append($("strong",right+"/"+session.results.length,"gd-score"),$("p",wrong.length?"Các câu chưa đúng được đưa vào danh sách ôn lại.":"Tất cả câu trong lượt luyện đều đúng.","gd-muted"));
  for(const {q,correct} of session.results){
    const row=$("div",null,"gd-result-row");
    row.append(badge(correct?"Đúng":"Sai",correct?"passed":"needs"),$("span",q.prompt),button("Xem lý thuyết",()=>openLesson(topicById(q.topicId)),"secondary"));p.append(row);
  }
  const act=panel("gd-actions");
  const retry=button("Luyện lại "+wrong.length+" câu sai",()=>start(wrong.map(x=>x.q),"Luyện lại câu sai",session.topic),"primary");retry.disabled=!wrong.length;act.append(retry);
  if(session.topic)act.append(button("Xem lại chuyên đề",()=>openLesson(session.topic),"secondary"));
  act.append(button("Về danh sách",goHome,"secondary"));note(act);
}
function render(){
  if(!active||!host)return;host.replaceChildren();host.classList.add("gd-root");
  if(view==="home")home();else if(view==="lesson")lesson();else if(view==="quiz")quiz();else result();
}
function open(element,account){
  if(!element||!account)return;
  if(uid!==account){reset();uid=account;const loaded=readStore(uid);store=loaded||empty();storageError=!loaded;}
  else refreshStore();
  host=element;active=true;render();
}
function leave(){active=false;}
function reset(){active=false;host=null;uid=null;store=empty();storageError=false;view="home";selectedTopic=null;session=null;filters={level:"all",status:"all",search:""};}
root.HSKGrammarDeep={open,leave,reset,backupError:()=>storageError?"Tiến độ ngữ pháp chưa lưu được.":"",_test:{key,readStore,writeStore,empty,stat,matchTopic,questionsFor,chooseCorrect,mixed}};
})(window);
