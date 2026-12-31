// Phase 13: explicit allowlist, account-bound file, non-destructive local restore.
// No Firebase writes, credentials, network requests, arbitrary storage keys, or content edits.
(function(root){
"use strict";
const FORMAT="hsk-study-backup",VERSION=1,MAX_BYTES=12*1024*1024;
const modules=["study","mock","hskk","grammar","plan"];
const prefixes={study:"hsk:study:v1:",mock:"hsk.mock.v1:",hskk:"hsk.hskk.v1:",grammar:"hsk.grammardeep.v1:",plan:"hsk.studyplan.v1:"};
const names={known:"Từ đã thuộc / khóa tiến độ",reviews:"Lịch ôn SRS",mistakes:"Sổ lỗi",daily:"Thống kê ngày",mock:"Lịch sử thi thử HSK",draft:"Bài thi HSK đang lưu",hskk:"Lịch sử HSKK",read:"Chuyên đề đã đọc",attempts:"Câu ngữ pháp đã luyện",config:"Mục tiêu lộ trình",entries:"Checklist theo ngày",device:"Kỷ lục trò chơi (thiết bị)"};
const map=v=>v!==null&&typeof v==="object"&&!Array.isArray(v);
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const clone=v=>JSON.parse(JSON.stringify(v));
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const num=v=>typeof v==="number"&&Number.isFinite(v)&&v>=0;
const int=v=>Number.isSafeInteger(v)&&v>=0;
const stamp=v=>num(v)&&v<=8640000000000000;
const str=v=>typeof v==="string";
const notEmpty=v=>str(v)&&v.length>0;
const level=v=>[1,2,3,4].includes(v);
const bool=v=>typeof v==="boolean";
const dict=(v,check)=>map(v)&&Object.entries(v).every(([k,x])=>notEmpty(k)&&check(x,k));
const dateKey=v=>{
  if(!str(v)||!/^\d{4}-\d{2}-\d{2}$/.test(v))return false;
  const d=new Date(v+"T12:00:00Z");return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===v;
};
function requireValue(ok,label){if(!ok)throw Error("Dữ liệu không hợp lệ: "+label);}
function safeTree(tree){
  let nodes=0;
  const walk=(v,depth)=>{
    requireValue(++nodes<=500000&&depth<=24,"file quá phức tạp");
    if(v===null||bool(v)||str(v))return;
    if(typeof v==="number"){requireValue(Number.isFinite(v),"số không hữu hạn");return;}
    requireValue(map(v)||Array.isArray(v),"kiểu dữ liệu");
    for(const [k,x] of Object.entries(v)){
      requireValue(!["__proto__","prototype","constructor"].includes(k),"tên thuộc tính không an toàn");
      walk(x,depth+1);
    }
  };walk(tree,0);
}
const textMap=x=>dict(x,str);
const optional=(value,check)=>value===undefined||check(value);
const maybeStamp=v=>v===null||stamp(v);
function validateStudy(v){
  requireValue(map(v)&&v.version===1&&bool(v.localOnly)&&dict(v.known,bool),"tiến độ từ");
  requireValue(dict(v.reviews,x=>map(x)&&stamp(x.dueAt)&&Number.isInteger(x.step)&&x.step>=-1&&x.step<=6&&num(x.intervalDays)&&maybeStamp(x.lastReviewAt)&&int(x.lapses)),"SRS");
  requireValue(dict(v.mistakes,(x,k)=>map(x)&&x.id===k&&notEmpty(x.kind)&&Number.isInteger(x.level)&&x.level>=0&&x.level<=4&&str(x.prompt)&&str(x.expected)&&str(x.actual)&&int(x.count)&&x.count>0&&
    stamp(x.lastWrongAt)&&optional(x.firstWrongAt,stamp)&&optional(x.resolvedAt,maybeStamp)&&optional(x.lastCorrectAt,maybeStamp)&&
    ["wordId","answerType","pinyin","context","explanation"].every(f=>optional(x[f],str))&&["accepted","options"].every(f=>optional(x[f],a=>Array.isArray(a)&&a.every(str)))),"sổ lỗi");
  requireValue(dict(v.daily,(x,k)=>dateKey(k)&&map(x)&&["attempts","correct","reviews","timeMs","writingChars","writingChecked","writingMistakes","speakingAttempts","speakingMatches"].every(f=>optional(x[f],num))&&
    (x.correct||0)<=(x.attempts||0)&&optional(x.skills,s=>dict(s,l=>dict(l,b=>map(b)&&num(b.attempts)&&num(b.correct)&&b.correct<=b.attempts)))),"thống kê ngày");
}
function validHistory(a,max,predicate){
  return Array.isArray(a)&&a.length<=max&&a.every(x=>map(x)&&notEmpty(x.id)&&predicate(x));
}
function validateMock(v){
  requireValue(map(v)&&validHistory(v.history,60,r=>level(r.level)&&stamp(r.date)&&
    (r.kind==="external"?str(r.value):r.kind==="mock"&&notEmpty(r.examId)&&textMap(r.answers)&&optional(r.started,stamp)&&optional(r.expired,bool))),"lịch sử thi HSK");
  const d=v.draft;
  requireValue(d===null||(map(d)&&notEmpty(d.id)&&notEmpty(d.examId)&&level(d.level)&&stamp(d.started)&&stamp(d.deadline)&&d.deadline>=d.started&&textMap(d.answers)&&int(d.position)),"bài thi HSK đang lưu");
}
function validateHskk(v){
  requireValue(map(v)&&v.version===1&&validHistory(v.history,50,r=>notEmpty(r.examId)&&["mock","practice"].includes(r.mode)&&["all","repeat","picture","answer"].includes(r.section)&&stamp(r.completedAt)&&
    int(r.questions)&&r.questions>=1&&r.questions<=14&&int(r.attempted)&&r.attempted<=r.questions&&int(r.recorded)&&r.recorded<=r.questions&&
    dict(r.ratings,x=>["again","ok","confident"].includes(x))&&bool(r.prepSkipped)),"lịch sử HSKK");
}
function validateGrammar(v){
  requireValue(map(v)&&v.version===1&&dict(v.read,x=>x===true)&&dict(v.attempts,x=>map(x)&&bool(x.correct)&&int(x.count)&&x.count>0&&stamp(x.at)),"ngữ pháp chuyên sâu");
}
const taskIds=["review","new","mistakes","mock","grammar","listening","reading","translation","pinyin","vocab","writing","speaking"];
function validatePlan(v){
  requireValue(map(v)&&v.version===1&&map(v.entries)&&Object.keys(v.entries).length<=365,"lộ trình");
  const c=v.config;
  requireValue(c===null||(map(c)&&level(c.level)&&["target","foundation"].includes(c.scope)&&int(c.minutes)&&c.minutes>=15&&c.minutes<=120&&[5,6,7].includes(c.days)&&dateKey(c.start)&&dateKey(c.end)&&c.start<=c.end),"mục tiêu lộ trình");
  requireValue(dict(v.entries,(e,k)=>dateKey(k)&&map(e)&&level(e.level)&&Array.isArray(e.tasks)&&e.tasks.length>=1&&e.tasks.length<=6&&
    e.tasks.every(t=>map(t)&&taskIds.includes(t.id)&&level(t.level)&&int(t.minutes)&&t.minutes>=1&&t.minutes<=120&&int(t.count)&&notEmpty(t.key))&&
    new Set(e.tasks.map(t=>t.key)).size===e.tasks.length&&e.tasks.reduce((s,t)=>s+t.minutes,0)<=120&&dict(e.done,(x,key)=>bool(x)&&e.tasks.some(t=>t.key===key))),"checklist lộ trình");
}
const validators={study:validateStudy,mock:validateMock,hskk:validateHskk,grammar:validateGrammar,plan:validatePlan};
function validateBundle(v,uid){
  safeTree(v);
  requireValue(map(v)&&v.format===FORMAT&&v.version===VERSION,"định dạng hoặc phiên bản file");
  requireValue(notEmpty(v.uid)&&v.uid===uid,"file không thuộc tài khoản Google đang đăng nhập");
  requireValue(stamp(v.createdAt)&&map(v.modules)&&Object.keys(v.modules).length===modules.length&&modules.every(k=>own(v.modules,k)),"danh mục dữ liệu");
  requireValue(v.modules.study!==null,"thiếu tiến độ từ");
  for(const k of modules)if(v.modules[k]!==null)validators[k](v.modules[k]);
  requireValue(!!v.deviceRecords&&dict(v.deviceRecords,(n,k)=>["1","2","3","4"].includes(k)&&int(n)),"kỷ lục thiết bị");
  requireValue(Object.keys(v).every(k=>["format","version","uid","createdAt","modules","deviceRecords"].includes(k)),"trường ngoài danh mục");
  return v;
}
function parseFile(value,uid){
  requireValue(str(value)&&value.length<=MAX_BYTES,"file vượt giới hạn");
  let v;try{v=JSON.parse(value);}catch{throw Error("Không đọc được JSON. Hãy chọn file sao lưu từ web.");}
  return validateBundle(v,uid);
}
function storageKey(k,uid){return prefixes[k]+encodeURIComponent(uid);}
const scoreKey=k=>"meaning-survival-best-"+k;
const emptyStudy=()=>({version:1,known:{},localOnly:false,mistakes:{},reviews:{},daily:{}});
function capture(storage,context,includeDevice,now=Date.now()){
  if(!storage)throw Error("Trình duyệt không cho phép truy cập bộ nhớ cục bộ.");
  if(!context?.ready||context.pending)throw Error("Chờ tải hoặc lưu xong tiến độ HSK, sau đó thử lại.");
  if(context.error)throw Error("Tiến độ cục bộ chưa được lưu/đọc an toàn: "+context.error);
  const raw={},section={};
  for(const k of modules){
    const key=storageKey(k,context.uid);
    raw[key]=storage.getItem(key);
    if(raw[key]!==null){
      try{section[k]=JSON.parse(raw[key]);}catch{throw Error("Không đọc được dữ liệu "+k+" đã lưu. Không ghi đè dữ liệu này.");}
      safeTree(section[k]);validators[k](section[k]);
    }else section[k]=null;
  }
  // HSKStudy.snapshot() is authoritative for saved SRS/error/stats; the app's known
  // map is authoritative for both cloud and local sessions, including legacy keys.
  section.study={...(section.study||emptyStudy()),known:clone(context.known),localOnly:context.local===true};
  const deviceRecords={};
  if(includeDevice)for(const k of ["1","2","3","4"]){
    const key=scoreKey(k),value=storage.getItem(key);raw[key]=value;
    if(value===null)continue;
    requireValue(int(Number(value)),"kỷ lục trò chơi "+k);
    deviceRecords[k]=Number(value);
  }
  const bundle=validateBundle({format:FORMAT,version:VERSION,uid:context.uid,createdAt:now,modules:section,deviceRecords},context.uid);
  return {bundle,raw};
}
function mergedKnown(current,backup,pairs){
  const next={...current};
  const byStable=new Map(),byLegacy=new Map();
  for(const p of pairs||[]){
    if(!p.stable||!p.legacy)continue;
    byStable.set(p.stable,p);
    if(!byLegacy.has(p.legacy))byLegacy.set(p.legacy,[]);
    byLegacy.get(p.legacy).push(p);
  }
  for(const [k,v] of Object.entries(backup)){
    if(own(current,k))continue;
    // A stable key must not override an existing legacy-only true OR false.
    const p=byStable.get(k);
    if(p&&own(current,p.legacy))continue;
    const group=byLegacy.get(k);
    // Shared legacy keys must not introduce a conflicting legacy value for a word
    // already explicitly set. Restore missing members through their stable IDs.
    if(group&&group.some(x=>own(current,x.stable))){
      for(const x of group)if(!own(current,x.stable)&&!own(current,x.legacy)&&!own(backup,x.stable)&&!own(next,x.stable))next[x.stable]=v;
      continue;
    }
    next[k]=v;
  }
  return next;
}
function merge(current,backup,{pairs=[],restoreKnown=false,includeDevice=false}={}){
  validateBundle(current,current.uid);validateBundle(backup,current.uid);
  const next=clone(current),rows=[];
  function row(k,before,added=0,conflicts=0,limited=0){rows.push({id:k,label:names[k],before,added,conflicts,limited});}
  function addMap(k,a,b,limit=Infinity){
    const out={...a};let added=0,conflicts=0,limited=0,count=Object.keys(a).length;
    for(const [id,val] of Object.entries(b)){
      if(own(a,id)){if(!same(a[id],val))conflicts++;continue;}
      if(count>=limit){limited++;continue;}
      out[id]=clone(val);added++;count++;
    }
    row(k,Object.keys(a).length,added,conflicts,limited);return out;
  }
  function addHistory(k,a,b,limit,reservedId=null){
    const out=a.slice(),ids=new Map(a.map(x=>[x.id,x]));let added=0,conflicts=0,limited=0;
    for(const r of b){
      if(r.id===reservedId&&!ids.has(r.id)){conflicts++;continue;}
      if(ids.has(r.id)){if(!same(ids.get(r.id),r))conflicts++;continue;}
      if(out.length>=limit){limited++;continue;}
      ids.set(r.id,r);out.push(clone(r));added++;
    }
    row(k,a.length,added,conflicts,limited);return out;
  }
  const a=current.modules,b=backup.modules,out=next.modules,study=out.study;
  const possible=mergedKnown(a.study.known,b.study.known,pairs);
  const additions=Object.keys(possible).filter(k=>!own(a.study.known,k)).length;
  const useKnown=a.study.localOnly||(restoreKnown&&additions>0);
  study.known=useKnown?possible:{...a.study.known};
  study.localOnly=useKnown;
  row("known",Object.keys(a.study.known).length,useKnown?additions:0,
    Object.keys(b.study.known).filter(k=>own(a.study.known,k)&&a.study.known[k]!==b.study.known[k]||!own(a.study.known,k)&&!own(possible,k)).length,useKnown?0:additions);
  for(const k of ["reviews","mistakes","daily"])study[k]=addMap(k,a.study[k],b.study[k]);
  if(a.mock||b.mock){
    const x=a.mock||{draft:null,history:[]},y=b.mock||{draft:null,history:[]};
    out.mock={...x,history:addHistory("mock",x.history,y.history,60,x.draft?.id),draft:x.draft||y.draft};
    // A finished exam cannot also become an active draft.
    if(!x.draft&&out.mock.draft&&out.mock.history.some(r=>r.id===out.mock.draft.id))out.mock.draft=null;
    row("draft",x.draft?1:0,!x.draft&&out.mock.draft?1:0,x.draft&&y.draft&&!same(x.draft,y.draft)?1:0,!x.draft&&y.draft&&!out.mock.draft?1:0);
  }else{row("mock",0);row("draft",0);}
  if(a.hskk||b.hskk){
    const x=a.hskk||{version:1,history:[]},y=b.hskk||{version:1,history:[]};out.hskk={...x,history:addHistory("hskk",x.history,y.history,50)};
  }else row("hskk",0);
  if(a.grammar||b.grammar){
    const x=a.grammar||{version:1,read:{},attempts:{}},y=b.grammar||{version:1,read:{},attempts:{}};
    out.grammar={...x,read:addMap("read",x.read,y.read),attempts:addMap("attempts",x.attempts,y.attempts)};
  }else{row("read",0);row("attempts",0);}
  if(a.plan||b.plan){
    const x=a.plan||{version:1,config:null,entries:{}},y=b.plan||{version:1,config:null,entries:{}};
    out.plan={...x,config:x.config||y.config,entries:addMap("entries",x.entries,y.entries,365)};
    row("config",x.config?1:0,!x.config&&y.config?1:0,x.config&&y.config&&!same(x.config,y.config)?1:0);
  }else{row("entries",0);row("config",0);}
  let deviceAdded=0;
  if(includeDevice)for(const [k,v] of Object.entries(backup.deviceRecords)){
    if(!own(next.deviceRecords,k)||v>next.deviceRecords[k]){next.deviceRecords[k]=v;deviceAdded++;}
  }
  row("device",Object.keys(current.deviceRecords).length,deviceAdded,0,includeDevice?0:Object.keys(backup.deviceRecords).length);
  return {next:validateBundle(next,current.uid),rows,knownKeysAvailable:additions,switchLocal:!a.study.localOnly&&useKnown};
}
function changesFor(captured,result){
  const {bundle,raw}=captured,{next}=result;
  const writes={};
  for(const k of ["mock","hskk","grammar","plan","study"]){
    if(same(bundle.modules[k],next.modules[k])||next.modules[k]===null)continue;
    const key=storageKey(k,bundle.uid);writes[key]=JSON.stringify(next.modules[k]);
  }
  for(const [k,v] of Object.entries(next.deviceRecords)){
    if(!own(bundle.deviceRecords,k)||bundle.deviceRecords[k]!==v)writes[scoreKey(k)]=String(v);
  }
  return {raw,writes};
}
// Browser storage has no multi-key transaction. Check for concurrent changes,
// rollback only our own writes, verify rollback; never delete unrelated keys.
function commit(storage,{raw,writes}){
  const keys=Object.keys(writes).sort((a,b)=>Number(a.startsWith(prefixes.study))-Number(b.startsWith(prefixes.study))),done=[];
  try{
    for(const k of Object.keys(raw))if(storage.getItem(k)!==raw[k])throw Error("Dữ liệu đã đổi ở tab khác; đóng tab khác rồi thử lại.");
    for(const k of keys){
      if(storage.getItem(k)!==raw[k])throw Error("Dữ liệu đã đổi trong lúc khôi phục.");
      storage.setItem(k,writes[k]);done.push(k);
      if(storage.getItem(k)!==writes[k])throw Error("Không xác nhận được dữ liệu đã ghi.");
    }
    for(const k of Object.keys(raw)){
      if(storage.getItem(k)!==(own(writes,k)?writes[k]:raw[k]))throw Error("Dữ liệu thay đổi từ tab khác trong lúc khôi phục.");
    }
    return {ok:true,changed:done.length};
  }catch(e){
    const failed=[];
    for(const k of done.reverse()){
      try{
        if(storage.getItem(k)!==writes[k]){failed.push(k);continue;}
        if(raw[k]===null)storage.removeItem(k);else storage.setItem(k,raw[k]);
        if(storage.getItem(k)!==raw[k])failed.push(k);
      }catch{failed.push(k);}
    }
    return {ok:false,error:e.message,rollbackFailed:failed};
  }
}
function download(bundle){
  const text=JSON.stringify(bundle);if(new Blob([text]).size>MAX_BYTES)throw Error("Bản sao quá lớn, chưa thể xuất file an toàn.");
  const url=root.URL.createObjectURL(new Blob([text],{type:"application/json"}));
  const a=root.document.createElement("a");a.href=url;
  a.download="hsk-sao-luu-"+new Date(bundle.createdAt).toISOString().replace(/[:.]/g,"-")+".json";
  try{root.document.body.appendChild(a);a.click();}finally{a.remove();root.setTimeout(()=>root.URL.revokeObjectURL(url),1000);}
}
const doc=root.document;
const el=(tag,cls="",text="")=>{const n=doc.createElement(tag);if(cls)n.className=cls;if(text!=="")n.textContent=String(text);return n;};
const btn=(label,action,cls="")=>{const n=el("button","backup-btn "+cls,label);n.type="button";n.onclick=action;return n;};
const check=(label,onChange,checked=false)=>{const l=el("label","backup-check");const i=el("input");i.type="checkbox";i.checked=checked;i.onchange=()=>onChange(i.checked);l.append(i,el("span","",label));return {label:l,input:i};};
let ui=null;
function reset(){if(ui?.host)ui.host.replaceChildren();ui=null;}
function leave(){reset();}
function open(host,config){
  if(!host||!config?.uid)return;
  reset();let storage=null;try{storage=root.localStorage;}catch{}
  ui={host,config,storage,file:null,filename:"",includeDevice:false,restoreDevice:false,restoreKnown:false,safeDownloaded:false,ack:false,message:"",error:false,serial:0,recovery:null};
  draw();
}
function isCurrent(cur){return ui===cur&&cur.config.isCurrent();}
function current(cur,device){if(!isCurrent(cur))throw Error("Tài khoản hoặc trang đã thay đổi.");return capture(cur.storage,cur.config.context(),device);}
function action(cur,fn){if(!isCurrent(cur))return;try{fn();}catch(e){cur.error=true;cur.message=e.message;}draw();}
function draw(){
  const cur=ui;if(!cur||!isCurrent(cur))return;
  const head=el("header","backup-head");head.append(el("h2","","Sao lưu & khôi phục"),el("p","backup-muted","Chuyển tiến độ học sang trình duyệt khác bằng file JSON riêng của tài khoản."));
  const exportPanel=el("section","backup-panel");exportPanel.append(el("h3","","Sao lưu"),el("p","","Từ đã thuộc, SRS, sổ lỗi, thống kê, lịch sử/bài nháp HSK, lịch sử HSKK, ngữ pháp chuyên sâu và lộ trình."));
  const device=check("Kèm kỷ lục trò chơi chung của thiết bị (không riêng tài khoản)",v=>{cur.includeDevice=v;},cur.includeDevice);
  exportPanel.append(device.label,btn("Tải bản sao tiến độ",()=>action(cur,()=>{download(current(cur,cur.includeDevice).bundle);cur.message="Đã yêu cầu tải file. Hãy kiểm tra file đã tải và giữ ở nơi riêng tư.";cur.error=false;}),"primary"),
    el("p","backup-muted","File chứa UID, câu trả lời và kết quả học của m. Không chứa mật khẩu, token, cấu hình Firebase, âm thanh thu hoặc phiên luyện chưa lưu. Không gửi file cho người khác."));
  const restorePanel=el("section","backup-panel");restorePanel.append(el("h3","","Khôi phục"),el("p","","Chọn file từ đúng tài khoản đang đăng nhập. Chỉ bổ sung bản ghi còn thiếu; nếu trùng, giữ dữ liệu trên thiết bị hiện tại. Không cộng dồn thống kê cùng ngày hoặc thay bài đang làm."));
  const label=el("label","backup-field","File sao lưu JSON");
  const input=el("input");input.type="file";input.accept=".json,application/json";label.append(input);
  input.onchange=async()=>{
    const f=input.files?.[0],serial=++cur.serial;
    cur.file=null;cur.safeDownloaded=false;cur.ack=false;cur.restoreKnown=false;cur.restoreDevice=false;cur.message="";cur.error=false;
    if(!f){draw();return;}
    try{
      if(f.size>MAX_BYTES)throw Error("File vượt quá 12 MB.");
      const parsed=parseFile(await f.text(),cur.config.uid);
      if(!isCurrent(cur)||serial!==cur.serial)return;
      cur.file=parsed;cur.filename=f.name;
    }catch(e){if(!isCurrent(cur)||serial!==cur.serial)return;cur.error=true;cur.message=e.message;}
    draw();
  };
  restorePanel.append(label,el("p","backup-muted","Đóng các tab khác của website trước khi nhập. Khôi phục dữ liệu chỉ lưu trên trình duyệt này."));
  if(cur.file){
    restorePanel.append(el("p","backup-note","File: "+cur.filename+" · "+new Date(cur.file.createdAt).toLocaleString("vi-VN")));
    try{
      const cap=current(cur,cur.restoreDevice),ctx=cur.config.context();
      const result=merge(cap.bundle,cur.file,{pairs:ctx.pairs,restoreKnown:cur.restoreKnown,includeDevice:cur.restoreDevice});
      if(!cap.bundle.modules.study.localOnly){
        restorePanel.append(el("p","backup-note","Đang dùng tiến độ từ Google. Mặc định giữ nguyên tiến độ Google; "+result.knownKeysAvailable+" khóa từ trong file có thể bổ sung nếu chọn lưu cục bộ."));
        const local=check("Khôi phục cả khóa từ còn thiếu và chuyển sang lưu cục bộ trên thiết bị này (dừng đồng bộ Google; dữ liệu cloud giữ nguyên)",v=>{cur.restoreKnown=v;cur.safeDownloaded=false;cur.ack=false;draw();},cur.restoreKnown);
        if(result.knownKeysAvailable>0)restorePanel.append(local.label);
      }
      if(Object.keys(cur.file.deviceRecords).length){
        const records=check("Khôi phục kỷ lục chung của thiết bị, chỉ lấy điểm cao hơn",v=>{cur.restoreDevice=v;cur.safeDownloaded=false;cur.ack=false;draw();},cur.restoreDevice);
        restorePanel.append(records.label);
      }
      const table=el("table","backup-table"),caption=el("caption","","Xem trước: số bản ghi / khóa (không phải số điểm thi)");
      const tr=el("tr");["Dữ liệu","Hiện có","Bổ sung","Trùng khác / bỏ qua"].forEach(x=>tr.append(el("th","",x)));
      const thead=el("thead");thead.append(tr);const tbody=el("tbody");
      for(const r of result.rows){
        const line=el("tr");line.append(el("th","",r.label),el("td","",r.before),el("td","",r.added),el("td","",r.conflicts+" / "+r.limited));tbody.append(line);
      }
      table.append(caption,thead,tbody);const wrap=el("div","backup-table-scroll");wrap.append(table);restorePanel.append(wrap);
      restorePanel.append(el("p","backup-muted","Giữ lịch sử hiện tại khi đạt giới hạn: 60 lượt thi HSK, 50 lượt HSKK, 365 ngày lộ trình. Bài thi quá hạn sẽ hết giờ khi mở lại. Câu đang luyện và bản thu chưa lưu không được khôi phục."));
      const writes=changesFor(cap,result);
      const canWrite=Object.keys(writes.writes).length>0;
      if(!canWrite)restorePanel.append(el("p","backup-note","Không có dữ liệu mới cần khôi phục theo lựa chọn này."));
      else{
        restorePanel.append(btn("Tải bản sao an toàn trước khi nhập",()=>action(cur,()=>{download(current(cur,cur.restoreDevice).bundle);cur.safeDownloaded=true;cur.ack=false;cur.message="Đã yêu cầu tải bản sao trước khi nhập. Kiểm tra file đã tải xong.";cur.error=false;})));
        if(cur.safeDownloaded){
          const ack=check("Tôi đã lưu bản sao an toàn, hiểu quy tắc gộp dữ liệu và đã đóng tab khác.",v=>{cur.ack=v;apply.disabled=!v;},cur.ack);
          const apply=btn("Xác nhận khôi phục",()=>action(cur,()=>{
            if(!cur.safeDownloaded||!cur.ack)return;
            const fresh=current(cur,cur.restoreDevice);const latest=merge(fresh.bundle,cur.file,{pairs:cur.config.context().pairs,restoreKnown:cur.restoreKnown,includeDevice:cur.restoreDevice});
            const outcome=commit(cur.storage,changesFor(fresh,latest));
            if(!outcome.ok){
              cur.safeDownloaded=false;cur.ack=false;cur.error=true;
              if(outcome.rollbackFailed.length)cur.recovery=fresh.bundle;
              cur.message=outcome.rollbackFailed.length?"Lỗi ghi và không hoàn tác được toàn bộ. Giữ file bản sao an toàn, dừng khôi phục và tải lại trang để kiểm tra.": "Chưa khôi phục: "+outcome.error+" Không thay thế dữ liệu cũ; các mục đã ghi được hoàn tác.";
              return;
            }
            cur.file=null;cur.safeDownloaded=false;cur.ack=false;cur.error=false;cur.recovery=null;
            try{cur.config.afterRestore(latest.switchLocal);cur.message="Khôi phục thành công "+outcome.changed+" nhóm dữ liệu lưu trữ. Không ghi lên Firebase.";}
            catch{cur.error=true;cur.message="Dữ liệu đã lưu, nhưng chưa làm mới được giao diện. Tải lại website để đọc tiến độ mới.";}
          }),"primary");apply.disabled=!cur.ack;restorePanel.append(ack.label,apply);
        }
      }
    }catch(e){restorePanel.append(el("p","backup-warning",e.message),btn("Cập nhật xem trước",draw));}
  }
  const status=el("p",cur.error?"backup-warning":"backup-note",cur.message);status.setAttribute("role","status");
  cur.host.replaceChildren(head,exportPanel,restorePanel,status);
  if(cur.recovery)cur.host.append(btn("Tải lại bản sao chính xác trước lần nhập lỗi",()=>action(cur,()=>download(cur.recovery))));
}
root.HSKBackup={open,leave,reset,_test:{FORMAT,MAX_BYTES,validateBundle,parseFile,storageKey,capture,mergedKnown,merge,changesFor,commit}};
})(window);
