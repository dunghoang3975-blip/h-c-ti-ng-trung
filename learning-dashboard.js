// Giao diện học tập cục bộ. Không thay đổi đáp án hay dữ liệu giáo trình.
(function (root) {
  "use strict";
  const doc = root.document;
  const el = (tag, cls = "", value = "") => {
    const node = doc.createElement(tag);
    if (cls) node.className = cls;
    if (value !== "") node.textContent = String(value);
    return node;
  };
  const btn = (label, action, cls = "") => {
    const b = el("button", cls, label);
    b.type = "button"; b.onclick = action;
    return b;
  };
  const fmt = n => Number(n || 0).toLocaleString("vi-VN");
  const asDate = ms => new Date(ms).toLocaleString("vi-VN", {dateStyle:"short",timeStyle:"short"});
  const levels = [["all","Tất cả cấp"], ...[1,2,3,4].map(n=>[String(n),"HSK "+n])];
  const matched = (value, level) => level === "all" || Number(value) === Number(level);
  const duration = ms => {
    const minutes = Math.floor(ms / 60000);
    return minutes >= 60 ? Math.floor(minutes/60)+" giờ "+minutes%60+" phút" : minutes+" phút";
  };
  function select(label, options, value, change) {
    const wrap = el("label","study-field",label);
    const field = el("select");
    for (const [id, name] of options) {
      const opt = el("option","",name); opt.value = id; field.append(opt);
    }
    field.value = value; field.onchange = () => change(field.value);
    wrap.append(field); return wrap;
  }
  function gradeRetry(value, item) {
    const typed = String(value ?? "").trim();
    if (!typed) return false;
    switch (item.answerType) {
      case "listening-hanzi": return typeof root.HSKSkills?.gradeHanzi === "function" ? root.HSKSkills.gradeHanzi(typed,item.expected) : null;
      case "pinyin": return typeof root.HSKGradePinyin === "function" ? root.HSKGradePinyin(typed,item.expected) === 2 : null;
      case "sentence-pinyin": return typeof root.HSKGradeSentence === "function" ? root.HSKGradeSentence(typed,{zh:item.prompt,py:item.expected},"han-py") === 2 : null;
      case "sentence-hanzi": return typeof root.HSKGradeSentence === "function" ? root.HSKGradeSentence(typed,{zh:item.expected,py:item.pinyin,zhAlternatives:item.accepted},"vi-zh") === 2 : null;
      case "grammar-exact": {
        if (typeof root.HSKNormalizeGrammarAnswer !== "function") return null;
        const norm = root.HSKNormalizeGrammarAnswer, normalized = norm(typed);
        return Boolean(normalized) && [item.expected,...(item.accepted||[])].some(x=>norm(x)===normalized);
      }
      default: return typed === String(item.expected).trim();
    }
  }
  let ui = null;
  function current() { return ui?.host && ui; }
  function setTab(tab) {
    if (!current()) return;
    ui.stopAudio?.();
    ui.tab = tab; ui.retry = null; ui.message = ""; draw();
  }
  function reset() {
    if (ui) { ui.stopAudio?.(); ui.host.replaceChildren(); }
    ui = null;
  }
  function render(host, config) {
    if (!host || !config?.store) return;
    if (!ui || ui.uid !== config.uid || ui.host !== host) {
      reset();
      ui = {...config,host,tab:"overview",wordLevel:"all",wordMode:"due",
        errorLevel:"all",errorStatus:"open",page:0,retry:null,message:""};
    } else {
      Object.assign(ui,config);
      if (ui.tab !== "overview") return;
    }
    draw();
  }
  function refreshOverview() {
    if (ui?.tab === "overview") draw();
  }
  function draw() {
    if (!current()) return;
    const {host,store} = ui;
    const data = store.snapshot();
    const top = el("header","study-header");
    top.append(el("h2","","Tổng hợp học tập"),el("p","study-muted","Tiến độ, lịch ôn từ và các câu cần luyện lại."));
    const tabs = el("nav","study-tabs"); tabs.setAttribute("aria-label","Mục tổng hợp");
    for (const [id,label] of [["overview","Tiến độ"],["review","Ôn từ"],["mistakes","Sổ lỗi"]]) {
      const tab = btn(label,()=>setTab(id),ui.tab===id?"study-selected":"");
      tab.setAttribute("aria-pressed",String(ui.tab===id)); tabs.append(tab);
    }
    const body = el("div","study-body");
    const note = el("p","study-note","Sổ lỗi, lịch ôn và thống kê lưu theo tài khoản trên trình duyệt này, không đồng bộ sang thiết bị khác. Dữ liệu thống kê bắt đầu từ khi nâng cấp.");
    host.replaceChildren(top,tabs,body,note);
    if (store.error()) host.append(el("p","study-warning",store.error()));
    if (ui.tab==="overview") overview(body,data);
    else if (ui.tab==="review") review(body,data);
    else mistakes(body,data);
  }
  function metric(title,value,detail) {
    const card=el("article","study-card study-metric");
    card.append(el("span","study-muted",title),el("strong","study-value",value),el("small","study-muted",detail));
    return card;
  }
  function overview(host,data) {
    const {words,isKnown,store} = ui;
    const ids = new Set(words.map(w=>w.progressId));
    const due = store.dueIds().filter(id=>ids.has(id)).length;
    const known = words.filter(isKnown).length;
    const open = Object.values(data.mistakes).filter(m=>!m.resolvedAt).length;
    const days = Array.from({length:7},(_,i)=>{
      const d=new Date(); d.setDate(d.getDate()-(6-i));
      return {label:d.toLocaleDateString("vi-VN",{weekday:"short"}),date:store.dayKey(d.getTime()),
        ...(data.daily[store.dayKey(d.getTime())]||{})};
    });
    const sum = key=>days.reduce((n,d)=>n+(Number(d[key])||0),0);
    const attempts = sum("attempts"), correct = sum("correct");
    const cards = el("div","study-metrics");
    cards.append(metric("Từ đã thuộc",fmt(known),"/ "+fmt(words.length)+" mục từ"),
      metric("Đến hạn ôn",fmt(due),"Theo lịch ôn cá nhân"),
      metric("Tỷ lệ đúng (7 ngày)",attempts?Math.round(correct/attempts*100)+"%":"—",fmt(correct)+"/"+fmt(attempts)+" lượt trả lời"),
      metric("Thời gian học (7 ngày)",duration(sum("timeMs")),"Ước tính thời gian hoạt động"),
      metric("Câu cần ôn lại",fmt(open),"Sổ lỗi chưa hoàn thành"),
      metric("Chữ đã luyện (7 ngày)",fmt(sum("writingChars")),fmt(sum("writingChecked"))+" chữ được kiểm tra nét"),
      metric("Lượt nhận dạng nói (7 ngày)",fmt(sum("speakingAttempts")),fmt(sum("speakingMatches"))+" lượt khớp chữ mẫu"));
    const actions = el("div","study-actions");
    actions.append(btn("Ôn từ ngay",()=>setTab("review"),"main"),btn("Luyện lại câu sai",()=>setTab("mistakes")));
    const grid=el("div","study-overview-grid");
    const progress=el("section","study-card");
    progress.append(el("h3","","Tiến độ từng cấp"));
    for (const n of [1,2,3,4]) {
      const all=words.filter(w=>w.level===n), count=all.filter(isKnown).length;
      const row=el("div","study-level"), heading=el("div","study-line");
      heading.append(el("span","","HSK "+n),el("strong","",fmt(count)+" / "+fmt(all.length)));
      const bar=el("progress"); bar.max=all.length||1; bar.value=count;
      bar.setAttribute("aria-label","HSK "+n+": "+count+"/"+all.length+" từ đã thuộc");
      row.append(heading,bar); progress.append(row);
    }
    const activity=el("section","study-card");
    activity.append(el("h3","","Hoạt động 7 ngày"),el("p","study-muted","Lượt trả lời, ôn từ, luyện viết và nhận dạng nói"));
    const chart=el("div","study-chart");
    const totalFor=d=>(d.attempts||0)+(d.reviews||0)+(d.writingChars||0)+(d.speakingAttempts||0);
    const high=Math.max(1,...days.map(totalFor));
    for (const day of days) {
      const column=el("div","study-chart-column");
      const total=totalFor(day);
      const bars=el("div","study-chart-bars");
      const bar=el("div","study-chart-bar");
      bar.style.height=(total/high*100)+"%";
      bars.append(bar);
      column.title=day.date+": "+fmt(day.attempts)+" lượt trả lời, "+fmt(day.reviews)+" lượt ôn, "+fmt(day.writingChars)+" chữ viết, "+fmt(day.speakingAttempts)+" lượt nhận dạng";
      column.append(el("span","study-chart-count",fmt(total)),bars,el("span","study-muted",day.label));
      chart.append(column);
    }
    activity.append(chart); grid.append(progress,activity);
    host.append(cards,actions,grid);
  }
  function review(host,data) {
    const {words,store,isKnown} = ui;
    const map=new Map(words.filter(w=>w.progressId).map(w=>[w.progressId,w]));
    const due=store.dueIds().map(id=>map.get(id)).filter(Boolean).filter(w=>matched(w.level,ui.wordLevel));
    const fresh=words.filter(w=>w.progressId && !data.reviews[w.progressId] && !isKnown(w) && matched(w.level,ui.wordLevel));
    const controls=el("div","study-actions");
    controls.append(select("Cấp HSK",levels,ui.wordLevel,v=>{ui.wordLevel=v;ui.message="";draw();}),
      select("Danh sách",[["due","Đến hạn ("+due.length+")"],["new","Từ chưa có lịch ("+fresh.length+")"]],ui.wordMode,v=>{ui.wordMode=v;ui.message="";draw();}));
    host.append(controls);
    const queue=ui.wordMode==="due"?due:fresh, w=queue[0];
    if (ui.message) host.append(el("p","study-feedback study-good",ui.message));
    if (!w) {
      const empty=el("section","study-card");
      empty.append(el("h3","",ui.wordMode==="due"?"Đã ôn hết từ đến hạn":"Không còn từ mới trong cấp đã chọn"),
        el("p","study-muted",ui.wordMode==="due"?"Có thể chuyển sang danh sách từ chưa có lịch ôn.":"Chọn cấp khác hoặc xem danh sách đến hạn."));
      host.append(empty); return;
    }
    const card=el("section","study-card study-review-card");
    card.append(el("p","study-muted","HSK "+w.level+" · Còn "+fmt(queue.length)+" từ"),el("div","study-han",w.h),
      btn("Nghe phát âm",()=>ui.speak?.(w.h)));
    const info=el("div","study-answer");
    info.append(el("p","study-pinyin",w.p),el("p","study-meaning",w.m));
    info.hidden=true;
    const ratings=el("div","study-ratings"); ratings.hidden=true;
    let answered=false;
    for (const [id,label,desc] of [["again","Quên","Ôn lại sau 10 phút"],["hard","Khó","Khoảng cách ngắn"],["good","Nhớ","Tăng khoảng cách"],["easy","Dễ","Tăng nhanh hơn"]]) {
      const b=btn(label,()=>{
        if (answered) return;
        answered=true;
        const ok=store.rateWord(w.progressId,id);
        const r=store.snapshot().reviews[w.progressId];
        ui.message=ok&&r ? w.h+" · Ôn lại: "+asDate(r.dueAt) : "Chưa lưu được lịch ôn vào trình duyệt.";
        draw();
      },"study-rating "+(id==="again"?"study-again":id==="easy"?"study-easy":""));
      b.append(el("small","",desc)); ratings.append(b);
    }
    const reveal=btn("Hiện Pinyin và nghĩa",()=>{info.hidden=false;ratings.hidden=false;reveal.hidden=true;},"main");
    card.append(info,reveal,ratings,el("p","study-muted","Tự đánh giá mức độ nhớ để đặt lịch ôn tiếp theo. Không thay đổi trạng thái đã thuộc."));
    host.append(card);
  }
  function filteredMistakes(data) {
    return Object.values(data.mistakes).filter(m=>matched(m.level,ui.errorLevel)&&
      (ui.errorStatus==="all" || (ui.errorStatus==="open"?!m.resolvedAt:Boolean(m.resolvedAt))))
      .sort((a,b)=>b.count-a.count || b.lastWrongAt-a.lastWrongAt);
  }
  function startRetry(ids) {
    if (!ids.length) return;
    ui.retry={ids,index:0}; ui.message=""; draw();
  }
  function mistakes(host,data) {
    if (ui.retry) { retry(host,data); return; }
    const list=filteredMistakes(data);
    const controls=el("div","study-actions");
    controls.append(select("Cấp HSK",levels,ui.errorLevel,v=>{ui.errorLevel=v;ui.page=0;draw();}),
      select("Trạng thái",[["open","Chưa hoàn thành"],["done","Đã luyện đúng"],["all","Tất cả"]],ui.errorStatus,v=>{ui.errorStatus=v;ui.page=0;draw();}));
    const batch=btn("Ôn "+Math.min(10,list.length)+" câu",()=>startRetry(list.slice(0,10).map(m=>m.id)),"main");
    batch.disabled=!list.length; controls.append(batch); host.append(controls);
    if (ui.message) host.append(el("p","study-feedback",ui.message));
    host.append(el("p","study-muted",fmt(list.length)+" câu · Ưu tiên câu sai nhiều lần."));
    if (!list.length) {
      const empty=el("section","study-card");
      empty.append(el("h3","","Không có câu lỗi trong danh sách"),
        el("p","study-muted","Câu trả lời sai trong các bài luyện sẽ tự xuất hiện ở đây."));
      host.append(empty); return;
    }
    const pageSize=15, pages=Math.ceil(list.length/pageSize);
    ui.page=Math.min(ui.page,pages-1);
    const cards=el("div","study-mistakes");
    for (const m of list.slice(ui.page*pageSize,(ui.page+1)*pageSize)) {
      const card=el("article","study-card study-error-card");
      const meta=el("div","study-line");
      meta.append(el("span","study-muted",m.kind+" · "+(m.level?"HSK "+m.level:"Không phân cấp")),
        el("span",m.resolvedAt?"study-good":"study-bad",m.resolvedAt?"Đã luyện đúng":"Sai "+fmt(m.count)+" lần"));
      card.append(meta,el("p","study-prompt",m.prompt),el("p","study-muted","Lần sai gần nhất: "+(m.actual||"Bỏ trống")),
        btn("Ôn câu này",()=>startRetry([m.id])));
      cards.append(card);
    }
    host.append(cards);
    if (pages>1) {
      const nav=el("div","study-actions");
      const prev=btn("Trang trước",()=>{ui.page--;draw();}), next=btn("Trang sau",()=>{ui.page++;draw();});
      prev.disabled=ui.page===0;next.disabled=ui.page===pages-1;
      nav.append(prev,el("span","",fmt(ui.page+1)+"/"+fmt(pages)),next);host.append(nav);
    }
  }
  function retry(host,data) {
    const session=ui.retry, m=data.mistakes[session.ids[session.index]];
    if (!m) { ui.retry=null;draw();return; }
    const card=el("section","study-card study-retry-card");
    let audioRequested=false;
    const needsAudio=Boolean(m.context && m.kind.startsWith("Nghe"));
    const exit=btn("← Về sổ lỗi",()=>{ui.stopAudio?.();ui.retry=null;draw();});
    card.append(exit,el("p","study-muted","Câu "+(session.index+1)+"/"+session.ids.length+" · "+m.kind+(m.level?" · HSK "+m.level:"")));
    if (m.context) {
      if (m.kind.startsWith("Nghe")) {
        const audio=el("div","study-actions");
        audio.append(btn(m.kind==="Nghe hiểu"?"Nghe đoạn văn":"Nghe từ",()=>{ui.speak?.(m.context);audioRequested=true;}),btn("Tạm dừng / Tiếp tục",()=>ui.pauseAudio?.()),btn("Dừng âm thanh",()=>ui.stopAudio?.()));
        card.append(audio);
      } else card.append(el("p","study-context",m.context));
    }
    card.append(el("h3","study-prompt",m.prompt));
    const controls=el("div","study-retry-controls"), result=el("div","study-feedback");
    result.setAttribute("aria-live","polite"); result.hidden=true;
    const next=btn(session.index+1<session.ids.length?"Câu tiếp theo":"Về sổ lỗi",()=>{
      ui.stopAudio?.();
      if (++session.index===session.ids.length) {ui.retry=null;ui.message="Đã hoàn thành lượt luyện lại.";}
      draw();
    },"main");next.hidden=true;
    let submitted=false;
    function check(value) {
      if (submitted) return;
      const typed=String(value??"").trim();
      if (!typed) {result.textContent="Nhập câu trả lời trước khi chấm.";result.hidden=false;return;}
      if (needsAudio&&!audioRequested) {result.textContent="Bấm nghe trước khi trả lời.";result.hidden=false;return;}
      const correct=gradeRetry(typed,m);
      if (correct===null) {result.textContent="Chưa tải được bộ chấm. Hãy tải lại trang.";result.hidden=false;return;}
      submitted=true;
      const saved=ui.store.record({...m,actual:typed,correct,retry:true});
      for (const node of controls.querySelectorAll("button, input")) node.disabled=true;
      result.className="study-feedback "+(correct?"study-good":"study-bad");
      result.replaceChildren(el("strong","",correct?"Chính xác.":"Chưa khớp đáp án."),el("p","","Đáp án: "+m.expected));
      if (m.explanation) result.append(el("p","",m.explanation));
      if (!saved) result.append(el("p","study-warning","Chưa lưu được kết quả vào trình duyệt."));
      result.hidden=false;next.hidden=false;
    }
    const options=[...new Set(m.options||[])];
    if (m.answerType==="choice"&&options.length>=2&&options.includes(m.expected)) {
      // Đảo lựa chọn bằng Fisher–Yates, không lộ vị trí đáp án cũ.
      for (let i=options.length-1;i>0;i--) {const j=Math.floor(Math.random()*(i+1));[options[i],options[j]]=[options[j],options[i]];}
      for (const option of options) controls.append(btn(option,()=>check(option),"study-option"));
    } else {
      const input=el("input");input.type="text";input.placeholder="Nhập câu trả lời";input.setAttribute("aria-label","Câu trả lời");
      input.onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing){e.preventDefault();check(input.value);}};
      controls.append(input,btn("Chấm đáp án",()=>check(input.value),"main"));
    }
    card.append(controls,result,next);host.append(card);
  }
  root.HSKDashboard={render,reset,refreshOverview,gradeRetry};
})(window);
