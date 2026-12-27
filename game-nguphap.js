// Module khung "Luyện tập ngữ pháp" (tải lười từng file dữ liệu theo trò & cấp HSK 1–4)

const GRAMMAR_GAMES = {
  loi: {
    key: "loi",
    seal: "错",
    title: "Tìm lỗi sai",
    desc: "Đọc câu tiếng Trung có lỗi ngữ pháp, chọn vị trí A/B/C/D bị sai và xem giải thích."
  },
  sapxep: {
    key: "sapxep",
    seal: "序",
    title: "Sắp xếp câu",
    desc: "Bấm chọn các mảnh từ bị xáo trộn theo đúng thứ tự để ghép thành câu hoàn chỉnh."
  },
  dich: {
    key: "dich",
    seal: "译",
    title: "Dịch Việt ⇄ Trung",
    desc: "Luyện dịch hai chiều Việt → Trung và Trung → Việt theo dạng chọn đáp án hoặc tự điền."
  }
};

const GRAMMAR_LEVELS = [
  { level: 1, label: "HSK 1", sub: "Cơ bản · Khoảng 20 câu (dễ → khó)" },
  { level: 2, label: "HSK 2", sub: "Sơ cấp · Khoảng 20 câu (dễ → khó)" },
  { level: 3, label: "HSK 3", sub: "Sơ trung cấp · Khoảng 20 câu (dễ → khó)" },
  { level: 4, label: "HSK 4", sub: "Trung cấp · Khoảng 20 câu (dễ → khó)" }
];

const DIFFICULTY_LABELS = {
  de: "Dễ",
  trungbinh: "Trung bình",
  kho: "Khó"
};

const OPTION_LETTERS = ["A", "B", "C", "D"];
const loadedScriptPromises = new Map();

let grammarState = null;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function sealBtn(label, extraClass = "") {
  const button = el("button", `seal-btn ${extraClass}`.trim(), label);
  button.type = "button";
  return button;
}

function shuffleCopy(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function shuffleTokensDistinct(tokens) {
  const indexed = tokens.map((text, idx) => ({ id: idx, text }));
  if (indexed.length <= 1) return indexed;
  let shuffled = shuffleCopy(indexed);
  for (let tries = 0; tries < 6; tries++) {
    const sameOrder = shuffled.every((item, i) => item.text === tokens[i]);
    if (!sameOrder) break;
    shuffled = shuffleCopy(indexed);
  }
  return shuffled;
}

function normalizeAnswer(str) {
  return String(str || "")
    .trim()
    .toLowerCase()
    .replace(/[\s.,!?。，！？、；;:：“”"'"（）()]/g, "");
}

function loadGrammarData(gameKey, level) {
  const dataKey = `${gameKey}_hsk${level}`;
  if (window.NGU_PHAP_GAME_DATA && Array.isArray(window.NGU_PHAP_GAME_DATA[dataKey])) {
    return Promise.resolve(window.NGU_PHAP_GAME_DATA[dataKey]);
  }
  const src = `ngu-phap-${gameKey}-hsk${level}.js`;
  if (!loadedScriptPromises.has(src)) {
    const promise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = () => {
        const list = window.NGU_PHAP_GAME_DATA && window.NGU_PHAP_GAME_DATA[dataKey];
        if (Array.isArray(list)) {
          resolve(list);
        } else {
          loadedScriptPromises.delete(src);
          reject(new Error(`File ${src} không có dữ liệu hợp lệ (${dataKey}).`));
        }
      };
      script.onerror = () => {
        loadedScriptPromises.delete(src);
        reject(new Error(`Không tải được file dữ liệu ${src}.`));
      };
      document.body.appendChild(script);
    });
    loadedScriptPromises.set(src, promise);
  }
  return loadedScriptPromises.get(src);
}

