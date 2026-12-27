let sortGame = null;

function shuffleSortItems(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index--) {
    const swap = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swap]] = [shuffled[swap], shuffled[index]];
  }
  return shuffled;
}

function sortElement(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function sortButton(label, className = "") {
  const button = sortElement("button", `seal-btn ${className}`.trim(), label);
  button.type = "button";
  return button;
}

function sortGroupsFromWords(words) {
  const byTopic = new Map();
  words.forEach(word => {
    if (!word.uid || !word.h || !word.topicId) return;
    const id = String(word.topicId);
    if (!byTopic.has(id)) {
      byTopic.set(id, {
        id,
        name: word.topicName || `Bài ${id}`,
        words: []
      });
    }
    byTopic.get(id).words.push(word);
  });
  return [...byTopic.values()].map(group => {
    const uniqueByHanzi = new Map();
    shuffleSortItems(group.words).forEach(word => {
      if (!uniqueByHanzi.has(word.h)) uniqueByHanzi.set(word.h, word);
    });
    return { ...group, words: shuffleSortItems([...uniqueByHanzi.values()]) };
  }).filter(group => group.words.length >= 3);
}

function buildSortRounds(words) {
  const groups = sortGroupsFromWords(words);
  const rounds = [];
  while (groups.filter(group => group.words.length >= 3).length >= 4) {
    const eligible = shuffleSortItems(groups.filter(group => group.words.length >= 3));
    let selectedGroups = null;

    for (let attempt = 0; attempt < 12 && !selectedGroups; attempt++) {
      const chosen = [];
      const usedHanzi = new Set();
      for (const group of shuffleSortItems(eligible)) {
        const available = shuffleSortItems(group.words.filter(word => !usedHanzi.has(word.h)));
        if (available.length < 3) continue;
        const chosenWords = available.slice(0, 3);
        chosenWords.forEach(word => usedHanzi.add(word.h));
        chosen.push({ group, words: chosenWords });
        if (chosen.length === 4) break;
      }
      if (chosen.length === 4) selectedGroups = chosen;
    }

    if (!selectedGroups) break;
    selectedGroups.forEach(({ group, words: chosenWords }) => {
      const usedUids = new Set(chosenWords.map(word => word.uid));
      group.words = group.words.filter(word => !usedUids.has(word.uid));
    });
    const roundGroups = selectedGroups.map(({ group, words: chosenWords }) => ({
      id: group.id,
      name: group.name,
      words: chosenWords
    }));
    rounds.push({
      groups: roundGroups,
      words: shuffleSortItems(roundGroups.flatMap(group => group.words))
    });
  }
  return rounds;
}

function startSortGame(config) {
  clearSortTimers();
  const rounds = buildSortRounds(config.words || []);
  sortGame = {
    config,
    rounds,
    wordsByUid: new Map(rounds.flatMap(round => round.words).map(word => [word.uid, word])),
    roundIndex: 0,
    assigned: new Map(),
    selectedUid: null,
    wrongByUid: new Map(),
    wrongCount: 0,
    elapsedMs: 0,
    timerStartedAt: 0,
    timerId: null,
    advanceId: null,
    active: true,
    finished: false,
    notice: ""
  };
  if (!rounds.length) {
    renderSortEmpty();
    return;
  }
  renderSortBoard();
}

function renderSortEmpty() {
  const game = sortGame;
  game.host.replaceChildren();
  const topbar = sortElement("div", "ink-topbar");
  const back = sortButton("← Chọn bài khác");
  back.onclick = game.config.onChooseLesson;
  topbar.append(back, sortElement("div", "ink-badge", game.config.summary));
  const message = sortElement(
    "p",
    "sort-empty",
    "Phạm vi này chưa đủ 4 chuyên đề hoặc bài, mỗi nhóm có ít nhất 3 từ. Hãy chọn “Tất cả bài” để tạo vòng xếp từ."
  );
  game.host.append(topbar, message);
}

function renderSortBoard() {
  const game = sortGame;
  if (!game || game.finished) return;
  const round = game.rounds[game.roundIndex];
  game.host.replaceChildren();

  const topbar = sortElement("div", "ink-topbar");
  const back = sortButton("← Quay lại");
  back.onclick = () => {
    pauseSortClock();
    game.config.onChooseLesson();
  };
  topbar.append(back, sortElement("div", "ink-badge", game.config.summary));

  const hud = sortElement("div", "sort-hud");
  const stats = sortElement("div", "sort-hud-stats");
  game.timerDisplay = sortElement("span", "match-stat sort-timer", formatSortTime(getSortElapsed()));
  game.roundDisplay = sortElement(
    "span",
    "match-stat",
    `Vòng ${game.roundIndex + 1}/${game.rounds.length}`
  );
  game.progressDisplay = sortElement(
    "span",
    "match-stat",
    `Đã xếp ${game.assigned.size}/${round.words.length}`
  );
  stats.append(game.timerDisplay, game.roundDisplay, game.progressDisplay);

  const actions = sortElement("div", "sort-hud-actions");
  const restart = sortButton("Làm lại");
  restart.onclick = () => startSortGame(game.config);
  const skip = sortButton("Bỏ qua");
  skip.disabled = game.assigned.size === round.words.length;
  skip.onclick = advanceSortRound;
  actions.append(restart, skip);
  hud.append(stats, actions);

  const board = sortElement("div", "sort-board");
  const bank = sortElement("section", "sort-bank");
  bank.appendChild(sortElement("h2", "sort-section-title", "Từ cần xếp"));
  const bankGrid = sortElement("div", "sort-word-grid");
  round.words
    .filter(word => !game.assigned.has(word.uid))
    .forEach(word => bankGrid.appendChild(renderSortWord(word)));
  bank.appendChild(bankGrid);

  const groupsPanel = sortElement("section", "sort-groups");
  groupsPanel.appendChild(sortElement("h2", "sort-section-title", "Thả từ vào nhóm"));
  const groupGrid = sortElement("div", "sort-group-grid");
  round.groups.forEach(group => groupGrid.appendChild(renderSortGroup(group, round)));
  groupsPanel.appendChild(groupGrid);
  board.append(bank, groupsPanel);

  game.noticeDisplay = sortElement("p", "sort-notice");
  game.noticeDisplay.setAttribute("aria-live", "polite");
  game.noticeDisplay.textContent = game.notice;
  game.host.append(topbar, hud, board, game.noticeDisplay);
  if (game.active) resumeSortClock();
}

function renderSortWord(word, placed = false) {
  const game = sortGame;
  const card = placed
    ? sortElement("div", "sort-word-card correct")
    : sortButton("", `sort-word-card${game.selectedUid === word.uid ? " selected" : ""}`);
  card.dataset.wordId = word.uid;
  if (!placed) {
    card.draggable = true;
    card.onclick = () => {
      if (game.finished) return;
      game.selectedUid = game.selectedUid === word.uid ? null : word.uid;
      game.notice = game.selectedUid ? "Đã chọn từ · bấm vào nhóm hoặc kéo thả." : "";
      renderSortBoard();
    };
    card.ondragstart = event => {
      game.selectedUid = word.uid;
      card.classList.add("dragging");
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", word.uid);
    };
    card.ondragend = () => card.classList.remove("dragging");
  }
  card.append(
    sortElement("span", "sort-word-hanzi", word.h),
    sortElement("span", "sort-word-pinyin", word.p || ""),
    sortElement("span", "sort-word-meaning", word.m || "")
  );
  return card;
}

function renderSortGroup(group, round) {
  const game = sortGame;
  const target = sortElement("div", "sort-group");
  target.dataset.groupId = group.id;
  target.setAttribute("role", "button");
  target.setAttribute("tabindex", "0");
  target.setAttribute("aria-label", `Nhóm ${group.name}, thả từ vào đây`);
  target.append(
    sortElement("span", "sort-group-name", group.name),
    sortElement(
      "span",
      "sort-group-count",
      `${group.words.filter(word => game.assigned.has(word.uid)).length}/3 từ`
    )
  );
  const placed = sortElement("div", "sort-placed-list");
  group.words
    .filter(word => game.assigned.get(word.uid) === group.id)
    .forEach(word => placed.appendChild(renderSortWord(word, true)));
  target.appendChild(placed);
  target.ondragover = event => {
    event.preventDefault();
    target.classList.add("drag-over");
  };
  target.ondragleave = () => target.classList.remove("drag-over");
  target.ondrop = event => {
    event.preventDefault();
    target.classList.remove("drag-over");
    const uid = event.dataTransfer.getData("text/plain") || game.selectedUid;
    if (uid) placeSortWord(uid, group.id);
  };
  target.onclick = () => {
    if (game.selectedUid) placeSortWord(game.selectedUid, group.id);
  };
  target.onkeydown = event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (game.selectedUid) placeSortWord(game.selectedUid, group.id);
    }
  };
  return target;
}

