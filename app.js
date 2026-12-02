import { firebaseConfig } from "./firebase-config.js";

const LESSONS = Array.from({ length: 15 }, (_, idx) => `Bài ${idx + 1}`);
const PAGE_TITLES = {
  home: "Trang chủ",
  vocab: "Từ vựng",
  game: "Giải trí",
  decks: "Bộ từ vựng",
  summary: "Tổng hợp",
  shop: "Cửa hàng"
};

const TOPICS_MAP = typeof TOPIC_NAMES !== "undefined" ? TOPIC_NAMES : {};
const H1_TOPICS = typeof HSK1_TOPICS !== "undefined" ? HSK1_TOPICS : [];
const H2_TOPICS = typeof HSK2_TOPICS !== "undefined" ? HSK2_TOPICS : [];

const WORDS_BY_LEVEL = {
  1: (typeof HSK1 !== "undefined" ? HSK1 : []).map((w, idx) => {
    const topicId = H1_TOPICS[idx] || "01";
    return { ...w, level: 1, topicId, topicName: TOPICS_MAP[topicId] || "" };
  }),
  2: (typeof HSK2 !== "undefined" ? HSK2 : []).map((w, idx) => {
    const topicId = H2_TOPICS[idx] || "01";
    return { ...w, level: 2, topicId, topicName: TOPICS_MAP[topicId] || "" };
  })
};
const ALL_WORDS = [...WORDS_BY_LEVEL[1], ...WORDS_BY_LEVEL[2]];

const HSK_GROUPS = [
  {
    han: "初级",
    title: "Sơ cấp",
    range: "HSK 1-3",
    tierLabel: "SƠ CẤP",
    desc: "Xây nền tảng phát âm, từ vựng và giao tiếp cơ bản hằng ngày.",
    soon: false,
    cards: [
      {
        level: 1,
        title: "HSK 1",
        desc: "Chào hỏi, giới thiệu bản thân và những câu giao tiếp đầu tiên. (500 từ)",
        img: "images/sach-hsk1.png",
        available: true
      },
      {
        level: 2,
        title: "HSK 2",
        desc: "Mua sắm, hỏi đường và kể về thói quen hằng ngày. (772 từ)",
        img: "images/sach-hsk2.png",
        available: true
      },
      {
        level: 3,
        title: "HSK 3",
        desc: "Sắp ra mắt",
        img: "images/sach-hsk3.png",
        available: false
      }
    ]
  },
  {
    han: "中级",
    title: "Trung cấp",
    range: "HSK 4-6",
    tierLabel: "TRUNG CẤP",
    desc: "Phát triển khả năng đọc hiểu, thảo luận công việc và chủ đề xã hội.",
    soon: false,
    cards: [
      { level: 4, title: "HSK 4", desc: "Sắp ra mắt", img: "images/sach-hsk4.png", available: false },
      { level: 5, title: "HSK 5", desc: "Sắp ra mắt", img: "images/sach-hsk5.png", available: false },
      { level: 6, title: "HSK 6", desc: "Sắp ra mắt", img: "images/sach-hsk6.png", available: false }
    ]
  },
  {
    han: "高级",
    title: "Cao cấp",
    range: "HSK 7-9",
    tierLabel: "CAO CẤP",
    desc: "Tiếng Trung học thuật, chuyên ngành và diễn đạt thành thạo.",
    soon: true,
    cards: [
      { level: 7, title: "HSK 7", desc: "Sắp ra mắt", img: "images/sach-hsk7.png", available: false },
      { level: 8, title: "HSK 8", desc: "Sắp ra mắt", img: "images/sach-hsk8.png", available: false },
      { level: 9, title: "HSK 9", desc: "Sắp ra mắt", img: "images/sach-hsk9.png", available: false }
    ]
  }
];

const $ = id => document.getElementById(id);

const state = {
  user: null,
  known: {},
  activePage: "home",
  homeView: "overview", // "overview" | "roadmap" | "topic"
  roadmapLevel: 1,
  activeTopicId: null,
  flashLevel: 1,
  flashLesson: "all",
  flashWords: [],
  flashIndex: 0,
  flipped: false,
  modalWord: null,
  game: {
    running: false,
    timerId: null,
    nextId: null,
    timeLeft: 60,
    score: 0,
    combo: 0,
    bestCombo: 0,
    correct: 0,
    total: 0,
    pool: [],
    current: null,
    locked: false
  }
};

let auth = null;
let db = null;
let fsApi = null;
let authApi = null;
let authInitError = "";

