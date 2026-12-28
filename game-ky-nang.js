// Các bài viết/nghe/nói bổ sung. Dùng dữ liệu từ vựng sẵn có, không sửa known.
(function(root) {
  "use strict";
  const doc=root.document;
  const TITLES={writing:"Luyện viết chữ Hán",listening:"Luyện nghe",speaking:"Luyện nói"};
  const el=(tag,cls="",value="")=>{
    const node=doc.createElement(tag); if(cls)node.className=cls;if(value!=="")node.textContent=String(value);return node;
  };
  const button=(text,fn,cls="seal-btn")=>{const b=el("button",cls,text);b.type="button";b.onclick=fn;return b;};
  const status=(value="")=>{const p=el("p","skills-status",value);p.setAttribute("role","status");return p;};
  const normalizeHanzi=text=>String(text??"").normalize("NFC").replace(/[\p{P}\p{Z}\s]/gu,"");
  const gradeHanzi=(typed,expected)=>{
    const a=normalizeHanzi(typed),b=normalizeHanzi(expected);
    return Boolean(a&&b&&/^\p{Script=Han}+$/u.test(a)&&a===b);
  };
  const validWord=w=>Boolean(w?.progressId&&w.h&&w.m&&/^\p{Script=Han}+$/u.test(w.h.trim()));
  const phonetic=w=>String(w.p||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z]/g,"");
  function shuffled(values,random=Math.random){
    const copy=[...values];for(let i=copy.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}return copy;
  }
  function makeChoices(word,pool,random=Math.random){
    const seen=new Set([word.m.trim()]);
    const distractors=shuffled(pool,random).filter(w=>{
      if(!validWord(w)||w.h===word.h||!w.m.trim()||phonetic(w)===phonetic(word)||seen.has(w.m.trim()))return false;
      seen.add(w.m.trim());return true;
    }).slice(0,3).map(w=>w.m);
    return shuffled([word.m,...distractors],random);
  }
  function getPracticeWords(words,limit=10,random=Math.random){
    const seen=new Set();
    return shuffled((words||[]).filter(validWord),random).filter(w=>{
      if(seen.has(w.h))return false;seen.add(w.h);return true;
    }).slice(0,limit);
  }
  function sentencePractice(sentences,limit=10,random=Math.random,level=0){
    const seen=new Set();
    return shuffled(sentences||[],random).filter(s=>{
      const zh=normalizeHanzi(s.zh);
      if(!zh||!/^\p{Script=Han}+$/u.test(zh)||zh.length>70||!s.py||seen.has(zh))return false;
      seen.add(zh);return true;
    }).slice(0,limit).map(s=>({h:s.zh,p:s.py,m:s.vi||"",isSentence:true,level:Number(level)||0}));
  }
  let current=null, libraryPromise=null;
  function loadWriter(){
    if(root.HanziWriter?.create)return Promise.resolve(root.HanziWriter);
    if(libraryPromise)return libraryPromise;
    libraryPromise=new Promise((resolve,reject)=>{
      const script=el("script");
      script.src="https://cdn.jsdelivr.net/npm/hanzi-writer@3.7.3/dist/hanzi-writer.min.js";
      script.async=true;script.crossOrigin="anonymous";
      let settled=false;
      const done=(error)=>{
        if(settled)return;settled=true;clearTimeout(timer);
        if(error){script.remove();reject(error);}else resolve(root.HanziWriter);
      };
      const timer=setTimeout(()=>done(new Error("Hết thời gian tải thư viện")),12000);
      script.onload=()=>done(root.HanziWriter?.create?null:new Error("Không tìm thấy Hanzi Writer"));
      script.onerror=()=>done(new Error("Không tải được Hanzi Writer"));
      doc.head.append(script);
    }).catch(e=>{libraryPromise=null;throw e;});
    return libraryPromise;
  }
  const alive=(g,round)=>current===g && (!round||g.round===round);
  function cancelSpeech(g){
    if(!g)return;
    const utterance=g.utterance;
    g.utterance=null;
    if(utterance){utterance.onstart=utterance.onend=utterance.onerror=null;root.speechSynthesis?.cancel();}
  }
  function closeMic(g,discard=true){
    if(!g)return;
    g.micSerial++;
    clearTimeout(g.micTimer);g.micTimer=null;
    if(g.recognition){
      const r=g.recognition;g.recognition=null;r.onresult=r.onerror=r.onend=r.onstart=null;
      try{r.abort();}catch(_){}
    }
    if(g.recorder){
      const r=g.recorder;g.recorder=null;
      if(discard)r.ondataavailable=r.onstop=r.onerror=null;
      try{if(r.state!=="inactive")r.stop();}catch(_){}
    }
    if(g.stream){g.stream.getTracks().forEach(t=>t.stop());g.stream=null;}
    g.micBusy=false;
    g.refreshMicButtons?.(false);
  }
  function cleanupRound(g){
    if(!g)return;
    cancelSpeech(g);closeMic(g);
    if(g.recordURL){root.URL.revokeObjectURL(g.recordURL);g.recordURL=null;}
    if(g.playback){try{g.playback.pause();g.playback.removeAttribute("src");g.playback.load();}catch(_){}g.playback=null;}
    if(g.writer){try{g.writer.cancelQuiz();g.writer.pauseAnimation?.();}catch(_){}g.writer=null;}
    if(g.removeVoices){g.removeVoices();g.removeVoices=null;}
    g.round=null;g.refreshMicButtons=null;g.audioStatus=null;g.micStatus=null;
  }
  function suspend(){
    if(!current)return;
    cancelSpeech(current);closeMic(current);
    if(current.playback)current.playback.pause();
    if(current.audioStatus)current.audioStatus.textContent="Đã dừng âm thanh.";
    if(current.micStatus)current.micStatus.textContent="Micrô đã dừng.";
  }
  function stop(){
    const g=current;if(!g)return;
    current=null;cleanupRound(g);g.host.replaceChildren();
  }
  function select(label,items,value,onChange){
    const wrap=el("label","skills-field",label),field=el("select");
    for(const [key,name] of items){const opt=el("option","",name);opt.value=key;field.append(opt);}
    field.value=value;field.onchange=()=>onChange(field.value);wrap.append(field);return {wrap,field};
  }
  function voicePanel(g,round,text,onPlayed=()=>{}){
    const area=el("section","skills-audio");
    const speech=root.speechSynthesis,info=status();
    g.audioStatus=info;
    if(!speech||!root.SpeechSynthesisUtterance){info.textContent="Thiết bị không hỗ trợ giọng đọc.";area.append(info);return area;}
    let voices=[];
    const voice=select("Giọng đọc",[["","Tự động (tiếng Trung)"]],g.voice||"",v=>{g.voice=v;});
    const speed=select("Tốc độ",[["0.75","Chậm · 0,75×"],["1","Bình thường · 1×"],["1.15","Nhanh · 1,15×"]],String(g.speed||1),v=>{g.speed=Number(v);});
    function refresh(){
      if(!alive(g,round))return;
      voices=(speech.getVoices?.()||[]).filter(v=>/^zh(?:[-_]|$)/i.test(v.lang));
      const automatic=el("option","","Tự động (tiếng Trung)");automatic.value="";
      voice.field.replaceChildren(automatic);
      voices.forEach(v=>{const opt=el("option","",v.name+" · "+v.lang);opt.value=v.voiceURI;voice.field.append(opt);});
      voice.field.value=voices.some(v=>v.voiceURI===g.voice)?g.voice:"";
      if(!g.utterance)info.textContent=voices.length?"Chọn giọng và tốc độ rồi bấm nghe.":"Chưa thấy giọng tiếng Trung trên thiết bị; có thể cần cài giọng. Thử đọc bằng ngôn ngữ zh-CN.";
    }
    refresh();speech.addEventListener?.("voiceschanged",refresh);g.removeVoices=()=>speech.removeEventListener?.("voiceschanged",refresh);
    const play=button("▶ Nghe mẫu",()=>{
      if(!alive(g,round))return;
      if(g.micBusy){info.textContent="Dừng micrô trước khi phát mẫu.";return;}
      cancelSpeech(g);speech.cancel();if(speech.paused)speech.resume();
      const u=new root.SpeechSynthesisUtterance(text);g.utterance=u;u.lang="zh-CN";u.rate=g.speed||1;
      const chosen=voices.find(v=>v.voiceURI===voice.field.value)||voices.find(v=>/^zh[-_]CN/i.test(v.lang))||voices[0];
      if(chosen)u.voice=chosen;
      u.onstart=()=>{if(alive(g,round)&&g.utterance===u){info.textContent="Đang phát.";onPlayed();}};
      u.onend=()=>{if(alive(g,round)&&g.utterance===u){g.utterance=null;info.textContent="Đã phát xong.";onPlayed();}};
      u.onerror=()=>{if(alive(g,round)&&g.utterance===u){g.utterance=null;info.textContent="Không phát được. Kiểm tra giọng đọc trên thiết bị."; }};
      try{speech.speak(u);}catch(_){g.utterance=null;info.textContent="Không thể phát âm thanh.";}
    },"seal-btn primary");
    const pause=button("Tạm dừng / Tiếp tục",()=>{
      if(!g.utterance)return;
      if(speech.paused){speech.resume();info.textContent="Đang phát.";}
      else if(speech.speaking){speech.pause();info.textContent="Đã tạm dừng.";}
    });
    const end=button("Dừng âm thanh",()=>{cancelSpeech(g);info.textContent="Đã dừng."});
    const settings=el("div","skills-row");settings.append(voice.wrap,speed.wrap);
    const controls=el("div","skills-row");controls.append(play,pause,end);
    area.append(settings,controls,info);return area;
  }
  function wordDetails(w){
    const box=el("div","skills-word");box.append(el("div","skills-han",w.h),el("p","skills-pinyin",w.p||""),el("p","",w.m));return box;
  }
  function start({mode,words,allWords,sentences=[],level=0,speakingSource="words",listeningSource="words",summary,host,onBack,store}){
    stop();
    if(!TITLES[mode]||!host)return;
    const sentenceList=["speaking","listening"].includes(mode)?sentencePractice(sentences,10,Math.random,level):[];
    const useSentences=((mode==="speaking"&&speakingSource==="sentences")||(mode==="listening"&&listeningSource==="sentences"))&&sentenceList.length>0;
    const g={mode,words:useSentences?sentenceList:getPracticeWords(words),pool:(allWords||words||[]).filter(validWord),source:words,
      level:Number(level)||Number(words?.[0]?.level)||0,sentences,hasSentences:sentenceList.length>0,
      speakingSource:mode==="speaking"&&useSentences?"sentences":"words",
      listeningSource:mode==="listening"&&useSentences?"sentences":"words",
      summary,host,onBack,store,index:0,done:0,correct:0,writingChars:0,strokeMistakes:0,recognized:0,matched:0,speed:1,voice:"",micSerial:0,listeningMode:"hanzi"};
    current=g;draw(g);
  }
  function shell(g){
    const header=el("div","ink-topbar");
    header.append(button("← Chọn bài khác",()=>{const back=g.onBack;stop();back?.();}),el("div","ink-badge",TITLES[g.mode]));
    const main=el("section","skills-card");
    g.host.replaceChildren(header,el("p","ink-sub",g.summary||""),main);
    return main;
  }
  function draw(g){
    if(!alive(g))return;
    cleanupRound(g);
    const card=shell(g);
    const source=g.mode==="listening"?g.listeningSource:g.speakingSource;
    const itemLabel=source==="sentences"?"câu":"từ";
    const replay=(chosen=source)=>start({mode:g.mode,words:g.source,allWords:g.pool,sentences:g.sentences,level:g.level,
      speakingSource:g.mode==="speaking"?chosen:g.speakingSource,listeningSource:g.mode==="listening"?chosen:g.listeningSource,
      summary:g.summary,host:g.host,onBack:g.onBack,store:g.store});
    if(g.mode==="speaking"&&g.hasSentences){
      card.append(select("Nội dung",[["words","Từ vựng"],["sentences","Câu mẫu giáo trình"]],g.speakingSource,v=>replay(v)).wrap);
    }else if(g.mode==="speaking")card.append(el("p","skills-muted","Bài đã chọn chưa có câu mẫu được căn chỉnh chữ Hán và Pinyin; luyện bằng từ vựng."));
    if(g.mode==="listening"){
      if(g.hasSentences)card.append(select("Nội dung nghe",[["words","Từ vựng"],["sentences","Chép chính tả theo câu"]],g.listeningSource,v=>replay(v)).wrap);
      else card.append(el("p","skills-muted","Chưa có câu mẫu phù hợp trong bài đã chọn; luyện chính tả theo từ hoặc chọn toàn cấp."));
    }
    if(!g.words.length){card.append(el("h3","","Không có từ phù hợp trong bài này."));return;}
    if(g.index>=g.words.length){
      card.append(el("h2","","Hoàn thành lượt luyện"),el("p","","Đã đi qua "+g.words.length+" "+itemLabel+"."));
      if(g.mode==="listening")card.append(el("p","","Đã trả lời "+g.done+" "+itemLabel+" · Khớp đáp án "+g.correct+"/"+g.done));
      if(g.mode==="writing")card.append(el("p","","Đã luyện "+g.writingChars+" chữ · "+g.strokeMistakes+" lượt sai nét được phát hiện."));
      if(g.mode==="speaking")card.append(el("p","","Có "+g.recognized+" lượt nhận dạng; "+g.matched+" lượt khớp chữ mẫu. Không phải điểm phát âm."));
      card.append(button("Luyện lượt mới",()=>replay(),"seal-btn primary"));
      return;
    }
    const round={word:g.words[g.index],answered:false,played:false};g.round=round;
    const heading=el("div","skills-row skills-progress");
    heading.append(el("strong","",(itemLabel==="câu"?"Câu ":"Từ ")+(g.index+1)+" / "+g.words.length),button("Bỏ qua",()=>advance(g,round)));
    const bar=el("progress");bar.max=g.words.length;bar.value=g.index;bar.setAttribute("aria-label","Tiến độ lượt luyện");card.append(heading,bar);
    if(g.mode==="listening")listening(g,round,card);
    else if(g.mode==="writing")writing(g,round,card);
    else speaking(g,round,card);
  }
  function advance(g,round){if(alive(g,round)){g.index++;draw(g);}}
  function listening(g,round,card){
    const w=round.word;
    const choices=w.isSentence?[]:makeChoices(w,g.pool);
    if(choices.length<2)g.listeningMode="hanzi";
    const selector=select("Bài nghe",[["hanzi","Nghe và nhập chữ Hán"],["meaning","Nghe và chọn nghĩa"]],g.listeningMode,v=>{
      if(!round.answered){g.listeningMode=v;draw(g);}
    });
    if(choices.length<2)selector.field.disabled=true;
    const isHanzi=g.listeningMode==="hanzi";
    const prompt=w.isSentence?"Nghe và chép lại câu bằng chữ Hán":isHanzi?"Nghe và nhập chữ Hán · Nghĩa gợi ý: "+w.m:"Nghe và chọn nghĩa của từ";
    if(!w.isSentence)card.append(selector.wrap);
    card.append(el("h3","",prompt),voicePanel(g,round,w.h,()=>{round.played=true;}));
    if(w.isSentence&&w.m){
      const hint=el("p","skills-muted",w.m);hint.hidden=true;
      card.append(button("Hiện gợi ý nghĩa",()=>{hint.hidden=!hint.hidden;}),hint);
    }
    const controls=el("div","skills-inputs"),feedback=status();
    function check(value){
      if(!alive(g,round)||round.answered)return;
      if(!round.played){feedback.textContent="Hãy phát bài nghe trước khi trả lời.";return;}
      if(!String(value??"").trim()){feedback.textContent="Nhập đáp án trước khi chấm.";return;}
      round.answered=true;selector.field.disabled=true;
      const correct=isHanzi?gradeHanzi(value,w.h):value===w.m;
      g.done++;if(correct)g.correct++;
      const saved=g.store?.record({kind:w.isSentence?"Nghe chép chính tả":isHanzi?"Nghe nhập chữ Hán":"Nghe chọn nghĩa",level:w.level||g.level,wordId:w.progressId,
        prompt,context:w.h,expected:isHanzi?w.h:w.m,actual:value,answerType:isHanzi?"listening-hanzi":"choice",
        options:isHanzi?[]:choices,correct,pinyin:w.p,explanation:w.h+" · "+w.p+" · "+w.m});
      for(const c of controls.querySelectorAll("button,input"))c.disabled=true;
      feedback.textContent=(correct?"Chính xác. ":"Chưa khớp đáp án. ")+w.h+" · "+w.p+" · "+w.m+(saved===false?" · Chưa lưu được kết quả.":"");
      feedback.className="skills-feedback "+(correct?"skills-good":"skills-bad");
      next.hidden=false;
    }
    if(isHanzi){
      const input=el("input");input.type="text";input.placeholder="Nhập chữ Hán";input.setAttribute("aria-label","Đáp án chữ Hán");
      input.onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing){e.preventDefault();check(input.value);}};
      controls.append(input,button("Chấm đáp án",()=>check(input.value),"seal-btn primary"));
    }else for(const option of choices)controls.append(button(option,()=>check(option)));
    const next=button(w.isSentence?"Câu tiếp theo":"Từ tiếp theo",()=>advance(g,round),"seal-btn primary");next.hidden=true;
    card.append(controls,feedback,next);
  }
  // Canvas dự phòng chỉ để tự đối chiếu, không giả lập kiểm tra thứ tự nét.
  function freeWrite(target,char,onDone){
    target.replaceChildren();
    const canvas=el("canvas","skills-drawing");canvas.width=320;canvas.height=320;
    canvas.setAttribute("aria-label","Ô tập viết "+char);
    const ctx=canvas.getContext("2d");
    if(!ctx){target.append(el("p","","Thiết bị không hỗ trợ ô vẽ."));return;}
    const paths=[];let path=null,activePointer=null;
    const done=button("Đã tự đối chiếu",()=>{if(paths.length)onDone(0,false);},"seal-btn primary");done.disabled=true;
    function repaint(){
      ctx.clearRect(0,0,320,320);ctx.strokeStyle="#342820";ctx.lineWidth=9;ctx.lineJoin="round";ctx.lineCap="round";
      for(const p of paths){if(!p.length)continue;ctx.beginPath();ctx.moveTo(...p[0]);if(p.length===1)ctx.lineTo(p[0][0]+0.1,p[0][1]+0.1);else for(const pt of p.slice(1))ctx.lineTo(...pt);ctx.stroke();}
      done.disabled=!paths.length;
    }
    const point=e=>{const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*320/r.width,(e.clientY-r.top)*320/r.height];};
    canvas.onpointerdown=e=>{if(activePointer!==null)return;activePointer=e.pointerId;canvas.setPointerCapture?.(e.pointerId);path=[point(e)];paths.push(path);repaint();};
    canvas.onpointermove=e=>{if(path&&e.pointerId===activePointer){path.push(point(e));repaint();}};
    canvas.onpointerup=canvas.onpointercancel=e=>{if(e.pointerId===activePointer){path=null;activePointer=null;}};
    const controls=el("div","skills-row");
    controls.append(button("Hoàn tác",()=>{path=null;activePointer=null;paths.pop();repaint();}),button("Xóa ô",()=>{paths.length=0;path=null;activePointer=null;repaint();}),done);
    target.append(el("p","skills-muted","Tập viết tự do: đối chiếu với chữ mẫu "+char+". Chế độ này không tự chấm nét."),canvas,controls);
  }
  function writing(g,round,card){
    const w=round.word,chars=Array.from(w.h.trim());let index=0,revision=0;
    card.append(wordDetails(w));
    const row=el("div","skills-writing"),heading=el("h3"),target=el("div","skills-writing-target"),notice=status();
    const actions=el("div","skills-row");
    row.append(heading,target,notice,actions);card.append(row);
    function renderChar(){
      if(!alive(g,round))return;
      const rev=++revision,char=chars[index];let complete=false,quizToken=0,fallbackMode=false;
      if(g.writer){try{g.writer.cancelQuiz();g.writer.pauseAnimation?.();}catch(_){}g.writer=null;}
      target.replaceChildren();actions.replaceChildren();heading.textContent="Chữ "+(index+1)+"/"+chars.length+" · "+char;notice.textContent="Đang tải dữ liệu thứ tự nét…";
      const guard=()=>alive(g,round)&&revision===rev&&!complete;
      const next=button(index+1===chars.length?"Từ tiếp theo":"Chữ tiếp theo",()=>{
        if(!alive(g,round)||revision!==rev||!complete)return;
        if(++index===chars.length)advance(g,round);else renderChar();
      },"seal-btn primary");next.hidden=true;
      function finish(mistakes,checked){
        if(!guard())return;complete=true;g.writingChars++;g.strokeMistakes+=mistakes;
        const saved=g.store?.recordSkill?.("writing",{checked,mistakes,level:w.level||g.level});
        notice.textContent=(checked?"Đã hoàn thành · "+mistakes+" lần sai nét.":"Đã tự đối chiếu, không tự chấm.")+(saved===false?" Chưa lưu được thống kê.":"");
        next.hidden=false;
      }
      function fallback(){
        if(!guard()||fallbackMode)return;
        fallbackMode=true;quizToken++;if(g.writer){try{g.writer.cancelQuiz();g.writer.pauseAnimation?.();}catch(_){}g.writer=null;}
        actions.replaceChildren(next);notice.textContent="Không có dữ liệu nét hoặc đang dùng chế độ tự tập.";
        freeWrite(target,char,finish);
      }
      const free=button("Tập viết tự do",fallback);
      actions.append(free,next);
      loadWriter().then(async lib=>{
        if(!guard()||quizToken)return;
        // Tải riêng dữ liệu trước khi tạo writer, đảm bảo lỗi/timeout không giữ UI.
        let timer;
        try{
          const data=await Promise.race([lib.loadCharacterData(char),new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error("Timeout")),10000);})]);
          if(!guard()||quizToken)return;
          const board=el("div","skills-hanzi-board");target.replaceChildren(board);
          const size=Math.min(320,Math.max(180,target.clientWidth||280));
          const writer=lib.create(board,char,{width:size,height:size,padding:15,showCharacter:false,showOutline:true,
            strokeColor:"#33271f",outlineColor:"#c0b2a1",drawingColor:"#32251c",highlightColor:"#21865c",showHintAfterMisses:3,
            charDataLoader:()=>data});
          g.writer=writer;
          function quiz(){
            if(!guard())return;
            const token=++quizToken;writer.cancelQuiz();
            notice.textContent="Viết theo đúng thứ tự nét. Sai nét 3 lần sẽ có gợi ý.";
            writer.quiz({onMistake:d=>{if(guard()&&token===quizToken)notice.textContent="Sai nét · "+d.totalMistakes+" lần. Thử lại.";},
              onComplete:d=>{if(guard()&&token===quizToken)finish(Math.max(0,Number(d.totalMistakes)||0),true);}});
          }
          const animate=button("Xem thứ tự nét",()=>{if(guard()){quizToken++;writer.cancelQuiz();notice.textContent="Đang xem mẫu. Bấm Viết lại để luyện.";writer.animateCharacter();}});
          const again=button("Viết lại",quiz);
          actions.replaceChildren(animate,again,free,next);quiz();
        }catch(_){fallback();}finally{clearTimeout(timer);}
      }).catch(fallback);
    }
    renderChar();
  }
  function speaking(g,round,card){
    const w=round.word;card.append(wordDetails(w),voicePanel(g,round,w.h));
    const privacy=el("p","skills-muted","Micrô chỉ bật khi bạn bấm nút. Nhận dạng có thể gửi âm thanh tới dịch vụ của trình duyệt; thu âm nghe lại chỉ giữ tạm trên thiết bị. Khớp chữ nhận dạng không đánh giá thanh điệu hay chất lượng phát âm.");
    const result=status(),controls=el("div","skills-row"),playback=el("audio");playback.controls=true;playback.hidden=true;g.playback=playback;g.micStatus=result;
    const Rec=root.SpeechRecognition||root.webkitSpeechRecognition;
    const recordApi=root.MediaRecorder&&root.navigator?.mediaDevices?.getUserMedia;
    function setBusy(busy){
      g.micBusy=busy;recognize.disabled=busy||!Rec;record.disabled=busy||!recordApi;stopButton.disabled=!busy;
      if(!busy){clearTimeout(g.micTimer);g.micTimer=null;}
    }
    function maxMicTime(){
      clearTimeout(g.micTimer);
      g.micTimer=setTimeout(()=>{
        if(!alive(g,round))return;
        if(g.recorder?.state==="recording"){
          try { stopButton.disabled=true;result.textContent="Đã đạt giới hạn 30 giây. Đang tạo bản nghe lại…";g.recorder.stop();g.stream?.getTracks().forEach(t=>t.stop()); }
          catch(_){closeMic(g);result.textContent="Đã dừng micrô.";}
        }else{closeMic(g);result.textContent="Đã dừng micrô sau 30 giây.";}
      },30000);
    }
    const recognize=button("Nhận dạng lời nói",()=>{
      if(!alive(g,round)||g.micBusy||!Rec)return;cancelSpeech(g);playback.pause();
      const serial=++g.micSerial;let r,reported=false;
      try{
        r=new Rec();g.recognition=r;r.lang="zh-CN";r.continuous=false;r.interimResults=false;r.maxAlternatives=1;setBusy(true);
        result.textContent="Đang xin quyền micrô…";
        const guard=()=>alive(g,round)&&g.micSerial===serial&&g.recognition===r;
        r.onstart=()=>{if(guard())result.textContent="Đang nghe · hãy đọc chữ mẫu."};
        r.onresult=e=>{
          if(!guard()||reported)return;
          const row=e.results[e.resultIndex??0];if(!row||row.isFinal===false)return;
          const transcript=String(row[0]?.transcript||"").trim();if(!transcript)return;reported=true;
          const matches=gradeHanzi(transcript,w.h);g.recognized++;if(matches)g.matched++;
          const saved=g.store?.recordSkill?.("speaking",{matched:matches,level:w.level||g.level});
          result.textContent="Nhận dạng: "+transcript+" · "+(matches?"Khớp chữ mẫu. Hãy tự đối chiếu thanh điệu với mẫu.":"Chữ mẫu: "+w.h+" · Chưa khớp. Nghe chậm, đọc từng âm tiết rồi thử lại.")+(saved===false?" Chưa lưu được thống kê.":"");
        };
        r.onerror=e=>{if(guard())result.textContent="Không nhận dạng được ("+e.error+"). Kiểm tra micrô, quyền và mạng.";};
        r.onend=()=>{if(guard()){g.recognition=null;setBusy(false);if(!reported&&result.textContent.startsWith("Đang"))result.textContent="Chưa nhận dạng được lời nói. Thử lại.";}};
        r.start();maxMicTime();
      }catch(_){g.recognition=null;setBusy(false);result.textContent="Không bật được nhận dạng lời nói.";}
    },"seal-btn primary");
    const record=button("Thu âm để nghe lại",async()=>{
      if(!alive(g,round)||g.micBusy||!recordApi)return;
      cancelSpeech(g);playback.pause();const serial=++g.micSerial;setBusy(true);maxMicTime();result.textContent="Đang xin quyền micrô…";
      let stream;
      try{
        stream=await root.navigator.mediaDevices.getUserMedia({audio:true});
        if(!alive(g,round)||serial!==g.micSerial){stream.getTracks().forEach(t=>t.stop());return;}
        g.stream=stream;const recorder=new root.MediaRecorder(stream);g.recorder=recorder;const chunks=[];
        recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
        recorder.onstop=()=>{
          stream.getTracks().forEach(t=>t.stop());
          if(!alive(g,round)||serial!==g.micSerial)return;
          g.recorder=null;g.stream=null;setBusy(false);
          if(!chunks.length){result.textContent="Không thu được âm thanh.";return;}
          if(g.recordURL)root.URL.revokeObjectURL(g.recordURL);
          try{g.recordURL=root.URL.createObjectURL(new Blob(chunks,{type:recorder.mimeType||chunks[0].type}));playback.src=g.recordURL;playback.hidden=false;result.textContent="Đã thu âm. Bấm phát để so với mẫu.";}
          catch(_){result.textContent="Không tạo được bản nghe lại.";}
        };
        recorder.onerror=()=>{if(alive(g,round)&&serial===g.micSerial){closeMic(g);setBusy(false);result.textContent="Lỗi thu âm.";}};
        recorder.start();maxMicTime();result.textContent="Đang thu âm (tối đa 30 giây). Bấm dừng khi đọc xong.";
      }catch(_){stream?.getTracks().forEach(t=>t.stop());if(alive(g,round)&&serial===g.micSerial){g.stream=null;g.recorder=null;setBusy(false);result.textContent="Không truy cập được micrô.";} }
    });
    const stopButton=button("Dừng micrô",()=>{
      if(!g.micBusy)return;
      if(g.recognition){try{stopButton.disabled=true;result.textContent="Đang xử lý nhận dạng…";g.recognition.stop();}catch(_){closeMic(g);setBusy(false);}}
      else if(g.recorder&&g.recorder.state!=="inactive"){try{stopButton.disabled=true;result.textContent="Đang tạo bản nghe lại…";g.recorder.stop();g.stream?.getTracks().forEach(t=>t.stop());}catch(_){closeMic(g);result.textContent="Đã dừng micrô.";}}
      else{closeMic(g);setBusy(false);result.textContent="Đã hủy yêu cầu micrô.";}
    });
    g.refreshMicButtons=setBusy;setBusy(false);
    controls.append(recognize,record,stopButton);
    card.append(privacy,controls,result,playback);
    if(!Rec)card.append(el("p","skills-muted","Trình duyệt không hỗ trợ nhận dạng; có thể dùng thu âm nghe lại nếu được hỗ trợ."));
    if(!recordApi)card.append(el("p","skills-muted","Thiết bị không hỗ trợ thu âm. Dùng mẫu giọng đọc để tự luyện."));
    card.append(button(w.isSentence?"Câu tiếp theo":"Từ tiếp theo",()=>advance(g,round),"seal-btn primary"));
  }
  root.HSKSkills={start,stop,suspend,gradeHanzi,makeChoices,getPracticeWords,sentencePractice};
})(window);