function startGrammarHub(config) {
  grammarState = {
    host: config.host,
    onBack: config.onBack,
    gameKey: null,
    level: null,
    dichDirection: "all",   // "all" | "vi-zh" | "zh-vi"
    dichInputMode: "choice", // "choice" | "input"
    rawQuestions: [],
    questions: [],
    index: 0,
    doneCount: 0,
    correctCount: 0,
    answered: false,
    isCorrect: false,
    selectedChoice: null,
    // Trạng thái riêng cho Sắp xếp câu
    sortBank: [],
    sortChosen: [],
    // Trạng thái riêng cho Dịch tự điền
    typedValue: "",
    revealed: false
  };
  renderGrammarHub();
}

function renderGrammarHub() {
  const st = grammarState;
  st.host.replaceChildren();

  const topbar = el("div", "ink-topbar");
  const back = sealBtn("← Quay lại");
  back.onclick = st.onBack;
  topbar.append(back, el("div", "ink-badge", "Luyện tập ngữ pháp"));

  const header = el("div", "grammar-hub-intro");
  header.append(
    el("h2", "meaning-heading", "Luyện tập ngữ pháp"),
    el("p", "ink-sub", "Chọn 1 trong 3 trò chơi bên dưới. Dữ liệu từng cấp HSK 1–4 chỉ được tải khi bạn chọn cấp đó.")
  );

  const grid = el("div", "ent-mode-grid");
  Object.values(GRAMMAR_GAMES).forEach(game => {
    const card = el("button", "ent-mode-card");
    card.type = "button";
    card.dataset.grammarGame = game.key;
    card.append(
      el("span", "ent-seal", game.seal),
      el("span", "ent-mode-title", game.title),
      el("span", "ent-mode-desc", game.desc),
      el("span", "ent-mode-cta", "Chọn cấp độ →")
    );
    card.onclick = () => {
      st.gameKey = game.key;
      renderLevelSelect();
    };
    grid.appendChild(card);
  });

  st.host.append(topbar, header, grid);
}

function renderLevelSelect(errorMessage = "") {
  const st = grammarState;
  const game = GRAMMAR_GAMES[st.gameKey];
  st.host.replaceChildren();

  const topbar = el("div", "ink-topbar");
  const back = sealBtn("← Chọn trò khác");
  back.onclick = renderGrammarHub;
  topbar.append(back, el("div", "ink-badge", `Ngữ pháp · ${game.title}`));

  const intro = el("div", "grammar-hub-intro");
  intro.append(
    el("h2", "meaning-heading", game.title),
    el("p", "ink-sub", game.desc)
  );

  st.host.append(topbar, intro);

  if (st.gameKey === "dich") {
    const optionsBar = el("div", "grammar-options-bar");

    const dirWrap = el("label", "meaning-field-label", "Chiều dịch");
    const dirSelect = document.createElement("select");
    dirSelect.className = "meaning-select";
    [
      ["all", "Cả 2 chiều (Việt ⇄ Trung)"],
      ["vi-zh", "Việt → Trung"],
      ["zh-vi", "Trung → Việt"]
    ].forEach(([val, text]) => {
      const opt = el("option", "", text);
      opt.value = val;
      dirSelect.appendChild(opt);
    });
    dirSelect.value = st.dichDirection;
    dirSelect.onchange = () => { st.dichDirection = dirSelect.value; };
    dirWrap.appendChild(dirSelect);

    const modeWrap = el("label", "meaning-field-label", "Cách làm");
    const modeSelect = document.createElement("select");
    modeSelect.className = "meaning-select";
    [
      ["choice", "Chọn đáp án (A/B/C/D)"],
      ["input", "Tự điền câu dịch"]
    ].forEach(([val, text]) => {
      const opt = el("option", "", text);
      opt.value = val;
      modeSelect.appendChild(opt);
    });
    modeSelect.value = st.dichInputMode;
    modeSelect.onchange = () => { st.dichInputMode = modeSelect.value; };
    modeWrap.appendChild(modeSelect);

    optionsBar.append(dirWrap, modeWrap);
    st.host.appendChild(optionsBar);
  }

  const levelGrid = el("div", "grammar-level-grid");
  GRAMMAR_LEVELS.forEach(item => {
    const card = el("button", "ent-mode-card grammar-level-card");
    card.type = "button";
    card.dataset.grammarLevel = String(item.level);
    card.append(
      el("span", "grammar-level-tag", `CẤP ${item.level}`),
      el("span", "ent-mode-title", item.label),
      el("span", "ent-mode-desc", item.sub),
      el("span", "ent-mode-cta", "Bắt đầu →")
    );
    card.onclick = () => selectGrammarLevel(item.level);
    levelGrid.appendChild(card);
  });

  st.host.appendChild(levelGrid);

  if (errorMessage) {
    st.host.appendChild(el("p", "grammar-error-msg", errorMessage));
  }
}

