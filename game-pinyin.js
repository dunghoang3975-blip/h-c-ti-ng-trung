let pinyinGame = null;

const pinyinTonePairs = [
  ["āáǎà", "a"],
  ["ēéěè", "e"],
  ["īíǐì", "i"],
  ["ōóǒò", "o"],
  ["ūúǔù", "u"],
  ["ǖǘǚǜ", "ü"]
];
const toneMarked = new Map();
const toneUnmarked = new Map();
pinyinTonePairs.forEach(([marked, plain]) => {
  [...marked].forEach((character, index) => {
    toneMarked.set(character, plain);
    toneUnmarked.set(`${plain}${index + 1}`, character);
  });
});

function normalizePinyinInput(value) {
  return String(value || "")
    .toLocaleLowerCase()
    .normalize("NFC")
    .replace(/\s+/g, "")
    .replace(/u[:：]/g, "ü")
    .replace(/v/g, "ü");
}

function convertNumberTones(value) {
  const input = normalizePinyinInput(value);
  if (!/\d/.test(input)) return null;
  const syllables = [...input.matchAll(/([a-zü]+)([0-5])/g)];
  if (!syllables.length || syllables.map(match => match[0]).join("") !== input) return null;
  return syllables.map(([, syllable, tone]) => markSyllableTone(syllable, Number(tone))).join("");
}

function markSyllableTone(syllable, tone) {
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
  const marked = toneUnmarked.get(`${base}${tone}`);
  return marked
    ? `${syllable.slice(0, preferred)}${marked}${syllable.slice(preferred + 1)}`
    : syllable;
}

function removePinyinTones(value) {
  return [...normalizePinyinInput(value)]
    .map(character => toneMarked.get(character) || character)
    .join("");
}

function canonicalToneForm(value) {
  const normalized = normalizePinyinInput(value);
  return convertNumberTones(normalized) || normalized;
}

function gradePinyinAnswer(typed, expected) {
  const typedTone = canonicalToneForm(typed);
  const expectedTone = canonicalToneForm(expected);
  if (typedTone && typedTone === expectedTone) return 2;
  if (typedTone && expectedTone && removePinyinTones(typedTone) === removePinyinTones(expectedTone)) return 1;
  return 0;
}

function shufflePinyinWords(words) {
  const result = [...words];
  for (let index = result.length - 1; index > 0; index--) {
    const swap = Math.floor(Math.random() * (index + 1));
    [result[index], result[swap]] = [result[swap], result[index]];
  }
  return result;
}