function getMissingConfigKeys(cfg) {
  if (!cfg || typeof cfg !== "object") return ["firebaseConfig"];
  const keys = ["apiKey", "authDomain", "projectId", "storageBucket", "messagingSenderId", "appId"];
  return keys.filter(k => {
    const v = cfg[k];
    return typeof v !== "string" || v.trim() === "" || v.includes("ĐIỀN VÀO ĐÂY");
  });
}

function isFirebaseConfigured(cfg) {
  return getMissingConfigKeys(cfg).length === 0;
}

function formatAuthError(err) {
  const code = (err && err.code) || "";
  const host = window.location.hostname || window.location.host || "tên miền hiện tại";
  switch (code) {
    case "auth/unauthorized-domain":
      return `Tên miền "${host}" chưa được cấp phép trong Firebase. Vào Firebase Console → Authentication → Settings → Authorized domains và thêm "${host}".`;
    case "auth/operation-not-allowed":
      return "Chưa bật đăng nhập Google. Vào Firebase Console → Authentication → Sign-in method → bật Google.";
    case "auth/invalid-api-key":
    case "auth/api-key-not-valid.-please-pass-a-valid-api-key.":
      return "apiKey trong firebase-config.js không hợp lệ. Hãy kiểm tra lại cấu hình Web App trên Firebase Console.";
    case "auth/popup-closed-by-user":
      return "Bạn đã đóng cửa sổ đăng nhập Google trước khi hoàn tất. Bấm lại nút để đăng nhập.";
    case "auth/cancelled-popup-request":
      return "Yêu cầu đăng nhập trước đó bị hủy. Vui lòng bấm lại nút đăng nhập.";
    case "auth/popup-blocked":
      return "Trình duyệt chặn cửa sổ bật lên (popup). Đang chuyển sang trang đăng nhập Google...";
    case "auth/network-request-failed":
      return "Lỗi kết nối mạng khi liên hệ Google/Firebase. Kiểm tra Internet và thử lại.";
    default:
      return `Đăng nhập thất bại (${code || err?.message || "lỗi không xác định"}).`;
  }
}

function wordKey(w) {
  return `${w.level}:${w.h}|${w.p}`;
}

function isKnown(w) {
  return Boolean(state.known[wordKey(w)]);
}