async function selectGrammarLevel(level) {
  const st = grammarState;
  const game = GRAMMAR_GAMES[st.gameKey];
  st.level = level;
  st.host.replaceChildren();

  const topbar = el("div", "ink-topbar");
  const back = sealBtn("← Chọn cấp khác");
  back.onclick = () => renderLevelSelect();
  topbar.append(back, el("div", "ink-badge", `${game.title} · HSK ${level}`));
  st.host.append(topbar, el("p", "ink-sub grammar-loading", `Đang tải dữ liệu ${game.title} HSK ${level}...`));

  try {
    const data = await loadGrammarData(st.gameKey, level);
    st.rawQuestions = data;
    startGrammarSession(false);
  } catch (err) {
    renderLevelSelect(err.message || "Không tải được dữ liệu bài tập.");
  }
}

function getFilteredQuestions() {
  const st = grammarState;
  if (st.gameKey !== "dich" || st.dichDirection === "all") {
    return [...st.rawQuestions];
  }
  return st.rawQuestions.filter(q => q.chieu === st.dichDirection);
}

function startGrammarSession(shouldShuffle) {
  const st = grammarState;
  const list = getFilteredQuestions();
  st.questions = shouldShuffle ? shuffleCopy(list) : list;
  st.index = 0;
  st.doneCount = 0;
  st.correctCount = 0;
  prepareCurrentQuestion();
  renderGrammarStage();
}

function prepareCurrentQuestion() {
  const st = grammarState;
  st.answered = false;
  st.isCorrect = false;
  st.selectedChoice = null;
  st.typedValue = "";
  st.revealed = false;

  const q = st.questions[st.index];
  if (st.gameKey === "sapxep" && q && Array.isArray(q.tu)) {
    st.sortBank = shuffleTokensDistinct(q.tu);
    st.sortChosen = [];
  } else {
    st.sortBank = [];
    st.sortChosen = [];
  }
}

