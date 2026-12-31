// HSKK intermediate practice. Independent local history; recordings live only in memory.
(function(root){
"use strict";
const data=()=>root.HSKKData;
const key=uid=>"hsk.hskk.v1:"+encodeURIComponent(uid);
const MAX_HISTORY=50;
const $=(tag,text,cls)=>{const el=root.document.createElement(tag);if(text!=null)el.textContent=text;if(cls)el.className=cls;return el;};
const btn=(text,fn,cls="")=>{const b=$("button",text,"hskk-btn "+cls);b.type="button";b.onclick=fn;return b;};
const pad=n=>String(n).padStart(2,"0");
const clock=s=>pad(Math.floor(s/60))+":"+pad(s%60);
function makeSession(exam,mode,section,now=Date.now()){
  const items=mode==="mock"||section==="all"?exam.items:exam.items.filter(q=>q.section===section);
  if(!items.length)throw new Error("Không có câu luyện");
  return {id:exam.id+"-"+now+"-"+Math.random().toString(36).slice(2,8),exam,mode,section,items,index:0,
    phase:mode==="mock"?"prep":"question",deadline:mode==="mock"?now+data().prepSeconds*1000:null,
    startedAt:now,prepSkipped:false,attempted:{},recorded:{},ratings:{},played:{},completedAt:null};
}
const remaining=(s,now=Date.now())=>s.deadline==null?null:Math.max(0,Math.ceil((s.deadline-now)/1000));
function advanceSession(s,now=Date.now(),manual=false){
  if(s.phase==="review")return;
  if(s.phase==="prep"){
    if(manual&&now<s.deadline)s.prepSkipped=true;
    s.phase="question";s.deadline=now+s.items[0].seconds*1000;return;
  }
  if(manual)s.attempted[s.items[s.index].id]=true;
  s.index++;
  if(s.index>=s.items.length){s.index=s.items.length-1;s.phase="review";s.completedAt=now;s.deadline=null;}
  else s.deadline=s.mode==="mock"?now+s.items[s.index].seconds*1000:null;
}
function catchUp(s,now=Date.now()){
  while(s.deadline!=null&&now>=s.deadline&&s.phase!=="review")advanceSession(s,s.deadline,false);
}
function readHistory(uid){
  try{
    const value=JSON.parse(root.localStorage.getItem(key(uid))||"null");
    return Array.isArray(value?.history)?value.history.filter(x=>x&&typeof x.id==="string"&&typeof x.examId==="string").slice(0,MAX_HISTORY):[];
  }catch{return [];}
}
function summary(s){
  return {id:s.id,examId:s.exam.id,mode:s.mode,section:s.section,completedAt:s.completedAt,questions:s.items.length,
    attempted:Object.keys(s.attempted).length,recorded:Object.keys(s.recorded).length,ratings:{...s.ratings},prepSkipped:s.prepSkipped};
}
function saveHistory(uid,s){
  if(!uid||s.phase!=="review")return true;
  const history=[summary(s),...readHistory(uid).filter(x=>x.id!==s.id)].slice(0,MAX_HISTORY);
  try{root.localStorage.setItem(key(uid),JSON.stringify({version:1,history}));return true;}catch{return false;}
}

let host=null,uid=null,active=false,session=null,view="home",selectedExam=0,selectedSection="all",reviewIndex=0,revealed=false;
let ticker=null,timerEl=null,micStatus=null,micBtn=null,playBtn=null,playbackHost=null,questionToken=0;
let speechToken=0,speaking=false,speechStatus=null,recording=null,micPending=false,micToken=0,status="",historyError=false;
const recordings=new Map();
function stopSpeech(){
  speechToken++;speaking=false;
  try{root.speechSynthesis?.cancel();}catch{}
}
function stopTracks(stream){try{stream?.getTracks().forEach(t=>t.stop());}catch{}}
function clearRecordings(){
  for(const {url} of recordings.values())try{root.URL.revokeObjectURL(url);}catch{}
  recordings.clear();
}
function stopPlayback(){
  if(playbackHost)for(const audio of playbackHost.querySelectorAll?.("audio")||[])try{audio.pause();}catch{}
}
function stopRecording(){
  micToken++;micPending=false;
  const r=recording;recording=null;
  if(!r)return;
  try{if(r.recorder.state!=="inactive")r.recorder.stop();}catch{}
  finally{stopTracks(r.stream);}
}
function stopMedia(){stopPlayback();stopSpeech();stopRecording();}
function stopTicker(){if(ticker!==null){root.clearInterval(ticker);ticker=null;}}
function syncControls(){
  if(micBtn){
    micBtn.disabled=micPending||speaking;
    micBtn.textContent=micPending?"Đang xin quyền mic…":recording?"Dừng thu âm":"Thu âm câu này";
  }
  if(micStatus)micStatus.textContent=status;
  if(playBtn)playBtn.disabled=speaking||!!recording||micPending||!!(session?.mode==="mock"&&session.played[session.items[session.index]?.id]);
}
function persist(){if(session&&uid&&!saveHistory(uid,session))historyError=true;}
function questionChanged(){questionToken++;stopMedia();revealed=false;status="";}
function finishIfNeeded(){if(session?.phase==="review"){view="review";reviewIndex=0;persist();stopTicker();} }
function move(manual=true){
  if(!session||session.phase==="review")return;
  questionChanged();advanceSession(session,Date.now(),manual);finishIfNeeded();render();
}
function tick(){
  if(!active||!session)return;
  const now=Date.now();
  if(recording&&now>=recording.until){stopRecording();status="Đã đạt giới hạn thời gian thu âm.";syncControls();}
  if(session.deadline!=null&&now>=session.deadline){
    questionChanged();catchUp(session,now);finishIfNeeded();render();return;
  }
  if(timerEl&&session.deadline!=null)timerEl.textContent=clock(remaining(session,now));
}
function startTicker(){stopTicker();if(active&&session&&session.phase!=="review")ticker=root.setInterval(tick,250);}
async function startRecording(){
  if(!active||!session||session.phase!=="question"||micPending||speaking)return;
  if(recording){stopRecording();status="Đã dừng thu âm.";syncControls();return;}
  if(!root.navigator?.mediaDevices?.getUserMedia||!root.MediaRecorder){status="Trình duyệt chưa hỗ trợ thu âm. M có thể luyện nói và tự đối chiếu.";syncControls();return;}
  const local=++micToken, current=session, item=current.items[current.index], qt=questionToken, owner=uid;
  micPending=true;status="Đang xin quyền sử dụng micrô…";syncControls();
  let stream;
  try{
    stream=await root.navigator.mediaDevices.getUserMedia({audio:true});
    if(!active||uid!==owner||session!==current||questionToken!==qt||local!==micToken){stopTracks(stream);return;}
    const recorder=new root.MediaRecorder(stream);
    const chunks=[];
    recorder.ondataavailable=e=>{if(e.data?.size)chunks.push(e.data);};
    const r={stream,recorder,until:Date.now()+Math.min(120000, current.deadline==null?item.seconds*1000:Math.max(0,current.deadline-Date.now()))};
    recorder.onstop=()=>{
      stopTracks(stream);
      if(recording===r)recording=null;
      if(uid!==owner||session!==current||!chunks.length)return;
      let url;
      try{
        const blob=new root.Blob(chunks,{type:recorder.mimeType||chunks[0].type||"audio/webm"});
        if(!blob.size)return;
        url=root.URL.createObjectURL(blob);
      }catch{return;}
      const old=recordings.get(item.id);
      if(old)try{root.URL.revokeObjectURL(old.url);}catch{}
      recordings.set(item.id,{url});current.recorded[item.id]=true;current.attempted[item.id]=true;
      if(current.phase==="review")persist();
      if(active&&((current.phase==="question"&&current.items[current.index].id===item.id)||current.phase==="review")){
        status="Bản thu đã sẵn sàng để nghe lại.";syncControls();refreshPlayback();
      }
    };
    recorder.onerror=()=>{if(recording===r){stopRecording();status="Không thu được âm thanh. Hãy kiểm tra micrô.";syncControls();}};
    recording=r;micPending=false;status="Đang thu âm…";
    recorder.start();syncControls();
  }catch(err){
    stopTracks(stream);
    if(local===micToken&&active&&session===current){micPending=false;recording=null;status="Không truy cập được micrô. Kiểm tra quyền truy cập và thiết bị.";syncControls();}
  }
}
function refreshPlayback(){
  if(!playbackHost||!session)return;
  playbackHost.replaceChildren();
  const q=view==="review"?session.items[reviewIndex]:session.items[session.index];
  const item=recordings.get(q?.id);
  if(item&&(session.mode==="practice"||view==="review")){
    const audio=$("audio");audio.controls=true;audio.src=item.url;audio.preload="metadata";
    playbackHost.append($("span","Nghe lại bản thu:","hskk-small"),audio);
  }else if(item)playbackHost.append($("span","Đã thu âm · nghe lại sau khi kết thúc đề.","hskk-small"));
}
function playChinese(text,q=null){
  if(!active||speaking||recording||micPending)return;
  if(q&&session.mode==="mock"&&session.played[q.id])return;
  const speech=root.speechSynthesis;
  if(!speech||!root.SpeechSynthesisUtterance){status="Thiết bị không hỗ trợ giọng đọc. Hãy luyện phần khác hoặc dùng chế độ luyện tập.";syncControls();return;}
  stopSpeech();const token=++speechToken;
  const utterance=new root.SpeechSynthesisUtterance(text);utterance.lang="zh-CN";utterance.rate=1;
  const voice=speech.getVoices?.().find(v=>/^zh[-_]CN/i.test(v.lang))||speech.getVoices?.().find(v=>/^zh/i.test(v.lang));
  if(voice)utterance.voice=voice;
  speaking=true;if(q)session.played[q.id]=true;
  status=voice?"Đang phát câu tiếng Trung…":"Đang thử phát giọng tiếng Trung của thiết bị…";syncControls();
  const complete=failed=>{
    if(token!==speechToken)return;
    speaking=false;
    if(failed&&q&&session)delete session.played[q.id];
    status=failed?"Không phát được giọng đọc. Kiểm tra giọng tiếng Trung và thử lại.":"Đã phát xong. Bắt đầu nói.";
    syncControls();
  };
  utterance.onend=()=>complete(false);utterance.onerror=()=>complete(true);
  try{speech.speak(utterance);}catch{complete(true);}
}
function heading(title,sub){
  const h=$("div",null,"hskk-header");h.append($("div","HSKK · 中级","hskk-eyebrow"),$("h1",title),$("p",sub,"hskk-muted"));host.append(h);
}
function panel(cls=""){const p=$("section",null,"hskk-panel "+cls);host.append(p);return p;}
function scene(q){
  const img=$("div",null,"hskk-scene");
  img.setAttribute("role","img");img.setAttribute("aria-label","Ảnh luyện miêu tả tranh câu "+q.number);
  img.style.backgroundPosition=(q.imageIndex%3)*50+"% "+(q.imageIndex<3?0:100)+"%";
  return img;
}
function promptCard(q,{showImageTitle=false}={}){
  const p=$("div",null,"hskk-prompt");
  if(q.section==="picture"){
    p.append(scene(q));
    if(showImageTitle)p.append($("p",q.zh+" · "+q.vi,"hskk-muted"));
  }else if(q.section==="answer"){
    p.append($("div",q.zh,"hskk-chinese"),$("p",q.py,"hskk-pinyin"));
    if(showImageTitle)p.append($("p",q.vi,"hskk-muted"));
  }
  return p;
}
function reference(q){
  const p=$("section",null,"hskk-reference");p.append($("h3","Đối chiếu và luyện lại"));
  if(q.section==="repeat")p.append($("p",q.zh,"hskk-chinese"),$("p",q.py,"hskk-pinyin"),$("p",q.vi));
  else{
    p.append($("p","Dàn ý: "+q.outline,"hskk-muted"));
    if(q.words)p.append($("p","Từ gợi ý: "+q.words,"hskk-pinyin"));
    if(q.section==="answer")p.append($("p",q.vi,"hskk-muted"));
    p.append($("h4","Bài nói tham khảo"),$("p",q.model,"hskk-model"),$("p",q.translation,"hskk-muted"));
  }
  p.append(btn("Nghe mẫu",()=>playChinese(q.section==="repeat"?q.zh:q.model),"secondary"));
  return p;
}
function home(){
  heading("Luyện thi nói HSKK","Trung cấp · 3 đề tự biên soạn · 42 câu luyện nói");
  const overview=panel("hskk-overview");
  for(const s of data().sections){const c=$("div",null,"hskk-metric");c.append($("strong",s.count+" câu"),$("span",s.name),$("small",Math.round(s.seconds/60)+" phút"));overview.append(c);}
  const guide=panel();guide.append($("h2","Chọn đề luyện"));const exams=$("div",null,"hskk-exams");
  data().exams.forEach((e,i)=>{
    const b=btn("",()=>{selectedExam=i;render();},"hskk-exam"+(selectedExam===i?" chosen":""));
    b.setAttribute("aria-pressed",String(selectedExam===i));b.append($("strong","Đề "+pad(i+1)),$("span",e.title));exams.append(b);
  });guide.append(exams);
  const mode=$("div",null,"hskk-modes");
  const practice=$("div",null,"hskk-mode");practice.append($("h3","Luyện từng dạng"),$("p","Nghe lại, xem lời mẫu và tự đánh giá theo khả năng."));
  const select=$("select");select.setAttribute("aria-label","Chọn phần luyện nói");
  for(const [value,label] of [["all","Cả 14 câu"],...data().sections.map(s=>[s.id,s.name])]){const opt=$("option",label);opt.value=value;select.append(opt);}
  select.value=selectedSection;select.onchange=()=>{selectedSection=select.value;};
  practice.append(select,btn("Bắt đầu luyện",()=>begin("practice"),"primary"));
  const mock=$("div",null,"hskk-mode");mock.append($("h3","Thi thử bấm giờ"),$("p","10 phút chuẩn bị + 11 phút trả lời. Ẩn gợi ý và bài mẫu đến khi kết thúc."),btn("Bắt đầu thi thử",()=>begin("mock"),"primary"));
  mode.append(practice,mock);guide.append(mode);
  const info=panel("hskk-info");info.append($("p","Đề luyện nguyên bản theo cấu trúc HSKK trung cấp truyền thống; không phải đề thi thật. Mô phỏng dùng giọng đọc tiếng Trung của thiết bị, phát theo nút bấm và chia thời gian từng câu. Không tự chấm điểm HSKK hoặc thanh điệu."));
  info.append($("p","Chỉ xin quyền mic khi m bấm Thu âm. Audio nằm trong bộ nhớ của phiên hiện tại, không tải lên mạng; chỉ lịch sử và tự đánh giá được lưu cục bộ theo tài khoản. Tải lại trang sẽ mất bài đang làm và bản thu."));
  const a=$("a","Nguồn cấu trúc chính thức · ChineseTest");a.href=data().source;a.target="_blank";a.rel="noopener noreferrer";info.append(a);
  const h=panel();h.append($("h2","Lịch sử luyện HSKK"));
  const history=readHistory(uid);
  if(!history.length)h.append($("p","Chưa có lượt luyện hoàn thành.","hskk-muted"));
  for(const x of history){
    const e=data().exams.find(v=>v.id===x.examId);if(!e)continue;
    const row=$("div",null,"hskk-history");
    const desc=$("div");desc.append($("strong",e.title+" · "+(x.mode==="mock"?"Thi thử":"Luyện tập")),$("span",new Date(x.completedAt).toLocaleString("vi-VN")+" · "+x.attempted+"/"+x.questions+" câu đã thao tác · "+x.recorded+" bản thu · "+Object.values(x.ratings||{}).filter(v=>v==="again").length+" câu cần ôn lại","hskk-small"));
    row.append(desc,btn("Ôn lại",()=>begin("practice",e,x.section||"all"),"secondary"));h.append(row);
  }
  if(historyError)h.append($("p","Không lưu được lịch sử trên thiết bị này.","hskk-alert"));
}
function begin(mode,exam=data().exams[selectedExam],section=selectedSection){
  stopMedia();clearRecordings();questionToken++;historyError=false;status="";reviewIndex=0;revealed=false;
  session=makeSession(exam,mode,section);view="session";render();startTicker();
}
function prep(){
  heading("Chuẩn bị thi nói",session.exam.title+" · xem trước câu 11–14, sau đó bắt đầu phần nghe.");
  const top=panel("hskk-timerbar");timerEl=$("strong",clock(remaining(session)),"hskk-timer");top.append($("div","Thời gian chuẩn bị còn lại"),timerEl,btn("Bắt đầu ngay (bỏ qua thời gian còn lại)",()=>move(true),"secondary"));
  const grid=panel("hskk-prep-grid");
  for(const q of session.items.filter(q=>q.section!=="repeat")){
    const card=$("article",null,"hskk-prep-card");card.append($("h3","Câu "+q.number),promptCard(q));grid.append(card);
  }
}
function sessionScreen(){
  const q=session.items[session.index], sec=data().sections.find(s=>s.id===q.section);
  heading(session.mode==="mock"?"Thi thử HSKK":"Luyện nói HSKK",session.exam.title+" · "+sec.zh+" · "+sec.name);
  const top=panel("hskk-timerbar");
  const count=$("div");count.append($("strong","Câu "+q.number+" / 14"),$("span"," · "+(session.index+1)+"/"+session.items.length+" câu trong lượt","hskk-small"));top.append(count);
  if(session.mode==="mock"){timerEl=$("strong",clock(remaining(session)),"hskk-timer");top.append(timerEl);}
  else top.append($("span","Thời lượng gợi ý: "+q.seconds+" giây","hskk-small"));
  const card=panel();
  card.append($("h2",q.section==="repeat"?"Nghe câu và nhắc lại":q.section==="picture"?"Quan sát ảnh và nói thành một đoạn":"Trả lời câu hỏi thành một đoạn"));
  if(q.section==="repeat"){
    playBtn=btn(session.mode==="mock"?"Phát câu (1 lần)":"Nghe câu",()=>playChinese(q.zh,q),"primary");
    card.append(playBtn,$("p","Nghe hết câu trước khi thu âm.","hskk-muted"));
  }else card.append(promptCard(q));
  const controls=$("div",null,"hskk-controls");
  micBtn=btn("Thu âm câu này",startRecording,"primary");controls.append(micBtn);
  micStatus=$("p",status,"hskk-status");micStatus.setAttribute("role","status");
  playbackHost=$("div",null,"hskk-playback");card.append(controls,micStatus,playbackHost);
  if(session.mode==="practice"){
    card.append(btn(revealed?"Ẩn bài mẫu":"Xem gợi ý và bài mẫu",()=>{revealed=!revealed;session.attempted[q.id]=true;render();},"secondary"));
    if(revealed){card.append(reference(q),rubric(q));}
  }
  const footer=panel("hskk-footer");
  footer.append(btn("Kết thúc lượt",()=>{if(root.confirm("Kết thúc lượt hiện tại? Các câu chưa trả lời sẽ không được tính là đã luyện.")){questionChanged();session.phase="review";session.completedAt=Date.now();session.deadline=null;finishIfNeeded();render();}},"secondary"),btn(session.index===session.items.length-1?"Hoàn thành":"Câu tiếp theo →",()=>move(true),"primary"));
  refreshPlayback();syncControls();
}
function rubric(q){
  const p=$("div",null,"hskk-rubric");p.append($("h4","Tự đánh giá (không phải điểm thi)"),$("p",q.section==="repeat"?"Đối chiếu thứ tự từ, âm tiết và thanh điệu.": "Kiểm tra đúng chủ đề, đủ ý, liên kết câu, ngữ pháp và độ trôi chảy.","hskk-muted"));
  for(const [v,label] of [["again","Cần luyện lại"],["ok","Tạm ổn"],["confident","Tự tin"]]){
    const b=btn(label,()=>{session.ratings[q.id]=v;session.attempted[q.id]=true;persist();render();},session.ratings[q.id]===v?"chosen":"secondary");b.setAttribute("aria-pressed",String(session.ratings[q.id]===v));p.append(b);
  }return p;
}
function review(){
  const s=summary(session);
  heading("Hoàn thành lượt luyện",session.exam.title+" · không quy đổi điểm thi HSKK");
  const stats=panel("hskk-overview");
  for(const [n,label] of [[s.attempted+"/"+s.questions,"Câu đã thao tác"],[s.recorded,"Câu có bản thu"],[Object.keys(s.ratings).length,"Câu tự đánh giá"]]){
    const c=$("div",null,"hskk-metric");c.append($("strong",String(n)),$("span",label));stats.append(c);
  }
  const p=panel();p.append($("h2","Xem lại từng câu"));const list=$("div",null,"hskk-question-list");
  session.items.forEach((q,i)=>{const b=btn(String(q.number),()=>{stopMedia();reviewIndex=i;status="";render();},(i===reviewIndex?"chosen ":"")+(session.ratings[q.id]==="again"?"needs-review":""));b.setAttribute("aria-label","Xem câu "+q.number);b.setAttribute("aria-pressed",String(i===reviewIndex));list.append(b);});p.append(list);
  const q=session.items[reviewIndex];p.append($("h3","Câu "+q.number+" · "+data().sections.find(x=>x.id===q.section).name),promptCard(q,{showImageTitle:true}),reference(q));
  playbackHost=$("div",null,"hskk-playback");micStatus=$("p",status,"hskk-status");p.append(playbackHost,micStatus,rubric(q));
  refreshPlayback();
  if(historyError)p.append($("p","Không lưu được lịch sử trên thiết bị này.","hskk-alert"));
  p.append(btn("Quay lại danh sách đề",()=>{stopMedia();clearRecordings();session=null;view="home";render();},"primary"));
}
function render(){
  if(!active||!host)return;
  // Dừng audio HTML đang phát trước khi thay DOM; không làm gián đoạn thu âm khi cập nhật timer.
  stopPlayback();
  timerEl=micBtn=micStatus=playBtn=playbackHost=null;
  host.replaceChildren();host.classList.add("hskk-root");
  if(view==="home"||!session)home();
  else if(view==="review")review();
  else if(session.phase==="prep")prep();
  else sessionScreen();
}
function open(element,account){
  if(!account||!element)return;
  if(uid!==account)reset();
  host=element;uid=account;active=true;
  if(session&&session.phase!=="review"){catchUp(session);finishIfNeeded();}
  render();if(session&&session.phase!=="review")startTicker();
}
function leave(){active=false;stopTicker();stopMedia();status="";questionToken++;}
function suspend(){if(!active)return;stopTicker();stopMedia();questionToken++;status="Đã dừng âm thanh khi chuyển tab.";syncControls();}
function resume(){if(active&&session&&session.phase!=="review"){tick();startTicker();}}
function reset(){leave();clearRecordings();session=null;host=null;uid=null;view="home";selectedExam=0;selectedSection="all";reviewIndex=0;historyError=false;}
root.HSKK={open,leave,suspend,resume,reset,backupError:()=>historyError?"Lịch sử HSKK chưa lưu được.": "",_test:{key,makeSession,advanceSession,catchUp,remaining,readHistory,summary,saveHistory}};
})(window);