function normalizeText(str) {
  return (str || "")
    .toLowerCase()
    .replace(/đ/g, "d")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function speak(text) {
  if (!("speechSynthesis" in window) || !text) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "zh-CN";
  const voices = speechSynthesis.getVoices ? speechSynthesis.getVoices() : [];
  const zhVoice =
    voices.find(v => v.lang === "zh-CN") ||
    voices.find(v => v.lang && v.lang.toLowerCase().startsWith("zh-cn"));
  if (zhVoice) u.voice = zhVoice;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

function showAuthStatus(msg, isError = false) {
  const box = $("auth-status");
  box.textContent = msg;
  box.className = "auth-status" + (isError ? " error" : "");
  box.hidden = false;
}

function setSyncNote(msg) {
  $("sync-note").textContent = msg;
}

function renderAvatar(el, user) {
  el.replaceChildren();
  const name = (user && (user.displayName || user.email)) || "U";
  const initial = name.trim().charAt(0).toUpperCase();
  if (user && user.photoURL) {
    const img = document.createElement("img");
    img.src = user.photoURL;
    img.alt = name;
    img.referrerPolicy = "no-referrer";
    img.onerror = () => {
      el.replaceChildren(document.createTextNode(initial));
    };
    el.appendChild(img);
  } else {
    el.textContent = initial;
  }
}

function createClockBadge(labelText) {
  const pill = document.createElement("span");
  pill.className = "coming-pill";
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("width", "13");
  svg.setAttribute("height", "13");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2.2");
  svg.setAttribute("aria-hidden", "true");
  const circle = document.createElementNS(svgNS, "circle");
  circle.setAttribute("cx", "12");
  circle.setAttribute("cy", "12");
  circle.setAttribute("r", "9");
  const path = document.createElementNS(svgNS, "path");
  path.setAttribute("d", "M12 7v5l3 2");
  svg.append(circle, path);
  pill.append(svg, document.createTextNode(labelText));
  return pill;
}

function populateLessonSelect(selectEl, levelVal, includeCount) {
  const prev = selectEl.value;
  selectEl.replaceChildren();

  const pool =
    levelVal === "all" ? ALL_WORDS : WORDS_BY_LEVEL[Number(levelVal)] || [];

  const allOpt = document.createElement("option");
  allOpt.value = "all";
  allOpt.textContent = includeCount ? `Tất cả (${pool.length} từ)` : "Tất cả bài";
  selectEl.appendChild(allOpt);

  LESSONS.forEach(bai => {
    const count = pool.filter(w => w.bai === bai).length;
    const opt = document.createElement("option");
    opt.value = bai;
    opt.textContent = includeCount ? `${bai} (${count} từ)` : bai;
    selectEl.appendChild(opt);
  });

  if ([...selectEl.options].some(o => o.value === prev)) {
    selectEl.value = prev;
  } else {
    selectEl.value = "all";
  }
}

// ---------- Firestore Sync ----------
async function loadProgressFromFirestore(uid) {
  if (!db || !fsApi) return;
  setSyncNote("Đang tải tiến độ từ Google...");
  try {
    const ref = fsApi.doc(db, "users", uid);
    const snap = await fsApi.getDoc(ref);
    if (snap.exists()) {
      const data = snap.data();
      state.known = data && data.known && typeof data.known === "object" ? { ...data.known } : {};
    } else {
      state.known = {};
    }
    setSyncNote("Đã đồng bộ với tài khoản Google");
  } catch (err) {
    setSyncNote("Không tải được Firestore (kiểm tra Firestore Rules / mạng): " + err.code);
  }
}

async function saveProgressToFirestore() {
  if (!db || !fsApi || !state.user) return;
  setSyncNote("Đang lưu tiến độ...");
  try {
    const ref = fsApi.doc(db, "users", state.user.uid);
    await fsApi.setDoc(
      ref,
      {
        known: state.known,
        updatedAt: fsApi.serverTimestamp()
      },
      { mergeFields: ["known", "updatedAt"] }
    );
    setSyncNote("Đã lưu đồng bộ lên Google");
  } catch (err) {
    setSyncNote("Lỗi lưu Firestore: " + (err.code || err.message));
  }
}

// ---------- Navigation & Mobile Sidebar ----------
function setSidebarOpen(open) {
  $("sidebar").classList.toggle("open", open);
  $("sidebar-backdrop").classList.toggle("open", open);
}

function navigate(page) {
  if (!state.user) return; // Chưa đăng nhập thì không vào được trang nào
  state.activePage = page;

  if (page !== "game") stopGameTimerOnly();

  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.page === page);
  });
  $("mobile-title").textContent = PAGE_TITLES[page] || "Học Tiếng Trung";

  $("page-home").hidden = page !== "home";
  $("page-vocab").hidden = page !== "vocab";
  $("page-game").hidden = page !== "game";
  $("page-coming").hidden = !["decks", "summary", "shop"].includes(page);

  setSidebarOpen(false);

  if (page === "home") {
    showHomeView(state.homeView || "overview");
  }
  if (page === "vocab") {
    renderFlashcard();
    renderVocabList();
  }
}

// ---------- 1. Trang chủ: Luồng Màn hình A -> B -> C ----------
function showHomeView(view) {
  state.homeView = view;
  $("home-overview").hidden = view !== "overview";
  $("home-roadmap").hidden = view !== "roadmap";
  $("home-topic-detail").hidden = view !== "topic";

  if (view === "overview") renderHomeOverview();
  else if (view === "roadmap") renderRoadmap();
  else if (view === "topic") renderTopicDetail();
}

function renderHomeOverview() {
  const wrap = $("hsk-groups");
  wrap.replaceChildren();

  HSK_GROUPS.forEach(group => {
    const sec = document.createElement("section");
    sec.className = "hsk-group";

    const head = document.createElement("div");
    head.className = "hsk-group-head";

    const icon = document.createElement("div");
    icon.className = "group-icon";
    icon.textContent = group.han;

    const headText = document.createElement("div");
    headText.className = "group-head-text";

    const titleRow = document.createElement("div");
    titleRow.className = "group-title-row";

    const h2 = document.createElement("h2");
    h2.className = "group-title";
    h2.textContent = group.title;

    const range = document.createElement("span");
    range.className = "group-range";
    range.textContent = group.range;

    titleRow.append(h2, range);
    if (group.soon) {
      titleRow.appendChild(createClockBadge("Sắp ra mắt"));
    }

    const desc = document.createElement("p");
    desc.className = "group-desc";
    desc.textContent = group.desc;

    headText.append(titleRow, desc);
    head.append(icon, headText);

    const grid = document.createElement("div");
    grid.className = "hsk-grid";

    group.cards.forEach(c => {
      const card = document.createElement(c.available ? "button" : "div");
      if (c.available) card.type = "button";
      card.className = "hsk-card " + (c.available ? "is-active" : "is-soon");

      const cover = document.createElement("div");
      cover.className = "book-cover";
      const img = document.createElement("img");
      img.src = c.img;
      img.alt = `Bìa sách ${c.title}`;
      img.onerror = () => {
        img.remove();
        cover.classList.add("is-empty");
      };
      cover.appendChild(img);

      const body = document.createElement("div");
      body.className = "hsk-card-body";

      const tier = document.createElement("span");
      tier.className = "hsk-tier-label";
      tier.textContent = group.tierLabel;

      const h3 = document.createElement("h3");
      h3.className = "hsk-card-title";
      h3.textContent = c.title;

      const p = document.createElement("p");
      p.className = "hsk-card-desc";
      p.textContent = c.desc;

      body.append(tier, h3, p);

      if (c.available) {
        const link = document.createElement("span");
        link.className = "hsk-card-link";
        link.textContent = "Xem lộ trình →";
        body.appendChild(link);
        card.onclick = () => {
          state.roadmapLevel = c.level;
          showHomeView("roadmap");
        };
      } else {
        card.setAttribute("aria-disabled", "true");
        body.appendChild(createClockBadge("Sắp ra mắt"));
      }

      card.append(cover, body);
      grid.appendChild(card);
    });

    sec.append(head, grid);
    wrap.appendChild(sec);
  });
}