function renderGrammarStage() {
  const st = grammarState;
  const game = GRAMMAR_GAMES[st.gameKey];
  st.host.replaceChildren();

  const topbar = el("div", "ink-topbar");
  const back = sealBtn("← Chọn cấp khác");
  back.onclick = () => renderLevelSelect();
  topbar.append(back, el("div", "ink-badge", `${game.title} · HSK ${st.level}`));

  if (!st.questions.length) {
    const empty = el("div", "grammar-empty-box");
    empty.append(
      el("p", "ink-sub", "Chưa có câu hỏi nào trong mục này. Hãy điền thêm dữ liệu vào file tương ứng hoặc đổi bộ lọc."),
      sealBtn("← Chọn cấp khác")
    );
    empty.lastChild.onclick = () => renderLevelSelect();
    st.host.append(topbar, empty);
    return;
  }

  if (st.index >= st.questions.length) {
    renderGrammarResult(topbar);
    return;
  }

  const total = st.questions.length;
  const q = st.questions[st.index];

  // HUD đồng bộ: "Đã làm x/N · Đúng y", nút "Làm lại" và "Đảo câu"
  const hud = el("div", "grammar-hud");
  const stats = el("div", "grammar-hud-stats");
  stats.appendChild(
    el("span", "match-stat grammar-counter", `Đã làm ${st.doneCount}/${total} · Đúng ${st.correctCount}`)
  );
  const actions = el("div", "grammar-hud-actions");
  const restartBtn = sealBtn("Làm lại");
  restartBtn.onclick = () => startGrammarSession(false);
  const shuffleBtn = sealBtn("Đảo câu");
  shuffleBtn.onclick = () => startGrammarSession(true);
  actions.append(restartBtn, shuffleBtn);
  hud.append(stats, actions);

  const track = el("div", "match-progress-track");
  const fill = el("div", "match-progress-fill");
  fill.style.width = `${Math.round((st.doneCount / total) * 100)}%`;
  track.appendChild(fill);

  const card = el("div", "grammar-card");
  const meta = el("div", "grammar-card-meta");
  meta.appendChild(el("span", "grammar-q-num", `Câu ${st.index + 1}/${total}`));
  if (q.capdo) {
    const levelLabel = DIFFICULTY_LABELS[q.capdo] || q.capdo;
    meta.appendChild(el("span", `grammar-diff-badge diff-${q.capdo}`, levelLabel));
  }
  if (st.gameKey === "dich") {
    meta.appendChild(
      el("span", "grammar-dir-badge", q.chieu === "zh-vi" ? "Trung → Việt" : "Việt → Trung")
    );
  }
  card.appendChild(meta);

  if (st.gameKey === "loi") {
    renderErrorFindingBody(card, q);
  } else if (st.gameKey === "sapxep") {
    renderSentenceOrderBody(card, q);
  } else if (st.gameKey === "dich") {
    renderTranslateBody(card, q);
  }

  st.host.append(topbar, hud, track, card);
}

// ---------- TRÒ 1: TÌM LỖI SAI ----------
function renderErrorFindingBody(card, q) {
  const st = grammarState;
  const prompt = el("div", "grammar-prompt-box");
  prompt.appendChild(el("div", "grammar-sentence-zh", q.cau));
  if (q.pinyin) prompt.appendChild(el("div", "grammar-sentence-py", q.pinyin));
  card.appendChild(prompt);

  const optGrid = el("div", "grammar-options-grid");
  (q.dapan || []).forEach((optText, idx) => {
    const btn = el("button", "grammar-choice-btn");
    btn.type = "button";
    btn.disabled = st.answered;
    btn.append(
      el("span", "grammar-choice-letter", OPTION_LETTERS[idx]),
      el("span", "grammar-choice-text", optText)
    );
    if (st.answered) {
      if (idx === q.dung) btn.classList.add("correct");
      else if (idx === st.selectedChoice) btn.classList.add("wrong");
    }
    btn.onclick = () => {
      if (st.answered) return;
      st.answered = true;
      st.selectedChoice = idx;
      st.doneCount += 1;
      st.isCorrect = idx === q.dung;
      window.HSKStudy?.record({kind:"Tìm lỗi sai",level:st.level,prompt:q.cau,expected:q.dapan[q.dung],
        actual:q.dapan[idx],options:q.dapan,answerType:"choice",correct:st.isCorrect,explanation:q.giaithich});
      if (st.isCorrect) st.correctCount += 1;
      renderGrammarStage();
    };
    optGrid.appendChild(btn);
  });
  card.appendChild(optGrid);

  if (st.answered) {
    const fb = el("div", `grammar-feedback ${st.isCorrect ? "is-correct" : "is-wrong"}`);
    fb.appendChild(
      el(
        "div",
        "grammar-fb-status",
        st.isCorrect
          ? "Chính xác! Bạn đã tìm đúng chỗ sai."
          : `Chưa đúng. Đáp án đúng là ${OPTION_LETTERS[q.dung]} (${(q.dapan || [])[q.dung] || ""}).`
      )
    );
    if (q.causua) {
      fb.appendChild(el("div", "grammar-fb-answer", `Câu đúng: ${q.causua}`));
    }
    if (q.giaithich) {
      fb.appendChild(el("div", "grammar-fb-explain", `Giải thích: ${q.giaithich}`));
    }
    card.appendChild(fb);
    card.appendChild(buildNextActionRow());
  }
}

