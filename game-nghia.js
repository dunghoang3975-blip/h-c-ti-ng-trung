let currentGame = null;

const randomize = items => {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const swap = Math.floor(Math.random() * (index + 1));
    [result[index], result[swap]] = [result[swap], result[index]];
  }
  return result;
};

const meaningKey = word => String(word.m || "").trim().toLocaleLowerCase();

function uniqueWordsByHanzi(words) {
  const groups = new Map();
  words.forEach(word => {
    if (!word.uid || !word.h || !word.m) return;
    if (!groups.has(word.h)) groups.set(word.h, []);
    groups.get(word.h).push(word);
  });
  return [...groups.values()].map(group => randomize(group)[0]);
}

function distractorsFor(correct, levelWords) {
  const groups = new Map();
  levelWords.forEach(word => {
    if (!word.uid || !word.h || !word.m ||
        word.uid === correct.uid ||
        word.h === correct.h ||
        meaningKey(word) === meaningKey(correct)) return;
    if (!groups.has(word.h)) groups.set(word.h, []);
    groups.get(word.h).push(word);
  });
  return [...groups.values()].map(group => {
    const preferred = correct.t ? group.filter(word => word.t === correct.t) : [];
    return randomize(preferred.length ? preferred : group)[0];
  });
}

function makeQuestionPool(selectedWords, levelWords) {
  const prompts = uniqueWordsByHanzi(randomize(selectedWords));
  return prompts.filter(correct => {
    const distractors = distractorsFor(correct, levelWords);
    return new Set(distractors.map(meaningKey)).size >= 3;
  });
}

function buildOptions(correct, levelWords) {
  const distractors = randomize(distractorsFor(correct, levelWords));
  const sameType = correct.t ? distractors.filter(word => word.t === correct.t) : [];
  const remaining = distractors.filter(word => !sameType.includes(word));
  const selected = [];
  const seenMeanings = new Set([meaningKey(correct)]);
  [...randomize(sameType), ...remaining].forEach(word => {
    const key = meaningKey(word);
    if (selected.length < 3 && !seenMeanings.has(key)) {
      seenMeanings.add(key);
      selected.push(word);
    }
  });
  return randomize([correct, ...selected]);
}

