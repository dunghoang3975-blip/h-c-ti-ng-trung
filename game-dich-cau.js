// Trò chơi "Dịch từng câu" — lấy đúng đoạn văn có sẵn của bài đang chọn, tách câu theo 。？！
// HSK 1–2: lấy từ Bài đọc (chỉ mở chế độ Hán → Pinyin vì chưa có nghĩa tiếng Việt)
// HSK 3–4: lấy từ đoạn Nghe trong Luyện tập (đủ Hán + Pinyin + Nghĩa Việt, mở cả 2 chế độ)

let sentenceGame = null;

const SENTENCE_TONE_PAIRS = [
  ["āáǎà", "a"],
  ["ēéěè", "e"],
  ["īíǐì", "i"],
  ["ōóǒò", "o"],
  ["ūúǔù", "u"],
  ["ǖǘǚǜ", "ü"]
];

const sentToneMarked = new Map();
const sentToneUnmarked = new Map();
SENTENCE_TONE_PAIRS.forEach(([marked, plain]) => {
  [...marked].forEach((ch, idx) => {
    sentToneMarked.set(ch, plain);
    sentToneUnmarked.set(`${plain}${idx + 1}`, ch);
  });
});

function sentEl(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function sentBtn(label, extraClass = "") {
  const button = sentEl("button", `seal-btn ${extraClass}`.trim(), label);
  button.type = "button";
  return button;
}

// Chuẩn hóa bỏ chữ hoa, khoảng trắng và dấu câu
function stripPunctAndSpace(value) {
  return String(value || "")
    .toLocaleLowerCase()
    .normalize("NFC")
    .replace(/[\s\p{P}\p{S}]+/gu, "");
}

function normalizePinyinRaw(value) {
  // Chuyển u: trước khi bỏ dấu câu, kể cả dấu hai chấm toàn chiều rộng.
  return stripPunctAndSpace(String(value || "").toLowerCase().replace(/u[:：]/g, "ü").replace(/v/g, "ü"));
}

function markSyllable(syllable, tone) {
  if (tone === 0 || tone === 5) return syllable;
  const preferred = syllable.indexOf("a") >= 0
    ? syllable.indexOf("a")
    : syllable.indexOf("e") >= 0
      ? syllable.indexOf("e")
      : syllable.includes("ou")
        ? syllable.indexOf("o")
        : Math.max(
          syllable.lastIndexOf("a"),
          syllable.lastIndexOf("e"),
          syllable.lastIndexOf("i"),
          syllable.lastIndexOf("o"),
          syllable.lastIndexOf("u"),
          syllable.lastIndexOf("ü")
        );
  if (preferred < 0) return syllable;
  const base = syllable[preferred];
  const marked = sentToneUnmarked.get(`${base}${tone}`);
  return marked
    ? `${syllable.slice(0, preferred)}${marked}${syllable.slice(preferred + 1)}`
    : syllable;
}

function convertNumberTones(value) {
  const input = normalizePinyinRaw(value);
  if (!/\d/.test(input)) return null;
  const syllables = [...input.matchAll(/([a-zü]+)([0-5])/g)];
  if (!syllables.length || syllables.map(m => m[0]).join("") !== input) return null;
  return syllables.map(([, syl, tone]) => markSyllable(syl, Number(tone))).join("");
}

function canonicalPinyin(value) {
  const norm = normalizePinyinRaw(value);
  return convertNumberTones(norm) || norm;
}

function removeTones(value) {
  return [...canonicalPinyin(value)]
    .map(ch => sentToneMarked.get(ch) || ch)
    .join("");
}

// Chỉ cho phép đổi vị trí trạng ngữ thời gian với chủ ngữ đại từ rõ ràng.
// Không đảo từ tùy ý, bỏ phủ định, bổ ngữ hoặc tự suy đoán đồng nghĩa.
function acceptedHanziAnswers(item) {
  const accepted = new Set();
  const subjects = "(?:我们|你们|他们|她们|我|你|您|他|她)";
  const times = "(?:今天|昨天|明天|前天|后天|现在|刚才|今年|去年|明年|上个月|下个月|这个月|上周|下周|这周|每天|每年|每周|早上|上午|中午|下午|晚上|星期[一二三四五六日天])(?:早上|上午|中午|下午|晚上)?";
  const before = new RegExp("^(" + times + ")(" + subjects + ")([\\p{Script=Han}0-9]+)$", "u");
  const after = new RegExp("^(" + subjects + ")(" + times + ")([\\p{Script=Han}0-9]+)$", "u");
  const alternatives = Array.isArray(item.zhAlternatives) ? item.zhAlternatives : [];
  for (const source of [item.zh, ...alternatives]) {
    const text = stripPunctAndSpace(source);
    if (!text || !/\p{Script=Han}/u.test(text)) continue;
    accepted.add(text);
    // Chỉ áp dụng đối với mệnh đề đơn, tránh tự đảo trong câu hỏi, câu ghép.
    if (/[，,；;：:？！?!]/.test(source) || /(?:因为|所以|如果|虽然|但是|要是|否则|难道|吗|呢|吧|的)/.test(text)) continue;
    const match = text.match(before) || text.match(after);
    if (match && /^(?:不|没|要|想|会|能|可以|应该|必须|打算|准备|在|去|来|到|回|看|读|写|学|上|下|吃|喝|买|做|工作|休息|学习|起床|睡觉|坐|乘|见|参加|说|听|跑|走|等|找|有|很|已经|正在|还|也|都|就|才|刚)/.test(match[3])) accepted.add(match[2] + match[1] + match[3]);
  }
  return accepted;
}

// Chấm điểm: 2 = khớp đáp án hợp lệ, 1 = đúng pinyin nhưng sai/thiếu thanh điệu, 0 = chưa khớp.
// Với Việt → Trung, chỉ chữ Hán mới được chấm; câu chưa có trong tập đáp án không khẳng định sai ngữ pháp.
function gradeSentenceAnswer(typed, item, mode) {
  const raw = String(typed || "").trim();
  if (!raw) return 0;

  if (mode === "vi-zh") {
    const typedHan = stripPunctAndSpace(raw);
    return /\p{Script=Han}/u.test(typedHan) && acceptedHanziAnswers(item).has(typedHan) ? 2 : 0;
  }

  const typedTone = canonicalPinyin(raw);
  const expectedTone = canonicalPinyin(item.py);
  if (typedTone && typedTone === expectedTone) return 2;

  const typedPlain = removeTones(raw);
  const expectedPlain = removeTones(item.py);
  if (typedPlain && typedPlain === expectedPlain) return 1;

  return 0;
}

// Tách câu tiếng Trung theo dấu 。？！ (giữ kèm dấu ngoặc đóng ”」 nếu có)
function splitChineseSentences(text) {
  const src = String(text || "").trim();
  if (!src) return [];
  const matches = src.match(/[^。？！]+[。？！]+(?:[”’」』])?|[^。？！]+$/g) || [];
  return matches.map(s => s.trim()).filter(Boolean);
}

// Tách câu Pinyin / Tiếng Việt theo dấu . ? ! (không cắt dấu chấm viết tắt hoặc số thập phân)
function splitLatinSentences(text) {
  // Cùng chấp nhận dấu câu Latin và dấu câu Trung; không tách số thập phân.
  const src = String(text || "").trim();
  if (!src) return [];
  const protectedText = src.replace(/(\d)\.(?=\d)/g, "$1\uE000");
  const matches = protectedText.match(/[^.?!。？！]+[.?!。？！]+(?:["”’')\]])?|[^.?!。？！]+$/g) || [];
  return matches.map(s => s.replace(/\uE000/g, ".").trim()).filter(Boolean);
}

function normalizeSentenceRow(row) {
  if (!row || typeof row.zh !== "string" || typeof row.py !== "string") return null;
  const zh = row.zh.trim(), py = row.py.trim();
  if (!zh || !py) return null;
  return {
    zh, py, vi: typeof row.vi === "string" ? row.vi.trim() : "",
    ...(Array.isArray(row.zhAlternatives) ? {zhAlternatives: row.zhAlternatives.filter(x => typeof x === "string" && x.trim())} : {})
  };
}

function extractFromPassage(zhText, pyText, viText, explicitSentences) {
  // Dữ liệu đã căn chỉnh theo từng câu được ưu tiên tuyệt đối.
  if (Array.isArray(explicitSentences)) return explicitSentences.map(normalizeSentenceRow).filter(Boolean);
  const zh = String(zhText || "").trim(), py = String(pyText || "").trim();
  if (!zh || !py) return [];
  const zhList = splitChineseSentences(zh);
  const pyList = splitLatinSentences(py);
  const viList = splitLatinSentences(viText);
  if (!zhList.length) return [];

  // Không ghép tỉ lệ, không lấy lại câu cuối, cũng không dùng cả đoạn
  // để chấm khi chưa xác nhận Pinyin đủ. Giữ nguyên dữ liệu bài học gốc.
  if (pyList.length !== zhList.length) return [];

  // Bản dịch không cùng số câu có thể là tóm tắt, không dùng để chấm dịch.
  const viAligned = viList.length === zhList.length;
  return zhList.map((text, i) => ({
    zh: text, py: pyList[i], vi: viAligned ? viList[i] : ""
  }));
}

function getHsk3PracticePool() {
  return [
    ...(typeof LUYENTAP_HSK3 !== "undefined" ? LUYENTAP_HSK3 : []),
    ...(typeof LUYENTAP_HSK3_BAI4_6 !== "undefined" ? LUYENTAP_HSK3_BAI4_6 : []),
    ...(typeof LUYENTAP_HSK3_BAI7_9 !== "undefined" ? LUYENTAP_HSK3_BAI7_9 : []),
    ...(typeof LUYENTAP_HSK3_BAI10_12 !== "undefined" ? LUYENTAP_HSK3_BAI10_12 : []),
    ...(typeof LUYENTAP_HSK3_BAI13_15 !== "undefined" ? LUYENTAP_HSK3_BAI13_15 : []),
    ...(typeof LUYENTAP_HSK3_BAI16_18 !== "undefined" ? LUYENTAP_HSK3_BAI16_18 : [])
  ].sort((a, b) => Number(a.bai) - Number(b.bai));
}

function getHsk4PracticePool() {
  return [
    ...(typeof LUYENTAP_HSK4A_BAI1_3 !== "undefined" ? LUYENTAP_HSK4A_BAI1_3 : []),
    ...(typeof LUYENTAP_HSK4A_BAI4_6 !== "undefined" ? LUYENTAP_HSK4A_BAI4_6 : []),
    ...(typeof LUYENTAP_HSK4A_BAI7_9 !== "undefined" ? LUYENTAP_HSK4A_BAI7_9 : []),
    ...(typeof LUYENTAP_HSK4A_BAI10 !== "undefined" ? LUYENTAP_HSK4A_BAI10 : []),
    ...(typeof LUYENTAP_HSK4B_BAI1_3 !== "undefined" ? LUYENTAP_HSK4B_BAI1_3 : []),
    ...(typeof LUYENTAP_HSK4B_BAI4_6 !== "undefined" ? LUYENTAP_HSK4B_BAI4_6 : []),
    ...(typeof LUYENTAP_HSK4B_BAI7_9 !== "undefined" ? LUYENTAP_HSK4B_BAI7_9 : []),
    ...(typeof LUYENTAP_HSK4B_BAI10 !== "undefined" ? LUYENTAP_HSK4B_BAI10 : [])
  ].sort((a, b) => Number(a.bai) - Number(b.bai));
}

function collectSentencesForSelection(level, lessonNumber) {
  const sentences = [];

  if (level === 1 || level === 2) {
    const readings = level === 1
      ? (typeof HSK1_READINGS !== "undefined" ? HSK1_READINGS : {})
      : (typeof HSK2_READINGS !== "undefined" ? HSK2_READINGS : {});
    const keys = lessonNumber
      ? [String(lessonNumber)]
      : Object.keys(readings).sort((a, b) => Number(a) - Number(b));

    keys.forEach(k => {
      const entry = readings[k];
      if (!entry || !Array.isArray(entry.texts)) return;
      entry.texts.forEach(text => {
        if (Array.isArray(text.lines) && text.lines.length) {
          text.lines.forEach(line => {
            sentences.push(...extractFromPassage(line.zh, line.py, line.vi || "", line.sentences));
          });
        } else if (text.zhBlock) {
          sentences.push(...extractFromPassage(text.zhBlock, text.pyBlock || "", text.viBlock || "", text.sentences));
        }
      });
    });
    return sentences;
  }

  if (level === 3) {
    const pool = getHsk3PracticePool();
    const lessons = lessonNumber
      ? pool.filter(item => Number(item.bai) === Number(lessonNumber))
      : pool;
    lessons.forEach(lesson => {
      if (Array.isArray(lesson.nghe)) {
        lesson.nghe.forEach(item => {
          if (item && (item.text || Array.isArray(item.sentences))) {
            sentences.push(...extractFromPassage(item.text, item.pinyin || "", item.nghia || "", item.sentences));
          }
        });
      } else if (lesson.nghe && (lesson.nghe.doan || Array.isArray(lesson.nghe.sentences))) {
        sentences.push(...extractFromPassage(lesson.nghe.doan, lesson.nghe.pinyin || "", lesson.nghe.nghia || "", lesson.nghe.sentences));
      }
    });
    return sentences;
  }

  if (level === 4) {
    const pool = getHsk4PracticePool();
    const lessons = lessonNumber
      ? pool.filter(item => Number(item.bai) === Number(lessonNumber))
      : pool;
    lessons.forEach(lesson => {
      if (lesson.nghe && (lesson.nghe.doan || Array.isArray(lesson.nghe.sentences))) {
        sentences.push(...extractFromPassage(lesson.nghe.doan, lesson.nghe.pinyin || "", lesson.nghe.nghia || "", lesson.nghe.sentences));
      }
    });
    return sentences;
  }

  return sentences;
}

function startSentenceGame(config) {
  const sentences = collectSentencesForSelection(config.level, config.lessonNumber)
    .filter(item => item.zh && item.py);
  const hasVietnamese = sentences.some(item => item.vi && item.vi.trim());
  const extraSentences = (window.HSKExtraTranslations?.[config.level] || []).filter(item=>item.zh&&item.py&&item.vi);
  const useExtra = Boolean(extraSentences.length && (config.extraOnly || !sentences.length));

  sentenceGame = {
    ...config,
    allSentences: sentences,
    sentences: useExtra?extraSentences:sentences,
    extraSentences, hasVietnamese,
    source:useExtra?"extra":"lesson",
    mode: useExtra?"vi-zh":"han-py", // "han-py" | "vi-zh"
    index: 0,
    correctCount: 0,
    toneWarnCount: 0,
    wrongItems: [],
    hintUsed: false,
    submitted: false,
    finished: false
  };

  if (!sentenceGame.sentences.length) {
    renderSentenceEmpty();
    return;
  }
  renderSentenceQuestion();
}

function renderSentenceEmpty() {
  const game = sentenceGame;
  game.finished = true;
  game.host.replaceChildren();
  const topbar = sentEl("div", "ink-topbar");
  const back = sentBtn("← Chọn bài khác");
  back.onclick = game.onChooseLesson;
  topbar.append(back, sentEl("div", "ink-badge", game.summary));
  game.host.append(
    topbar,
    sentEl("p", "meaning-storage-warning", "Bài này chưa có đoạn văn sẵn trong trang. Hãy chọn bài khác.")
  );
}

function renderSentenceQuestion() {
  const game = sentenceGame;
  const item = game.sentences[game.index];
  game.submitted = false;
  game.hintUsed = false;
  game.finished = false;
  game.host.replaceChildren();

  const topbar = sentEl("div", "ink-topbar");
  const back = sentBtn("← Quay lại");
  back.onclick = () => {
    game.finished = true;
    game.onChooseLesson();
  };
  topbar.append(back, sentEl("div", "ink-badge", game.summary));

  // Giữ hai chế độ giáo trình cũ, thêm bộ câu tự soạn theo cấp độc lập.
  const modeBar = sentEl("div", "sentence-mode-bar");
  function modeButton(label,mode,source,available) {
    const active=game.mode===mode&&game.source===source;
    const b=sentBtn(label,active?"primary":"");
    b.disabled=!available;
    b.setAttribute("aria-pressed",String(active));
    b.onclick=()=>{
      if(active||!available)return;
      game.mode=mode;game.source=source;restartCurrentSentenceMode();
    };
    return b;
  }
  modeBar.append(
    modeButton("Hán → Pinyin","han-py","lesson",Boolean(game.allSentences.length)),
    modeButton("Việt → Trung · giáo trình","vi-zh","lesson",game.hasVietnamese),
    modeButton("Việt → Trung · bổ sung","vi-zh","extra",Boolean(game.extraSentences.length))
  );
  if(game.source==="extra")modeBar.appendChild(sentEl("p","sentence-mode-note","12 câu tự soạn theo độ khó tăng dần của cấp đã chọn, độc lập với bài giáo trình."));
  else if(!game.hasVietnamese)modeBar.appendChild(sentEl("p","sentence-mode-note","Bài này chưa có bản dịch căn chỉnh; hãy chọn bộ câu bổ sung để luyện Việt → Trung."));
  if(game.mode==="vi-zh")modeBar.appendChild(sentEl("p","sentence-mode-note","Chấm theo đáp án mẫu và các biến thể đã biết. Câu khác đúng ngữ nghĩa có thể chưa được nhận diện."));

  const hud = sentEl("div", "meaning-hud");
  hud.append(
    sentEl("span", "meaning-stat", `${game.index + 1}/${game.sentences.length}`),
    sentEl("span", "meaning-stat", `Đúng ${game.correctCount}`)
  );

  const prompt = sentEl("div", "meaning-prompt pinyin-prompt");
  if (game.mode === "han-py") {
    prompt.appendChild(sentEl("div", "meaning-hanzi sentence-prompt-zh", item.zh));
  } else {
    prompt.appendChild(sentEl("div", "meaning-vietnamese sentence-prompt-vi", item.vi));
  }

  const form = document.createElement("form");
  form.className = "pinyin-answer-form";
  const input = document.createElement("input");
  input.className = "meaning-select pinyin-answer-input";
  input.type = "text";
  input.autocomplete = "off";
  input.autocapitalize = "none";
  input.spellcheck = false;
  input.setAttribute("aria-label", game.mode === "han-py" ? "Nhập pinyin của câu" : "Nhập chữ Hán");
  input.placeholder = game.mode === "han-py"
    ? "Gõ pinyin của câu..."
    : "Gõ chữ Hán...";
  game.input = input;

  const controls = sentEl("div", "meaning-result-actions pinyin-controls");
  const check = sentBtn("Kiểm tra", "primary");
  check.type = "submit";
  const hint = sentBtn("Gợi ý");
  hint.onclick = showSentenceHint;
  const listen = sentBtn("Nghe");
  listen.onclick = () => speakSentence(item.zh);
  const next = sentBtn(game.index + 1 === game.sentences.length ? "Xem kết quả" : "Tiếp");
  next.onclick = goNextSentenceQuestion;
  controls.append(check, hint, listen, next);

  const hintText = sentEl("p", "pinyin-hint");
  const feedback = sentEl("div", "pinyin-feedback");

  form.onsubmit = event => {
    event.preventDefault();
    checkSentenceAnswer();
  };

  form.append(input, controls, hintText, feedback);
  game.checkButton = check;
  game.hintButton = hint;
  game.nextButton = next;
  game.hintText = hintText;
  game.feedback = feedback;
  game.host.append(topbar, modeBar, hud, prompt, form);

  input.focus();
  requestAnimationFrame(() => input.focus());
}

function restartCurrentSentenceMode() {
  const game = sentenceGame;
  game.sentences = game.source==="extra"?game.extraSentences:game.mode === "vi-zh" ? game.allSentences.filter(item => item.vi) : game.allSentences;
  game.index = 0;
  game.correctCount = 0;
  game.toneWarnCount = 0;
  game.wrongItems = [];
  if(game.sentences.length)renderSentenceQuestion();else renderSentenceEmpty();
}

function checkSentenceAnswer() {
  const game = sentenceGame;
  if (!game || game.submitted) return;
  const item = game.sentences[game.index];
  if(!game.input.value.trim()){
    game.feedback.textContent="Hãy nhập đáp án trước khi kiểm tra.";
    return;
  }
  const grade = gradeSentenceAnswer(game.input.value, item, game.mode);
  const hanPy = game.mode === "han-py";
  window.HSKStudy?.record({kind:hanPy ? "Pinyin câu" : "Dịch Việt → Trung",level:game.level,
    prompt:hanPy ? item.zh : item.vi,expected:hanPy ? item.py : item.zh,actual:game.input.value,
    pinyin:item.py,accepted:item.zhAlternatives,answerType:hanPy ? "sentence-pinyin" : "sentence-hanzi",correct:grade===2,
    explanation:grade===1 ? "Đúng âm tiết, cần sửa thanh điệu." : (item.explanation||"")});

  game.submitted = true;
  game.input.disabled = true;
  if (game.checkButton) game.checkButton.disabled = true;
  game.hintText.textContent = "";

  game.feedback.replaceChildren();
  if (grade === 2) {
    game.correctCount += 1;
    game.feedback.className = "pinyin-feedback correct";
    game.feedback.appendChild(sentEl("div", "sentence-fb-status", "Đúng!"));
  } else if (grade === 1) {
    game.correctCount += 1;
    game.toneWarnCount += 1;
    game.feedback.className = "pinyin-feedback partial";
    game.feedback.appendChild(sentEl("div", "sentence-fb-status", "Đúng · Chú ý thanh điệu"));
  } else {
    game.wrongItems.push(item);
    game.feedback.className = "pinyin-feedback wrong";
    const status = game.mode === "vi-zh"
      ? (/\p{Script=Han}/u.test(game.input.value)
        ? "Chưa khớp đáp án mẫu — có thể tồn tại cách diễn đạt khác"
        : "Hãy nhập câu bằng chữ Hán, không dùng pinyin")
      : "Chưa đúng";
    game.feedback.appendChild(sentEl("div", "sentence-fb-status", status));
  }

  // Sau khi kiểm tra, hiện đủ Chữ Hán, Pinyin chuẩn, Nghĩa tiếng Việt
  const detail = sentEl("div", "sentence-fb-detail");
  detail.append(
    sentEl("div", "sentence-fb-zh", `Chữ Hán: ${item.zh}`),
    sentEl("div", "sentence-fb-py", `Pinyin chuẩn: ${item.py}`)
  );
  if (item.vi) {
    detail.appendChild(sentEl("div", "sentence-fb-vi", `Nghĩa: ${item.vi}`));
  }
  if(item.explanation)detail.appendChild(sentEl("div","sentence-fb-vi","Ngữ pháp: "+item.explanation));
  if(item.zhAlternatives?.length)detail.appendChild(sentEl("div","sentence-fb-vi","Biến thể chấp nhận: "+item.zhAlternatives.join(" / ")));
  game.feedback.appendChild(detail);

  if (game.nextButton) {
    game.nextButton.classList.add("primary");
  }
  updateSentenceHud();
}

function showSentenceHint() {
  const game = sentenceGame;
  if (!game || game.submitted || game.hintUsed) return;
  const item = game.sentences[game.index];
  game.hintUsed = true;
  if (game.hintButton) game.hintButton.disabled = true;

  if (game.mode === "han-py") {
    const words = item.py.split(/\s+/).filter(Boolean);
    const preview = words.slice(0, Math.min(3, words.length)).join(" ");
    game.hintText.textContent = `Gợi ý đầu câu: ${preview}...`;
  } else {
    const previewHan = [...item.zh].slice(0, Math.min(4, [...item.zh].length)).join("");
    const previewPy = item.py.split(/\s+/).filter(Boolean).slice(0, 3).join(" ");
    game.hintText.textContent = `Gợi ý: ${previewHan}... (${previewPy}...)`;
  }
  if (game.input && !game.input.disabled) game.input.focus();
}

function updateSentenceHud() {
  const game = sentenceGame;
  const stats = game.host.querySelectorAll(".meaning-stat");
  if (stats[1]) stats[1].textContent = `Đúng ${game.correctCount}`;
}

function goNextSentenceQuestion() {
  const game = sentenceGame;
  if (!game || game.finished) return;
  if (game.index + 1 >= game.sentences.length) {
    renderSentenceResult();
    return;
  }
  game.index += 1;
  renderSentenceQuestion();
}

function handleSentenceKeydown(event) {
  const game = sentenceGame;
  if (!game || game.finished || !game.sentences.length) return;
  if (!game.host || game.host.hidden || game.host.offsetParent === null) return;
  if (event.repeat || event.isComposing || event.altKey || event.ctrlKey || event.metaKey) return;

  if (event.key === "Enter") {
    event.preventDefault();
    if (!game.submitted) {
      checkSentenceAnswer();
    } else {
      goNextSentenceQuestion();
    }
    return;
  }

  if (
    event.key === "ArrowUp" ||
    event.key === "ArrowDown" ||
    event.key === "ArrowLeft" ||
    event.key === "ArrowRight"
  ) {
    event.preventDefault();
    goNextSentenceQuestion();
  }
}

document.addEventListener("keydown", handleSentenceKeydown);

function renderSentenceResult() {
  const game = sentenceGame;
  game.finished = true;
  game.host.replaceChildren();

  const topbar = sentEl("div", "ink-topbar");
  const back = sentBtn("← Quay lại");
  back.onclick = game.onChooseLesson;
  topbar.append(back, sentEl("div", "ink-badge", game.summary));

  const heading = sentEl("h2", "meaning-heading", "Kết quả Dịch từng câu");
  const stats = sentEl("div", "meaning-result-grid pinyin-result-grid");
  [
    ["Số câu đúng", `${game.correctCount}/${game.sentences.length}`],
    ["Cần chú ý thanh điệu", String(game.toneWarnCount)],
    ["Chế độ", game.mode === "han-py" ? "Hán → Pinyin" : game.source==="extra"?"Việt → Trung · bổ sung":"Việt → Trung"]
  ].forEach(([label, value]) => {
    const box = sentEl("div", "meaning-result-box");
    box.append(
      sentEl("div", "match-result-label", label),
      sentEl("div", "match-result-val", value)
    );
    stats.appendChild(box);
  });

  const wrongHeading = sentEl("h3", "meaning-wrong-title", "Câu cần ôn lại");
  const wrongList = sentEl("div", "match-wrong-list");
  if (!game.wrongItems.length) {
    wrongList.appendChild(sentEl("p", "ink-sub", "Không có câu sai."));
  } else {
    game.wrongItems.forEach(item => {
      const line = item.vi
        ? `${item.zh} (${item.py}) · ${item.vi}`
        : `${item.zh} (${item.py})`;
      wrongList.appendChild(sentEl("div", "match-wrong-item", line));
    });
  }

  const actions = sentEl("div", "meaning-result-actions");
  const replay = sentBtn("Chơi lại", "primary");
  replay.onclick = restartCurrentSentenceMode;
  const chooseLesson = sentBtn("Chọn bài khác");
  chooseLesson.onclick = game.onChooseLesson;
  actions.append(replay, chooseLesson);

  game.host.append(topbar, heading, stats, wrongHeading, wrongList, actions);
}

function speakSentence(text) {
  if (!("speechSynthesis" in window) || !text) return;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "zh-CN";
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

window.startSentenceGame = startSentenceGame;
window.HSKCollectPracticeSentences = collectSentencesForSelection;
window.HSKGradeSentence = gradeSentenceAnswer;