function recordGrammarOrder(st,q,actual,correct) {
  window.HSKStudy?.record({kind:"Sắp xếp câu",level:st.level,prompt:"Sắp xếp: "+[...(q.tu || [])].sort().join(" / "),
    expected:q.dapan,actual,answerType:"grammar-exact",correct,context:q.goiy,explanation:q.giaithich});
}
function recordGrammarTranslation(st,q,actual,correct) {
  window.HSKStudy?.record({kind:"Dịch tự điền",level:st.level,prompt:q.debai,expected:q.dapanMau,
    actual,accepted:q.chapNhan,answerType:"grammar-exact",correct,explanation:q.giaithich});
}

// ---------- TRÒ 2: SẮP XẾP CÂU ----------
function renderSentenceOrderBody(card, q) {
  const st = grammarState;
  if (q.goiy) {
    card.appendChild(el("div", "grammar-hint-line", `Gợi ý: ${q.goiy}`));
  }

  const slotLabel = el("div", "grammar-sub-label", "Câu bạn ghép (bấm vào từ để bỏ chọn):");
  const slotBox = el("div", "grammar-answer-slot");
  if (!st.sortChosen.length) {
    slotBox.appendChild(el("span", "grammar-slot-placeholder", "Bấm các từ bên dưới theo đúng thứ tự..."));
  } else {
    st.sortChosen.forEach(token => {
      const chip = el("button", "grammar-chip placed", token.text);
      chip.type = "button";
      chip.disabled = st.answered;
      chip.onclick = () => {
        if (st.answered) return;
        st.sortChosen = st.sortChosen.filter(item => item.id !== token.id);
        renderGrammarStage();
      };
      slotBox.appendChild(chip);
    });
  }

  const bankLabel = el("div", "grammar-sub-label", "Các mảnh từ:");
  const bankBox = el("div", "grammar-token-bank");
  const chosenIds = new Set(st.sortChosen.map(item => item.id));
  st.sortBank.forEach(token => {
    const used = chosenIds.has(token.id);
    const chip = el("button", `grammar-chip${used ? " used" : ""}`, token.text);
    chip.type = "button";
    chip.disabled = st.answered || used;
    chip.onclick = () => {
      if (st.answered || used) return;
      st.sortChosen.push(token);
      renderGrammarStage();
    };
    bankBox.appendChild(chip);
  });

  const btnRow = el("div", "grammar-action-row");
  const clearBtn = sealBtn("Xóa");
  clearBtn.disabled = st.answered || !st.sortChosen.length;
  clearBtn.onclick = () => {
    st.sortChosen = [];
    renderGrammarStage();
  };

  const checkBtn = sealBtn("Kiểm tra", "primary");
  checkBtn.disabled = st.answered || !st.sortChosen.length;
  checkBtn.onclick = () => {
    if (st.answered) return;
    const built = st.sortChosen.map(t => t.text).join("");
    st.answered = true;
    st.doneCount += 1;
    st.isCorrect = normalizeAnswer(built) === normalizeAnswer(q.dapan);
    recordGrammarOrder(st,q,built,st.isCorrect);
    if (st.isCorrect) st.correctCount += 1;
    renderGrammarStage();
  };

  const revealBtn = sealBtn("Xem đáp án");
  revealBtn.disabled = st.answered;
  revealBtn.onclick = () => {
    if (st.answered) return;
    st.answered = true;
    st.revealed = true;
    st.isCorrect = false;
    st.doneCount += 1;
    recordGrammarOrder(st,q,"Xem đáp án",false);
    renderGrammarStage();
  };

  btnRow.append(clearBtn, checkBtn, revealBtn);
  card.append(slotLabel, slotBox, bankLabel, bankBox, btnRow);

  if (st.answered) {
    const fb = el("div", `grammar-feedback ${st.isCorrect ? "is-correct" : "is-wrong"}`);
    const statusText = st.revealed
      ? "Đã hiện đáp án mẫu."
      : st.isCorrect
        ? "Chính xác! Thứ tự câu hoàn toàn đúng."
        : "Chưa đúng thứ tự. Hãy đối chiếu với đáp án mẫu bên dưới.";
    fb.appendChild(el("div", "grammar-fb-status", statusText));
    fb.appendChild(el("div", "grammar-fb-answer", `Đáp án đúng: ${q.dapan}`));
    if (q.pinyin) fb.appendChild(el("div", "grammar-fb-pinyin", q.pinyin));
    if (q.giaithich) fb.appendChild(el("div", "grammar-fb-explain", `Giải thích: ${q.giaithich}`));
    card.appendChild(fb);
    card.appendChild(buildNextActionRow());
  }
}