function getTopicsForLevel(level) {
  const words = WORDS_BY_LEVEL[level] || [];
  const counts = new Map();
  words.forEach(w => {
    counts.set(w.topicId, (counts.get(w.topicId) || 0) + 1);
  });
  return Object.keys(TOPICS_MAP)
    .sort()
    .filter(id => counts.has(id))
    .map(id => ({
      id,
      title: TOPICS_MAP[id],
      count: counts.get(id)
    }));
}

function renderRoadmap() {
  const level = state.roadmapLevel;
  const words = WORDS_BY_LEVEL[level] || [];
  const topics = getTopicsForLevel(level);

  $("roadmap-title").textContent = `Lộ trình HSK ${level}`;
  $("roadmap-sub").textContent = `${topics.length} chuyên đề · ${words.length} từ vựng chuẩn HSK 3.0`;

  const listEl = $("roadmap-list");
  listEl.replaceChildren();

  topics.forEach(t => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "roadmap-item";

    const left = document.createElement("div");
    left.className = "roadmap-item-left";

    const code = document.createElement("div");
    code.className = "roadmap-code";
    code.textContent = `Chuyên đề ${t.id}`;

    const title = document.createElement("div");
    title.className = "roadmap-title";
    title.textContent = t.title;

    left.append(code, title);

    const count = document.createElement("div");
    count.className = "roadmap-count";
    count.textContent = `${t.count} từ →`;

    btn.append(left, count);
    btn.onclick = () => {
      state.activeTopicId = t.id;
      showHomeView("topic");
    };
    listEl.appendChild(btn);
  });
}

function renderTopicDetail() {
  const level = state.roadmapLevel;
  const topicId = state.activeTopicId;
  const topicTitle = TOPICS_MAP[topicId] || "";
  const words = (WORDS_BY_LEVEL[level] || []).filter(w => w.topicId === topicId);

  $("topic-title").textContent = `Chuyên đề ${topicId}: ${topicTitle}`;
  $("topic-sub").textContent = `HSK ${level} · ${words.length} từ vựng`;

  const listEl = $("topic-word-list");
  listEl.replaceChildren();
  const frag = document.createDocumentFragment();

  words.forEach(w => {
    const card = document.createElement("div");
    card.className = "topic-word-card" + (isKnown(w) ? " known" : "");

    const top = document.createElement("div");
    top.className = "vocab-top";

    const han = document.createElement("span");
    han.className = "vocab-han";
    han.textContent = w.h;

    const badge = document.createElement("span");
    badge.className = "badge" + (isKnown(w) ? " ok" : "");
    badge.textContent = isKnown(w) ? "Đã thuộc" : w.bai;

    top.append(han, badge);

    const pin = document.createElement("div");
    pin.className = "vocab-pin";
    pin.textContent = w.p;

    const mean = document.createElement("div");
    mean.className = "vocab-mean";
    mean.textContent = w.m;

    const actions = document.createElement("div");
    actions.className = "topic-word-actions";

    const btnListen = document.createElement("button");
    btnListen.type = "button";
    btnListen.textContent = "Nghe";
    btnListen.onclick = () => speak(w.h);

    const btnKnow = document.createElement("button");
    btnKnow.type = "button";
    btnKnow.className = isKnown(w) ? "" : "main";
    btnKnow.textContent = isKnown(w) ? "Bỏ thuộc" : "Đã thuộc";
    btnKnow.onclick = () => {
      const k = wordKey(w);
      if (state.known[k]) delete state.known[k];
      else state.known[k] = true;
      saveProgressToFirestore();
      renderTopicDetail();
    };

    actions.append(btnListen, btnKnow);
    card.append(top, pin, mean, actions);
    frag.appendChild(card);
  });

  listEl.appendChild(frag);
}