function placeSortWord(uid, groupId) {
  const game = sortGame;
  if (!game || game.finished || game.advanceId || game.assigned.has(uid)) return;
  const round = game.rounds[game.roundIndex];
  const word = round.words.find(item => item.uid === uid);
  if (!word) return;
  game.selectedUid = null;
  const correct = String(word.topicId) === groupId;
  window.HSKStudy?.record({kind:"Phân loại từ",level:word.level || game.config.level,wordId:word.progressId,
    prompt:word.h,expected:round.groups.find(g=>g.id===String(word.topicId))?.name || word.topicName,
    actual:round.groups.find(g=>g.id===groupId)?.name || groupId,
    options:round.groups.map(g=>g.name),answerType:"choice",correct});
  if (correct) {
    game.assigned.set(word.uid, groupId);
    game.notice = "Xếp đúng.";
    renderSortBoard();
    if (game.assigned.size === round.words.length) {
      game.advanceId = setTimeout(
        advanceSortRound,
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 60 : 450
      );
    }
    return;
  }

  game.wrongCount += 1;
  game.wrongByUid.set(word.uid, (game.wrongByUid.get(word.uid) || 0) + 1);
  game.notice = "Chưa đúng nhóm. Thử lại.";
  renderSortBoard();
  const wrongCard = [...game.host.querySelectorAll("[data-word-id]")]
    .find(card => card.dataset.wordId === uid);
  if (wrongCard) {
    wrongCard.classList.add("wrong");
    setTimeout(() => wrongCard.classList.remove("wrong"), 360);
  }
}