// ---------- TRÒ 3: DỊCH VIỆT ⇄ TRUNG ----------
function renderTranslateBody(card, q) {
  const st = grammarState;
  const prompt = el("div", "grammar-prompt-box");
  prompt.appendChild(
    el("div", q.chieu === "zh-vi" ? "grammar-sentence-zh" : "grammar-sentence-vi", q.debai)
  );
  if (q.chieu === "zh-vi" && q.pinyinDe) {
    prompt.appendChild(el("div", "grammar-sentence-py", q.pinyinDe));
  }
  card.appendChild(prompt);

  if (st.dichInputMode === "choice" && Array.isArray(q.dapan) && q.dapan.length) {
    const optGrid = el("div", "grammar-options-grid single-col");
    q.dapan.forEach((optText, idx) => {
      const btn = el("button", "grammar-choice-btn");
      btn.type = "button";
      btn.disabled = st.answered;
      btn.append(
        el("span", "grammar-choice-letter", OPTION_LETTERS[idx]),
        el("span", "grammar-choice-text", optText)
      );
      if (st.answered) {
        if (idx === q.dung) btn.classList.add("correct");
        else if (idx === st.selectedChoice) btn.classList.add("wrong");
      }
      btn.onclick = () => {
        if (st.answered) return;
        st.answered = true;
        st.selectedChoice = idx;
        st.doneCount += 1;
        st.isCorrect = idx === q.dung;
        window.HSKStudy?.record({kind:"Dịch chọn đáp án",level:st.level,prompt:q.debai,expected:q.dapan[q.dung],
          actual:q.dapan[idx],options:q.dapan,answerType:"choice",correct:st.isCorrect,explanation:q.giaithich});
        if (st.isCorrect) st.correctCount += 1;
        renderGrammarStage();
      };
      optGrid.appendChild(btn);
    });
    card.appendChild(optGrid);
  } else {
    const formWrap = el("div", "grammar-translate-form");
    const input = document.createElement("input");
    input.type = "text";
    input.className = "grammar-text-input";
    input.placeholder = q.chieu === "vi-zh"
      ? "Nhập câu tiếng Trung..."
      : "Nhập bản dịch tiếng Việt...";
    input.value = st.typedValue;
    input.disabled = st.answered;
    input.oninput = () => { st.typedValue = input.value; };
    input.onkeydown = event => {
      if (event.key === "Enter" && !st.answered && st.typedValue.trim()) {
        event.preventDefault();
        submitTranslateInput(q);
      }
    };

    const btnRow = el("div", "grammar-action-row");
    const checkBtn = sealBtn("Kiểm tra", "primary");
    checkBtn.disabled = st.answered;
    checkBtn.onclick = () => {
      if (st.answered || !st.typedValue.trim()) return;
      submitTranslateInput(q);
    };
    const revealBtn = sealBtn("Xem đáp án mẫu");
    revealBtn.disabled = st.answered;
    revealBtn.onclick = () => {
      if (st.answered) return;
      st.answered = true;
      st.revealed = true;
      st.isCorrect = false;
      st.doneCount += 1;
      recordGrammarTranslation(st,q,"Xem đáp án",false);
      renderGrammarStage();
    };
    btnRow.append(checkBtn, revealBtn);
    formWrap.append(input, btnRow);
    card.appendChild(formWrap);
  }

  if (st.answered) {
    const fb = el("div", `grammar-feedback ${st.isCorrect ? "is-correct" : "is-wrong"}`);
    const statusText = st.revealed
      ? "Đã hiện đáp án mẫu."
      : st.isCorrect
        ? "Chính xác!"
        : "Chưa khớp hoàn toàn. Hãy đối chiếu với đáp án mẫu bên dưới.";
    fb.appendChild(el("div", "grammar-fb-status", statusText));
    if (q.dapanMau) fb.appendChild(el("div", "grammar-fb-answer", `Đáp án mẫu: ${q.dapanMau}`));
    if (q.pinyinMau) fb.appendChild(el("div", "grammar-fb-pinyin", q.pinyinMau));
    if (q.giaithich) fb.appendChild(el("div", "grammar-fb-explain", `Giải thích: ${q.giaithich}`));
    card.appendChild(fb);
    card.appendChild(buildNextActionRow());
  }
}