// ---------- 2. Từ vựng: Flashcard + Tra cứu ----------
function refreshFlashWords() {
  const list = WORDS_BY_LEVEL[state.flashLevel] || [];
  state.flashWords =
    state.flashLesson === "all"
      ? [...list]
      : list.filter(w => w.bai === state.flashLesson);
  state.flashIndex = 0;
  state.flipped = false;
}

function renderFlashcard() {
  const c = $("card");
  c.replaceChildren();
  const list = state.flashWords;
  if (!list.length) {
    c.className = "card";
    $("prog").textContent = "Thẻ 0/0 · Đã thuộc 0/0";
    return;
  }
  const w = list[state.flashIndex];
  c.className = "card" + (isKnown(w) ? " known" : "");

  const first = document.createElement("div");
  first.className = state.flipped ? "pin" : "han";
  first.textContent = state.flipped ? w.p : w.h;

  const second = document.createElement("div");
  second.className = state.flipped ? "nghia" : "hint";
  second.textContent = state.flipped ? w.m : "Bấm để xem nghĩa";

  c.append(first, second);

  const knownCount = list.filter(isKnown).length;
  $("prog").textContent = `Thẻ ${state.flashIndex + 1}/${list.length} · Đã thuộc ${knownCount}/${list.length}`;
}

function goFlash(step) {
  if (!state.flashWords.length) return;
  state.flashIndex = (state.flashIndex + step + state.flashWords.length) % state.flashWords.length;
  state.flipped = false;
  renderFlashcard();
}

function shuffleFlash() {
  const arr = state.flashWords;
  for (let j = arr.length - 1; j > 0; j--) {
    const k = Math.floor(Math.random() * (j + 1));
    [arr[j], arr[k]] = [arr[k], arr[j]];
  }
  state.flashIndex = 0;
  state.flipped = false;
  renderFlashcard();
}

function markFlashKnown() {
  if (!state.flashWords.length) return;
  const w = state.flashWords[state.flashIndex];
  state.known[wordKey(w)] = true;
  saveProgressToFirestore();
  goFlash(1);
  if (state.activePage === "vocab") renderVocabList();
}

function resetFlashProgress() {
  state.flashWords.forEach(w => {
    delete state.known[wordKey(w)];
  });
  saveProgressToFirestore();
  renderFlashcard();
  if (state.activePage === "vocab") renderVocabList();
}

function renderVocabList() {
  const qRaw = $("vocab-search").value.trim();
  const qNorm = normalizeText(qRaw);
  const levelVal = $("vocab-level").value;
  const lessonVal = $("vocab-lesson").value;

  const basePool =
    levelVal === "all" ? ALL_WORDS : WORDS_BY_LEVEL[Number(levelVal)] || [];

  const filtered = basePool.filter(w => {
    if (lessonVal !== "all" && w.bai !== lessonVal) return false;
    if (!qRaw) return true;
    return (
      w.h.includes(qRaw) ||
      normalizeText(w.p).includes(qNorm) ||
      normalizeText(w.m).includes(qNorm)
    );
  });

  $("vocab-count").textContent = `Hiển thị ${filtered.length} / ${basePool.length} từ`;

  const container = $("vocab-list");
  container.replaceChildren();
  const frag = document.createDocumentFragment();

  filtered.forEach(w => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "vocab-item" + (isKnown(w) ? " known" : "");

    const top = document.createElement("div");
    top.className = "vocab-top";

    const han = document.createElement("span");
    han.className = "vocab-han";
    han.textContent = w.h;

    const badges = document.createElement("span");
    badges.className = "vocab-badges";

    const bLevel = document.createElement("span");
    bLevel.className = "badge";
    bLevel.textContent = `HSK ${w.level} · ${w.bai}`;
    badges.appendChild(bLevel);

    if (isKnown(w)) {
      const bOk = document.createElement("span");
      bOk.className = "badge ok";
      bOk.textContent = "Đã thuộc";
      badges.appendChild(bOk);
    }

    top.append(han, badges);

    const pin = document.createElement("div");
    pin.className = "vocab-pin";
    pin.textContent = w.p;

    const mean = document.createElement("div");
    mean.className = "vocab-mean";
    mean.textContent = w.m;

    btn.append(top, pin, mean);
    btn.onclick = () => openVocabModal(w);
    frag.appendChild(btn);
  });

  container.appendChild(frag);
}