function advanceSortRound() {
  const game = sortGame;
  if (!game || game.finished) return;
  if (game.advanceId) {
    clearTimeout(game.advanceId);
    game.advanceId = null;
  }
  if (game.roundIndex + 1 >= game.rounds.length) {
    finishSortGame();
    return;
  }
  game.roundIndex += 1;
  game.assigned = new Map();
  game.selectedUid = null;
  game.notice = "";
  renderSortBoard();
}

function formatSortTime(milliseconds) {
  const seconds = Math.floor(milliseconds / 1000);
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}

function getSortElapsed() {
  const game = sortGame;
  return game.elapsedMs + (game.timerStartedAt ? Date.now() - game.timerStartedAt : 0);
}

function resumeSortClock() {
  const game = sortGame;
  if (!game || game.finished || game.timerId || !game.active || !game.timerDisplay) return;
  game.timerStartedAt = Date.now();
  game.timerId = setInterval(() => {
    game.timerDisplay.textContent = formatSortTime(getSortElapsed());
  }, 250);
}

function pauseSortClock() {
  const game = sortGame;
  if (!game || !game.timerId) return;
  game.elapsedMs = getSortElapsed();
  game.timerStartedAt = 0;
  clearInterval(game.timerId);
  game.timerId = null;
}

function setSortGameActive(active) {
  const game = sortGame;
  if (!game || game.finished) return;
  game.active = active;
  if (active) resumeSortClock();
  else pauseSortClock();
}

function clearSortTimers() {
  if (!sortGame) return;
  if (sortGame.timerId) clearInterval(sortGame.timerId);
  if (sortGame.advanceId) clearTimeout(sortGame.advanceId);
}

function finishSortGame() {
  const game = sortGame;
  if (!game || game.finished) return;
  game.elapsedMs = getSortElapsed();
  game.timerStartedAt = 0;
  clearSortTimers();
  game.finished = true;
  game.active = false;
  renderSortResult();
}

function renderSortResult() {
  const game = sortGame;
  game.host.replaceChildren();
  const topbar = sortElement("div", "ink-topbar");
  const back = sortButton("← Quay lại");
  back.onclick = game.config.onChooseLesson;
  topbar.append(back, sortElement("div", "ink-badge", game.config.summary));

  const heading = sortElement("h2", "meaning-heading", "Kết quả Xếp từ vào nhóm");
  const stats = sortElement("div", "meaning-result-grid sort-result-grid");
  [
    ["Tổng thời gian", formatSortTime(game.elapsedMs)],
    ["Số lần sai", String(game.wrongCount)],
    ["Số vòng", String(game.rounds.length)]
  ].forEach(([label, value]) => {
    const box = sortElement("div", "meaning-result-box");
    box.append(
      sortElement("div", "match-result-label", label),
      sortElement("div", "match-result-val", value)
    );
    stats.appendChild(box);
  });

  const wrongHeading = sortElement("h3", "meaning-wrong-title", "Từ xếp sai nhiều nhất");
  const wrongList = sortElement("div", "match-wrong-list");
  const wrongWords = [...game.wrongByUid.entries()]
    .map(([uid, count]) => ({ word: game.wordsByUid.get(uid), count }))
    .filter(entry => entry.word)
    .sort((a, b) => b.count - a.count);
  if (!wrongWords.length) {
    wrongList.appendChild(sortElement("p", "ink-sub", "Không có từ xếp sai."));
  } else {
    wrongWords.forEach(({ word, count }) => {
      wrongList.appendChild(sortElement(
        "div",
        "match-wrong-item",
        `${word.h} (${word.p}) · ${word.m} · sai ${count} lần`
      ));
    });
  }
  const actions = sortElement("div", "meaning-result-actions");
  const replay = sortButton("Chơi lại", "primary");
  replay.onclick = () => startSortGame(game.config);
  const chooseLesson = sortButton("Chọn bài khác");
  chooseLesson.onclick = game.config.onChooseLesson;
  actions.append(replay, chooseLesson);
  game.host.append(topbar, heading, stats, wrongHeading, wrongList, actions);
}

window.startSortGame = startSortGame;
window.setSortGameActive = setSortGameActive;