function submitTranslateInput(q) {
  const st = grammarState;
  const userNorm = normalizeAnswer(st.typedValue);
  const accepted = [q.dapanMau, ...(q.chapNhan || [])]
    .filter(Boolean)
    .map(normalizeAnswer);
  st.answered = true;
  st.doneCount += 1;
  st.isCorrect = accepted.includes(userNorm);
  recordGrammarTranslation(st,q,st.typedValue,st.isCorrect);
  if (st.isCorrect) st.correctCount += 1;
  renderGrammarStage();
}

function buildNextActionRow() {
  const st = grammarState;
  const row = el("div", "grammar-next-row");
  const isLast = st.index + 1 >= st.questions.length;
  const nextBtn = sealBtn(isLast ? "Xem kết quả" : "Câu tiếp →", "primary");
  nextBtn.onclick = () => {
    st.index += 1;
    prepareCurrentQuestion();
    renderGrammarStage();
  };
  row.appendChild(nextBtn);
  return row;
}

function renderGrammarResult(topbar) {
  const st = grammarState;
  const total = st.questions.length;
  const accuracy = total ? Math.round((st.correctCount / total) * 100) : 0;

  const box = el("div", "match-result");
  box.appendChild(el("h2", "", `Hoàn thành · ${GRAMMAR_GAMES[st.gameKey].title} (HSK ${st.level})`));

  const stats = el("div", "match-result-grid");
  [
    ["Đã làm", `${st.doneCount}/${total}`],
    ["Số câu đúng", `${st.correctCount}/${total}`],
    ["Độ chính xác", `${accuracy}%`]
  ].forEach(([label, val]) => {
    const item = el("div", "match-result-box");
    item.append(el("div", "match-result-label", label), el("div", "match-result-val", val));
    stats.appendChild(item);
  });

  const actions = el("div", "meaning-result-actions");
  const replay = sealBtn("Làm lại", "primary");
  replay.onclick = () => startGrammarSession(false);
  const shuffleReplay = sealBtn("Đảo câu");
  shuffleReplay.onclick = () => startGrammarSession(true);
  const chooseLevel = sealBtn("Chọn cấp khác");
  chooseLevel.onclick = () => renderLevelSelect();
  actions.append(replay, shuffleReplay, chooseLevel);

  box.append(stats, actions);
  st.host.append(topbar, box);
}

window.startGrammarHub = startGrammarHub;
window.HSKNormalizeGrammarAnswer = normalizeAnswer;