function openVocabModal(w) {
  state.modalWord = w;
  $("modal-han").textContent = w.h;
  $("modal-pin").textContent = w.p;
  $("modal-mean").textContent = w.m;

  const meta = $("modal-meta");
  meta.replaceChildren();
  const b1 = document.createElement("span");
  b1.className = "badge";
  b1.textContent = `HSK ${w.level}`;
  const b2 = document.createElement("span");
  b2.className = "badge";
  b2.textContent = w.bai;
  meta.append(b1, b2);
  if (w.topicName) {
    const b3 = document.createElement("span");
    b3.className = "badge";
    b3.textContent = `Chuyên đề ${w.topicId}: ${w.topicName}`;
    meta.appendChild(b3);
  }

  updateModalKnowBtn();
  $("vocab-modal").hidden = false;
}

function updateModalKnowBtn() {
  if (!state.modalWord) return;
  const known = isKnown(state.modalWord);
  $("modal-know").textContent = known ? "Bỏ đánh dấu đã thuộc" : "Đã thuộc";
  $("modal-know").className = known ? "" : "main";
}

function closeVocabModal() {
  $("vocab-modal").hidden = true;
  state.modalWord = null;
}

// ---------- 3. Giải trí: Game ----------
function getGamePool() {
  const lv = $("game-level").value;
  const lesson = $("game-lesson").value;
  const base = lv === "all" ? ALL_WORDS : WORDS_BY_LEVEL[Number(lv)] || [];
  return lesson === "all" ? base : base.filter(w => w.bai === lesson);
}

function stopGameTimerOnly() {
  if (state.game.timerId) {
    clearInterval(state.game.timerId);
    state.game.timerId = null;
  }
  if (state.game.nextId) {
    clearTimeout(state.game.nextId);
    state.game.nextId = null;
  }
  state.game.running = false;
}

function updateGameHud() {
  $("game-time").textContent = `${state.game.timeLeft}s`;
  $("game-score").textContent = String(state.game.score);
  $("game-combo").textContent = `x${state.game.combo}`;
}

function startGame() {
  stopGameTimerOnly();
  const pool = getGamePool();
  if (pool.length < 4) {
    $("game-stage").hidden = true;
    $("game-result").hidden = false;
    $("game-result").textContent = "Phạm vi chọn cần ít nhất 4 từ để chơi.";
    return;
  }

  state.game.running = true;
  state.game.timeLeft = 60;
  state.game.score = 0;
  state.game.combo = 0;
  state.game.bestCombo = 0;
  state.game.correct = 0;
  state.game.total = 0;
  state.game.pool = pool;
  state.game.locked = false;

  $("game-start").textContent = "Chơi lại";
  $("game-result").hidden = true;
  $("game-stage").hidden = false;
  updateGameHud();
  nextGameQuestion();

  state.game.timerId = setInterval(() => {
    state.game.timeLeft -= 1;
    updateGameHud();
    if (state.game.timeLeft <= 0) {
      finishGame();
    }
  }, 1000);
}

function nextGameQuestion() {
  if (!state.game.running) return;
  const pool = state.game.pool;
  const target = pool[Math.floor(Math.random() * pool.length)];
  state.game.current = target;
  state.game.locked = false;

  const distractorsPool = pool.length >= 4 ? pool : ALL_WORDS;
  const chosenMeanings = new Set([target.m]);
  const options = [{ m: target.m, isCorrect: true }];

  let guard = 0;
  while (options.length < 4 && guard < 200) {
    guard++;
    const cand = distractorsPool[Math.floor(Math.random() * distractorsPool.length)];
    if (!chosenMeanings.has(cand.m)) {
      chosenMeanings.add(cand.m);
      options.push({ m: cand.m, isCorrect: false });
    }
  }
  while (options.length < 4) {
    const cand = ALL_WORDS[Math.floor(Math.random() * ALL_WORDS.length)];
    if (!chosenMeanings.has(cand.m)) {
      chosenMeanings.add(cand.m);
      options.push({ m: cand.m, isCorrect: false });
    }
  }

  for (let j = options.length - 1; j > 0; j--) {
    const k = Math.floor(Math.random() * (j + 1));
    [options[j], options[k]] = [options[k], options[j]];
  }

  $("game-hanzi").textContent = target.h;
  $("game-meta").textContent = `HSK ${target.level} · ${target.bai}`;
  $("game-feedback").textContent = "";

  const optWrap = $("game-options");
  optWrap.replaceChildren();
  options.forEach(opt => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "game-opt";
    btn.textContent = opt.m;
    btn.onclick = () => handleGameAnswer(btn, opt.isCorrect, options);
    optWrap.appendChild(btn);
  });
}