function formatDuration(milliseconds) {
  const seconds = Math.floor(milliseconds / 1000);
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function sealButton(label, className = "") {
  const button = element("button", `seal-btn ${className}`.trim(), label);
  button.type = "button";
  return button;
}

function startMeaningGame(config) {
  initializeGame(config, "classic");
}

function startMeaningSurvival(config) {
  initializeGame(config, "survival");
}

function initializeGame(config, type) {
  clearGameTimers();
  const selectedWords = config.words || [];
  const levelWords = config.levelWords || selectedWords;
  const questionPool = makeQuestionPool(selectedWords, levelWords);
  currentGame = {
    ...config,
    type,
    levelWords,
    questionPool,
    questionIndex: 0,
    questions: [],
    mode: "han-to-meaning",
    showPinyin: true,
    questionCount: "10",
    lives: 3,
    survivalQueue: [],
    currentQuestion: null,
    record: 0,
    newRecord: false,
    storageWarning: "",
    score: 0,
    correctCount: 0,
    attempts: 0,
    combo: 0,
    bestCombo: 0,
    wrongByUid: new Map(),
    wordsByUid: new Map(levelWords.map(word => [word.uid, word])),
    remainingMs: 10000,
    questionStartedAt: 0,
    elapsedMs: 0,
    lastActiveAt: 0,
    active: true,
    locked: false,
    timerId: null,
    advanceId: null,
    finished: false
  };
  renderSetup();
}

function renderSetup() {
  const game = currentGame;
  const host = game.host;
  host.replaceChildren();

  const topbar = element("div", "ink-topbar");
  const back = sealButton("← Quay lại");
  back.onclick = game.onChooseLesson;
  topbar.append(back, element("div", "ink-badge", game.summary));

  const heading = element("h2", "meaning-heading", "Chọn nghĩa");
  const modeLabel = element("label", "meaning-field-label", "Chế độ");
  const mode = document.createElement("select");
  mode.className = "meaning-select";
  [
    ["han-to-meaning", "Hán → Nghĩa"],
    ["meaning-to-han", "Nghĩa → Hán"]
  ].forEach(([value, label]) => {
    const option = element("option", "", label);
    option.value = value;
    mode.appendChild(option);
  });
  mode.value = game.mode;
  mode.onchange = () => { game.mode = mode.value; };
  modeLabel.appendChild(mode);

  const controls = element("div", "meaning-setup-controls");
  if (game.type === "classic") {
    const countLabel = element("label", "meaning-field-label", "Số câu");
    const count = document.createElement("select");
    count.className = "meaning-select";
    [
      ["10", "10 câu"],
      ["20", "20 câu"],
      ["all", "Tất cả"]
    ].forEach(([value, label]) => {
      const option = element("option", "", label);
      option.value = value;
      count.appendChild(option);
    });
    count.value = game.questionCount;
    count.onchange = () => { game.questionCount = count.value; };
    countLabel.appendChild(count);
    controls.appendChild(countLabel);
  }

  const pinyinLabel = element("label", "ink-toggle");
  const pinyin = document.createElement("input");
  pinyin.type = "checkbox";
  pinyin.checked = game.showPinyin;
  pinyin.onchange = () => { game.showPinyin = pinyin.checked; };
  pinyinLabel.append(pinyin, element("span", "", "Hiện pinyin"));
  controls.appendChild(pinyinLabel);

  const available = game.questionPool.length;
  const note = element(
    "p",
    "ink-sub meaning-setup-note",
    game.type === "survival"
      ? `Có ${available} câu hỏi hợp lệ để xoay vòng. Bạn có 3 mạng; mỗi câu có 4 đáp án khác nhau.`
      : `Có ${available} câu hỏi hợp lệ trong phạm vi đã chọn. Mỗi câu có 4 đáp án khác nhau.`
  );
  const start = sealButton("Bắt đầu", "primary");
  start.disabled = available === 0;
  start.onclick = game.type === "survival" ? beginSurvival : beginRound;
  host.append(topbar, heading, modeLabel, controls, note, start);
}

function beginRound() {
  const game = currentGame;
  if (!game || !game.questionPool.length) return;
  const requested = game.questionCount === "all" ? game.questionPool.length : Number(game.questionCount);
  const count = Math.min(requested, game.questionPool.length);
  game.questions = randomize(game.questionPool)
    .slice(0, count)
    .map(word => ({ word, options: buildOptions(word, game.levelWords) }));
  game.questionIndex = 0;
  game.score = 0;
  game.correctCount = 0;
  game.attempts = 0;
  game.combo = 0;
  game.bestCombo = 0;
  game.wrongByUid.clear();
  game.remainingMs = 10000;
  game.elapsedMs = 0;
  game.questionDurationMs = 10000;
  game.finished = false;
  game.locked = false;
  game.active = true;
  renderQuestion();
}

function beginSurvival() {
  const game = currentGame;
  if (!game || !game.questionPool.length) return;
  game.questionIndex = 0;
  game.score = 0;
  game.correctCount = 0;
  game.attempts = 0;
  game.combo = 0;
  game.bestCombo = 0;
  game.lives = 3;
  game.wrongByUid.clear();
  game.survivalQueue = randomize(game.questionPool);
  game.elapsedMs = 0;
  game.finished = false;
  game.locked = false;
  game.active = true;
  game.newRecord = false;
  game.record = readSurvivalRecord(game);
  prepareNextSurvivalQuestion();
  renderQuestion();
}

function readSurvivalRecord(game) {
  try {
    const saved = Number(localStorage.getItem(`meaning-survival-best-${game.level}`));
    return Number.isFinite(saved) && saved > 0 ? saved : 0;
  } catch (error) {
    game.storageWarning = `Không đọc được kỷ lục trên thiết bị: ${error.message || error}`;
    return 0;
  }
}

function prepareNextSurvivalQuestion() {
  const game = currentGame;
  if (!game.survivalQueue.length) {
    game.survivalQueue = randomize(game.questionPool);
    const first = game.survivalQueue[0];
    if (game.previousUid && first?.uid === game.previousUid && game.survivalQueue.length > 1) {
      const swapIndex = game.survivalQueue.findIndex(word => word.uid !== game.previousUid);
      [game.survivalQueue[0], game.survivalQueue[swapIndex]] =
        [game.survivalQueue[swapIndex], game.survivalQueue[0]];
    }
  }
  const word = game.survivalQueue.shift();
  game.previousUid = word.uid;
  game.questionDurationMs = Math.max(4000, 10000 - Math.floor(game.correctCount / 10) * 1000);
  game.currentQuestion = { word, options: buildOptions(word, game.levelWords) };
  game.questionIndex += 1;
}

function renderQuestion() {
  const game = currentGame;
  if (!game || game.finished) return;
  clearGameTimers();
  game.locked = false;
  game.remainingMs = game.questionDurationMs || 10000;
  const question = game.type === "survival"
    ? game.currentQuestion
    : game.questions[game.questionIndex];
  const host = game.host;
  host.replaceChildren();

  const topbar = element("div", "ink-topbar");
  const back = sealButton("← Quay lại");
  back.onclick = () => {
    pauseGame();
    game.onChooseLesson();
  };
  topbar.append(back, element("div", "ink-badge", game.summary));

  const hud = element("div", "meaning-hud");
  game.timer = element(
    "span",
    "meaning-stat",
    `00:${String(Math.ceil(game.remainingMs / 1000)).padStart(2, "0")}`
  );
  game.counter = element(
    "span",
    "meaning-stat",
    game.type === "survival"
      ? `Câu ${game.questionIndex}`
      : `Câu ${game.questionIndex + 1}/${game.questions.length}`
  );
  game.scoreDisplay = element("span", "meaning-stat", `Điểm ${game.score}`);
  game.comboDisplay = element("span", "meaning-stat", comboLabel(game.combo));
  hud.append(game.timer, game.counter, game.scoreDisplay, game.comboDisplay);
  if (game.type === "survival") {
    game.livesDisplay = element("span", "meaning-lives");
    renderLives();
    hud.appendChild(game.livesDisplay);
  }

  const track = element("div", "meaning-time-track");
  track.setAttribute("aria-label", "Thời gian còn lại");
  game.timeFill = element("div", "meaning-time-fill");
  track.appendChild(game.timeFill);

  const prompt = element("div", "meaning-prompt");
  const promptTitle = element("div", "meaning-prompt-label",
    game.mode === "han-to-meaning" ? "Chọn nghĩa tiếng Việt" : "Chọn chữ Hán");
  const promptWord = element(
    "div",
    game.mode === "han-to-meaning" ? "meaning-hanzi" : "meaning-vietnamese",
    game.mode === "han-to-meaning" ? question.word.h : question.word.m
  );
  prompt.append(promptTitle, promptWord);
  if (game.showPinyin) {
    prompt.appendChild(element("div", "meaning-pinyin", question.word.p || ""));
  }

  const options = element("div", "meaning-options");
  game.optionButtons = new Map();
  question.options.forEach((word, index) => {
    const label = game.mode === "han-to-meaning" ? word.m : word.h;
    const option = sealButton(label, "meaning-option");
    option.setAttribute("aria-label", `Đáp án ${index + 1}: ${label}`);
    if (game.mode === "meaning-to-han") option.classList.add("hanzi-option");
    game.optionButtons.set(word.uid, option);
    option.onclick = () => answerQuestion(word.uid);
    options.appendChild(option);
  });

  const elapsed = element("span", "meaning-elapsed", `Thời gian ${formatDuration(game.elapsedMs)}`);
  game.elapsedDisplay = elapsed;
  host.append(topbar, hud, track, prompt, options, elapsed);
  if (game.active) resumeGame();
}

function comboLabel(combo) {
  return `Combo x${combo}`;
}

function recordMeaningAttempt(game, question, selectedUid, correct) {
  const label = w => game.mode === "han-to-meaning" ? w.m : w.h;
  const word = question.word;
  const selected = question.options.find(w => w.uid === selectedUid);
  window.HSKStudy?.record({
    kind: "Chọn nghĩa/chữ Hán", level: word.level || game.level, wordId: word.progressId,
    prompt: game.mode === "han-to-meaning" ? word.h : word.m,
    expected: label(word), actual: selected ? label(selected) : "Hết giờ",
    options: question.options.map(label), answerType:"choice", correct
  });
}

function answerQuestion(selectedUid) {
  const game = currentGame;
  if (!game || game.locked || game.finished) return;
  if (game.active && Date.now() - game.questionStartedAt >= game.remainingMs) {
    timeoutQuestion();
    return;
  }
  const question = game.type === "survival"
    ? game.currentQuestion
    : game.questions[game.questionIndex];
  const correct = selectedUid === question.word.uid;
  recordMeaningAttempt(game, question, selectedUid, correct);
  game.locked = true;
  game.attempts += 1;
  if (correct) {
    game.correctCount += 1;
    game.combo += 1;
    game.bestCombo = Math.max(game.bestCombo, game.combo);
    game.score += game.type === "survival"
      ? game.combo * 10
      : 100 + Math.max(0, game.combo - 1) * 10;
    game.optionButtons.get(selectedUid)?.classList.add("correct");
  } else {
    recordWrong(question.word);
    game.combo = 0;
    if (game.type === "survival") loseLife();
    game.optionButtons.get(selectedUid)?.classList.add("wrong");
    game.optionButtons.get(question.word.uid)?.classList.add("reveal-correct");
  }
  updateHud();
  game.optionButtons.forEach(button => { button.disabled = true; });
  game.advanceId = setTimeout(() => {
    game.advanceId = null;
    advanceQuestion();
  }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 120 : 650);
}

function recordWrong(word) {
  const game = currentGame;
  game.wrongByUid.set(word.uid, (game.wrongByUid.get(word.uid) || 0) + 1);
}

function timeoutQuestion() {
  const game = currentGame;
  if (!game || game.locked || game.finished) return;
  game.locked = true;
  game.attempts += 1;
  game.combo = 0;
  const question = game.type === "survival"
    ? game.currentQuestion
    : game.questions[game.questionIndex];
  recordMeaningAttempt(game, question, null, false);
  recordWrong(question.word);
  if (game.type === "survival") loseLife();
  game.optionButtons.get(question.word.uid)?.classList.add("reveal-correct");
  game.optionButtons.forEach(button => { button.disabled = true; });
  updateHud();
  game.advanceId = setTimeout(() => {
    game.advanceId = null;
    advanceQuestion();
  }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 120 : 650);
}

function advanceQuestion() {
  const game = currentGame;
  if (!game) return;
  if (game.type === "survival") {
    if (game.lives <= 0) {
      finishRound();
      return;
    }
    prepareNextSurvivalQuestion();
    renderQuestion();
    return;
  }
  if (game.questionIndex + 1 >= game.questions.length) {
    finishRound();
    return;
  }
  game.questionIndex += 1;
  renderQuestion();
}

function updateHud() {
  const game = currentGame;
  if (!game || !game.timer) return;
  game.scoreDisplay.textContent = `Điểm ${game.score}`;
  game.comboDisplay.textContent = comboLabel(game.combo);
  game.counter.textContent = game.type === "survival"
    ? `Câu ${game.questionIndex}`
    : `Câu ${game.questionIndex + 1}/${game.questions.length}`;
  game.elapsedDisplay.textContent = `Thời gian ${formatDuration(game.elapsedMs)}`;
}

function resumeGame() {
  const game = currentGame;
  if (!game || game.finished || game.timerId || !game.active || !game.timer) return;
  game.lastActiveAt = Date.now();
  game.questionStartedAt = game.lastActiveAt;
  game.timerId = setInterval(() => {
    if (!game.locked) {
      const remaining = Math.max(0, game.remainingMs - (Date.now() - game.questionStartedAt));
      game.timer.textContent = `00:${String(Math.ceil(remaining / 1000)).padStart(2, "0")}`;
      game.timeFill.style.width = `${(remaining / game.questionDurationMs) * 100}%`;
      if (remaining <= 0) timeoutQuestion();
    }
    game.elapsedMs += Date.now() - game.lastActiveAt;
    game.lastActiveAt = Date.now();
    updateHud();
  }, 100);
}

function pauseGame() {
  const game = currentGame;
  if (!game || !game.timerId) return;
  const now = Date.now();
  game.remainingMs = Math.max(0, game.remainingMs - (now - game.questionStartedAt));
  game.elapsedMs += now - game.lastActiveAt;
  clearInterval(game.timerId);
  game.timerId = null;
  game.active = false;
  updateHud();
}

function setMeaningGameActive(active) {
  const game = currentGame;
  if (!game || game.finished) return;
  game.active = active;
  if (active) resumeGame();
  else pauseGame();
}

function clearGameTimers() {
  const game = currentGame;
  if (!game) return;
  if (game.timerId) clearInterval(game.timerId);
  if (game.advanceId) clearTimeout(game.advanceId);
  game.timerId = null;
  game.advanceId = null;
}

function finishRound() {
  const game = currentGame;
  clearGameTimers();
  game.finished = true;
  game.active = false;
  if (game.type === "survival") saveSurvivalRecord(game);
  renderResult();
}

function loseLife() {
  currentGame.lives = Math.max(0, currentGame.lives - 1);
  renderLives();
}

function renderLives() {
  const game = currentGame;
  if (!game?.livesDisplay) return;
  game.livesDisplay.replaceChildren();
  for (let index = 0; index < 3; index++) {
    const life = element("span", `meaning-life${index < game.lives ? " alive" : ""}`);
    life.setAttribute("aria-label", index < game.lives ? "Mạng còn" : "Mạng đã mất");
    game.livesDisplay.appendChild(life);
  }
}

function saveSurvivalRecord(game) {
  const previous = readSurvivalRecord(game);
  game.record = previous;
  if (game.score <= previous) return;
  try {
    localStorage.setItem(`meaning-survival-best-${game.level}`, String(game.score));
    game.record = game.score;
    game.newRecord = true;
  } catch (error) {
    game.storageWarning = `Không lưu được kỷ lục trên thiết bị: ${error.message || error}`;
  }
}

function renderResult() {
  if (currentGame.type === "survival") {
    renderSurvivalResult();
    return;
  }
  const game = currentGame;
  const host = game.host;
  host.replaceChildren();
  const topbar = element("div", "ink-topbar");
  const back = sealButton("← Quay lại");
  back.onclick = game.onChooseLesson;
  topbar.append(back, element("div", "ink-badge", game.summary));
  const heading = element("h2", "meaning-heading", "Kết quả Chọn nghĩa");
  const accuracy = game.attempts
    ? Math.round((game.correctCount / game.attempts) * 100)
    : 0;
  const stats = element("div", "meaning-result-grid");
  [
    ["Điểm", String(game.score)],
    ["Độ chính xác", `${accuracy}%`],
    ["Thời gian", formatDuration(game.elapsedMs)],
    ["Combo cao nhất", `x${game.bestCombo}`]
  ].forEach(([label, value]) => {
    const box = element("div", "meaning-result-box");
    box.append(element("div", "match-result-label", label), element("div", "match-result-val", value));
    stats.appendChild(box);
  });
  const wrongHeading = element("h3", "meaning-wrong-title", "Từ trả lời sai");
  const wrongList = element("div", "match-wrong-list");
  const wrongWords = [...game.wrongByUid.entries()]
    .map(([uid, count]) => ({ word: game.wordsByUid.get(uid), count }))
    .filter(entry => entry.word);
  if (!wrongWords.length) {
    wrongList.appendChild(element("p", "ink-sub", "Không có từ trả lời sai."));
  } else {
    wrongWords.forEach(({ word, count }) => {
      wrongList.appendChild(element("div", "match-wrong-item",
        `${word.h} (${word.p}) · ${word.m} · sai ${count} lần`));
    });
  }
  const actions = element("div", "meaning-result-actions");
  const replay = sealButton("Chơi lại", "primary");
  replay.onclick = beginRound;
  const chooseLesson = sealButton("Chọn bài khác");
  chooseLesson.onclick = game.onChooseLesson;
  actions.append(replay, chooseLesson);
  host.append(topbar, heading, stats, wrongHeading, wrongList, actions);
}

function renderSurvivalResult() {
  const game = currentGame;
  const host = game.host;
  host.replaceChildren();
  const topbar = element("div", "ink-topbar");
  const back = sealButton("← Quay lại");
  back.onclick = game.onChooseLesson;
  topbar.append(back, element("div", "ink-badge", game.summary));
  const heading = element("h2", "meaning-heading", "Kết quả Sinh tồn 3 mạng");
  const stats = element("div", "meaning-result-grid");
  [
    ["Điểm", String(game.score)],
    ["Số câu đúng", String(game.correctCount)],
    ["Thời gian", formatDuration(game.elapsedMs)],
    ["Combo cao nhất", `x${game.bestCombo}`]
  ].forEach(([label, value]) => {
    const box = element("div", "meaning-result-box");
    box.append(element("div", "match-result-label", label), element("div", "match-result-val", value));
    stats.appendChild(box);
  });
  const recordLine = element("p", "meaning-record", `Kỷ lục: ${game.record}`);
  const newRecord = element("p", "meaning-new-record", game.newRecord ? "Kỷ lục mới!" : "");
  const wrongHeading = element("h3", "meaning-wrong-title", "Từ trả lời sai");
  const wrongList = element("div", "match-wrong-list");
  const wrongWords = [...game.wrongByUid.entries()]
    .map(([uid, count]) => ({ word: game.wordsByUid.get(uid), count }))
    .filter(entry => entry.word);
  if (!wrongWords.length) {
    wrongList.appendChild(element("p", "ink-sub", "Không có từ trả lời sai."));
  } else {
    wrongWords.forEach(({ word, count }) => {
      wrongList.appendChild(element("div", "match-wrong-item",
        `${word.h} (${word.p}) · ${word.m} · sai ${count} lần`));
    });
  }
  const actions = element("div", "meaning-result-actions");
  const replay = sealButton("Chơi lại", "primary");
  replay.onclick = beginSurvival;
  const chooseLesson = sealButton("Chọn bài khác");
  chooseLesson.onclick = game.onChooseLesson;
  actions.append(replay, chooseLesson);
  host.append(topbar, heading, stats, recordLine, newRecord, wrongHeading, wrongList, actions);
  if (game.storageWarning) {
    host.appendChild(element("p", "meaning-storage-warning", game.storageWarning));
  }
}

window.startMeaningGame = startMeaningGame;
window.startMeaningSurvival = startMeaningSurvival;
window.setMeaningGameActive = setMeaningGameActive;
