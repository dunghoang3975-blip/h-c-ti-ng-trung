// Chỉ tải tài liệu khi dùng đến. Tập từ vựng vẫn tải ngay để giữ toàn bộ thống kê và ID cũ.
(function(root) {
  "use strict";
  const jobs=new Map(), loaded=new Set();
  // B19–20 bổ sung cả từ vựng khi khởi động; không thực thi lại các file này.
  for(const lesson of [19,20])if(root.HSK4_PRACTICE_SUPPLEMENTS?.[lesson]){
    loaded.add("hsk4-luyentap-bo-sung-bai"+lesson+".js");
  }
  const hsk4Files=["bai1-3","bai4-6","bai7-9","bai10"];
  function practiceFile(lesson) {
    if(!Number.isInteger(lesson)||lesson<1||lesson>20)return null;
    const book=lesson<=10?"a":"b",relative=(lesson-1)%10+1;
    const group=relative===10?3:Math.floor((relative-1)/3);
    return "luyentap-hsk4"+book+"-"+hsk4Files[group]+".js";
  }
  // Bài 9–10 có các phép bổ sung trực tiếp vào dữ liệu bài đọc/ngữ pháp.
  // Không được thực thi các script này trước các file khai báo dữ liệu gốc.
  const supplements={
    "hsk4-luyentap-bo-sung-bai09.js":["hsk4a-phan12.js"],
    "hsk4-luyentap-bo-sung-bai10.js":["hsk4a-phan12.js","bai-doc-hsk4a.js","ngu-phap-hsk4a.js"]
  };
  function withDependencies(files) {
    return [...new Set(files.flatMap(file=>[...(supplements[file]||[]),file]))];
  }
  function filesFor(level,lesson,kind) {
    level=Number(level);
    lesson=lesson==null?null:Number(lesson);
    if(kind==="backup")return ["study-backup.js?v=1"];
    if(kind==="studyplan")return ["study-plan.js?v=2"];
    if(kind==="grammardeep")return ["grammar-deep-data.js?v=1","grammar-deep.js?v=2"];
    if(kind==="hskk")return ["hskk-data.js?v=1","hskk.js?v=2"];
    if(kind==="mock")return ["hsk-mock-data.js?v=1","hsk4-mock-bank.js?v=1","hsk-mock.js?v=3"];
    if(kind==="vocab")return [];
    if(level===1||level===2){
      if(kind==="grammar")return ["ngu-phap.js"];
      if(kind==="reading"||kind==="sentences")return ["bai-doc .js"];
      return [];
    }
    if(level===3){
      if(kind==="grammar")return ["ngu-phap-hsk3.js"];
      if(kind==="reading")return ["bai-doc-hsk3.js"];
      // Các nhóm bài luyện HSK3 đã tải khi khởi động để giữ tiêu đề lộ trình như cũ.
      return [];
    }
    if(level!==4)return [];
    if(kind==="sentences"){
      if(lesson===null)return ["a","b"].flatMap(b=>hsk4Files.map(f=>"luyentap-hsk4"+b+"-"+f+".js"));
      const file=practiceFile(lesson);return file?[file]:[];
    }
    if(!Number.isInteger(lesson)||lesson<1||lesson>20)return [];
    const book=lesson<=10?"a":"b";
    if(kind==="grammar")return withDependencies(lesson===10
      ? ["hsk4-luyentap-bo-sung-bai10.js"]
      : ["ngu-phap-hsk4"+book+".js"]);
    if(kind==="reading"||kind==="practice"){
      const files=["hsk4"+book+"-phan12.js",practiceFile(lesson),"hsk4-luyentap-bo-sung-bai"+String(lesson).padStart(2,"0")+".js"];
      if(kind==="reading")files.push("bai-doc-hsk4"+book+".js");
      return withDependencies(files);
    }
    return [];
  }
  function loadFile(path){
    if(loaded.has(path))return Promise.resolve();
    if(jobs.has(path))return jobs.get(path);
    const promise=Promise.resolve().then(()=>new Promise((resolve,reject)=>{
      const script=root.document.createElement("script");
      // Classic script: các const toàn cục từ giáo trình được dùng trực tiếp bởi app.js.
      script.src=encodeURI(path);script.async=true;
      script.onload=()=>{loaded.add(path);resolve();};
      script.onerror=()=>{script.remove();reject(new Error("Không tải được "+path));};
      root.document.head.appendChild(script);
    })).then(()=>{jobs.delete(path);},err=>{jobs.delete(path);throw err;});
    jobs.set(path,promise);
    return promise;
  }
  function loadWithDependencies(file) {
    const deps=supplements[file];
    return deps ? Promise.all(deps.map(loadFile)).then(()=>loadFile(file)) : loadFile(file);
  }
  root.HSKContent={
    filesFor,
    ready(level,lesson,kind){return filesFor(level,lesson,kind).every(f=>loaded.has(f));},
    ensure(level,lesson,kind){return Promise.all(filesFor(level,lesson,kind).map(loadWithDependencies));}
  };
})(window);