function handleGameAnswer(clickedBtn, isCorrect, options) {
  if (!state.game.running || state.game.locked) return;
  state.game.locked = true;
  state.game.total += 1;

  const buttons = [...$("game-options").querySelectorAll(".game-opt")];
  buttons.forEach((b, idx) => {
    b.disabled = true;
    if (options[idx].isCorrect) b.classList.add("correct");
  });

  if (isCorrect) {
    state.game.combo += 1;
    state.game.bestCombo = Math.max(state.game.bestCombo, state.game.combo);
    state.game.correct += 1;
    const gained = 10 + state.game.combo * 2;
    state.game.score += gained;
    $("game-feedback").textContent = `Chính xác! +${gained} điểm (${state.game.current.p})`;
  } else {
    clickedBtn.classList.add("wrong");
    state.game.combo = 0;
    $("game-feedback").textContent = `Chưa đúng — ${state.game.current.p}: ${state.game.current.m}`;
  }

  updateGameHud();
  state.game.nextId = setTimeout(() => {
    if (state.game.running) nextGameQuestion();
  }, 750);
}

function finishGame() {
  stopGameTimerOnly();
  $("game-stage").hidden = true;
  $("game-result").hidden = false;
  $("game-result").replaceChildren();

  const title = document.createElement("h2");
  title.textContent = `Hết giờ! Tổng điểm: ${state.game.score}`;
  const detail = document.createElement("p");
  detail.textContent = `Đúng ${state.game.correct}/${state.game.total} câu · Combo cao nhất: x${state.game.bestCombo}`;
  $("game-result").append(title, detail);
}

// ---------- Auth & Boot ----------
async function handleSignedIn(user) {
  state.user = user;
  const displayName = user.displayName || "bạn";
  $("home-greeting").textContent = `Xin chào, ${displayName}!`;
  $("user-name").textContent = displayName;
  $("user-email").textContent = user.email || "";
  renderAvatar($("user-avatar"), user);
  renderAvatar($("mobile-avatar"), user);

  $("auth-screen").hidden = true;
  $("app-shell").hidden = false;

  await loadProgressFromFirestore(user.uid);
  refreshFlashWords();
  navigate(state.activePage || "home");
}

function handleSignedOut() {
  stopGameTimerOnly();
  closeVocabModal();
  state.user = null;
  state.known = {};
  state.activePage = "home";
  state.homeView = "overview";
  state.flashLevel = 1;
  state.flashLesson = "all";
  $("level").value = "1";
  populateLessonSelect($("lesson"), "1", true);
  refreshFlashWords();
  $("app-shell").hidden = true;
  $("auth-screen").hidden = false;
}

async function initFirebase() {
  if (window.location.protocol === "file:") {
    authInitError =
      "Không thể đăng nhập Google khi mở trực tiếp qua file://. Hãy chạy qua web server cục bộ (http://localhost:8000) hoặc mở trên GitHub Pages.";
    showAuthStatus(authInitError, true);
    return;
  }

  const missingKeys = getMissingConfigKeys(firebaseConfig);
  if (missingKeys.length) {
    authInitError =
      `Chưa điền cấu hình Firebase trong file firebase-config.js (còn "ĐIỀN VÀO ĐÂY" ở: ${missingKeys.join(", ")}). Hãy lấy cấu hình Web App từ Firebase Console rồi tải lại trang.`;
    showAuthStatus(authInitError, true);
    return;
  }

  try {
    const appMod = await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js");
    authApi = await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js");
    fsApi = await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js");

    const app = appMod.initializeApp(firebaseConfig);
    auth = authApi.getAuth(app);
    db = fsApi.getFirestore(app);
    authInitError = "";

    try {
      await authApi.getRedirectResult(auth);
    } catch (redirErr) {
      if (redirErr) {
        showAuthStatus(formatAuthError(redirErr), true);
      }
    }

    authApi.onAuthStateChanged(auth, user => {
      if (user) {
        handleSignedIn(user);
      } else {
        handleSignedOut();
      }
    });
  } catch (err) {
    authInitError =
      "Không tải hoặc khởi tạo được Firebase SDK (" + (err.code || err.message) + "). Kiểm tra kết nối Internet và firebase-config.js.";
    showAuthStatus(authInitError, true);
  }
}