function pinyinElement(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function pinyinButton(label, className = "") {
  const button = pinyinElement("button", `seal-btn ${className}`.trim(), label);
  button.type = "button";
  return button;
}

function startPinyinGame(config) {
  const words = (config.words || []).filter(word => word.uid && word.h && word.m && word.p);
  pinyinGame = {
    ...config,
    words: shufflePinyinWords(words),
    index: 0,
    score: 0,
    toneCorrectCount: 0,
    wrongByUid: new Map(),
    wordsByUid: new Map(words.map(word => [word.uid, word])),
    hintUsed: false,
    submitted: false,
    finished: false
  };
  if (!words.length) {
    renderPinyinEmpty();
    return;
  }
  renderPinyinQuestion();
}

function renderPinyinEmpty() {
  const game = pinyinGame;
  game.host.replaceChildren();
  const back = pinyinButton("← Chọn bài khác");
  back.onclick = game.onChooseLesson;
  game.host.append(
    back,
    pinyinElement("p", "meaning-storage-warning", "Bài này không có từ đủ dữ liệu chữ Hán, nghĩa và pinyin.")
  );
}

function renderPinyinQuestion() {
  const game = pinyinGame;
  const word = game.words[game.index];
  game.submitted = false;
  game.hintUsed = false;
  game.host.replaceChildren();

  const topbar = pinyinElement("div", "ink-topbar");
  const back = pinyinButton("← Quay lại");
  back.onclick = game.onChooseLesson;
  topbar.append(
    back,
    pinyinElement("div", "ink-badge", game.summary)
  );

  const hud = pinyinElement("div", "meaning-hud");
  hud.append(
    pinyinElement("span", "meaning-stat", `Câu ${game.index + 1}/${game.words.length}`),
    pinyinElement("span", "meaning-stat", `Điểm ${game.score}`),
    pinyinElement("span", "meaning-stat", `Đúng thanh ${game.toneCorrectCount}`)
  );

  const prompt = pinyinElement("div", "meaning-prompt pinyin-prompt");
  prompt.append(
    pinyinElement("div", "meaning-hanzi", word.h),
    pinyinElement("div", "meaning-vietnamese", word.m)
  );

  const form = document.createElement("form");
  form.className = "pinyin-answer-form";
  const input = document.createElement("input");
  input.className = "meaning-select pinyin-answer-input";
  input.type = "text";
  input.autocomplete = "off";
  input.autocapitalize = "none";
  input.spellcheck = false;
  input.setAttribute("aria-label", "Nhập pinyin");
  input.placeholder = "Nhập pinyin...";
  game.input = input;

  const controls = pinyinElement("div", "meaning-result-actions pinyin-controls");
  const check = pinyinButton("Kiểm tra", "primary");
  check.type = "submit";
  const hint = pinyinButton("Gợi ý");
  hint.onclick = showPinyinHint;
  const listen = pinyinButton("Nghe");
  listen.onclick = () => speakPinyin(word.h);
  controls.append(check, hint, listen);

  const hintText = pinyinElement("p", "pinyin-hint");
  const feedback = pinyinElement("div", "pinyin-feedback");
  const next = pinyinButton("Tiếp", "primary");
  next.hidden = true;
  next.onclick = advancePinyinQuestion;
  form.onsubmit = event => {
    event.preventDefault();
    checkPinyinAnswer();
  };
  form.append(input, controls, hintText, feedback, next);
  game.hintText = hintText;
  game.feedback = feedback;
  game.nextButton = next;
  game.host.append(topbar, hud, prompt, form);
  input.focus();
  requestAnimationFrame(() => input.focus());
}

function checkPinyinAnswer() {
  const game = pinyinGame;
  if (!game || game.submitted) return;
  const word = game.words[game.index];
  const points = gradePinyinAnswer(game.input.value, word.p);
  window.HSKStudy?.record({kind:"Pinyin từ",level:word.level || game.level,wordId:word.progressId,
    prompt:word.h,expected:word.p,actual:game.input.value,answerType:"pinyin",correct:points===2,
    explanation:points===1 ? "Đúng âm tiết, cần sửa thanh điệu." : ""});
  game.submitted = true;
  game.score += points;
  if (points === 2) {
    game.toneCorrectCount += 1;
    game.feedback.className = "pinyin-feedback correct";
    game.feedback.textContent = "Đúng hoàn toàn!";
  } else if (points === 1) {
    game.wrongByUid.set(word.uid, { word, status: "tone" });
    game.feedback.className = "pinyin-feedback partial";
    game.feedback.textContent = `Chú ý thanh điệu · Pinyin đúng: ${word.p}`;
  } else {
    game.wrongByUid.set(word.uid, { word, status: "wrong" });
    game.feedback.className = "pinyin-feedback wrong";
    game.feedback.textContent = `Sai · Pinyin đúng: ${word.p}`;
  }
  game.input.disabled = true;
  game.host.querySelector(".pinyin-controls button[type='submit']").disabled = true;
  game.hintText.textContent = "";
  game.nextButton.hidden = false;
  game.nextButton.textContent = game.index + 1 === game.words.length ? "Xem kết quả" : "Tiếp";
  updatePinyinHud();
}

function showPinyinHint() {
  const game = pinyinGame;
  if (!game || game.submitted || game.hintUsed) return;
  const word = game.words[game.index];
  game.hintUsed = true;
  game.score -= 1;
  game.hintText.textContent = `Chữ cái đầu: ${word.p.charAt(0)}`;
  game.host.querySelector(".pinyin-controls button:nth-child(2)").disabled = true;
  updatePinyinHud();
}

function updatePinyinHud() {
  const game = pinyinGame;
  const stats = game.host.querySelectorAll(".meaning-stat");
  stats[1].textContent = `Điểm ${game.score}`;
  stats[2].textContent = `Đúng thanh ${game.toneCorrectCount}`;
}

function advancePinyinQuestion() {
  const game = pinyinGame;
  if (!game || !game.submitted) return;
  goNextPinyinQuestion();
}

function goNextPinyinQuestion() {
  const game = pinyinGame;
  if (!game || game.finished) return;
  if (game.index + 1 >= game.words.length) {
    renderPinyinResult();
    return;
  }
  game.index += 1;
  renderPinyinQuestion();
}

function handlePinyinKeydown(event) {
  const game = pinyinGame;
  if (!game || game.finished || !game.words.length) return;
  if (!game.host || game.host.hidden || game.host.offsetParent === null) return;
  if (event.repeat || event.isComposing || event.altKey || event.ctrlKey || event.metaKey) return;

  if (event.key === "Enter") {
    event.preventDefault();
    if (!game.submitted) {
      checkPinyinAnswer();
    } else {
      advancePinyinQuestion();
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
    goNextPinyinQuestion();
  }
}

document.addEventListener("keydown", handlePinyinKeydown);

function renderPinyinResult() {
  const game = pinyinGame;
  game.finished = true;
  game.host.replaceChildren();
  const topbar = pinyinElement("div", "ink-topbar");
  const back = pinyinButton("← Quay lại");
  back.onclick = game.onChooseLesson;
  topbar.append(back, pinyinElement("div", "ink-badge", game.summary));
  const heading = pinyinElement("h2", "meaning-heading", "Kết quả Gõ Pinyin");
  const stats = pinyinElement("div", "meaning-result-grid pinyin-result-grid");
  [
    ["Điểm", String(game.score)],
    ["Số từ đúng thanh", String(game.toneCorrectCount)],
    ["Tổng số từ", String(game.words.length)]
  ].forEach(([label, value]) => {
    const box = pinyinElement("div", "meaning-result-box");
    box.append(
      pinyinElement("div", "match-result-label", label),
      pinyinElement("div", "match-result-val", value)
    );
    stats.appendChild(box);
  });
  const wrongHeading = pinyinElement("h3", "meaning-wrong-title", "Từ trả lời chưa đúng hoàn toàn");
  const wrongList = pinyinElement("div", "match-wrong-list");
  const wrongWords = [...game.wrongByUid.values()];
  if (!wrongWords.length) {
    wrongList.appendChild(pinyinElement("p", "ink-sub", "Không có từ cần ôn lại."));
  } else {
    wrongWords.forEach(({ word, status }) => {
      wrongList.appendChild(pinyinElement(
        "div",
        "match-wrong-item",
        `${word.h} (${word.p}) · ${word.m} · ${status === "tone" ? "sai/thiếu thanh" : "sai"}`
      ));
    });
  }
  const actions = pinyinElement("div", "meaning-result-actions");
  const replay = pinyinButton("Chơi lại", "primary");
  replay.onclick = () => startPinyinGame(game);
  const chooseLesson = pinyinButton("Chọn bài khác");
  chooseLesson.onclick = game.onChooseLesson;
  actions.append(replay, chooseLesson);
  game.host.append(topbar, heading, stats, wrongHeading, wrongList, actions);
}

function speakPinyin(text) {
  if (!("speechSynthesis" in window) || !text) return;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "zh-CN";
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

window.startPinyinGame = startPinyinGame;
window.HSKGradePinyin = gradePinyinAnswer;
