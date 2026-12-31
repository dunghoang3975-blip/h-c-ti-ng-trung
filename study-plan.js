// Lộ trình cá nhân: chỉ đọc tiến độ HSK hiện có, lưu checklist vào khóa riêng.
(function(root){
  "use strict";
  const doc=root.document;
  const SKILLS={grammar:"Ngữ pháp",listening:"Nghe hiểu / chính tả",reading:"Đọc hiểu",translation:"Dịch Việt–Trung",pinyin:"Pinyin",vocab:"Từ vựng",writing:"Viết chữ Hán",speaking:"Luyện nói"};
  const rotation=["grammar","listening","reading","translation","writing","speaking"];
  const labels={review:"Ôn từ SRS đến hạn",new:"Học từ chưa thuộc",mistakes:"Luyện lại câu sai",mock:"Luyện một phần / chữa đề thi thử",...SKILLS};
  const dayKey=d=>{const x=new Date(d);return [x.getFullYear(),String(x.getMonth()+1).padStart(2,"0"),String(x.getDate()).padStart(2,"0")].join("-");};
  function parseDay(s){
    if(typeof s!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(s))return null;
    const [y,m,d]=s.split("-").map(Number),date=new Date(y,m-1,d,12);
    return dayKey(date)===s?date:null;
  }
  function shift(s,n){const d=parseDay(s);if(!d)return "";d.setDate(d.getDate()+n);return dayKey(d);}
  function dates(start,end){
    if(!parseDay(start)||!parseDay(end)||start>end)return [];
    const list=[];for(let d=start;d<=end&&list.length<366;d=shift(d,1))list.push(d);
    return list;
  }
  function eligible(day,days){const d=parseDay(day)?.getDay();return d!=null&&(days===7||(d!==0&&(days===6||d!==6)));}
  function validConfig(c,today){
    return !!c&&[1,2,3,4].includes(c.level)&&["target","foundation"].includes(c.scope)&&
      Number.isInteger(c.minutes)&&c.minutes>=15&&c.minutes<=120&&[5,6,7].includes(c.days)&&
      !!parseDay(c.start)&&!!parseDay(c.end)&&c.start<=today&&c.end>=today&&c.end<=shift(today,364);
  }
  function scopeLevels(c){return c.scope==="foundation"?Array.from({length:c.level},(_,i)=>i+1):[c.level];}
  function newCapacity(minutes){return Math.floor(Math.floor(minutes*.4)/2);}
  function metrics(config,words,isKnown,snapshot,now){
    const today=dayKey(now),levels=scopeLevels(config), rows=levels.map(level=>({level,total:0,known:0,due:0,mistakes:0}));
    const byLevel=new Map(rows.map(r=>[r.level,r]));
    const seen=new Set();
    for(const w of words||[]){
      const r=byLevel.get(Number(w.level));if(!r||typeof w.progressId!=="string"||!w.progressId||seen.has(w.progressId))continue;
      seen.add(w.progressId);r.total++;if(isKnown(w))r.known++;
      const review=snapshot?.reviews?.[w.progressId];
      if(Number.isFinite(review?.dueAt)&&review.dueAt<=now)r.due++;
    }
    for(const item of Object.values(snapshot?.mistakes||{})){
      const r=byLevel.get(Number(item?.level));if(r&&!item.resolvedAt)r.mistakes++;
    }
    const weak=[];
    // Chỉ dùng kết quả có đáp án; viết/nói không phải điểm đọc hiểu/phát âm.
    for(const id of ["vocab","pinyin","grammar","reading","listening","translation"]){
      for(const level of levels){
        let attempts=0,correct=0;
        for(const day of dates(shift(today,-29),today)){
          const v=snapshot?.daily?.[day]?.skills?.[id]?.[level];
          const a=Math.max(0,Number(v?.attempts)||0),c=Math.max(0,Math.min(a,Number(v?.correct)||0));
          if(Number.isFinite(a)&&Number.isFinite(c)){attempts+=a;correct+=c;}
        }
        if(attempts>=5&&correct/attempts<.65)weak.push({id,level,attempts,correct,rate:correct/attempts});
      }
    }
    weak.sort((a,b)=>a.rate-b.rate||b.attempts-a.attempts||b.level-a.level);
    for(const r of rows)r.remaining=r.total-r.known;
    const total=k=>rows.reduce((n,r)=>n+r[k],0);
    const studyDays=dates(today,config.end).filter(d=>eligible(d,config.days)).length;
    return {rows,total:total("total"),known:total("known"),remaining:total("remaining"),due:total("due"),mistakes:total("mistakes"),weak,studyDays,capacity:studyDays*newCapacity(config.minutes)};
  }
  function focusFor(c,day){
    const index=dates(c.start,day).filter(d=>eligible(d,c.days)).length-1;
    return index>=0&&(index+1)%7===0?"mock":rotation[Math.max(0,index)%rotation.length];
  }
  function tasksFor(c,m,today){
    if(today>c.end||today<c.start||!eligible(today,c.days))return [];
    const tasks=[];let left=c.minutes;
    function add(id,level,minutes,count=0){
      if(!Number.isInteger(minutes)||minutes<=0||minutes>left)return;
      tasks.push({id,level,minutes,count});left-=minutes;
    }
    // Giữ ít nhất một khối kỹ năng; chỉ chọn một cấp mỗi nhiệm vụ để mở đúng bộ lọc.
    const due=[...m.rows].sort((a,b)=>b.due-a.due||a.level-b.level)[0];
    if(due?.due){const n=Math.min(due.due,Math.floor(c.minutes*.25)*2);add("review",due.level,Math.ceil(n/2),n);}
    const fresh=m.rows.find(r=>r.remaining>0);
    if(fresh&&m.studyDays){
      const n=Math.min(fresh.remaining,newCapacity(c.minutes),Math.ceil(m.remaining/m.studyDays));
      add("new",fresh.level,n*2,n);
    }
    const errors=[...m.rows].sort((a,b)=>b.mistakes-a.mistakes||a.level-b.level)[0];
    if(errors?.mistakes){const n=Math.min(errors.mistakes,Math.floor(c.minutes*.15/1.5));add("mistakes",errors.level,Math.ceil(n*1.5),n);}
    const focus=focusFor(c,today),weak=m.weak[0];
    if(focus==="mock")add("mock",c.level,left);
    else if(weak&&left>=16){
      const minutes=Math.floor(left*.6);
      add(weak.id,weak.level,minutes);
      if(focus===weak.id&&weak.level===c.level)add(rotation[(rotation.indexOf(focus)+1)%rotation.length],c.level,left);
      else add(focus,c.level,left);
    } else if(weak)add(weak.id,weak.level,left);
    else add(focus,c.level,left);
    return tasks.map((t,i)=>({...t,key:String(i)+":"+t.id+":"+t.level}));
  }
  const empty=()=>({version:1,config:null,entries:{}});
  function safeState(raw){
    if(!raw||raw.version!==1||typeof raw.entries!=="object"||!raw.entries||Array.isArray(raw.entries))throw Error("Dữ liệu lộ trình không hợp lệ");
    for(const [day,entry] of Object.entries(raw.entries)){
      if(!parseDay(day)||!entry||![1,2,3,4].includes(entry.level)||!Array.isArray(entry.tasks)||entry.tasks.length<1||entry.tasks.length>6||
        !entry.done||typeof entry.done!=="object"||Array.isArray(entry.done)||
        !entry.tasks.every(t=>t&&Object.prototype.hasOwnProperty.call(labels,t.id)&&[1,2,3,4].includes(t.level)&&typeof t.key==="string"&&Number.isInteger(t.minutes)&&t.minutes>0&&t.minutes<=120&&Number.isInteger(t.count)&&t.count>=0)||
        new Set(entry.tasks.map(t=>t.key)).size!==entry.tasks.length)throw Error("Checklist đã lưu không hợp lệ");
    }
    return raw;
  }
  function createStore(storage,uid){
    const key="hsk.studyplan.v1:"+encodeURIComponent(uid);
    let data=empty(),error="",memoryOnly=false;
    function read(){
      if(memoryOnly)return data;
      try{
        if(!storage)throw Error("Không có bộ nhớ trình duyệt");
        const raw=storage.getItem(key);data=raw?safeState(JSON.parse(raw)):empty();
      }catch(e){memoryOnly=true;error="Không đọc được lộ trình đã lưu; chỉ lưu tạm trong phiên này. "+e.message;}
      return data;
    }
    function change(fn){
      read();fn(data);
      // Lịch sử checklist giữ 365 ngày gần nhất theo số ngày đã lập.
      const keys=Object.keys(data.entries).sort();for(const d of keys.slice(0,Math.max(0,keys.length-365)))delete data.entries[d];
      if(!memoryOnly)try{storage.setItem(key,JSON.stringify(data));}catch(e){memoryOnly=true;error="Không lưu được lộ trình; chỉ lưu tạm trong phiên này. "+e.message;}
      return data;
    }
    return {read,change,key,error:()=>error};
  }
  const el=(tag,cls="",value="")=>{const n=doc.createElement(tag);if(cls)n.className=cls;if(value!=="")n.textContent=String(value);return n;};
  const btn=(label,fn,cls="")=>{const n=el("button","plan-btn "+cls,label);n.type="button";n.onclick=fn;return n;};
  const fmt=n=>Number(n).toLocaleString("vi-VN");
  const dateLabel=d=>parseDay(d)?.toLocaleDateString("vi-VN")||d;
  const field=(label,input)=>{const n=el("label","plan-field",label);n.append(input);return n;};
  function select(items,value){const n=el("select");for(const [v,l] of items){const o=el("option","",l);o.value=v;n.append(o);}n.value=String(value);return n;}
  function initial(today){return {level:4,scope:"target",start:today,end:shift(today,59),minutes:45,days:7};}
  function description(t){
    if(t.id==="review")return "Ôn "+t.count+" từ trong hàng đợi đến hạn, chọn mức nhớ thực tế.";
    if(t.id==="new")return "Học "+t.count+" từ chưa thuộc; chỉ đánh dấu đã thuộc khi thực sự nhớ.";
    if(t.id==="mistakes")return "Làm lại "+t.count+" câu chưa sửa trong sổ lỗi.";
    if(t.id==="mock")return "Chọn đề HSK phù hợp, làm một phần hoặc phân tích đáp án trong thời lượng này. Thi cả đề có thể cần nhiều thời gian hơn.";
    return "Luyện "+labels[t.id].toLowerCase()+" theo cấp được chỉ định; chọn bài phù hợp trong khu luyện.";
  }
  let ui=null;
  function ready(){return ui?.config.progressReady?.()===true;}
  function measure(c,now){return metrics(c,ui.config.words,ui.config.isKnown,ui.config.study.snapshot(),now);}
  function reset(){if(ui?.host)ui.host.replaceChildren();ui=null;}
  function leave(){if(ui){ui.host.replaceChildren();ui.active=false;}}
  function open(host,config){
    if(!host||!config?.uid||!config.study)return;
    if(!ui||ui.config.uid!==config.uid||ui.host!==host){
      reset();let storage=null;try{storage=root.localStorage;}catch(_){}
      ui={host,config,store:createStore(storage,config.uid),active:true};
    }else{ui.config=config;ui.active=true;}
    draw();
  }
  function refresh(){if(ui?.active)draw();}
  function draw(){
    if(!ui?.active)return;
    const cur=ui,now=Date.now(),today=dayKey(now),data=cur.store.read(),c=data.config,active=validConfig(c,today);
    const host=cur.host,header=el("header","plan-header");
    header.append(el("h2","","Lộ trình học cá nhân"),el("p","plan-muted","Lập kế hoạch theo mục tiêu HSK 1–4, thời gian và tiến độ học hiện có."));
    const form=el("form","plan-panel"),grid=el("div","plan-form");
    const base=c&&[1,2,3,4].includes(c.level)?{...initial(today),...c}:initial(today);
    const level=select([1,2,3,4].map(v=>[v,"HSK "+v]),base.level);
    const scope=select([["target","Chỉ cấp mục tiêu"],["foundation","Từ HSK 1 đến cấp mục tiêu"]],base.scope);
    const minutes=select([15,20,30,45,60,90,120].map(v=>[v,v+" phút"]),base.minutes);
    const days=select([[7,"Cả tuần"],[6,"Thứ 2–thứ 7"],[5,"Thứ 2–thứ 6"]],base.days);
    const date=el("input");date.type="date";date.min=today;date.max=shift(today,364);date.required=true;date.value=active?base.end:shift(today,59);
    grid.append(field("Mục tiêu",level),field("Phạm vi từ và kỹ năng",scope),field("Thời gian mỗi ngày học",minutes),field("Lịch học",days),field("Ngày hoàn thành",date));
    const presets=el("div","plan-actions");
    for(const n of [30,60,90])presets.append(btn(n+" ngày",()=>{date.value=shift(dayKey(Date.now()),n-1);}));
    const submit=el("button","plan-btn primary",active?"Lưu mục tiêu":"Tạo lộ trình");submit.type="submit";
    const message=el("p","plan-muted",active?"Đổi mục tiêu sẽ tạo checklist hôm nay mới; các ngày trước và tiến độ HSK giữ nguyên.":"Mặc định gợi ý HSK 4, 60 ngày. Có thể đổi tùy ý.");
    const status=el("p","plan-message");status.setAttribute("role","status");
    form.append(el("h3","","Thiết lập mục tiêu"),grid,presets,message,submit,status);
    form.onsubmit=e=>{
      e.preventDefault();if(ui!==cur||!cur.active)return;
      const t=dayKey(Date.now()),next={level:Number(level.value),scope:scope.value,minutes:Number(minutes.value),days:Number(days.value),start:t,end:date.value};
      if(!validConfig(next,t)){status.textContent="Chọn ngày từ hôm nay đến tối đa 365 ngày và cấu hình hợp lệ.";return;}
      const previous=cur.store.read().config;
      if(previous&&["level","scope","minutes","days","end"].every(k=>previous[k]===next[k])){draw();return;}
      cur.store.change(s=>{s.config=next;delete s.entries[t];});draw();
    };
    host.replaceChildren(header,form);
    if(!active){
      if(c)host.append(el("p","plan-note","Mục tiêu đã hết hạn hoặc không hợp lệ. Đặt mục tiêu mới để tiếp tục; lịch sử vẫn còn."));
      renderHistory(host,data,today);
      if(cur.store.error())host.append(el("p","plan-warning",cur.store.error()));
      return;
    }
    if(!ready()){
      const waiting=el("section","plan-panel");
      waiting.append(el("h3","","Chờ tiến độ hiện có"),el("p","plan-muted","Chưa xác nhận được dữ liệu tiến độ. Không tính người học là chưa thuộc từ nào khi dữ liệu chưa sẵn sàng."),btn("Cập nhật số liệu",draw));
      host.append(waiting);renderHistory(host,data,today);if(cur.store.error())host.append(el("p","plan-warning",cur.store.error()));return;
    }
    const m=measure(c,now);
    const summary=el("section","plan-panel"),stats=el("div","plan-stats");
    const metric=(label,value,detail)=>{const x=el("div","plan-stat");x.append(el("span","plan-muted",label),el("strong","",value),el("small","plan-muted",detail));return x;};
    stats.append(metric("Từ đã đánh dấu thuộc",fmt(m.known)+" / "+fmt(m.total),fmt(m.remaining)+" mục từ còn lại"),
      metric("Ngày học còn lại",fmt(m.studyDays),"Đến "+dateLabel(c.end)),
      metric("Ôn đến hạn",fmt(m.due),"SRS trong phạm vi mục tiêu"),
      metric("Lỗi cần luyện lại",fmt(m.mistakes),"Từ sổ lỗi hiện có"));
    const bar=el("progress","plan-progress");bar.max=Math.max(1,m.total);bar.value=m.known;bar.setAttribute("aria-label","Từ đã đánh dấu thuộc");
    summary.append(el("h3","","Tiến độ mục tiêu"),stats,bar);
    const math=m.studyDays?Math.ceil(m.remaining/m.studyDays):m.remaining;
    summary.append(el("p",m.remaining>m.capacity?"plan-warning":"plan-note",
      m.remaining>m.capacity?"Mục tiêu từ vựng đang vượt dự tính: cần khoảng "+fmt(math)+" từ/ngày học nhưng ngân sách cho khoảng "+newCapacity(c.minutes)+" từ/ngày. Hãy tăng thời gian hoặc kéo dài hạn.":
        "Dự tính cần "+fmt(math)+" từ/ngày học; sức chứa tối đa ước tính "+fmt(m.capacity)+" từ trong các ngày còn lại."));
    summary.append(el("p","plan-muted","Ước tính 2 phút/từ mới, 30 giây/từ ôn, 1,5 phút/câu sai; dành tối đa 40% thời gian cho từ mới. Không dự đoán điểm thi hoặc bảo đảm đỗ."));
    if(m.weak.length){const w=m.weak[0];summary.append(el("p","plan-note","Ưu tiên "+SKILLS[w.id]+" HSK "+w.level+": "+w.correct+"/"+w.attempts+" ("+Math.round(w.rate*100)+"%) trong 30 ngày gần nhất."));}
    else summary.append(el("p","plan-muted","Chưa có kỹ năng nào dưới 65% với ít nhất 5 lượt chấm trong 30 ngày gần đây. Điều này không khẳng định đã thành thạo."));
    host.append(summary);
    if(!data.entries[today]){
      const tasks=tasksFor(c,m,today);
      if(tasks.length)cur.store.change(s=>{if(!s.entries[today])s.entries[today]={level:c.level,tasks,done:{}};});
    }
    const entry=cur.store.read().entries[today],daily=el("section","plan-panel");
    daily.append(el("h3","","Hôm nay · "+dateLabel(today)));
    if(!entry){
      daily.append(el("p","plan-note","Hôm nay là ngày nghỉ theo lịch. Có thể điều chỉnh lịch nếu muốn học.")); 
    }else{
      const done=entry.tasks.filter(t=>entry.done[t.key]===true);
      const count=el("p","plan-note",done.length+"/"+entry.tasks.length+" nhiệm vụ · "+done.reduce((n,t)=>n+t.minutes,0)+"/"+entry.tasks.reduce((n,t)=>n+t.minutes,0)+" phút theo kế hoạch.");
      daily.append(count);
      for(const t of entry.tasks){
        const row=el("div","plan-task"),check=el("input");check.type="checkbox";check.checked=entry.done[t.key]===true;
        const title=field(labels[t.id]+" · HSK "+t.level+" · "+t.minutes+" phút",check);title.className="plan-check";
        check.onchange=()=>{if(ui!==cur||!cur.active)return;const d=dayKey(Date.now());if(d!==today){draw();return;}
          const latest=cur.store.read().entries[d];if(!latest?.tasks.some(x=>x.key===t.key&&x.minutes===t.minutes&&x.count===t.count)){draw();return;}
          const updated=cur.store.change(s=>{s.entries[d].done[t.key]=check.checked;}).entries[d];
          const completed=updated.tasks.filter(x=>updated.done[x.key]===true);
          count.textContent=completed.length+"/"+updated.tasks.length+" nhiệm vụ · "+completed.reduce((n,x)=>n+x.minutes,0)+"/"+updated.tasks.reduce((n,x)=>n+x.minutes,0)+" phút theo kế hoạch.";
          if(cur.store.error())draw();
        };
        row.append(title,el("p","plan-muted",description(t)),btn("Mở bài luyện",()=>{if(ui===cur&&cur.active)cur.config.onTask?.(t);}));
        daily.append(row);
      }
      daily.append(el("p","plan-muted","Checklist tự đánh dấu, không tự tăng số từ thuộc hay điểm HSK. Nhiệm vụ cố định trong ngày; ngày học tiếp theo tự tính lại theo tiến độ mới."));
    }
    daily.append(btn("Cập nhật số liệu",draw));host.append(daily);
    const week=el("section","plan-panel"),list=el("div","plan-calendar");
    week.append(el("h3","","7 ngày sắp tới"),el("p","plan-muted","Chủ đề dự kiến; số từ, SRS và kỹ năng sẽ được tính lại khi mở từng ngày học."));
    for(const d of dates(today,shift(today,6))){
      const item=el("div","plan-day"),name=d>c.end?"Sau hạn":eligible(d,c.days)?labels[focusFor(c,d)]:"Nghỉ";
      item.append(el("strong","",dateLabel(d)),el("span","",name));list.append(item);
    }
    week.append(list);host.append(week);renderHistory(host,cur.store.read(),today);
    if(cur.store.error())host.append(el("p","plan-warning",cur.store.error()));
    host.append(el("p","plan-muted","Mục tiêu và checklist lưu riêng theo tài khoản trên trình duyệt này, không đồng bộ sang thiết bị khác."));
  }
  function renderHistory(host,data,today){
    const history=Object.entries(data.entries).filter(([d])=>d<today).sort((a,b)=>b[0].localeCompare(a[0])).slice(0,30);
    if(!history.length)return;
    const section=el("section","plan-panel");section.append(el("h3","","Lịch sử 30 ngày đã lập"));
    for(const [day,entry] of history){
      const n=entry.tasks.filter(t=>entry.done[t.key]===true).length;
      const row=el("div","plan-history");row.append(el("span","",dateLabel(day)+" · HSK "+entry.level),el("strong","",n+"/"+entry.tasks.length+" nhiệm vụ"));
      section.append(row);
    }
    host.append(section);
  }
  root.HSKStudyPlan={open,leave,reset,refresh,backupError:()=>ui?.store.error()||"",_test:{dayKey,parseDay,shift,dates,eligible,validConfig,scopeLevels,metrics,tasksFor,focusFor,newCapacity,createStore}};
})(window);