function bindEvents() {
  $("google-login-btn").onclick = async () => {
    if (authInitError) {
      showAuthStatus(authInitError, true);
      return;
    }
    if (!auth || !authApi) {
      showAuthStatus("Firebase đang khởi tạo hoặc chưa sẵn sàng. Vui lòng đợi 1–2 giây rồi bấm lại (hoặc kiểm tra mạng).", true);
      return;
    }

    const btn = $("google-login-btn");
    const label = btn.querySelector("span");
    const origText = label ? label.textContent : "";
    btn.disabled = true;
    if (label) label.textContent = "Đang mở đăng nhập Google...";
    $("auth-status").hidden = true;

    const provider = new authApi.GoogleAuthProvider();
    try {
      await authApi.signInWithPopup(auth, provider);
    } catch (err) {
      if (err && err.code === "auth/popup-blocked") {
        showAuthStatus(formatAuthError(err), false);
        try {
          await authApi.signInWithRedirect(auth, provider);
        } catch (redirErr) {
          showAuthStatus(formatAuthError(redirErr), true);
        }
      } else {
        showAuthStatus(formatAuthError(err), true);
      }
    } finally {
      btn.disabled = false;
      if (label) label.textContent = origText;
    }
  };

  $("logout-btn").onclick = async () => {
    if (auth && authApi) {
      await authApi.signOut(auth);
    }
  };

  $("menu-toggle").onclick = () => setSidebarOpen(true);
  $("menu-close").onclick = () => setSidebarOpen(false);
  $("sidebar-backdrop").onclick = () => setSidebarOpen(false);

  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.onclick = () => {
      if (btn.dataset.page === "home") {
        state.homeView = "overview";
      }
      navigate(btn.dataset.page);
    };
  });

  // Home A -> B -> C back buttons
  $("roadmap-back").onclick = () => showHomeView("overview");
  $("topic-back").onclick = () => showHomeView("roadmap");

  // Vocabulary Flashcard events
  $("level").onchange = e => {
    state.flashLevel = Number(e.target.value);
    populateLessonSelect($("lesson"), String(state.flashLevel), true);
    state.flashLesson = "all";
    $("lesson").value = "all";
    refreshFlashWords();
    renderFlashcard();
  };
  $("lesson").onchange = e => {
    state.flashLesson = e.target.value;
    refreshFlashWords();
    renderFlashcard();
  };
  $("card").onclick = () => {
    state.flipped = !state.flipped;
    renderFlashcard();
  };
  $("card").onkeydown = e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      state.flipped = !state.flipped;
      renderFlashcard();
    }
  };
  $("prev").onclick = () => goFlash(-1);
  $("next").onclick = () => goFlash(1);
  $("listen").onclick = () => {
    if (state.flashWords.length) speak(state.flashWords[state.flashIndex].h);
  };
  $("know").onclick = markFlashKnown;
  $("shuffle").onclick = shuffleFlash;
  $("reset").onclick = resetFlashProgress;

  // Vocabulary search & modal
  $("vocab-search").oninput = renderVocabList;
  $("vocab-level").onchange = e => {
    populateLessonSelect($("vocab-lesson"), e.target.value, false);
    renderVocabList();
  };
  $("vocab-lesson").onchange = renderVocabList;

  $("modal-close").onclick = closeVocabModal;
  $("vocab-modal").onclick = e => {
    if (e.target === $("vocab-modal")) closeVocabModal();
  };
  $("modal-speak").onclick = () => {
    if (state.modalWord) speak(state.modalWord.h);
  };
  $("modal-know").onclick = () => {
    if (!state.modalWord) return;
    const key = wordKey(state.modalWord);
    if (state.known[key]) delete state.known[key];
    else state.known[key] = true;
    saveProgressToFirestore();
    updateModalKnowBtn();
    renderVocabList();
    renderFlashcard();
  };

  // Game events
  $("game-level").onchange = e => {
    populateLessonSelect($("game-lesson"), e.target.value, false);
  };
  $("game-start").onclick = startGame;
  $("game-speak").onclick = () => {
    if (state.game.current) speak(state.game.current.h);
  };

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      closeVocabModal();
      setSidebarOpen(false);
    }
  });
}

function initSelectors() {
  populateLessonSelect($("lesson"), "1", true);
  populateLessonSelect($("vocab-lesson"), "all", false);
  populateLessonSelect($("game-lesson"), "1", false);
  refreshFlashWords();
}

initSelectors();
bindEvents();
initFirebase();
