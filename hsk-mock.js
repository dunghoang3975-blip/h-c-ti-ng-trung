// Phase 7: independent mock-exam session and history. No Firestore writes or old learning-key mutations.
(function(root){
"use strict";
const sections={listening:"Nghe hiểu",reading:"Đọc hiểu",writing:"Viết"};
const norm=s=>String(s??"").normalize("NFKC").replace(/[\s\p{P}]/gu,"");
const maxHistory=60;
const manualQuestion=q=>q.type==="essay"||q.type==="sentence";
const hanCount=value=>(String(value??"").match(/\p{Script=Han}/gu)||[]).length;
const remaining=(session,now=Date.now())=>Math.max(0,Math.ceil((session.deadline-now)/1000));
function evaluate(exam,answers){
  const stats={};
  const details=exam.items.map(q=>{
    const value=String(answers[q.id]??"").trim();
    const status=!value?"blank":manualQuestion(q)?"manual":q.type==="choice"?(value===q.answer?"correct":"wrong"):(q.answers.some(a=>norm(a)===norm(value))?"correct":"unmatched");
    const row=stats[q.section]||={total:0,correct:0,wrong:0,blank:0,manual:0,unmatched:0,auto:0};
    row.total++;row[status]++;if(!manualQuestion(q))row.auto++;
    return {id:q.id,value,status};
  });
  const total=Object.values(stats).reduce((a,b)=>({correct:a.correct+b.correct,auto:a.auto+b.auto,total:a.total+b.total}),{correct:0,auto:0,total:0});
  return {stats,details,...total};
}
function createStore(storage){
  let uid=null,data={draft:null,history:[]},warning="";
  const key=()=>uid?"hsk.mock.v1:"+encodeURIComponent(uid):null;
  const empty=()=>({draft:null,history:[]});
  function save(){
    if(!key())return false;
    try{storage.setItem(key(),JSON.stringify(data));warning="";return true;}
    catch{warning="Không lưu được dữ liệu thi thử trên trình duyệt này. Hãy tránh tải lại trang nếu muốn giữ bài đang làm.";return false;}
  }
  return {
    use(id){
      if(uid===id)return;
      uid=id;data=empty();warning="";
      if(!key())return;
      try{const raw=JSON.parse(storage.getItem(key())||"null");if(raw&&Array.isArray(raw.history)){data.history=raw.history.slice(0,maxHistory);data.draft=raw.draft||null;}}
      catch{warning="Không đọc được lịch sử thi thử cục bộ.";}
    },
    get data(){return data;},get warning(){return warning;},
    draft(value){data.draft=value;save();},
    finish(result){data.draft=null;data.history=[result,...data.history.filter(r=>r.id!==result.id)].slice(0,maxHistory);save();},
    record(result){data.history=[result,...data.history].slice(0,maxHistory);save();}
  };
}
const api={evaluate,createStore,remaining,hanCount};
if(typeof module!=="undefined"){module.exports=api;return;}
let storage;try{storage=root.localStorage;}catch{}
const store=createStore(storage);
let host=null,uid=null,exam=null,draft=null,review=null,level=4,filterLevel=4,timer=null,clock=null,audio=null,notice=null,position=0,active=false;
const statusText={correct:"Khớp đáp án",wrong:"Sai",blank:"Chưa trả lời",manual:"Tự đối chiếu",unmatched:"Chưa khớp mẫu"};
const $=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt!=null)n.textContent=txt;if(cls)n.className=cls;return n;};
function button(txt,fn,cls){const b=$("button",txt,cls);b.type="button";b.onclick=fn;return b;}
function link(txt,url,cls){const a=$("a",txt,cls||"mock-link");a.href=url;a.target="_blank";a.rel="noopener noreferrer";return a;}
function box(title,cls="mock-card"){const n=$("section",null,cls);if(title)n.append($("h2",title));return n;}
function stopAudio(){if(audio){audio.onend=null;audio.onerror=null;audio=null;root.speechSynthesis?.cancel();}}
function stopTimer(){if(timer!==null){clearInterval(timer);timer=null;}}
function message(txt){if(notice)notice.textContent=txt;}
function storageMessage(){if(store.warning)message(store.warning);}
function persist(){if(draft)store.draft(draft);storageMessage();}
function header(title,subtitle){const h=$("div",null,"mock-hero");const text=$("div");text.append($("h1",title),$("p",subtitle,"mock-muted"));h.append(text,$("div","考","mock-mark"));host.append(h);notice=$("p",store.warning,"mock-notice");notice.setAttribute("role","status");host.append(notice);}
function formatTime(s){return Math.floor(s/60)+":"+String(s%60).padStart(2,"0");}
function summary(ex){return Object.entries(ex.groups).map(([s,g])=>sections[s]+" "+g.reduce((a,b)=>a+b,0)).join(" · ");}
function goHome(){stopAudio();stopTimer();exam=null;draft=null;review=null;renderHome();}
// Old exam IDs are resolved exactly as before. New papers are independent, versioned IDs.
function examById(l,id){
  const legacy=root.HSKMockData.build(Number(l));
  if(legacy?.id===id)return legacy;
  return Number(l)===4?root.HSK4MockBank?.byId(id)||null:null;
}
function papersFor(l){
  const old=root.HSKMockData.build(l);
  if(l!==4)return old?[old]:[];
  return [old,...root.HSK4MockBank.ids.map(id=>root.HSK4MockBank.byId(id))].filter(Boolean);
}
function validDraft(d){
  if(!d||typeof d!=="object"||!Number.isFinite(d.deadline)||!Number.isFinite(d.started)||!d.answers||typeof d.answers!=="object")return null;
  return examById(d.level,d.examId);
}
function renderHome(){
  if(!active||!host)return;host.replaceChildren();header("Thi thử HSK 3.0","Luyện đề chính thức tại nguồn CTI hoặc thi thử ngay trên web.");
  const source=root.HSKMockData.official, official=box("Nguồn chính thức · CTI","mock-card mock-official");
  official.append($("p","Ưu tiên đề mẫu và hệ thống trải nghiệm do Chinese Testing International công bố. Đây là nguồn gốc bên ngoài; không phải đề thi đã xác minh từng kỳ, và kết quả không tự đồng bộ.","mock-muted"));
  const actions=$("div",null,"mock-actions");
  actions.append(link("Đề mẫu HSK4 3.0 (PDF chính thức) ↗",root.HSK4MockBank.sampleUrl,"mock-link mock-primary"),link("Mở thi thử CTI (quốc tế)",source.demo),link("Gói đề mẫu kèm tài liệu ↗",source.sampleZip),link("Trang nguồn CTI ↗",source.samplePage));official.append(actions);
  const links=$("div",null,"mock-actions");
  Object.keys(root.HSKMockData.specs).forEach(l=>links.append(link("Cấu trúc HSK "+l,"https://www.chinesetest.cn/HSK/"+l)));
  official.append(links,$("p","Đề gốc mở trên trang CTI; nếu tải không được, vào Trang nguồn → Sample Questions. Tài liệu thuộc nguồn phát hành, web không sao chép lại.","mock-muted"));
  host.append(official);
  const old=store.data.draft,oldExam=validDraft(old);
  if(oldExam){
    const resume=box(remaining(old)?"Bài thi chưa nộp":"Bài thi đã hết giờ");
    resume.append($("p",oldExam.title+" · "+(remaining(old)?"Còn "+formatTime(remaining(old)):"Nộp bài để xem kết quả")));
    const a=$("div",null,"mock-actions");a.append(button("Tiếp tục bài",()=>resumeDraft(old),"mock-primary"),button("Bỏ bài đang lưu",()=>{if(root.confirm("Bỏ bài thi chưa nộp? Tiến độ học cũ không bị ảnh hưởng.")){store.draft(null);renderHome();}}));resume.append(a);host.append(resume);
  }
  const local=box("Đề mô phỏng trên web");
  local.append($("p","10 đề HSK4 (700 câu). Đề 01 giữ nguyên; đề 02–10 bám các nhóm dạng bài CTI. Đây là đề gốc tự biên soạn, không phải đề thi đã sử dụng trong kỳ thi thật. Nghe bằng giọng tổng hợp, viết theo hình minh họa biểu tượng và tự đối chiếu.","mock-muted"));
  local.append($("p","HSK4: CTI phân bổ khoảng 20 phút nghe + 5 phút chuyển đáp án + 30 phút đọc + 25 phút viết; web tính đồng hồ tổng 80 phút, cho phép đổi phần và nghe lại để luyện tập.","mock-muted"));
  const filters=$("div",null,"mock-actions mock-filters");
  for(let l=1;l<=4;l++){
    const f=button("HSK "+l+(l===4?" · 10 đề":" · 1 đề"),()=>{filterLevel=l;renderHome();});
    f.setAttribute("aria-pressed",String(filterLevel===l));f.classList.toggle("mock-selected",filterLevel===l);filters.append(f);
  }
  local.append(filters);
  const grid=$("div",null,"mock-grid");
  papersFor(filterLevel).forEach(ex=>{
    const card=$("article",null,"mock-level"),attempts=store.data.history.filter(r=>r.examId===ex.id);
    card.append($("div","HSK "+ex.level,"mock-level-title"),$("h3",ex.title));
    if(ex.theme)card.append($("p",ex.theme,"mock-theme"));
    card.append($("p",ex.items.length+" câu · "+ex.minutes+" phút","mock-count"),$("p",summary(ex),"mock-muted"),$("p",ex.source,"mock-source"));
    if(ex.format)card.append($("p",ex.format,"mock-muted"));
    else if(ex.level===4)card.append($("p","Phiên bản luyện tập cũ được giữ nguyên; dạng bài chuyển thể văn bản.","mock-muted"));
    if(attempts.length)card.append($("p","Đã thi "+attempts.length+" lần (lịch sử lưu trên máy)","mock-muted"));
    card.append(link("Cấu trúc CTI ↗",ex.specUrl));
    if(ex.sampleUrl)card.append(link("Đề mẫu tham khảo CTI ↗",ex.sampleUrl));
    const b=button("Bắt đầu thi",()=>{if(oldExam){message("Hãy tiếp tục hoặc bỏ bài đang lưu trước khi mở đề mới.");return;}start(ex);},"mock-primary");
    b.setAttribute("aria-label","Bắt đầu thi "+ex.title);b.dataset.examId=ex.id;
    if(oldExam)b.disabled=true;card.append(b);grid.append(card);
  });local.append(grid);host.append(local);
  const hist=box("Lịch sử thi thử");
  hist.append($("p","Lưu riêng theo tài khoản Google trên thiết bị này, không ghi đè tiến độ từ vựng và không đồng bộ sang máy khác.","mock-muted"));
  // Official external score tracking: user transcribes their own actual result, never inferred.
  const form=$("form",null,"mock-record");const select=$("select");select.setAttribute("aria-label","Cấp HSK");
  for(let l=1;l<=4;l++){const o=$("option","HSK "+l);o.value=l;select.append(o);}
  const input=$("input");input.type="text";input.maxLength=100;input.placeholder="Ví dụ: 210/300";input.setAttribute("aria-label","Kết quả từ CTI");input.required=true;
  const save=$("button","Lưu kết quả CTI (tự nhập)");save.type="submit";
  form.append(select,input,save);form.onsubmit=e=>{e.preventDefault();const value=input.value.trim();if(!value)return;store.record({id:"external-"+Date.now(),kind:"external",level:+select.value,value,date:Date.now()});renderHome();};hist.append(form);
  if(!store.data.history.length)hist.append($("p","Chưa có kết quả thi."));
  for(const r of store.data.history){
    if(!r||!Number.isFinite(r.date))continue;
    const line=$("div",null,"mock-history-row");
    const date=new Date(r.date).toLocaleString("vi-VN");
    if(r.kind==="external"){line.append($("div","HSK "+r.level+" · CTI (tự nhập): "+r.value),$("small",date+" · Chưa xác minh","mock-muted"));}
    else{
      const ex=examById(r.level,r.examId);if(!ex||!r.answers)continue;
      const result=evaluate(ex,r.answers);line.append($("div",ex.title+" · "+result.correct+"/"+result.auto+" khớp"),$("small",date,"mock-muted"),button("Xem lại",()=>renderResult(ex,r)));
    }
    hist.append(line);
  }host.append(hist);
}
function start(ex){
  if(!ex)return;
  if(!root.confirm("Bắt đầu "+ex.title+"? Đồng hồ "+ex.minutes+" phút sẽ chạy kể cả khi chuyển trang hoặc tải lại."))return;
  const start=Date.now();
  resumeDraft({id:ex.id+"-"+start,examId:ex.id,level:ex.level,started:start,deadline:start+ex.minutes*60000,answers:{},position:0});
}
function resumeDraft(d){
  exam=validDraft(d);if(!exam){message("Không thể mở dữ liệu bài thi này.");return;}
  level=exam.level;draft=d;position=Math.min(exam.items.length-1,Math.max(0,Number.isInteger(d.position)?d.position:0));persist();
  if(!remaining(draft)){finish();return;}renderExam();
}
function updateClock(){
  if(!draft||!active)return;
  const s=remaining(draft);if(clock){clock.textContent=formatTime(s);clock.classList.toggle("mock-urgent",s<60);}
  if(!s)finish();
}
function saveAnswer(q,value,rerender=false){
  if(!draft)return;
  if(!remaining(draft)){finish();return;}
  if(value.trim())draft.answers[q.id]=value;else delete draft.answers[q.id];
  persist();if(rerender)renderExam();else updateNavigator();
}
function play(q,btn){
  if(!root.speechSynthesis||!root.SpeechSynthesisUtterance){message("Thiết bị không hỗ trợ giọng đọc. Hãy dùng nguồn CTI hoặc trình duyệt khác.");return;}
  const voices=root.speechSynthesis.getVoices();
  const voice=voices.find(v=>/^(zh[-_]CN|cmn)/i.test(v.lang))||voices.find(v=>/^zh/i.test(v.lang));
  if(!voice){message("Chưa tìm thấy giọng tiếng Trung trên thiết bị. Hãy cài giọng zh-CN hoặc mở đề CTI.");return;}
  stopAudio();
  const utt=new root.SpeechSynthesisUtterance(q.audio+(q.listenQuestion?"。问题："+q.prompt:""));audio=utt;utt.lang=voice.lang||"zh-CN";utt.voice=voice;utt.rate=level<=2?.82:.96;
  utt.onend=()=>{if(audio!==utt)return;audio=null;message("Đã đọc xong.");};
  utt.onerror=()=>{if(audio!==utt)return;audio=null;message("Không phát được giọng tiếng Trung.");};
  if(root.speechSynthesis.paused)root.speechSynthesis.resume();
  root.speechSynthesis.speak(utt);message("Đang phát giọng tổng hợp tiếng Trung…");
}
function jump(i){if(!draft||!remaining(draft)){if(draft)finish();return;}stopAudio();position=i;draft.position=i;persist();renderExam();}
function updateNavigator(){
  if(!host||!draft)return;
  const label=host.querySelector(".mock-progress");if(label)label.textContent=Object.values(draft.answers).filter(a=>String(a).trim()).length+"/"+exam.items.length+" đã làm";
  host.querySelectorAll("[data-mock-number]").forEach(b=>{const q=exam.items[+b.dataset.mockNumber];b.classList.toggle("mock-answered",!!String(draft.answers[q.id]||"").trim());});
}
function renderExam(){
  stopTimer();if(!active||!host||!draft||!exam)return;if(!remaining(draft)){finish();return;}
  host.replaceChildren();header(exam.title,exam.source+" · Giọng đọc tổng hợp · "+exam.minutes+" phút");
  const bar=$("div",null,"mock-clockbar");clock=$("strong",formatTime(remaining(draft)),"mock-clock");
  const progress=$("span",null,"mock-progress");bar.append(clock,progress,button("Tạm rời (đồng hồ vẫn chạy)",()=>{persist();goHome();}),button("Nộp bài",()=>{if(root.confirm("Nộp bài và xem kết quả? Không thể sửa bài đã nộp."))finish();},"mock-primary"));host.append(bar);
  const q=exam.items[position],page=box(null,"mock-card mock-question");
  page.append($("p",sections[q.section]+" · Nhóm "+q.group+" · Câu "+(position+1)+"/"+exam.items.length,"mock-kicker"));
  if(q.section==="listening"){
    const a=$("div",null,"mock-actions");a.append(button("🔊 Nghe",()=>play(q)),button("Tạm dừng / tiếp tục",()=>{if(!audio)return;if(root.speechSynthesis.paused)root.speechSynthesis.resume();else root.speechSynthesis.pause();}),button("Dừng",()=>{stopAudio();message("Đã dừng âm thanh.");}));page.append(a);
  }
  if(q.instruction)page.append($("p",q.instruction,"mock-muted"));
  if(q.context)page.append($("p",q.context,"mock-context"));
  if(q.illustration){const figure=$("div",q.illustration,"mock-illustration");figure.setAttribute("role","img");figure.setAttribute("aria-label","Tình huống minh họa bằng biểu tượng");page.append(figure);}
  page.append($("h2",q.listenQuestion?"听录音，选出正确答案。":q.prompt,"mock-prompt"));
  if(q.type==="choice"){
    const opts=$("div",null,"mock-options");q.options.forEach((a,i)=>{
      const b=button(String.fromCharCode(65+i)+". "+a,()=>saveAnswer(q,a,true),"mock-option");
      const selected=draft.answers[q.id]===a;b.classList.toggle("mock-selected",selected);b.setAttribute("aria-pressed",String(selected));opts.append(b);
    });page.append(opts);
  }else{
    page.append($("p",q.type==="essay"?"Viết đoạn văn"+(q.minHan?" ít nhất "+q.minHan+" chữ Hán":"")+". Tự đối chiếu sau khi nộp, không chấm tự động.":q.type==="sentence"?"Nhìn biểu tượng minh họa và đặt câu với từ đã cho. Câu này tự đối chiếu sau khi nộp.":q.prompt.includes("/")?"Sắp xếp các từ thành câu hoàn chỉnh bằng chữ Hán.":"Điền chữ Hán còn thiếu.","mock-muted"));
    const t=$("textarea");t.rows=q.type==="essay"?7:3;t.maxLength=q.type==="essay"?2000:300;t.lang="zh-CN";t.placeholder="Nhập chữ Hán…";t.setAttribute("aria-label","Đáp án chữ Hán");t.value=draft.answers[q.id]||"";page.append(t);
    const counter=q.minHan?$("small",hanCount(t.value)+"/"+q.minHan+" chữ Hán tối thiểu","mock-muted"):null;
    if(counter)page.append(counter);
    t.oninput=()=>{if(counter)counter.textContent=hanCount(t.value)+"/"+q.minHan+" chữ Hán tối thiểu";saveAnswer(q,t.value);};
  }
  const nav=$("div",null,"mock-actions mock-between"),prev=button("← Câu trước",()=>jump(position-1)),next=button("Câu tiếp →",()=>jump(position+1),"mock-primary");prev.disabled=position===0;next.disabled=position===exam.items.length-1;
  nav.append(prev,button("Xóa đáp án câu này",()=>saveAnswer(q,"",true)),next);page.append(nav);host.append(page);
  const table=box("Danh sách câu");
  for(const sec of Object.keys(exam.groups)){
    table.append($("h3",sections[sec]));const nums=$("div",null,"mock-numbers");
    exam.items.forEach((item,i)=>{if(item.section!==sec)return;const b=button(String(i+1),()=>jump(i));b.dataset.mockNumber=i;b.classList.toggle("mock-current",i===position);if(i===position)b.setAttribute("aria-current","true");b.setAttribute("aria-label","Câu "+(i+1));nums.append(b);});table.append(nums);
  }host.append(table);updateNavigator();timer=setInterval(updateClock,500);
}
function finish(){
  if(!draft||!exam)return;stopAudio();stopTimer();
  const result={kind:"mock",id:draft.id,examId:exam.id,level:exam.level,date:Date.now(),started:draft.started,answers:{...draft.answers},expired:remaining(draft)===0};
  store.finish(result);draft=null;renderResult(exam,result);
}
function renderResult(ex,r){
  stopAudio();stopTimer();exam=ex;review=r;host.replaceChildren();
  const result=evaluate(ex,r.answers);header("Kết quả · "+ex.title,(r.expired?"Hết giờ · ":"")+ex.source);
  const card=box("Kết quả đối chiếu");
  card.append($("div",result.correct+"/"+result.auto,"mock-score"),$("p","Số câu khớp đáp án tự động; không phải điểm HSK quy đổi, không xác định đỗ/trượt. Câu viết tự do không tính vào mẫu số.","mock-muted"));
  const grid=$("div",null,"mock-grid");for(const [s,stat] of Object.entries(result.stats)){
    const v=$("div",null,"mock-level");const p=$("progress");p.max=stat.auto||1;p.value=stat.correct;v.append($("h3",sections[s]),$("strong",stat.auto?stat.correct+"/"+stat.auto+" khớp":stat.total+" câu tự đối chiếu"));
    if(stat.auto)v.append(p);
    v.append($("p","Sai "+stat.wrong+" · Chưa khớp mẫu "+stat.unmatched+" · Bỏ trống "+stat.blank+(stat.manual?" · Tự đối chiếu "+stat.manual:""),"mock-muted"));grid.append(v);
  }card.append(grid);
  const ranked=Object.entries(result.stats).filter(([,s])=>s.auto>0).sort((a,b)=>a[1].correct/a[1].auto-b[1].correct/b[1].auto);
  if(ranked.length)card.append($("p","Ưu tiên luyện thêm: "+sections[ranked[0][0]]+" (theo tỷ lệ khớp đáp án khách quan của bài này)."));
  card.append(button("Về danh sách đề",goHome,"mock-primary"));host.append(card);
  const reviewCard=box("Xem lại từng câu");
  const filter=$("select");filter.setAttribute("aria-label","Lọc câu xem lại");[["all","Tất cả"],["needs","Câu cần xem lại / tự đối chiếu"],["correct","Câu khớp đáp án"]].forEach(([id,title])=>{const opt=$("option",title);opt.value=id;filter.append(opt);});reviewCard.append(filter);
  const list=$("div",null,"mock-review-list");reviewCard.append(list);
  function renderReview(){
    list.replaceChildren();
    result.details.forEach((d,i)=>{
      if(filter.value==="needs"&&d.status==="correct"||filter.value==="correct"&&d.status!=="correct")return;
      const q=ex.items[i],row=$("details",null,"mock-review");row.append($("summary", "Câu "+(i+1)+" · "+sections[q.section]+" · "+statusText[d.status]));
      const inf=$("div",null,"mock-review-body");
      if(q.audio)inf.append($("p","Lời nghe: "+q.audio));
      if(q.context)inf.append($("p",q.context));
      inf.append($("p",q.prompt),$("p","Bạn trả lời: "+(d.value||"(bỏ trống)")));
      if(manualQuestion(q)){
        if(q.illustration)inf.append($("p",q.illustration+" · "+q.word));
        if(q.minHan)inf.append($("p","Số chữ Hán: "+hanCount(d.value)+"/"+q.minHan+(hanCount(d.value)<q.minHan?" (chưa đủ độ dài yêu cầu)":"")));
        inf.append($("p","Bài tham khảo: "+q.model),$("p",q.rubric));
      }
      else inf.append($("p","Đáp án mẫu: "+(q.answers||[q.answer]).join(" / "),"mock-key"));
      if(d.status==="unmatched")inf.append($("p","Câu viết khác mẫu có thể vẫn đúng. Hãy tự đối chiếu ngữ nghĩa và ngữ pháp.","mock-muted"));
      row.append(inf);list.append(row);
    });
  }filter.onchange=renderReview;renderReview();host.append(reviewCard);
}
root.HSKMock={
  open(el,user){
    if(!user||!el)return;
    if(uid!==user){this.reset();uid=user;store.use(user);}
    if(active&&host===el)return;
    host=el;active=true;renderHome();
  },
  leave(){if(draft)persist();stopTimer();stopAudio();active=false;draft=null;exam=null;review=null;clock=null;notice=null;if(host)host.replaceChildren();host=null;},
  backupError(){return store.warning;},
  reset(){this.leave();uid=null;filterLevel=4;store.use(null);}
};
})(typeof window!=="undefined"?window:globalThis);
