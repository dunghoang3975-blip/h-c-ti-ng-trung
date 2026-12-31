import { firebaseConfig } from "./firebase-config.js";

const LESSONS = Array.from({ length: 15 }, (_, idx) => `Bài ${idx + 1}`);
const PAGE_TITLES = {
  home: "Trang chủ",
  vocab: "Từ vựng",
  game: "Giải trí",
  decks: "Bộ từ vựng",
  summary: "Tổng hợp",
  shop: "Cửa hàng",
  mock: "Thi thử HSK",
  hskk: "Luyện nói HSKK",
  grammardeep: "Ngữ pháp chuyên sâu",
  studyplan: "Lộ trình cá nhân",
  backup: "Sao lưu & khôi phục"
};

const TOPICS_MAP = typeof TOPIC_NAMES !== "undefined" ? TOPIC_NAMES : {};
const H1_TOPICS = typeof HSK1_TOPICS !== "undefined" ? HSK1_TOPICS : [];
const H2_TOPICS = typeof HSK2_TOPICS !== "undefined" ? HSK2_TOPICS : [];

function levelDisplayName(level) {
  if (level === 3) return "HSK 3 · Giáo trình";
  if (level === 4) return "HSK 4 · Giáo trình";
  return `HSK ${level}`;
}

const WORDS_BY_LEVEL = {
  1: (typeof HSK1 !== "undefined" ? HSK1 : []).map((w, idx) => {
    const topicId = H1_TOPICS[idx] || "01";
    return { ...w, uid: `1-${idx}`, level: 1, topicId, topicName: TOPICS_MAP[topicId] || "" };
  }),
  2: (typeof HSK2 !== "undefined" ? HSK2 : []).map((w, idx) => {
    const topicId = H2_TOPICS[idx] || "01";
    return { ...w, uid: `2-${idx}`, level: 2, topicId, topicName: TOPICS_MAP[topicId] || "" };
  }),
  3: (typeof HSK3 !== "undefined" ? HSK3 : []).map((w, idx) => {
    const topicId = String(w.bai);
    return {
      ...w,
      uid: `3-${idx}`,
      level: 3,
      topicId,
      topicName: HSK3_LESSONS[w.bai]?.vi || ""
    };
  }),
  4: (typeof HSK4 !== "undefined" ? HSK4 : []).map((w, idx) => {
    const topicId = String(w.bai);
    return {
      ...w,
      uid: `4-${idx}`,
      level: 4,
      topicId,
      topicName: HSK4_LESSONS[w.bai]?.vi || ""
    };
  })
};
const ALL_WORDS = [...WORDS_BY_LEVEL[1], ...WORDS_BY_LEVEL[2], ...WORDS_BY_LEVEL[3], ...WORDS_BY_LEVEL[4]];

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
        desc: `Chào hỏi, giới thiệu bản thân và những câu giao tiếp đầu tiên. (${WORDS_BY_LEVEL[1].length.toLocaleString("vi-VN")} từ)`,
        available: true
      },
      {
        level: 2,
        title: "HSK 2",
        desc: `Mua sắm, hỏi đường và kể về thói quen hằng ngày. (${WORDS_BY_LEVEL[2].length.toLocaleString("vi-VN")} từ)`,
        available: true
      },
      {
        level: 3,
        title: "HSK 3 · Giáo trình",
        desc: `Từ vựng theo 18 bài của giáo trình New HSK Course 3. (${WORDS_BY_LEVEL[3].length.toLocaleString("vi-VN")} từ)`,
        available: true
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
      { level: 4, title: "HSK 4 · Giáo trình", desc: `Từ vựng theo từng bài trong hai quyển 4A và 4B. (${WORDS_BY_LEVEL[4].length.toLocaleString("vi-VN")} từ)`, available: true },
      { level: 5, title: "HSK 5", desc: "Sắp ra mắt", available: false },
      { level: 6, title: "HSK 6", desc: "Sắp ra mắt", available: false }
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
      { level: 7, title: "HSK 7", desc: "Sắp ra mắt", available: false },
      { level: 8, title: "HSK 8", desc: "Sắp ra mắt", available: false },
      { level: 9, title: "HSK 9", desc: "Sắp ra mắt", available: false }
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
  activeLessonTab: "vocab",
  hsk4Parts: {
    lessonKey: "",
    vocabPart: 1,
    readingPart: 1,
    practicePart: 1
  },
  readingPinyinVisible: true,
  practice: {
    lessonKey: "",
    tab: "nghe",
    showListenPinyin: true,
    showListenMeaning: true,
    showReadingPinyin: true,
    answers: {}
  },
  flashLevel: 1,
  flashLesson: "all",
  flashWords: [],
  flashIndex: 0,
  flipped: false,
  modalWord: null,
  ent: {
    view: "mode",
    mode: "flash",
    level: 1,
    topicId: "all",
    flashWords: [],
    flashIndex: 0,
    flipped: false,
    match: {
      rounds: [],
      roundIdx: 0,
      roundWords: [],
      totalPairs: 0,
      matchedTotal: 0,
      correctCount: 0,
      wrongCount: 0,
      wrongByUid: {},
      wordsByUid: new Map(),
      matchedInRound: new Set(),
      selectedLeft: null,
      selectedRight: null,
      locked: false,
      completed: false,
      elapsedMs: 0,
      timerStartedAt: 0,
      timerId: null,
      advanceId: null,
      wrongTimerId: null
    }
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

// ID được gắn cố định vào mỗi mục từ. legacyProgressKey được đóng băng
// ở thời điểm nâng cấp để đọc dữ liệu cũ kể cả khi sửa Pinyin/nghĩa sau này.
function legacyWordKey(w) {
  return w.legacyProgressKey || (w.level === 3 || w.level === 4
    ? `${w.level}:${w.h}|${w.p}|${w.m}`
    : `${w.level}:${w.h}|${w.p}`);
}

function wordKey(w) {
  return w.progressId ? `id:${w.progressId}` : legacyWordKey(w);
}

const LEGACY_KEY_COUNTS = ALL_WORDS.reduce((counts, w) => {
  const key = legacyWordKey(w);
  counts.set(key, (counts.get(key) || 0) + 1);
  return counts;
}, new Map());

function wordProgressPatch(w, value) {
  const stable = wordKey(w), legacy = legacyWordKey(w);
  // Ba cặp mục từ HSK2 từng dùng chung khóa cũ. Không ghi đè khóa chung để
  // không đổi trạng thái mục còn lại; mỗi ID mới có thể học độc lập.
  const patch = { [stable]: Boolean(value) };
  if (stable !== legacy && LEGACY_KEY_COUNTS.get(legacy) === 1) patch[legacy] = Boolean(value);
  return patch;
}

function lessonKey(w) {
  return w.level === 3 || w.level === 4 ? `${w.level}-${w.bai}` : w.bai;
}

function isKnown(w) {
  const key = wordKey(w);
  if (Object.prototype.hasOwnProperty.call(state.known, key)) return Boolean(state.known[key]);
  return Boolean(state.known[legacyWordKey(w)]);
}

function normalizeText(str) {
  return (str || "")
    .toLowerCase()
    .replace(/đ/g, "d")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function speak(text, queue = false) {
  if (!("speechSynthesis" in window) || !text) return;
  if (!queue) speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "zh-CN";
  const voices = speechSynthesis.getVoices ? speechSynthesis.getVoices() : [];
  const zhVoice =
    voices.find(v => v.lang === "zh-CN") ||
    voices.find(v => v.lang && v.lang.toLowerCase().startsWith("zh-cn"));
  if (zhVoice) u.voice = zhVoice;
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
  if ($("ent-sync-note")) $("ent-sync-note").textContent = msg;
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

  const lessonCounts=new Map();
  if(includeCount)for(const w of pool){const key=lessonKey(w);lessonCounts.set(key,(lessonCounts.get(key)||0)+1);}
  const countLesson=key=>lessonCounts.get(key)||0;
  const allOpt = document.createElement("option");
  allOpt.value = "all";
  allOpt.textContent = includeCount ? `Tất cả (${pool.length} từ)` : "Tất cả bài";
  selectEl.appendChild(allOpt);

  const lessonOptions = levelVal === "3"
    ? Object.keys(HSK3_LESSONS).map(bai => ({
        value: `3-${bai}`,
        label: `Bài ${bai}`,
        count: countLesson(`3-${bai}`)
      }))
    : levelVal === "4"
      ? Object.keys(HSK4_LESSONS).map(bai => ({
          value: `4-${bai}`,
          label: `${HSK4_LESSONS[bai].book} · Bài ${String(bai).padStart(2, "0")} · ${HSK4_LESSONS[bai].vi}`,
          count: countLesson(`4-${bai}`)
        }))
      : levelVal === "all"
        ? [
            ...LESSONS.map(bai => ({
              value: bai,
              label: bai,
              count: countLesson(bai)
            })),
            ...Object.keys(HSK3_LESSONS).map(bai => ({
              value: `3-${bai}`,
              label: `HSK 3 · Bài ${bai}`,
              count: countLesson(`3-${bai}`)
            })),
            ...Object.keys(HSK4_LESSONS).map(bai => ({
              value: `4-${bai}`,
              label: `HSK 4 · ${HSK4_LESSONS[bai].book} · Bài ${String(bai).padStart(2, "0")} · ${HSK4_LESSONS[bai].vi}`,
              count: countLesson(`4-${bai}`)
            }))
          ]
        : LESSONS.map(bai => ({
            value: bai,
            label: bai,
            count: countLesson(bai)
          }));

  lessonOptions.forEach(({ value, label, count }) => {
    const opt = document.createElement("option");
    opt.value = value;
    opt.textContent = includeCount ? `${label} (${count} từ)` : label;
    selectEl.appendChild(opt);
  });

  if ([...selectEl.options].some(o => o.value === prev)) {
    selectEl.value = prev;
  } else {
    selectEl.value = "all";
  }
}

// ---------- Firestore Sync ----------
// Chỉ ghi từng khóa đã thay đổi. Không gửi lại cả map known của thiết bị.
let progressSession = null;

function stopProgressSync() {
  if (progressSession?.unsubscribe) progressSession.unsubscribe();
  if (progressSession?.fallbackTimer) clearTimeout(progressSession.fallbackTimer);
  progressSession = null;
}

function progressIsCurrent(session) {
  return progressSession === session && state.user?.uid === session.uid;
}

function refreshProgressViews() {
  if (state.activePage === "vocab") {
    renderFlashcard();
    renderVocabList();
  } else if (state.activePage === "home" && state.homeView === "topic" && state.activeLessonTab === "vocab") {
    const level = state.roadmapLevel;
    const words = (WORDS_BY_LEVEL[level] || []).filter(w => w.topicId === state.activeTopicId);
    const lessonNumber = level === 4 ? Number(state.activeTopicId) : getTopicsForLevel(level).findIndex(t => t.id === state.activeTopicId) + 1;
    renderTopicVocabTable(words, $("topic-word-list"), level, lessonNumber);
  } else if (state.activePage === "game" && state.ent.view === "flash") {
    renderFlashcard(state.ent);
  }
  if (state.activePage === "summary") window.HSKDashboard?.refreshOverview();
  updateModalKnowBtn();
}

function applyProgressSnapshot(session) {
  if (!progressIsCurrent(session)) return;
  const next = { ...session.remoteKnown };
  for (const [key, entry] of session.pending) next[key] = entry.value;
  state.known = next;
}

function seedKnownReviews() {
  window.HSKStudy?.seedKnown(ALL_WORDS.filter(isKnown).map(w => w.progressId).filter(Boolean));
}

function useLocalProgress(session) {
  if (!progressIsCurrent(session) || !window.HSKStudy || session.pending.size) return false;
  if (session.fallbackTimer) clearTimeout(session.fallbackTimer);
  session.fallbackTimer = null;
  if (session.unsubscribe) session.unsubscribe();
  session.unsubscribe = null;
  session.local = true;
  session.ready = true;
  window.HSKStudy.enterLocalMode(session.remoteKnown);
  session.remoteKnown = window.HSKStudy.snapshot().known;
  applyProgressSnapshot(session);
  seedKnownReviews();
  setSyncNote(window.HSKStudy.error() || "Lưu trên trình duyệt này · chưa đồng bộ Google.");
  refreshProgressViews();
  return true;
}

function loadProgressFromFirestore(uid) {
  stopProgressSync();
  state.known = {};
  if (state.user?.uid !== uid) return;
  const session = { uid, ready: false, remoteKnown: {}, pending: new Map(), serial: 0, unsubscribe: null, error: "", local: false, fallbackTimer: null };
  progressSession = session;
  if (window.HSKStudy) {
    session.remoteKnown = window.HSKStudy.snapshot().known;
    applyProgressSnapshot(session);
    if (window.HSKStudy.isLocalOnly() || !db || !fsApi) { useLocalProgress(session); return; }
    session.fallbackTimer = setTimeout(() => { if (!session.ready) useLocalProgress(session); }, 5000);
  }
  if (!db || !fsApi) return;
  setSyncNote("Đang tải tiến độ từ Google...");
  try {
    const ref = fsApi.doc(db, "users", uid);
    session.unsubscribe = fsApi.onSnapshot(ref, { includeMetadataChanges: true }, snap => {
      if (!progressIsCurrent(session) || session.local) return;
      const data = snap.exists() ? snap.data() : {};
      if (!snap.exists() && !snap.metadata.fromCache && window.HSKStudy && Object.keys(window.HSKStudy.snapshot().known).length && useLocalProgress(session)) return;
      session.remoteKnown = data.known && typeof data.known === "object" && !Array.isArray(data.known) ? { ...data.known } : {};
      if (!snap.metadata.fromCache) {
        session.ready = true;
        if (session.fallbackTimer) clearTimeout(session.fallbackTimer);
        session.fallbackTimer = null;
        if (!snap.metadata.hasPendingWrites) {
          window.HSKStudy?.backupKnown(session.remoteKnown);
          applyProgressSnapshot(session);
          seedKnownReviews();
        }
      }
      applyProgressSnapshot(session);
      if (session.error) setSyncNote(session.error);
      else if (session.pending.size || snap.metadata.hasPendingWrites) setSyncNote("Tiến độ đang chờ lưu — không đóng trang khi chưa đồng bộ.");
      else if (snap.metadata.fromCache) setSyncNote("Đang dùng dữ liệu bộ nhớ đệm; chờ xác nhận từ Google.");
      else setSyncNote("Đã đồng bộ với tài khoản Google");
      refreshProgressViews();
    }, err => {
      if (!progressIsCurrent(session) || session.local) return;
      if (useLocalProgress(session)) return;
      session.ready = false;
      session.error = "Không tải được Firestore (kiểm tra Rules/mạng): " + (err.code || err.message);
      setSyncNote(session.error);
    });
  } catch (err) {
    if (useLocalProgress(session)) return;
    session.error = "Không tải được tiến độ: " + (err.code || err.message);
    setSyncNote(session.error);
  }
}

function progressCanChange() {
  if (progressSession?.ready && progressIsCurrent(progressSession)) return true;
  const msg = "Tiến độ chưa được xác nhận từ Google. Chờ đồng bộ hoặc tải lại trang trước khi đánh dấu từ.";
  setSyncNote(msg);
  window.alert?.(msg);
  return false;
}

async function saveProgressToFirestore(changes) {
  if (!progressCanChange()) return false;
  const session = progressSession;
  // Không ghi map rỗng, vì Firestore có thể xóa toàn map khi merge map rỗng.
  const patch = Object.fromEntries(Object.entries(changes || {}).filter(([key, value]) => key && typeof value === "boolean"));
  if (!Object.keys(patch).length) return true;
  if (session.local) {
    const saved = window.HSKStudy.patchKnown(patch);
    session.remoteKnown = window.HSKStudy.snapshot().known;
    applyProgressSnapshot(session);
    setSyncNote(saved ? "Đã lưu trên trình duyệt này · chưa đồng bộ Google." : window.HSKStudy.error());
    refreshProgressViews();
    return saved;
  }
  const serial = ++session.serial;
  session.error = "";
  for (const [key, value] of Object.entries(patch)) session.pending.set(key, { value, serial });
  applyProgressSnapshot(session);
  setSyncNote("Đang lưu tiến độ...");
  try {
    const ref = fsApi.doc(db, "users", session.uid);
    // FieldPath đảm bảo dấu chấm, dấu ngoặc và ký tự của khóa cũ được giữ nguyên.
    // Merge ở cấp từng khóa cho phép hai thiết bị học hai từ khác nhau mà không ghi đè nhau.
    const mergeFields = [...Object.keys(patch).map(key => new fsApi.FieldPath("known", key)), "updatedAt"];
    await fsApi.setDoc(ref, { known: patch, updatedAt: fsApi.serverTimestamp() }, { mergeFields });
    if (!progressIsCurrent(session)) return true;
    for (const key of Object.keys(patch)) {
      if (session.pending.get(key)?.serial === serial) session.pending.delete(key);
    }
    applyProgressSnapshot(session);
    setSyncNote(session.pending.size ? "Tiến độ đang chờ lưu..." : "Đã lưu đồng bộ lên Google");
    refreshProgressViews();
    return true;
  } catch (err) {
    if (!progressIsCurrent(session)) return false;
    for (const key of Object.keys(patch)) {
      if (session.pending.get(key)?.serial === serial) session.pending.delete(key);
    }
    applyProgressSnapshot(session);
    session.error = "Lỗi lưu Firestore: " + (err.code || err.message) + ". Chưa lưu thay đổi; hãy thử lại.";
    setSyncNote(session.error);
    refreshProgressViews();
    return false;
  }
}

function setWordKnown(w, value) {
  if (!progressCanChange()) return false;
  void saveProgressToFirestore(wordProgressPatch(w, value));
  window.HSKStudy?.wordKnown(w.progressId, Boolean(value));
  return true;
}

// ---------- Navigation & Mobile Sidebar ----------
const mobileScreen = () => Boolean(window.matchMedia?.("(max-width: 859px)").matches);
function setSidebarOpen(open, focus = false) {
  const mobile = mobileScreen();
  open = Boolean(open && mobile);
  const sidebar = $("sidebar"), toggle = $("menu-toggle");
  const wasOpen = sidebar.classList.contains("open");
  // Chuyển focus ra ngoài trước khi khóa drawer để không giữ focus trong vùng ẩn.
  if (mobile && wasOpen && !open && sidebar.contains(document.activeElement)) toggle.focus?.();
  sidebar.classList.toggle("open", open);
  $("sidebar-backdrop").classList.toggle("open", open);
  document.body.classList.toggle("mobile-menu-open", open);
  sidebar.inert = mobile && !open;
  if (mobile && !open) sidebar.setAttribute("aria-hidden","true");
  else sidebar.removeAttribute("aria-hidden");
  toggle.setAttribute("aria-expanded", String(open));
  if (open && focus) $("menu-close").focus?.();
  if (wasOpen && !open && focus && mobile) toggle.focus?.();
}

function navigate(page) {
  if (!state.user) return; // Chưa đăng nhập thì không vào được trang nào
  const changedPage=state.activePage!==page;
  if (changedPage) {window.scrollTo?.(0,0);if(page!=="home"){lessonLoadSerial++;stopHsk4PracticeAudio();}}
  if (state.activePage === "summary" && page !== "summary") {
    window.HSKDashboard?.reset();
  }
  if (state.activePage === "mock" && page !== "mock") window.HSKMock?.leave();
  if (state.activePage === "hskk" && page !== "hskk") window.HSKK?.leave();
  if (state.activePage === "grammardeep" && page !== "grammardeep") window.HSKGrammarDeep?.leave();
  if (state.activePage === "studyplan" && page !== "studyplan") window.HSKStudyPlan?.leave();
  if (state.activePage === "backup" && page !== "backup") window.HSKBackup?.leave();
  state.activePage = page;

  if (page !== "game") {
    cancelEntContentLoad();
    if (state.ent.view === "skills") {
      window.HSKSkills?.stop();
      state.ent.view = "setup";
    }
    pauseEntMatch();
    window.setMeaningGameActive?.(false);
    window.setSortGameActive?.(false);
  } else if (state.ent.view === "meaning") {
    window.setMeaningGameActive?.(true);
  } else if (state.ent.view === "sort") {
    window.setSortGameActive?.(true);
  }

  document.querySelectorAll(".nav-item, .mobile-nav-btn").forEach(btn => {
    const active=btn.dataset.page === page;
    btn.classList.toggle("active", active);
    if(active)btn.setAttribute("aria-current","page");
    else btn.removeAttribute("aria-current");
  });
  $("mobile-title").textContent = PAGE_TITLES[page] || "Học Tiếng Trung";

  $("page-home").hidden = page !== "home";
  $("page-vocab").hidden = page !== "vocab";
  $("page-game").hidden = page !== "game";
  $("page-summary").hidden = page !== "summary";
  $("page-mock").hidden = page !== "mock";
  if ($("page-hskk")) $("page-hskk").hidden = page !== "hskk";
  if ($("page-grammardeep")) $("page-grammardeep").hidden = page !== "grammardeep";
  if ($("page-studyplan")) $("page-studyplan").hidden = page !== "studyplan";
  if ($("page-backup")) $("page-backup").hidden = page !== "backup";
  $("page-coming").hidden = !["decks", "shop"].includes(page);

  setSidebarOpen(false);

  if (page === "home") {
    showHomeView(state.homeView || "overview");
  }
  if (page === "vocab") {
    renderFlashcard();
    renderVocabList();
  }
  if (page === "game") {
    showEntView(state.ent.view || "mode");
  }
  if (page === "summary") {
    window.HSKDashboard?.render($("study-dashboard"), {
      uid:state.user.uid, words:ALL_WORDS, isKnown, store:window.HSKStudy, speak, onPractice:openStudyPractice,
      stopAudio:()=>window.speechSynthesis?.cancel(),
      pauseAudio:()=>{
        const speech=window.speechSynthesis;
        if (speech?.paused) speech.resume(); else if (speech?.speaking) speech.pause();
      }
    });
  }
  if (page === "mock") openMockPage();
  if (page === "hskk") openHskkPage();
  if (page === "grammardeep") openGrammarDeepPage();
  if (page === "studyplan") openStudyPlanPage();
  if (page === "backup") openBackupPage();
  syncLessonVocabTheme();
}

// Tải đề thi riêng khi mở lần đầu, không tăng ngân sách JS khởi động.
async function openMockPage() {
  const uid=state.user?.uid, host=$("mock-root");
  if (!uid) return;
  if (window.HSKMock && window.HSKMockData && window.HSK4MockBank) { window.HSKMock.open(host,uid); return; }
  host.textContent="Đang tải đề thi thử…";
  const valid=()=>state.user?.uid===uid&&state.activePage==="mock";
  try {
    await window.HSKContent.ensure(0,null,"mock");
    if(valid()) window.HSKMock.open(host,uid);
  } catch {
    if(valid()){
      host.textContent="Không tải được đề thi. ";
      const retry=document.createElement("button");retry.type="button";retry.textContent="Thử lại";retry.onclick=openMockPage;host.append(retry);
    }
  }
}

// Dữ liệu HSKK độc lập, chỉ tải khi mở trang luyện nói.
async function openHskkPage() {
  const uid=state.user?.uid, host=$("hskk-root");
  if(!uid||!host)return;
  const valid=()=>state.user?.uid===uid&&state.activePage==="hskk";
  if(window.HSKK && window.HSKKData){window.HSKK.open(host,uid);return;}
  host.textContent="Đang tải đề luyện HSKK…";
  try {
    await window.HSKContent.ensure(0,null,"hskk");
    if(valid())window.HSKK.open(host,uid);
  } catch {
    if(valid()){
      host.textContent="Không tải được đề luyện HSKK. ";
      const retry=document.createElement("button");retry.type="button";retry.textContent="Thử lại";retry.onclick=openHskkPage;host.append(retry);
    }
  }
}

// Ngữ pháp chuyên sâu là dữ liệu bổ sung, không thay các trò/ngữ pháp giáo trình cũ.
async function openGrammarDeepPage() {
  const uid=state.user?.uid, host=$("grammardeep-root");
  if(!uid||!host)return;
  const valid=()=>state.user?.uid===uid&&state.activePage==="grammardeep";
  if(window.HSKGrammarDeep&&window.HSKGrammarDeepData){window.HSKGrammarDeep.open(host,uid);return;}
  host.textContent="Đang tải chuyên đề ngữ pháp…";
  try {
    await window.HSKContent.ensure(0,null,"grammardeep");
    if(valid())window.HSKGrammarDeep.open(host,uid);
  } catch {
    if(valid()){
      host.textContent="Không tải được chuyên đề ngữ pháp. ";
      const retry=document.createElement("button");retry.type="button";retry.textContent="Thử lại";retry.onclick=openGrammarDeepPage;host.append(retry);
    }
  }
}

// Lộ trình chỉ đọc known/SRS/thống kê; checklist mới không ghi vào tiến độ HSK.
async function openStudyPlanPage() {
  const uid=state.user?.uid, host=$("studyplan-root");
  if(!uid||!host)return;
  const valid=()=>state.user?.uid===uid&&state.activePage==="studyplan";
  const open=()=>window.HSKStudyPlan.open(host,{
    uid,words:ALL_WORDS,isKnown,study:window.HSKStudy,
    progressReady:()=>state.user?.uid===uid&&progressSession?.uid===uid&&progressSession.ready===true,
    onTask:openPlanTask
  });
  if(window.HSKStudyPlan){open();return;}
  host.textContent="Đang tải lộ trình…";
  try{
    await window.HSKContent.ensure(0,null,"studyplan");
    if(valid())open();
  }catch{
    if(valid()){
      host.textContent="Không tải được lộ trình. ";
      const retry=document.createElement("button");retry.type="button";retry.textContent="Thử lại";retry.onclick=openStudyPlanPage;host.append(retry);
    }
  }
}

function openPlanTask(task){
  if(!state.user||![1,2,3,4].includes(task?.level))return;
  const lv=task.level;
  if(task.id==="review"||task.id==="mistakes"){
    navigate("summary");window.HSKDashboard?.focus(task.id,lv);return;
  }
  if(task.id==="new"){
    state.flashLevel=lv;state.flashLesson="all";
    $("level").value=String(lv);populateLessonSelect($("lesson"),String(lv),true);$("lesson").value="all";
    refreshFlashWords();
    const i=state.flashWords.findIndex(w=>!isKnown(w));if(i>=0)state.flashIndex=i;
    $("vocab-level").value=String(lv);populateLessonSelect($("vocab-lesson"),String(lv),false);
    $("vocab-lesson").value="all";$("vocab-search").value="";
    navigate("vocab");return;
  }
  if(task.id==="mock"){navigate("mock");return;}
  openStudyPractice(task.id,lv);
}

// Sao lưu theo danh mục cho phép. Không ghi lên Firebase, kể cả khi nhập file.
function backupContext(uid){
  const session=progressSession;
  const ready=!!window.HSKStudy&&state.user?.uid===uid&&session?.uid===uid&&session.ready===true;
  window.HSKStudy?.snapshot(); // chốt trạng thái đọc/lưu; không ghi dữ liệu
  const errors=[window.HSKStudy?.error(),window.HSKMock?.backupError?.(),window.HSKK?.backupError?.(),
    window.HSKGrammarDeep?.backupError?.(),window.HSKStudyPlan?.backupError?.()].filter(Boolean);
  return {uid,ready,pending:!ready||session.pending.size>0,local:session?.local===true,known:{...state.known},
    error:errors.join(" · "),pairs:ALL_WORDS.map(w=>({stable:wordKey(w),legacy:legacyWordKey(w)}))};
}
function reloadRestoredProgress(uid,switchLocal){
  const session=progressSession;
  if(state.user?.uid!==uid||session?.uid!==uid||!session.ready||session.pending.size)throw Error("Tài khoản/tiến độ đã đổi.");
  // Bản thi đã được cất khi rời trang. Chỉ làm mới cache thi thử;
  // không reset HSKK/ngữ pháp/lộ trình để giữ bài đang luyện/bản thu trong RAM.
  window.HSKMock?.reset();
  const restored=window.HSKStudy.useAccount(uid);
  if(switchLocal){
    if(session.fallbackTimer)clearTimeout(session.fallbackTimer);
    if(session.unsubscribe)session.unsubscribe();
    session.fallbackTimer=null;session.unsubscribe=null;session.local=true;
  }
  if(session.local){
    session.remoteKnown={...restored.known};applyProgressSnapshot(session);
    setSyncNote("Đã khôi phục trên trình duyệt này · chưa đồng bộ Google.");
  }
  refreshProgressViews();
}
async function openBackupPage(){
  const uid=state.user?.uid,host=$("backup-root");
  if(!uid||!host)return;
  const valid=()=>state.user?.uid===uid&&state.activePage==="backup";
  const open=()=>window.HSKBackup.open(host,{uid,isCurrent:valid,context:()=>backupContext(uid),
    afterRestore:switchLocal=>reloadRestoredProgress(uid,switchLocal)});
  if(window.HSKBackup){open();return;}
  host.textContent="Đang tải sao lưu…";
  try{
    await window.HSKContent.ensure(0,null,"backup");
    if(valid())open();
  }catch{
    if(valid()){
      host.textContent="Không tải được công cụ sao lưu. ";
      const retry=document.createElement("button");retry.type="button";retry.textContent="Thử lại";retry.onclick=openBackupPage;host.append(retry);
    }
  }
}

// Mở đúng khu luyện tập từ đề xuất/thống kê, giữ luồng chọn bài cũ.
function openStudyPractice(skill, level) {
  if(!state.user)return;
  const lv=[1,2,3,4].includes(Number(level))?Number(level):1;
  if(skill==="reading"){
    state.roadmapLevel=lv;state.homeView="roadmap";navigate("home");return;
  }
  if(skill==="grammar"){
    state.ent.mode="grammar";state.ent.view="grammar";navigate("game");
    if(typeof window.startGrammarHub==="function")window.startGrammarHub({host:$("ent-grammar-view"),onBack:()=>showEntView("mode")});
    return;
  }
  const mode={vocab:"meaning",pinyin:"pinyin",listening:"listening",translation:"translation",writing:"writing",speaking:"speaking"}[skill];
  if(!mode)return;
  state.ent.mode=mode;state.ent.level=lv;state.ent.topicId="all";state.ent.view="setup";
  document.querySelectorAll(".ent-level-btn").forEach(btn=>btn.classList.toggle("active",Number(btn.dataset.level)===lv));
  navigate("game");
}

function syncLessonVocabTheme() {
  const active =
    Boolean(state.user) &&
    state.activePage === "home" &&
    state.homeView === "topic" &&
    state.activeLessonTab === "vocab";
  document.body.classList.toggle("lesson-vocab-mode", active);
}

// ---------- 1. Trang chủ: Luồng Màn hình A -> B -> C ----------
function showHomeView(view) {
  if(state.homeView!==view) {
    window.scrollTo?.(0,0);
    lessonLoadSerial++;
    stopHsk4PracticeAudio();
    if(view==="topic")lessonRenderKey="";
  }
  state.homeView = view;
  $("home-overview").hidden = view !== "overview";
  $("home-roadmap").hidden = view !== "roadmap";
  $("home-topic-detail").hidden = view !== "topic";

  if (view === "overview") renderHomeOverview();
  else if (view === "roadmap") renderRoadmap();
  else if (view === "topic") renderTopicDetail();
  syncLessonVocabTheme();
}

function renderHomeOverview() {
  const wrap = $("hsk-groups");
  // Các thẻ lộ trình không phụ thuộc tài khoản; tái sử dụng thay vì dựng lại mỗi lần.
  if(wrap.childElementCount)return;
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
      cover.className = "book-cover is-empty";
      cover.setAttribute("aria-hidden","true");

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
  if (level === 3) {
    const practiceTitles = new Map(
      getHsk3PracticeLessons().map(lesson => [String(lesson.bai), lesson.tieude])
    );
    return Object.entries(HSK3_LESSONS).map(([id, lesson]) => ({
      id,
      title: lesson.zh,
      subtitle: practiceTitles.get(id) || lesson.vi,
      count: counts.get(id) || 0
    }));
  }
  if (level === 4) {
    return Object.entries(HSK4_LESSONS).map(([id, lesson]) => ({
      id,
      title: lesson.vi,
      subtitle: lesson.zh,
      volume: lesson.book,
      count: counts.get(id) || 0
    }));
  }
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

  $("roadmap-title").textContent = `Lộ trình ${levelDisplayName(level)}`;
  $("roadmap-sub").textContent = level === 3
    ? `${topics.length} bài · ${words.length} từ vựng giáo trình New HSK Course 3`
    : level === 4
      ? `${topics.length} bài · ${words.length} từ vựng giáo trình Tân HSK 4`
      : `${topics.length} bài · ${words.length} từ vựng chuẩn HSK 3.0`;

  const listEl = $("roadmap-list");
  listEl.replaceChildren();

  const appendTopic = (container, t) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "roadmap-item";

    const left = document.createElement("div");
    left.className = "roadmap-item-left";

    const code = document.createElement("div");
    code.className = "roadmap-code";
    code.textContent = `BÀI ${String(t.id).padStart(2, "0")}`;

    const title = document.createElement("div");
    title.className = "roadmap-title";
    title.textContent = t.title;

    left.append(code, title);
    if (t.subtitle) {
      const subtitle = document.createElement("div");
      subtitle.className = "roadmap-subtitle";
      subtitle.textContent = t.subtitle;
      left.appendChild(subtitle);
    }

    const count = document.createElement("div");
    count.className = "roadmap-count";
    count.textContent = `${t.count} từ →`;

    btn.append(left, count);
    btn.onclick = () => {
      state.activeTopicId = t.id;
      state.activeLessonTab = "vocab";
      state.readingPinyinVisible = true;
      showHomeView("topic");
    };
    container.appendChild(btn);
  };

  if (level === 4) {
    listEl.classList.add("roadmap-volume-groups");
    ["4A", "4B"].forEach(volume => {
      const section = document.createElement("section");
      section.className = "roadmap-volume";

      const heading = document.createElement("h2");
      heading.className = "roadmap-volume-title";
      heading.textContent = `Quyển ${volume}`;

      const volumeList = document.createElement("div");
      volumeList.className = "roadmap-list";
      topics.filter(topic => topic.volume === volume)
        .forEach(topic => appendTopic(volumeList, topic));

      section.append(heading, volumeList);
      listEl.appendChild(section);
    });
  } else {
    listEl.classList.remove("roadmap-volume-groups");
    topics.forEach(topic => appendTopic(listEl, topic));
  }
}

function isHsk4SplitLesson(level) {
  return level === 4;
}

function getHsk4ExtraData(lessonNumber) {
  const key = String(lessonNumber);
  if (typeof HSK4A_PHAN12 !== "undefined" && HSK4A_PHAN12[key]) return HSK4A_PHAN12[key];
  if (typeof HSK4B_PHAN12 !== "undefined" && HSK4B_PHAN12[key]) return HSK4B_PHAN12[key];
  return null;
}

let lessonRenderKey="", lessonLoadSerial=0, lessonRenderContext=null;
const lessonRenderedTabs=new Set();
const lessonContentIds={vocab:"topic-word-list",grammar:"lesson-grammar-content",reading:"lesson-reading-content",practice:"lesson-practice-content"};

function renderTopicDetail() {
  const level = state.roadmapLevel;
  const topicId = state.activeTopicId;
  const topic = getTopicsForLevel(level).find(item => item.id === topicId);
  const topicTitle = topic?.title || TOPICS_MAP[topicId] || "";
  const words = (WORDS_BY_LEVEL[level] || []).filter(w => w.topicId === topicId);

  const lessonNumber = level === 4
    ? Number(topicId)
    : getTopicsForLevel(level).findIndex(item => item.id === topicId) + 1;
  const currentLessonKey = `${level}-${lessonNumber}`;
  if (state.hsk4Parts.lessonKey !== currentLessonKey) {
    state.hsk4Parts.lessonKey = currentLessonKey;
    state.hsk4Parts.vocabPart = 1;
    state.hsk4Parts.readingPart = 1;
    state.hsk4Parts.practicePart = 1;
  }

  $("topic-title").textContent = `Bài ${lessonNumber}: ${topicTitle}`;
  $("topic-sub").textContent = level === 3
    ? `${levelDisplayName(level)} · ${words.length} từ vựng · ${topic?.subtitle || ""}`
    : level === 4
      ? `${levelDisplayName(level)} · Quyển ${topic?.volume} · ${words.length} từ vựng`
      : `HSK ${level} · ${words.length} từ vựng`;

  if(lessonRenderKey!==currentLessonKey) {
    lessonLoadSerial++;
    lessonRenderKey=currentLessonKey;
    lessonRenderedTabs.clear();
    Object.values(lessonContentIds).forEach(id=>$(id).replaceChildren());
  }
  lessonRenderContext={level,lessonNumber,topicId,words,uid:state.user?.uid};
  setLessonTab(state.activeLessonTab);
}

function renderTopicVocabTable(words, container = $("topic-word-list"), level = state.roadmapLevel, lessonNumber = Number(state.activeTopicId)) {
  container.replaceChildren();
  if (!words.length) {
    const empty = document.createElement("div");
    empty.className = "lesson-coming";
    empty.textContent = "Chưa có từ vựng trong bài này.";
    container.appendChild(empty);
    return;
  }

  let displayWords = words;
  let sttOffset = 0;

  if (isHsk4SplitLesson(level, lessonNumber) && words.length > 1) {
    const splitAt = Math.ceil(words.length / 2);
    const activePart = state.hsk4Parts.vocabPart === 2 ? 2 : 1;

    const partBar = document.createElement("div");
    partBar.className = "hsk4-part-bar hsk4-vocab-part-bar";
    partBar.setAttribute("role", "tablist");
    partBar.setAttribute("aria-label", "Chọn phần từ mới");

    [
      { part: 1, label: `Phần 1 (1–${splitAt})` },
      { part: 2, label: `Phần 2 (${splitAt + 1}–${words.length})` }
    ].forEach(item => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hsk4-part-btn" + (activePart === item.part ? " active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(activePart === item.part));
      btn.textContent = item.label;
      btn.onclick = () => {
        state.hsk4Parts.vocabPart = item.part;
        renderTopicVocabTable(words, container, level, lessonNumber);
      };
      partBar.appendChild(btn);
    });
    container.appendChild(partBar);

    displayWords = activePart === 1 ? words.slice(0, splitAt) : words.slice(splitAt);
    sttOffset = activePart === 1 ? 0 : splitAt;
  }

  const sheet = document.createElement("div");
  sheet.className = "lv-sheet";

  const scrollWrap = document.createElement("div");
  scrollWrap.className = "lv-table-wrap";

  const table = document.createElement("table");
  table.className = "lv-table";
  table.setAttribute("role","table");

  const thead = document.createElement("thead");
  thead.setAttribute("role","rowgroup");
  const headRow = document.createElement("tr");
  headRow.setAttribute("role","row");
  [
    ["STT", "lv-col-stt"],
    ["Chữ Hán", "lv-col-han"],
    ["Pinyin", "lv-col-pin"],
    ["Nghĩa", "lv-col-mean"],
    ["Nghe đọc", "lv-col-listen"],
    ["Đã thuộc", "lv-col-know"]
  ].forEach(([label, cls]) => {
    const th = document.createElement("th");
    th.scope = "col";
    th.className = cls;
    th.setAttribute("scope","col");th.setAttribute("role","columnheader");
    th.textContent = label;
    headRow.appendChild(th);
  });
  thead.appendChild(headRow);
  table.appendChild(thead);

  const tbody = document.createElement("tbody");
  tbody.setAttribute("role","rowgroup");
  const frag = document.createDocumentFragment();

  displayWords.forEach((w, idx) => {
    const known = isKnown(w);
    const tr = document.createElement("tr");
    tr.setAttribute("role","row");
    if (known) tr.className = "lv-row-known";

    const tdStt = document.createElement("td");
    tdStt.className = "lv-col-stt";
    tdStt.textContent = String(sttOffset + idx + 1);

    const tdHan = document.createElement("td");
    tdHan.className = "lv-col-han";
    tdHan.textContent = w.h;

    const tdPin = document.createElement("td");
    tdPin.className = "lv-col-pin";
    tdPin.textContent = w.p;

    const tdMean = document.createElement("td");
    tdMean.className = "lv-col-mean";
    const meanText = document.createElement("span");
    meanText.className = "lv-mean-text";
    meanText.textContent = w.m;
    tdMean.appendChild(meanText);
    if (w.t) {
      const pos = document.createElement("span");
      pos.className = "lv-pos-tag";
      pos.textContent = w.t;
      tdMean.appendChild(pos);
    }

    const tdListen = document.createElement("td");
    tdListen.className = "lv-col-listen";
    const btnListen = document.createElement("button");
    btnListen.type = "button";
    btnListen.className = "lv-btn lv-btn-listen";
    btnListen.textContent = "Nghe đọc";
    btnListen.setAttribute("aria-label", `Nghe phát âm ${w.h}`);
    btnListen.onclick = () => speak(w.h);
    tdListen.appendChild(btnListen);

    const tdKnow = document.createElement("td");
    tdKnow.className = "lv-col-know";
    const btnKnow = document.createElement("button");
    btnKnow.type = "button";
    btnKnow.className = "lv-btn lv-btn-know" + (known ? " is-known" : "");
    btnKnow.textContent = known ? "Bỏ thuộc" : "Đã thuộc";
    btnKnow.onclick = () => {
      if (!setWordKnown(w, !isKnown(w))) return;
      renderTopicVocabTable(words, container, level, lessonNumber);
    };
    tdKnow.appendChild(btnKnow);

    [tdStt,tdHan,tdPin,tdMean,tdListen,tdKnow].forEach(td=>td.setAttribute("role","cell"));
    tr.append(tdStt, tdHan, tdPin, tdMean, tdListen, tdKnow);
    frag.appendChild(tr);
  });

  tbody.appendChild(frag);
  table.appendChild(tbody);
  scrollWrap.appendChild(table);
  sheet.appendChild(scrollWrap);
  container.appendChild(sheet);
}

function renderLessonGrammar(level, lessonNumber) {
  const content = $("lesson-grammar-content");
  content.replaceChildren();

  const grammarData = level === 1
    ? (typeof HSK1_GRAMMAR !== "undefined" ? HSK1_GRAMMAR[lessonNumber] : null)
    : level === 2
      ? (typeof HSK2_GRAMMAR !== "undefined" ? HSK2_GRAMMAR[lessonNumber] : null)
      : level === 3
        ? (typeof HSK3_GRAMMAR !== "undefined" ? HSK3_GRAMMAR[String(lessonNumber)] : null)
        : level === 4
          ? (typeof HSK4A_GRAMMAR !== "undefined" ? HSK4A_GRAMMAR[String(lessonNumber)] : null)
            || (typeof HSK4B_GRAMMAR !== "undefined" ? HSK4B_GRAMMAR[String(lessonNumber)] : null)
          : null;

  if (!grammarData) {
    const empty = document.createElement("div");
    empty.className = "lesson-coming";
    empty.textContent = "Ngữ pháp cho bài này sắp ra mắt";
    content.appendChild(empty);
    return;
  }

  const title = document.createElement("h2");
  title.className = "grammar-lesson-title";
  title.textContent = `${grammarData.zhTitle} · ${grammarData.viTitle}`;
  content.appendChild(title);

  (grammarData.points || []).forEach(point => {
    const card = document.createElement("article");
    card.className = "grammar-point-card";

    const pointTitle = document.createElement("h3");
    pointTitle.textContent = point.title;

    const structureLabel = document.createElement("h4");
    structureLabel.textContent = "Cấu trúc";
    const structure = document.createElement("div");
    structure.className = "grammar-structure";
    structure.textContent = point.structure;

    const explanationLabel = document.createElement("h4");
    explanationLabel.textContent = "Giải thích";
    const explanation = document.createElement("p");
    explanation.className = "grammar-explanation";
    explanation.textContent = point.explanation;

    const examplesLabel = document.createElement("h4");
    examplesLabel.textContent = "Ví dụ";
    const tableWrap = document.createElement("div");
    tableWrap.className = "grammar-examples-wrap";
    const table = document.createElement("table");
    table.className = "grammar-examples";
    table.setAttribute("role","table");
    const head = document.createElement("thead");head.setAttribute("role","rowgroup");
    const headerRow = document.createElement("tr");headerRow.setAttribute("role","row");
    ["Chữ Hán", "Pinyin", "Nghĩa tiếng Việt"].forEach(label => {
      const th = document.createElement("th");
      th.textContent = label;th.setAttribute("scope","col");th.setAttribute("role","columnheader");
      headerRow.appendChild(th);
    });
    head.appendChild(headerRow);
    const body = document.createElement("tbody");body.setAttribute("role","rowgroup");
    (point.examples || []).forEach(example => {
      const row = document.createElement("tr");row.setAttribute("role","row");
      [example.zh, example.py, example.vi].forEach(value => {
        const cell = document.createElement("td");
        cell.textContent = value || "";cell.setAttribute("role","cell");
        row.appendChild(cell);
      });
      body.appendChild(row);
    });
    table.append(head, body);
    tableWrap.appendChild(table);

    card.append(pointTitle, structureLabel, structure, explanationLabel, explanation, examplesLabel, tableWrap);
    content.appendChild(card);
  });
}

function renderLessonReading(level, lessonNumber) {
  stopHsk4PracticeAudio();
  const content = $("lesson-reading-content");
  content.replaceChildren();
  $("reading-pinyin-toggle").checked = state.readingPinyinVisible;

  const isSplit = isHsk4SplitLesson(level, lessonNumber);
  let activePart = 3;
  if (isSplit) {
    activePart = [1, 2, 3].includes(state.hsk4Parts.readingPart) ? state.hsk4Parts.readingPart : 1;
    const partBar = document.createElement("div");
    partBar.className = "hsk4-part-bar";
    partBar.setAttribute("role", "tablist");
    partBar.setAttribute("aria-label", "Chọn phần bài đọc");
    [1, 2, 3].forEach(part => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hsk4-part-btn" + (activePart === part ? " active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(activePart === part));
      btn.textContent = `Phần ${part}`;
      btn.onclick = () => {
        state.hsk4Parts.readingPart = part;
        renderLessonReading(level, lessonNumber);
      };
      partBar.appendChild(btn);
    });
    content.appendChild(partBar);
  }

  let readingData = null;
  let texts = null;

  if (isSplit && (activePart === 1 || activePart === 2)) {
    const extra = getHsk4ExtraData(lessonNumber);
    texts = extra?.baidoc ? extra.baidoc[`phan${activePart}`] : null;
  } else {
    readingData = level === 1
      ? (typeof HSK1_READINGS !== "undefined" ? HSK1_READINGS[String(lessonNumber)] : null)
      : level === 2
        ? (typeof HSK2_READINGS !== "undefined" ? HSK2_READINGS[String(lessonNumber)] : null)
        : level === 3
          ? (typeof HSK3_READINGS !== "undefined" ? HSK3_READINGS[String(lessonNumber)] : null)
          : level === 4
            ? (typeof HSK4A_READINGS !== "undefined" ? HSK4A_READINGS[String(lessonNumber)] : null)
              || (typeof HSK4B_READINGS !== "undefined" ? HSK4B_READINGS[String(lessonNumber)] : null)
            : null;
    texts = readingData?.texts;
  }

  const expanded = level === 4 ? getHsk4ExpandedPractice(lessonNumber, activePart) : null;
  if (expanded) {
    texts = [...(texts || []), ...expanded.dochieu.passages.map((p, index) => ({
      id: `quiz-${index + 1}`,
      title: `Đọc hiểu ${index + 1} · ${p.title}`,
      type: "narrative",
      zhBlock: p.doan,
      pyBlock: p.pinyin || "",
      lines: [{ zh: p.doan, py: p.pinyin || "" }],
      inlineQuiz: p.cauhoi
    }))];
  }

  if (!Array.isArray(texts) || texts.length === 0) {
    const empty = document.createElement("div");
    empty.className = "lesson-coming";
    empty.textContent = isSplit && activePart !== 3
      ? "Sắp ra mắt"
      : (readingData?.note || "Bài đọc cho bài này sắp ra mắt");
    content.appendChild(empty);
    return;
  }

  texts.forEach(text => {
    const card = document.createElement("article");
    card.className = "reading-card";

    const header = document.createElement("div");
    header.className = "reading-card-header";
    const title = document.createElement("h3");
    title.className = "reading-card-title";
    title.textContent = text.title || `课文 ${text.id}`;

    const listen = document.createElement("button");
    listen.type = "button";
    listen.className = "reading-listen-btn";
    listen.textContent = "Nghe cả bài";
    listen.onclick = () => {
      if (!("speechSynthesis" in window)) return;
      speechSynthesis.cancel();
      (text.lines || []).forEach(line => speak(line.zh, true));
    };
    header.append(title, listen);
    if (level === 4 && (expanded || text.inlineQuiz)) {
      listen.remove();
      header.appendChild(createHsk4AudioControls(text.zhBlock, "Nghe cả bài"));
    }

    const chineseBlock = document.createElement("section");
    chineseBlock.className = "reading-block reading-chinese-block";
    const chineseLabel = document.createElement("h4");
    chineseLabel.textContent = "Chữ Hán";
    const chineseText = document.createElement("div");
    chineseText.className = "reading-chinese-text";
    String(text.zhBlock || "").split(/\r?\n/).forEach(rawLine => {
      const lineEl = document.createElement("div");
      const speakerLine = text.type === "dialogue"
        ? (text.lines || []).find(line =>
          line.speaker && (rawLine.startsWith(`${line.speaker}：`) || rawLine.startsWith(`${line.speaker}:`))
        )
        : null;

      if (speakerLine) {
        const speaker = document.createElement("strong");
        speaker.className = "reading-speaker";
        speaker.textContent = speakerLine.speaker;
        const rest = rawLine.slice(speakerLine.speaker.length);
        lineEl.append(speaker, document.createTextNode(rest));
      } else {
        lineEl.textContent = rawLine;
      }
      chineseText.appendChild(lineEl);
    });
    chineseBlock.append(chineseLabel, chineseText);

    const pinyinBlock = document.createElement("section");
    pinyinBlock.className = "reading-block reading-pinyin-block";
    pinyinBlock.hidden = !state.readingPinyinVisible;
    const pinyinLabel = document.createElement("h4");
    pinyinLabel.textContent = "Pinyin";
    const pinyinText = document.createElement("div");
    pinyinText.className = "reading-pinyin-text";
    pinyinText.textContent = text.pyBlock || "";
    pinyinBlock.append(pinyinLabel, pinyinText);

    card.append(header, chineseBlock, pinyinBlock);
    if (text.inlineQuiz) {
      renderPracticeQuiz(text.inlineQuiz, `${level}-${lessonNumber}-p${activePart}-baidoc-${text.id}`, card, lessonNumber, text.zhBlock || "");
    }
    content.appendChild(card);
  });
}

function createPracticeToggle(id, labelText, checked, onChange) {
  const label = document.createElement("label");
  label.className = "reading-pinyin-toggle";
  label.htmlFor = id;

  const input = document.createElement("input");
  input.id = id;
  input.type = "checkbox";
  input.checked = checked;
  input.onchange = () => onChange(input.checked);

  const text = document.createElement("span");
  text.textContent = labelText;
  label.append(input, text);
  return label;
}

function renderPracticeQuiz(questions, quizKey, container, lessonNumber, passageText = "") {
  if (!Array.isArray(questions) || questions.length === 0) {
    throw new Error(`Không có câu hỏi luyện tập HSK 3 bài ${lessonNumber} (${quizKey}).`);
  }

  const answers = state.practice.answers[quizKey] || (state.practice.answers[quizKey] = Array(questions.length).fill(null));
  if (answers.length !== questions.length) {
    state.practice.answers[quizKey] = Array(questions.length).fill(null);
  }
  const currentAnswers = state.practice.answers[quizKey];

  const summary = document.createElement("p");
  summary.className = "sub";
  const updateSummary = () => {
    const answered = currentAnswers.filter(Number.isInteger).length;
    const correct = currentAnswers.reduce((total, answer, index) =>
      total + (answer === questions[index].dung ? 1 : 0), 0);
    summary.textContent = `Đã trả lời ${answered}/${questions.length} · Đúng ${correct}/${questions.length}`;
  };
  updateSummary();
  container.appendChild(summary);

  questions.forEach((question, questionIndex) => {
    if (!Array.isArray(question.dapan) || question.dapan.length !== 4
      || !Number.isInteger(question.dung) || question.dung < 0 || question.dung >= question.dapan.length) {
      throw new Error(`Câu hỏi HSK 3 bài ${lessonNumber} (${quizKey}) số ${questionIndex + 1} không hợp lệ.`);
    }

    const card = document.createElement("article");
    card.className = "grammar-point-card";

    const title = document.createElement("h3");
    title.textContent = `Câu ${questionIndex + 1}`;

    const prompt = document.createElement("p");
    prompt.className = "grammar-explanation";
    prompt.textContent = question.cauhoi;

    const choices = document.createElement("div");
    choices.setAttribute("role", "radiogroup");
    choices.setAttribute("aria-label", `Đáp án câu ${questionIndex + 1}`);

    const feedback = document.createElement("p");
    feedback.className = "grammar-explanation";

    const updateFeedback = () => {
      const selected = currentAnswers[questionIndex];
      feedback.replaceChildren();
      feedback.hidden = !Number.isInteger(selected);
      if (!Number.isInteger(selected)) return;

      const status = document.createElement("strong");
      status.textContent = selected === question.dung ? "Chính xác. " : "Chưa chính xác. ";
      const explanation = `Đáp án đúng: ${question.dapan[question.dung]}. ${question.giaithich}`;
      feedback.append(status, document.createTextNode(explanation));
    };

    question.dapan.forEach((option, optionIndex) => {
      const optionRow = document.createElement("div");
      optionRow.className = "reading-block";

      const label = document.createElement("label");
      label.className = "reading-pinyin-toggle";

      const input = document.createElement("input");
      input.type = "radio";
      input.name = `practice-${lessonNumber}-${quizKey}-${questionIndex}`;
      input.value = String(optionIndex);
      input.checked = currentAnswers[questionIndex] === optionIndex;
      input.onchange = () => {
        if (!Number.isInteger(currentAnswers[questionIndex])) {
          const listening = quizKey.includes("-nghe");
          const reading = quizKey.includes("-dochieu") || quizKey.includes("-baidoc");
          window.HSKStudy?.record({kind:listening ? "Nghe hiểu" : reading ? "Đọc hiểu" : "Ngữ pháp",
            level:Number(quizKey.split("-")[0]), prompt:question.cauhoi,
            expected:question.dapan[question.dung], actual:option, options:question.dapan,
            answerType:"choice", correct:optionIndex===question.dung,
            context:passageText, explanation:question.giaithich});
        }
        currentAnswers[questionIndex] = optionIndex;
        updateSummary();
        updateFeedback();
      };

      const optionText = document.createElement("span");
      optionText.textContent = option;
      label.append(input, optionText);
      optionRow.appendChild(label);
      choices.appendChild(optionRow);
    });

    card.append(title, prompt);
    if (typeof question.cue === "string" && question.cue.trim()) {
      const cue = document.createElement("p");
      cue.className = "sub";
      cue.textContent = "Yêu cầu: " + question.cue;
      card.appendChild(cue);
    }
    card.append(choices, feedback);
    container.appendChild(card);
    updateFeedback();
  });
}

function renderPracticeListening(lesson, lessonNumber, container, level = 3) {
  const toolbar = document.createElement("div");
  toolbar.className = "reading-toolbar";
  toolbar.append(
    createPracticeToggle(
      "practice-listen-pinyin-toggle",
      "Hiện Pinyin",
      state.practice.showListenPinyin,
      visible => {
        state.practice.showListenPinyin = visible;
        renderLessonPractice(level, lessonNumber);
      }
    ),
    createPracticeToggle(
      "practice-listen-meaning-toggle",
      "Hiện nghĩa",
      state.practice.showListenMeaning,
      visible => {
        state.practice.showListenMeaning = visible;
        renderLessonPractice(level, lessonNumber);
      }
    )
  );
  container.appendChild(toolbar);

  if (Array.isArray(lesson.nghe)) {
    lesson.nghe.forEach((sentence, index) => {
      const card = document.createElement("article");
      card.className = "reading-card";

      const header = document.createElement("div");
      header.className = "reading-card-header";
      const title = document.createElement("h3");
      title.className = "reading-card-title";
      title.textContent = `Câu ${index + 1}`;

      const listen = document.createElement("button");
      listen.type = "button";
      listen.className = "reading-listen-btn";
      listen.textContent = "Nghe";
      listen.onclick = () => speak(sentence.text);
      header.append(title, listen);

      const chineseBlock = document.createElement("section");
      chineseBlock.className = "reading-block";
      const chineseLabel = document.createElement("h4");
      chineseLabel.textContent = "Chữ Hán";
      const chineseText = document.createElement("div");
      chineseText.className = "reading-chinese-text";
      chineseText.textContent = sentence.text;
      chineseBlock.append(chineseLabel, chineseText);

      const pinyinBlock = document.createElement("section");
      pinyinBlock.className = "reading-block reading-pinyin-block";
      pinyinBlock.hidden = !state.practice.showListenPinyin;
      const pinyinLabel = document.createElement("h4");
      pinyinLabel.textContent = "Pinyin";
      const pinyinText = document.createElement("div");
      pinyinText.className = "reading-pinyin-text";
      pinyinText.textContent = sentence.pinyin;
      pinyinBlock.append(pinyinLabel, pinyinText);

      const meaningBlock = document.createElement("section");
      meaningBlock.className = "reading-block";
      meaningBlock.hidden = !state.practice.showListenMeaning;
      const meaningLabel = document.createElement("h4");
      meaningLabel.textContent = "Nghĩa";
      const meaningText = document.createElement("div");
      meaningText.className = "reading-pinyin-text";
      meaningText.textContent = sentence.nghia;
      meaningBlock.append(meaningLabel, meaningText);

      card.append(header, chineseBlock, pinyinBlock, meaningBlock);
      container.appendChild(card);
    });
    return;
  }

  const passage = lesson.nghe;
  if (!passage || typeof passage.doan !== "string" || !Array.isArray(passage.cauhoi)) {
    throw new Error(`Dữ liệu nghe HSK 3 bài ${lessonNumber} không hợp lệ.`);
  }

  const card = document.createElement("article");
  card.className = "reading-card";

  const header = document.createElement("div");
  header.className = "reading-card-header";
  const title = document.createElement("h3");
  title.className = "reading-card-title";
  title.textContent = "Bài nghe";

  const listen = document.createElement("button");
  listen.type = "button";
  listen.className = "reading-listen-btn";
  listen.textContent = "Nghe cả bài";
  listen.onclick = () => speak(passage.doan);
  header.append(title, listen);

  const chineseBlock = document.createElement("section");
  chineseBlock.className = "reading-block";
  const chineseLabel = document.createElement("h4");
  chineseLabel.textContent = "Chữ Hán";
  const chineseText = document.createElement("div");
  chineseText.className = "reading-chinese-text";
  chineseText.textContent = passage.doan;
  chineseBlock.append(chineseLabel, chineseText);

  const pinyinBlock = document.createElement("section");
  pinyinBlock.className = "reading-block reading-pinyin-block";
  pinyinBlock.hidden = !state.practice.showListenPinyin;
  const pinyinLabel = document.createElement("h4");
  pinyinLabel.textContent = "Pinyin";
  const pinyinText = document.createElement("div");
  pinyinText.className = "reading-pinyin-text";
  pinyinText.textContent = passage.pinyin;
  pinyinBlock.append(pinyinLabel, pinyinText);

  const meaningBlock = document.createElement("section");
  meaningBlock.className = "reading-block";
  meaningBlock.hidden = !state.practice.showListenMeaning;
  const meaningLabel = document.createElement("h4");
  meaningLabel.textContent = "Nghĩa";
  const meaningText = document.createElement("div");
  meaningText.className = "reading-pinyin-text";
  meaningText.textContent = passage.nghia;
  meaningBlock.append(meaningLabel, meaningText);

  card.append(header, chineseBlock, pinyinBlock, meaningBlock);
  container.appendChild(card);
  renderPracticeQuiz(passage.cauhoi, `${level}-${lessonNumber}-nghe`, container, lessonNumber, passage.doan);
}

function renderPracticeReading(lesson, lessonNumber, container, level = 3) {
  const toolbar = document.createElement("div");
  toolbar.className = "reading-toolbar";
  toolbar.appendChild(createPracticeToggle(
    "practice-reading-pinyin-toggle",
    "Hiện Pinyin",
    state.practice.showReadingPinyin,
    visible => {
      state.practice.showReadingPinyin = visible;
      renderLessonPractice(level, lessonNumber);
    }
  ));
  container.appendChild(toolbar);

  const passage = document.createElement("article");
  passage.className = "reading-card";

  const title = document.createElement("h3");
  title.className = "reading-card-title";
  title.textContent = "Đoạn văn";

  const chineseBlock = document.createElement("section");
  chineseBlock.className = "reading-block";
  const chineseLabel = document.createElement("h4");
  chineseLabel.textContent = "Chữ Hán";
  const chineseText = document.createElement("div");
  chineseText.className = "reading-chinese-text";
  chineseText.textContent = lesson.dochieu.doan;
  chineseBlock.append(chineseLabel, chineseText);

  const pinyinBlock = document.createElement("section");
  pinyinBlock.className = "reading-block reading-pinyin-block";
  pinyinBlock.hidden = !state.practice.showReadingPinyin;
  const pinyinLabel = document.createElement("h4");
  pinyinLabel.textContent = "Pinyin";
  const pinyinText = document.createElement("div");
  pinyinText.className = "reading-pinyin-text";
  pinyinText.textContent = lesson.dochieu.pinyin;
  pinyinBlock.append(pinyinLabel, pinyinText);

  passage.append(title, chineseBlock, pinyinBlock);
  container.appendChild(passage);
  renderPracticeQuiz(lesson.dochieu.cauhoi, `${level}-${lessonNumber}-dochieu`, container, lessonNumber, lesson.dochieu.doan);
}

function getHsk3PracticeLessons() {
  return [
    ...(typeof LUYENTAP_HSK3 !== "undefined" ? LUYENTAP_HSK3 : []),
    ...(typeof LUYENTAP_HSK3_BAI4_6 !== "undefined" ? LUYENTAP_HSK3_BAI4_6 : []),
    ...(typeof LUYENTAP_HSK3_BAI7_9 !== "undefined" ? LUYENTAP_HSK3_BAI7_9 : []),
    ...(typeof LUYENTAP_HSK3_BAI10_12 !== "undefined" ? LUYENTAP_HSK3_BAI10_12 : []),
    ...(typeof LUYENTAP_HSK3_BAI13_15 !== "undefined" ? LUYENTAP_HSK3_BAI13_15 : []),
    ...(typeof LUYENTAP_HSK3_BAI16_18 !== "undefined" ? LUYENTAP_HSK3_BAI16_18 : [])
  ].sort((a, b) => Number(a.bai) - Number(b.bai));
}

function getHsk4PracticeLessons() {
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

// Chỉ mở rộng các phần có dữ liệu bổ sung; giữ nguyên các bài và câu cũ.
function getHsk4ExpandedPractice(lessonNumber, part) {
  const supplement = window.HSK4_PRACTICE_SUPPLEMENTS?.[lessonNumber]?.[part];
  if (!supplement) return null;
  const original = part < 3
    ? getHsk4ExtraData(lessonNumber)?.luyentap?.[`phan${part}`]
    : getHsk4PracticeLessons().find(item => Number(item.bai) === lessonNumber);
  const collect = (skill, title) => {
    const data = original?.[skill];
    const previous = data?.passages || (data?.cauhoi?.length ? [{ ...data, title }] : []);
    return { passages: [...previous, ...supplement[skill]] };
  };
  return {
    sach: lessonNumber <= 10 ? "HSK4A" : "HSK4B",
    bai: lessonNumber,
    tieude: `${HSK4_LESSONS[lessonNumber]?.vi || original?.tieude || "Luyện tập"} · Phần ${part}`,
    nghe: collect("nghe", "Bài nghe có sẵn"),
    nguphap: [...(original?.nguphap || []).map((q, index) => ({ ...q, ...supplement.grammarFixes?.[index] })), ...supplement.nguphap],
    dochieu: collect("dochieu", "Bài đọc có sẵn")
  };
}

// Điều khiển âm thanh chỉ dành cho các bài HSK4 được bổ sung.
let hsk4PracticeAudio = null;
function stopHsk4PracticeAudio() {
  if (!hsk4PracticeAudio) return;
  const active = hsk4PracticeAudio;
  hsk4PracticeAudio = null;
  if ("speechSynthesis" in window) {
    speechSynthesis.cancel();
    if (speechSynthesis.paused) speechSynthesis.resume();
  }
  active.reset();
}

function createHsk4AudioControls(text, playLabel) {
  const controls = document.createElement("div");
  controls.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;align-items:center";
  const make = label => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "reading-listen-btn";
    button.textContent = label;
    controls.appendChild(button);
    return button;
  };
  const play = make(playLabel);
  const pause = make("Tạm dừng");
  const stop = make("Dừng");
  const status = document.createElement("span");
  status.className = "sub";
  status.setAttribute("role", "status");
  controls.appendChild(status);
  function reset(message = "") {
    pause.disabled = stop.disabled = true;
    pause.textContent = "Tạm dừng";
    status.textContent = message;
  }
  reset();
  play.onclick = () => {
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
      reset("Thiết bị chưa hỗ trợ giọng đọc.");
      return;
    }
    stopHsk4PracticeAudio();
    speechSynthesis.cancel();
    if (speechSynthesis.paused) speechSynthesis.resume();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "zh-CN";
    const voice = speechSynthesis.getVoices().find(v => /^zh[-_]CN/i.test(v.lang));
    if (voice) utterance.voice = voice;
    const active = { reset, utterance };
    hsk4PracticeAudio = active;
    pause.disabled = stop.disabled = false;
    status.textContent = "Đang phát";
    const finish = message => {
      if (hsk4PracticeAudio !== active) return;
      hsk4PracticeAudio = null;
      reset(message);
    };
    utterance.onend = () => finish();
    utterance.onerror = () => finish("Không phát được. Kiểm tra giọng đọc tiếng Trung.");
    try { speechSynthesis.speak(utterance); }
    catch (_) { finish("Không phát được âm thanh."); }
  };
  pause.onclick = () => {
    if (hsk4PracticeAudio?.reset !== reset) return;
    if (speechSynthesis.paused) {
      speechSynthesis.resume();
      pause.textContent = "Tạm dừng";
      status.textContent = "Đang phát";
    } else {
      speechSynthesis.pause();
      pause.textContent = "Tiếp tục";
      status.textContent = "Đã tạm dừng";
    }
  };
  stop.onclick = () => {
    if (hsk4PracticeAudio?.reset === reset) stopHsk4PracticeAudio();
  };
  return controls;
}

// Mỗi đoạn có một nhóm câu hỏi riêng. Lời thoại chỉ hiện khi người học mở.
function renderPassageQuizzes(passages, listening, quizKey, panel, lessonNumber) {
  passages.forEach((passage, index) => {
    const card = document.createElement("article");
    card.className = "reading-card";
    const header = document.createElement("div");
    header.className = "reading-card-header";
    const title = document.createElement("h3");
    title.className = "reading-card-title";
    title.textContent = `Đoạn ${index + 1}/${passages.length} · ${passage.title}`;
    header.append(title, createHsk4AudioControls(passage.doan, "Nghe cả đoạn"));
    card.appendChild(header);

    const addText = (label, value, hidden, chinese = false) => {
      const block = document.createElement(hidden ? "details" : "section");
      block.className = "reading-block";
      const heading = document.createElement(hidden ? "summary" : "h4");
      heading.textContent = label;
      const body = document.createElement("div");
      body.className = chinese ? "reading-chinese-text" : "reading-pinyin-text";
      body.textContent = value;
      block.append(heading, body);
      card.appendChild(block);
    };
    addText("Chữ Hán", passage.doan, listening, true);
    addText("Pinyin", passage.pinyin, true);
    if (passage.nghia) addText("Nghĩa tiếng Việt", passage.nghia, true);
    renderPracticeQuiz(passage.cauhoi, `${quizKey}-${index + 1}`, card, lessonNumber, passage.doan);
    panel.appendChild(card);
  });
}

function renderLessonPractice(level, lessonNumber) {
  stopHsk4PracticeAudio();
  const content = $("lesson-practice-content");
  content.replaceChildren();

  const isSplit = isHsk4SplitLesson(level, lessonNumber);
  let activePart = 3;
  if (isSplit) {
    activePart = [1, 2, 3].includes(state.hsk4Parts.practicePart) ? state.hsk4Parts.practicePart : 1;
    const partBar = document.createElement("div");
    partBar.className = "hsk4-part-bar";
    partBar.setAttribute("role", "tablist");
    partBar.setAttribute("aria-label", "Chọn phần luyện tập");
    [1, 2, 3].forEach(part => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hsk4-part-btn" + (activePart === part ? " active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(activePart === part));
      btn.textContent = `Phần ${part}`;
      btn.onclick = () => {
        state.hsk4Parts.practicePart = part;
        renderLessonPractice(level, lessonNumber);
      };
      partBar.appendChild(btn);
    });
    content.appendChild(partBar);
  }

  let lesson = null;
  if (isSplit && (activePart === 1 || activePart === 2)) {
    const extra = getHsk4ExtraData(lessonNumber);
    lesson = extra?.luyentap ? extra.luyentap[`phan${activePart}`] : null;
  } else {
    lesson = level === 3
      ? getHsk3PracticeLessons().find(item => Number(item.bai) === lessonNumber)
      : level === 4
        ? getHsk4PracticeLessons().find(item => Number(item.bai) === lessonNumber)
        : null;
  }

  const expanded = level === 4 ? getHsk4ExpandedPractice(lessonNumber, activePart) : null;
  if (expanded) lesson = expanded;

  if (!isSplit && !lesson) {
    const empty = document.createElement("div");
    empty.className = "lesson-coming";
    empty.textContent = "Bài luyện tập cho bài này sắp ra mắt";
    content.appendChild(empty);
    return;
  }

  if (lesson && !expanded && (!isSplit || activePart === 3)) {
    const listeningValid = Array.isArray(lesson.nghe)
      ? lesson.nghe.length === 15
      : lesson.nghe
        && typeof lesson.nghe.doan === "string"
        && typeof lesson.nghe.pinyin === "string"
        && typeof lesson.nghe.nghia === "string"
        && Array.isArray(lesson.nghe.cauhoi)
        && lesson.nghe.cauhoi.length > 0;
    const grammarValid = Array.isArray(lesson.nguphap) && lesson.nguphap.length === 10;
    const readingValid = Array.isArray(lesson.dochieu?.cauhoi) && lesson.dochieu.cauhoi.length === 7;
    if (!listeningValid || !grammarValid || !readingValid) {
      throw new Error(`Dữ liệu luyện tập HSK ${level} bài ${lessonNumber} chưa đủ số câu.`);
    }
  }

  const title = document.createElement("h2");
  title.className = "grammar-lesson-title";
  title.textContent = lesson
    ? `Bài ${lesson.bai} · ${lesson.tieude}`
    : `Bài ${lessonNumber} · Phần ${activePart} (${activePart === 1 ? "Nửa từ đầu" : "Nửa từ sau"})`;
  content.appendChild(title);

  const lessonKey = isSplit ? `${level}-${lessonNumber}-p${activePart}` : `${level}-${lessonNumber}`;
  if (state.practice.lessonKey !== lessonKey) {
    state.practice.lessonKey = lessonKey;
    state.practice.tab = "nghe";
    state.practice.showListenPinyin = true;
    state.practice.showListenMeaning = true;
    state.practice.showReadingPinyin = true;
  }

  const tabs = [
    { id: "nghe", label: "Nghe" },
    { id: "nguphap", label: "Ngữ pháp" },
    { id: "dochieu", label: "Đọc hiểu" }
  ];
  const tablist = document.createElement("div");
  tablist.className = "lesson-tabs";
  tablist.style.gridTemplateColumns = "repeat(3, minmax(0, 1fr))";
  tablist.setAttribute("role", "tablist");
  tablist.setAttribute("aria-label", "Các phần luyện tập");

  tabs.forEach(tab => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "lesson-tab" + (state.practice.tab === tab.id ? " active" : "");
    button.id = `practice-tab-${tab.id}`;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", String(state.practice.tab === tab.id));
    button.setAttribute("aria-controls", "practice-tab-panel");
    button.textContent = tab.label;
    button.onclick = () => {
      state.practice.tab = tab.id;
      renderLessonPractice(level, lessonNumber);
    };
    tablist.appendChild(button);
  });
  content.appendChild(tablist);

  const panel = document.createElement("div");
  panel.id = "practice-tab-panel";
  panel.setAttribute("role", "tabpanel");
  panel.setAttribute("aria-labelledby", `practice-tab-${state.practice.tab}`);
  content.appendChild(panel);

  const skill = state.practice.tab;
  const passages = lesson?.[skill]?.passages;
  if (passages?.length) {
    renderPassageQuizzes(passages, skill === "nghe", `${lessonKey}-${skill}`, panel, lessonNumber);
    return;
  }

  if (state.practice.tab === "nghe") {
    if (!lesson || !lesson.nghe || (Array.isArray(lesson.nghe) ? !lesson.nghe.length : !lesson.nghe.cauhoi?.length)) {
      const empty = document.createElement("div");
      empty.className = "lesson-coming";
      empty.textContent = "Sắp ra mắt";
      panel.appendChild(empty);
      return;
    }
    renderPracticeListening(lesson, lessonNumber, panel, level);
  } else if (state.practice.tab === "nguphap") {
    if (!lesson || !Array.isArray(lesson.nguphap) || !lesson.nguphap.length) {
      const empty = document.createElement("div");
      empty.className = "lesson-coming";
      empty.textContent = "Sắp ra mắt";
      panel.appendChild(empty);
      return;
    }
    const quizPrefix = isSplit && (expanded || activePart !== 3) ? `${level}-${lessonNumber}-p${activePart}-nguphap` : `${level}-${lessonNumber}-nguphap`;
    renderPracticeQuiz(lesson.nguphap, quizPrefix, panel, lessonNumber);
  } else {
    if (!lesson || !lesson.dochieu || !Array.isArray(lesson.dochieu.cauhoi) || !lesson.dochieu.cauhoi.length) {
      const empty = document.createElement("div");
      empty.className = "lesson-coming";
      empty.textContent = "Sắp ra mắt";
      panel.appendChild(empty);
      return;
    }
    renderPracticeReading(lesson, lessonNumber, panel, level);
  }
}

function setLessonTab(tab) {
  stopHsk4PracticeAudio();
  state.activeLessonTab = tab;
  document.querySelectorAll("#home-topic-detail > .lesson-tabs > .lesson-tab").forEach(button => {
    const selected = button.dataset.lessonTab === tab;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-selected", String(selected));
  });
  document.querySelectorAll(".lesson-panel").forEach(panel => {
    panel.hidden = panel.id !== `lesson-panel-${tab}`;
  });
  syncLessonVocabTheme();
  renderActiveLessonTab(tab);
}

function renderActiveLessonTab(tab) {
  const ctx=lessonRenderContext;
  if(!ctx||!lessonContentIds[tab])return;
  const id=++lessonLoadSerial;
  if(tab==="vocab") {
    renderTopicVocabTable(ctx.words,$(lessonContentIds.vocab),ctx.level,ctx.lessonNumber);
    lessonRenderedTabs.add(tab);
    return;
  }
  if(lessonRenderedTabs.has(tab))return;
  const target=$(lessonContentIds[tab]);
  const valid=()=>id===lessonLoadSerial&&ctx===lessonRenderContext&&state.activePage==="home"&&state.homeView==="topic"&&state.activeLessonTab===tab&&state.user?.uid===ctx.uid;
  const draw=()=>{
    if(!valid())return;
    try{
      ({grammar:renderLessonGrammar,reading:renderLessonReading,practice:renderLessonPractice})[tab](ctx.level,ctx.lessonNumber);
      lessonRenderedTabs.add(tab);
    }catch(err){failed(err);}
  };
  function failed(err){
    if(!valid())return;
    const box=document.createElement("div");box.className="content-status";
    const note=document.createElement("p");note.textContent="Không tải được nội dung bài. Kiểm tra kết nối rồi thử lại.";
    const retry=document.createElement("button");retry.type="button";retry.textContent="Thử lại";retry.onclick=()=>renderActiveLessonTab(tab);
    box.append(note,retry);target.replaceChildren(box);
    console.warn("Không tải/render được nội dung HSK",err);
  }
  const loader=window.HSKContent;
  if(!loader){failed(new Error("Thiếu content-loader.js"));return;}
  if(loader.ready(ctx.level,ctx.lessonNumber,tab)){draw();return;}
  const pending=document.createElement("p");pending.className="content-status";pending.setAttribute("role","status");pending.textContent="Đang tải nội dung bài…";
  target.replaceChildren(pending);
  loader.ensure(ctx.level,ctx.lessonNumber,tab).then(draw,failed);
}

// ---------- 2. Từ vựng: Flashcard + Tra cứu ----------
function refreshFlashWords() {
  const list = WORDS_BY_LEVEL[state.flashLevel] || [];
  state.flashWords =
    state.flashLesson === "all"
      ? [...list]
      : list.filter(w => lessonKey(w) === state.flashLesson);
  state.flashIndex = 0;
  state.flipped = false;
}

function renderFlashcard(flashState = state) {
  const isEntFlash = flashState === state.ent;
  const c = $(isEntFlash ? "ent-card" : "card");
  const progress = $(isEntFlash ? "ent-prog" : "prog");
  if (!c || !progress) return;
  c.replaceChildren();
  const list = flashState.flashWords;
  if (!list.length) {
    c.className = isEntFlash ? "card ink-flashcard" : "card";
    progress.textContent = "Thẻ 0/0 · Đã thuộc 0/0";
    return;
  }
  const w = list[flashState.flashIndex];
  c.className = `card${isEntFlash ? " ink-flashcard" : ""}${isKnown(w) ? " known" : ""}`;

  const first = document.createElement("div");
  first.className = flashState.flipped ? "pin" : "han";
  first.textContent = flashState.flipped ? w.p : w.h;

  const second = document.createElement("div");
  second.className = flashState.flipped ? "nghia" : "hint";
  second.textContent = flashState.flipped ? w.m : "Bấm để xem nghĩa";

  c.append(first, second);
  if (flashState.flipped && w.t) {
    const type = document.createElement("div");
    type.className = "flash-type";
    type.textContent = w.t;
    if (w.nguon) {
      const source = document.createElement("span");
      source.className = "flash-source";
      source.textContent = ` · ${w.nguon}`;
      type.appendChild(source);
    }
    c.appendChild(type);
  }

  const knownCount = list.filter(isKnown).length;
  progress.textContent = `Thẻ ${flashState.flashIndex + 1}/${list.length} · Đã thuộc ${knownCount}/${list.length}`;
}

function goFlash(step, flashState = state) {
  if (!flashState.flashWords.length) return;
  flashState.flashIndex = (flashState.flashIndex + step + flashState.flashWords.length) % flashState.flashWords.length;
  flashState.flipped = false;
  renderFlashcard(flashState);
}

function shuffleFlash(flashState = state) {
  const arr = flashState.flashWords;
  for (let j = arr.length - 1; j > 0; j--) {
    const k = Math.floor(Math.random() * (j + 1));
    [arr[j], arr[k]] = [arr[k], arr[j]];
  }
  flashState.flashIndex = 0;
  flashState.flipped = false;
  renderFlashcard(flashState);
}

function markFlashKnown(flashState = state) {
  if (!flashState.flashWords.length) return;
  const w = flashState.flashWords[flashState.flashIndex];
  if (!setWordKnown(w, true)) return;
  goFlash(1, flashState);
  if (flashState === state && state.activePage === "vocab") renderVocabList();
}

function resetFlashProgress(flashState = state) {
  if (!progressCanChange()) return;
  const changed = flashState.flashWords.filter(isKnown);
  if (!changed.length) return;
  if (!window.confirm("Bỏ đánh dấu đã thuộc cho " + changed.length + " mục từ trong bộ thẻ này?")) return;
  void saveProgressToFirestore(Object.assign({}, ...changed.map(w => wordProgressPatch(w, false))));
  window.HSKStudy?.seedKnown(changed.map(w => w.progressId).filter(Boolean));
  renderFlashcard(flashState);
  if (flashState === state && state.activePage === "vocab") renderVocabList();
}

const VOCAB_PAGE_SIZE=48;
const vocabSearchCache=new WeakMap();
let vocabPage=0,vocabFilterSignature="",vocabSearchTimer=null,vocabFiltered=[];
function getVocabMatches(basePool,qRaw,lessonVal) {
  const qNorm=normalizeText(qRaw);
  return basePool.filter(w=>{
    if(lessonVal!=="all"&&lessonKey(w)!==lessonVal)return false;
    if(!qRaw)return true;
    if(w.h.includes(qRaw))return true;
    let entry=vocabSearchCache.get(w);
    if(!entry){entry=[normalizeText(w.p),normalizeText(w.m)];vocabSearchCache.set(w,entry);}
    return entry.some(value=>value.includes(qNorm));
  });
}
function scheduleVocabSearch() {
  clearTimeout(vocabSearchTimer);
  vocabSearchTimer=setTimeout(()=>{if(state.activePage==="vocab")renderVocabList();},150);
}
function changeVocabPage(page) {
  vocabPage=Math.max(0,Number(page)||0);
  renderVocabList();
  $("vocab-count").scrollIntoView?.({block:"start",behavior:"auto"});
}
function renderVocabList() {
  clearTimeout(vocabSearchTimer);
  const qRaw = $("vocab-search").value.trim();
  const levelVal = $("vocab-level").value;
  const lessonVal = $("vocab-lesson").value;

  const basePool =
    levelVal === "all" ? ALL_WORDS : WORDS_BY_LEVEL[Number(levelVal)] || [];

  const signature=JSON.stringify([qRaw,levelVal,lessonVal]);
  if(signature!==vocabFilterSignature){
    vocabFilterSignature=signature;vocabPage=0;vocabFiltered=getVocabMatches(basePool,qRaw,lessonVal);
  }
  const filtered=vocabFiltered;
  const pages=Math.max(1,Math.ceil(filtered.length/VOCAB_PAGE_SIZE));
  vocabPage=Math.min(vocabPage,pages-1);
  const offset=vocabPage*VOCAB_PAGE_SIZE;
  const visible=filtered.slice(offset,offset+VOCAB_PAGE_SIZE);
  $("vocab-count").textContent=filtered.length
    ? `Hiển thị ${offset+1}–${offset+visible.length} / ${filtered.length} kết quả · ${basePool.length} từ trong cấp đã chọn`
    : "Không tìm thấy từ phù hợp.";
  const pagination=$("vocab-pagination"), pageSelect=$("vocab-page-select");
  pagination.hidden=pages<2;
  if(pageSelect.options.length!==pages){
    pageSelect.replaceChildren();
    for(let i=0;i<pages;i++){
      const opt=document.createElement("option");opt.value=String(i);opt.textContent=`${i+1}/${pages}`;pageSelect.appendChild(opt);
    }
  }
  pageSelect.value=String(vocabPage);
  $("vocab-page-prev").disabled=vocabPage===0;
  $("vocab-page-next").disabled=vocabPage===pages-1;

  const container = $("vocab-list");
  container.replaceChildren();
  const frag = document.createDocumentFragment();

  visible.forEach(w => {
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
    bLevel.textContent = w.level === 4
      ? `HSK 4 · Quyển ${HSK4_LESSONS[w.bai]?.book} · Bài ${String(w.bai).padStart(2, "0")}`
      : w.level === 3
      ? `${levelDisplayName(w.level)} · Bài ${w.bai}`
      : `HSK ${w.level} · ${w.bai}`;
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

let modalReturnFocus=null;
function openVocabModal(w) {
  modalReturnFocus=document.activeElement;
  state.modalWord = w;
  $("modal-han").textContent = w.h;
  $("modal-pin").textContent = w.p;
  $("modal-mean").textContent = w.m;

  const meta = $("modal-meta");
  meta.replaceChildren();
  const b1 = document.createElement("span");
  b1.className = "badge";
  b1.textContent = levelDisplayName(w.level);
  const b2 = document.createElement("span");
  b2.className = "badge";
  b2.textContent = w.level === 4
    ? `Quyển ${HSK4_LESSONS[w.bai]?.book} · Bài ${String(w.bai).padStart(2, "0")}`
    : w.level === 3 ? `Bài ${w.bai}` : w.bai;
  meta.append(b1, b2);
  if (w.topicName) {
    const b3 = document.createElement("span");
    b3.className = "badge";
    b3.textContent = w.level === 3
      ? `Bài học: ${w.topicName}`
      : w.level === 4
        ? `Tên bài: ${w.topicName}`
        : `Chuyên đề ${w.topicId}: ${w.topicName}`;
    meta.appendChild(b3);
  }

  updateModalKnowBtn();
  $("vocab-modal").hidden = false;
  document.body.classList.add("vocab-modal-open");
  $("modal-close").focus?.();
}

function updateModalKnowBtn() {
  if (!state.modalWord) return;
  const known = isKnown(state.modalWord);
  $("modal-know").textContent = known ? "Bỏ đánh dấu đã thuộc" : "Đã thuộc";
  $("modal-know").className = known ? "" : "main";
}

function closeVocabModal() {
  const modal=$("vocab-modal");
  const wasOpen=!modal.hidden;
  modal.hidden = true;
  document.body.classList.remove("vocab-modal-open");
  state.modalWord = null;
  if(wasOpen&&modalReturnFocus?.isConnected)modalReturnFocus.focus?.();
  modalReturnFocus=null;
}

// ---------- 3. Giải trí: Chọn chế độ và bài ----------
let entLoadSerial=0;
function cancelEntContentLoad() {
  entLoadSerial++;
  $("ent-start-btn").disabled=false;
  $("ent-content-status").hidden=true;
}
function showEntView(view) {
  cancelEntContentLoad();
  if (view !== "skills" && state.ent.view === "skills") window.HSKSkills?.stop();
  if (view !== "match") pauseEntMatch();
  window.setMeaningGameActive?.(view === "meaning" && state.activePage === "game");
  window.setSortGameActive?.(view === "sort" && state.activePage === "game");
  state.ent.view = view;
  $("ent-mode-view").hidden = view !== "mode";
  $("ent-setup-view").hidden = view !== "setup";
  $("ent-flash-view").hidden = view !== "flash";
  $("ent-match-view").hidden = !["match", "result"].includes(view);
  $("ent-meaning-view").hidden = view !== "meaning";
  $("ent-pinyin-view").hidden = view !== "pinyin";
  $("ent-sort-view").hidden = view !== "sort";
  $("ent-grammar-view").hidden = view !== "grammar";
  $("ent-sentence-view").hidden = view !== "sentence";
  $("ent-skills-view").hidden = view !== "skills";

  if (view === "setup") {
    $("ent-content-status").hidden=true;
    $("ent-setup-mode-label").textContent = {
      flash: "Flashcard",
      match: "Ghép cặp",
      meaning: "Chọn nghĩa",
      survival: "Sinh tồn 3 mạng",
      pinyin: "Gõ Pinyin",
      sort: "Xếp từ vào nhóm",
      sentence: "Dịch từng câu",
      translation: "Dịch Việt → Trung · bộ bổ sung",
      writing: "Luyện viết chữ Hán",
      listening: "Luyện nghe và chép chính tả",
      speaking: "Luyện phát âm"
    }[state.ent.mode] || "Giải trí";
    renderEntTopics();
  } else if (view === "flash") {
    $("ent-flash-title").textContent = $("ent-selected-summary").textContent;
    renderFlashcard(state.ent);
  } else if (view === "match") {
    $("ent-match-stage").hidden = false;
    $("ent-match-result").hidden = true;
    $("ent-match-title").textContent = $("ent-selected-summary").textContent;
    renderMatchRound();
    const match = state.ent.match;
    if (!match.completed && match.roundWords.length && match.matchedInRound.size === match.roundWords.length) {
      advanceCompletedMatchRound();
    } else {
      startEntMatchTimer();
    }
  } else if (view === "result") {
    $("ent-match-stage").hidden = true;
    $("ent-match-result").hidden = false;
    $("ent-match-title").textContent = $("ent-selected-summary").textContent;
    renderEntMatchResult();
  }
}

function prepareEntFlashWords() {
  const words = WORDS_BY_LEVEL[state.ent.level] || [];
  state.ent.flashWords = state.ent.topicId === "all"
    ? [...words]
    : words.filter(word => word.topicId === state.ent.topicId);
  state.ent.flashIndex = 0;
  state.ent.flipped = false;
}

function getSelectedEntWords() {
  const words = WORDS_BY_LEVEL[state.ent.level] || [];
  return state.ent.topicId === "all"
    ? [...words]
    : words.filter(word => word.topicId === state.ent.topicId);
}

function buildMatchRounds(words) {
  if (!words.length) return [];

  const frequency = new Map();
  words.forEach(word => frequency.set(word.h, (frequency.get(word.h) || 0) + 1));

  const total = words.length;
  const remainder = total % 6;
  const mergedRemainder = remainder > 0 && remainder < 3 && total > 6;
  const preferredRoundCount = mergedRemainder
    ? Math.floor(total / 6)
    : Math.ceil(total / 6);
  const requiredRoundCount = Math.max(
    ...frequency.values(),
    Math.ceil(total / frequency.size)
  );
  const roundCount = Math.max(1, preferredRoundCount, requiredRoundCount);

  let capacities;
  if (roundCount > preferredRoundCount) {
    const evenSize = Math.floor(total / roundCount);
    const largerRoundCount = total % roundCount;
    capacities = Array.from({ length: roundCount }, (_, index) =>
      evenSize + (index < largerRoundCount ? 1 : 0)
    );
  } else if (mergedRemainder) {
    capacities = Array(Math.floor(total / 6)).fill(6);
    capacities[capacities.length - 1] += remainder;
  } else {
    capacities = Array(Math.floor(total / 6)).fill(6);
    if (remainder) capacities.push(remainder);
  }

  const rounds = capacities.map(() => []);
  const hanziByRound = capacities.map(() => new Set());
  const wordsByHanzi = new Map();
  words.forEach(word => {
    if (!wordsByHanzi.has(word.h)) wordsByHanzi.set(word.h, []);
    wordsByHanzi.get(word.h).push(word);
  });

  wordsByHanzi.forEach((hanziWords, hanzi) => {
    hanziWords.forEach(word => {
      const roundIndex = rounds.findIndex((round, index) =>
        round.length < capacities[index] && !hanziByRound[index].has(hanzi)
      );
      if (roundIndex < 0) {
        throw new Error(`Không thể xếp từ "${hanzi}" vào vòng Ghép cặp mà không trùng Hán tự.`);
      }
      rounds[roundIndex].push(word);
      hanziByRound[roundIndex].add(hanzi);
    });
  });

  return rounds;
}

function formatMatchTime(milliseconds) {
  const seconds = Math.floor(milliseconds / 1000);
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}

function getEntMatchElapsed() {
  const match = state.ent.match;
  return match.elapsedMs + (match.timerStartedAt ? Date.now() - match.timerStartedAt : 0);
}

function pauseEntMatch() {
  const match = state.ent.match;
  if (match.timerId) {
    match.elapsedMs = getEntMatchElapsed();
    clearInterval(match.timerId);
    match.timerId = null;
    match.timerStartedAt = 0;
  }
  if (match.advanceId) {
    clearTimeout(match.advanceId);
    match.advanceId = null;
  }
  if (match.wrongTimerId) {
    clearTimeout(match.wrongTimerId);
    match.wrongTimerId = null;
  }
  match.selectedLeft = null;
  match.selectedRight = null;
  match.locked = false;
}

function startEntMatchTimer() {
  const match = state.ent.match;
  if (match.completed || match.timerId) return;
  match.timerStartedAt = Date.now();
  updateEntMatchHud();
  match.timerId = setInterval(updateEntMatchHud, 250);
}

function updateEntMatchHud() {
  const match = state.ent.match;
  $("match-timer").textContent = formatMatchTime(getEntMatchElapsed());
  $("match-round").textContent = `Vòng ${Math.min(match.roundIdx + 1, match.rounds.length)}/${match.rounds.length}`;
  const percent = match.totalPairs
    ? Math.round((match.matchedTotal / match.totalPairs) * 100)
    : 0;
  $("match-pct").textContent = `${percent}%`;
  $("match-progress-fill").style.width = `${percent}%`;
  $("match-skip").hidden = match.completed;
  $("match-finish").hidden = !match.completed;
  $("match-complete-note").hidden = !match.completed;
  if (match.completed) {
    $("match-complete-note").textContent = match.matchedTotal === match.totalPairs
      ? "Đã ghép xong tất cả các cặp."
      : "Đã đến hết các vòng.";
  }
}

function shuffleArray(items) {
  for (let index = items.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [items[index], items[swapIndex]] = [items[swapIndex], items[index]];
  }
  return items;
}

function renderMatchRound() {
  const match = state.ent.match;
  const round = match.rounds[match.roundIdx] || [];
  match.roundWords = round;
  match.selectedLeft = null;
  match.selectedRight = null;
  match.locked = false;
  $("match-left-col").replaceChildren();
  $("match-right-col").replaceChildren();
  $("match-left-col").closest(".match-columns").style.setProperty("--match-row-count", String(round.length));
  $("match-complete-note").hidden = true;

  const renderTile = (word, side, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "match-tile";
    button.dataset.wordId = word.uid;
    button.style.gridColumn = side === "left" ? "1" : "2";
    button.style.gridRow = String(index + 2);
    button.setAttribute("aria-label", side === "left" ? `${word.h} (${word.p})` : word.m);

    if (side === "left") {
      const han = document.createElement("span");
      han.className = "match-han";
      han.textContent = word.h;
      const pin = document.createElement("span");
      pin.className = "match-pin";
      pin.textContent = `(${word.p})`;
      pin.hidden = !$("match-show-pinyin").checked;
      button.append(han, pin);
    } else {
      const mean = document.createElement("span");
      mean.className = "match-mean";
      mean.textContent = word.m;
      button.appendChild(mean);
    }

    if (match.matchedInRound.has(word.uid)) {
      button.classList.add("matched");
      button.disabled = true;
    }
    button.onclick = () => selectMatchTile(side, word, button);
    return button;
  };

  shuffleArray([...round]).forEach((word, index) => {
    $("match-left-col").appendChild(renderTile(word, "left", index));
  });
  shuffleArray([...round]).forEach((word, index) => {
    $("match-right-col").appendChild(renderTile(word, "right", index));
  });

  updateEntMatchHud();
}

function selectMatchTile(side, word, button) {
  const match = state.ent.match;
  if (match.locked || match.completed || button.disabled) return;
  if (side === "left" && $("match-speak-select").checked) speak(word.h);

  const field = side === "left" ? "selectedLeft" : "selectedRight";
  if (match[field]) match[field].button.classList.remove("selected");
  match[field] = { word, button };
  button.classList.add("selected");

  if (match.selectedLeft && match.selectedRight) resolveMatchSelection();
}

function resolveMatchSelection() {
  const match = state.ent.match;
  const left = match.selectedLeft;
  const right = match.selectedRight;
  match.locked = true;
  const correct = left.word.uid === right.word.uid;
  window.HSKStudy?.record({kind:"Ghép từ",level:left.word.level,wordId:left.word.progressId,
    prompt:left.word.h,expected:left.word.m,actual:right.word.m,
    options:match.roundWords.map(w=>w.m),answerType:"choice",correct});

  if (correct) {
    match.matchedInRound.add(left.word.uid);
    match.matchedTotal += 1;
    match.correctCount += 1;
    [left, right].forEach(selection => {
      selection.button.classList.remove("selected");
      selection.button.classList.add("matched");
      selection.button.disabled = true;
    });
    match.selectedLeft = null;
    match.selectedRight = null;

    if (match.matchedInRound.size === match.roundWords.length) {
      if (match.roundIdx + 1 < match.rounds.length) {
        match.advanceId = setTimeout(() => {
          match.advanceId = null;
          advanceCompletedMatchRound();
        }, 450);
      } else {
        completeEntMatch();
      }
    } else {
      match.locked = false;
    }
    updateEntMatchHud();
    return;
  }

  match.wrongCount += 1;
  [left.word, right.word].forEach(word => {
    match.wrongByUid[word.uid] = (match.wrongByUid[word.uid] || 0) + 1;
  });
  left.button.classList.add("wrong");
  right.button.classList.add("wrong");
  match.wrongTimerId = setTimeout(() => {
    left.button.classList.remove("wrong", "selected");
    right.button.classList.remove("wrong", "selected");
    match.selectedLeft = null;
    match.selectedRight = null;
    match.locked = false;
    match.wrongTimerId = null;
  }, 400);
  updateEntMatchHud();
}

function completeEntMatch() {
  const match = state.ent.match;
  match.completed = true;
  match.locked = false;
  match.selectedLeft = null;
  match.selectedRight = null;
  pauseEntMatch();
  updateEntMatchHud();
}

function advanceEntMatchRound() {
  const match = state.ent.match;
  if (match.locked || match.completed) return;
  if (match.roundIdx + 1 < match.rounds.length) {
    match.roundIdx += 1;
    match.matchedInRound = new Set();
    renderMatchRound();
  } else {
    completeEntMatch();
  }
}

function advanceCompletedMatchRound() {
  const match = state.ent.match;
  if (match.roundIdx + 1 < match.rounds.length) {
    match.roundIdx += 1;
    match.matchedInRound = new Set();
    renderMatchRound();
  } else {
    completeEntMatch();
  }
}

function startEntMatch() {
  pauseEntMatch();
  const words = getSelectedEntWords();
  const rounds = buildMatchRounds(words);
  state.ent.match = {
    rounds,
    roundIdx: 0,
    roundWords: [],
    totalPairs: words.length,
    matchedTotal: 0,
    correctCount: 0,
    wrongCount: 0,
    wrongByUid: {},
    wordsByUid: new Map(words.map(word => [word.uid, word])),
    matchedInRound: new Set(),
    selectedLeft: null,
    selectedRight: null,
    locked: false,
    completed: false,
    elapsedMs: 0,
    timerStartedAt: 0,
    timerId: null,
    advanceId: null,
    wrongTimerId: null
  };
  showEntView("match");
}

function renderEntMatchResult() {
  const match = state.ent.match;
  const result = $("ent-match-result");
  result.replaceChildren();

  const heading = document.createElement("h2");
  heading.textContent = "Kết quả Ghép cặp";

  const stats = document.createElement("div");
  stats.className = "match-result-grid";
  const attempts = match.correctCount + match.wrongCount;
  const accuracy = attempts ? Math.round((match.correctCount / attempts) * 100) : 0;
  [
    ["Tổng thời gian", formatMatchTime(getEntMatchElapsed())],
    ["Số lần ghép sai", String(match.wrongCount)],
    ["Độ chính xác", `${accuracy}%`]
  ].forEach(([label, value]) => {
    const box = document.createElement("div");
    box.className = "match-result-box";
    const name = document.createElement("div");
    name.className = "match-result-label";
    name.textContent = label;
    const stat = document.createElement("div");
    stat.className = "match-result-val";
    stat.textContent = value;
    box.append(name, stat);
    stats.appendChild(box);
  });

  const wrongHeading = document.createElement("h3");
  wrongHeading.textContent = "Từ ghép sai nhiều nhất";
  const wrongList = document.createElement("div");
  wrongList.className = "match-wrong-list";
  const wrongWords = Object.entries(match.wrongByUid)
    .sort((a, b) => b[1] - a[1])
    .map(([uid, count]) => ({ word: match.wordsByUid.get(uid), count }))
    .filter(entry => entry.word);

  if (!wrongWords.length) {
    const empty = document.createElement("p");
    empty.className = "ink-sub";
    empty.textContent = "Không có từ ghép sai.";
    wrongList.appendChild(empty);
  } else {
    wrongWords.forEach(({ word, count }) => {
      const item = document.createElement("div");
      item.className = "match-wrong-item";
      const wordText = document.createElement("span");
      wordText.className = "match-mean";
      wordText.textContent = `${word.h} (${word.p}) · ${word.m}`;
      const wrongCount = document.createElement("span");
      wrongCount.className = "match-wrong-count";
      wrongCount.textContent = `${count} lần`;
      item.append(wordText, wrongCount);
      wrongList.appendChild(item);
    });
  }

  const actions = document.createElement("div");
  actions.className = "row";
  const replay = document.createElement("button");
  replay.id = "match-replay";
  replay.type = "button";
  replay.className = "seal-btn primary";
  replay.textContent = "Chơi lại";
  replay.onclick = startEntMatch;
  const chooseLesson = document.createElement("button");
  chooseLesson.id = "match-new-selection";
  chooseLesson.type = "button";
  chooseLesson.className = "seal-btn";
  chooseLesson.textContent = "Chọn bài khác";
  chooseLesson.onclick = () => showEntView("setup");
  actions.append(replay, chooseLesson);

  result.append(heading, stats, wrongHeading, wrongList, actions);
}

function renderEntTopics() {
  cancelEntContentLoad();
  const level = state.ent.level;
  const topics = getTopicsForLevel(level);
  const allWords = WORDS_BY_LEVEL[level] || [];
  const translationOnly=state.ent.mode==="translation";
  const choices = translationOnly
    ? [{id:"all",title:"Bộ câu bổ sung",count:window.HSKExtraTranslations?.[level]?.length||0}]
    : [{ id: "all", title: "Tất cả", count: allWords.length }, ...topics];
  const grid = $("ent-topic-grid");
  grid.replaceChildren();

  choices.forEach((topic, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "roadmap-item ent-topic-card" + (state.ent.topicId === topic.id ? " selected" : "");
    card.setAttribute("aria-pressed", String(state.ent.topicId === topic.id));

    const left = document.createElement("div");
    left.className = "roadmap-item-left";

    const code = document.createElement("div");
    code.className = "roadmap-code";
    code.textContent = topic.id === "all"
      ? "TOÀN BỘ"
      : level === 4
        ? `QUYỂN ${topic.volume} · BÀI ${String(topic.id).padStart(2, "0")}`
        : `BÀI ${String(index).padStart(2, "0")}`;

    const title = document.createElement("div");
    title.className = "roadmap-title";
    title.textContent = topic.id === "all"
      ? (translationOnly?"Câu luyện dịch tự soạn":"Tất cả bài")
      : level === 4 ? topic.title : `Bài ${index}: ${topic.title}`;

    const count = document.createElement("div");
    count.className = "roadmap-count";
    count.textContent = translationOnly?`${topic.count} câu`:`${topic.count} từ`;

    left.append(code, title);
    if (topic.subtitle) {
      const subtitle = document.createElement("div");
      subtitle.className = "roadmap-subtitle";
      subtitle.textContent = topic.subtitle;
      left.appendChild(subtitle);
    }
    card.append(left, count);
    card.onclick = () => {
      state.ent.topicId = topic.id;
      renderEntTopics();
    };
    grid.appendChild(card);
  });

  const selected = choices.find(topic => topic.id === state.ent.topicId) || choices[0];
  const selectedIndex = topics.findIndex(topic => topic.id === selected.id) + 1;
  const selectedLabel = selected.id === "all"
    ? "Tất cả bài"
    : level === 4
      ? `Quyển ${selected.volume} · Bài ${String(selected.id).padStart(2, "0")}: ${selected.title}`
      : `Bài ${selectedIndex}: ${selected.title}`;
  $("ent-selected-summary").textContent = translationOnly
    ? `${levelDisplayName(level)} · Bộ câu bổ sung · ${selected.count} câu`
    : `${levelDisplayName(level)} · ${selectedLabel} · ${selected.count} từ`;
}

// Ước tính thời gian hoạt động: tab nhìn thấy, tối đa 90 giây từ lần tương tác cuối.
let studyLastActive = 0, studyLastTick = 0;
function tickStudyTime(now = Date.now()) {
  if (state.user && studyLastTick && document.visibilityState === "visible") {
    const elapsed = Math.min(now - studyLastTick, studyLastActive + 90000 - studyLastTick, 15000);
    if (elapsed > 0) window.HSKStudy?.recordTime(elapsed);
  }
  studyLastTick = now;
}
function markStudyActivity() {
  if (!state.user || document.visibilityState !== "visible") return;
  const now = Date.now();
  // Không ghi localStorage cho từng phím/điểm cuộn; chốt kỳ trước khi trở lại từ trạng thái rảnh.
  if (!studyLastActive || now - studyLastActive > 90000) tickStudyTime(now);
  studyLastActive = now;
}
// ---------- Auth & Boot ----------
async function handleSignedIn(user) {
  if (state.user && state.user.uid !== user.uid) {
    window.HSKMock?.reset();
    window.HSKK?.reset();
    window.HSKGrammarDeep?.reset();
    window.HSKStudyPlan?.reset();
    window.HSKBackup?.reset();
    lessonLoadSerial++;lessonRenderKey="";
    cancelEntContentLoad();
    window.HSKSkills?.stop();
    if (state.ent.view === "skills") state.ent.view = "setup";
  }
  state.user = user;
  window.HSKStudy?.useAccount(user.uid);
  studyLastActive = 0; studyLastTick = Date.now();
  loadProgressFromFirestore(user.uid);
  const displayName = user.displayName || "bạn";
  $("home-greeting").textContent = `Xin chào, ${displayName}!`;
  $("user-name").textContent = displayName;
  $("user-email").textContent = user.email || "";
  renderAvatar($("user-avatar"), user);
  renderAvatar($("mobile-avatar"), user);

  state.homeView="overview";
  $("auth-screen").hidden = true;
  $("app-shell").hidden = false;

  refreshFlashWords();
  navigate(state.activePage || "home");
}

function handleSignedOut() {
  window.HSKMock?.reset();
  window.HSKK?.reset();
  window.HSKGrammarDeep?.reset();
  window.HSKStudyPlan?.reset();
  window.HSKBackup?.reset();
  lessonLoadSerial++;lessonRenderKey="";lessonRenderContext=null;lessonRenderedTabs.clear();
  Object.values(lessonContentIds).forEach(id=>$(id).replaceChildren());
  cancelEntContentLoad();
  clearTimeout(vocabSearchTimer);
  setSidebarOpen(false);
  tickStudyTime();
  studyLastTick = 0; studyLastActive = 0;
  window.HSKDashboard?.reset();
  window.HSKSkills?.stop();
  stopProgressSync();
  window.HSKStudy?.useAccount(null);
  pauseEntMatch();
  window.setMeaningGameActive?.(false);
  window.setSortGameActive?.(false);
  closeVocabModal();
  state.user = null;
  state.known = {};
  state.activePage = "home";
  state.homeView = "overview";
  state.ent.view = "mode";
  state.flashLevel = 1;
  state.flashLesson = "all";
  $("level").value = "1";
  populateLessonSelect($("lesson"), "1", true);
  refreshFlashWords();
  $("app-shell").hidden = true;
  $("auth-screen").hidden = false;
  syncLessonVocabTheme();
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
    // Tải SDK độc lập song song; vẫn chờ cả ba module trước khi đọc/ghi tiến độ.
    const [appMod, authModule, firestoreModule] = await Promise.all([
      import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js"),
      import("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js")
    ]);
    authApi=authModule;fsApi=firestoreModule;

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
  for (const type of ["pointerdown","keydown","scroll"]) {
    document.addEventListener(type,markStudyActivity,{passive:true,capture:true});
  }
  document.addEventListener("visibilitychange",()=>{
    studyLastTick = Date.now(); studyLastActive = 0;
    if (document.visibilityState !== "visible") {window.HSKSkills?.suspend();window.HSKK?.suspend();}
    else window.HSKK?.resume();
  });
  window.addEventListener("pagehide",()=>{tickStudyTime();window.HSKSkills?.suspend();window.HSKK?.suspend();});
  window.addEventListener("pageshow",()=>window.HSKK?.resume());
  if($("open-hskk"))$("open-hskk").onclick=()=>navigate("hskk");
  if($("open-backup"))$("open-backup").onclick=()=>navigate("backup");
  if($("open-studyplan"))$("open-studyplan").onclick=()=>navigate("studyplan");
  if($("open-grammardeep"))$("open-grammardeep").onclick=()=>navigate("grammardeep");
  window.setInterval(()=>tickStudyTime(),15000);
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

  window.addEventListener("beforeunload", event => {
    if (progressSession?.pending.size) { event.preventDefault(); event.returnValue = ""; }
  });

  $("logout-btn").onclick = async () => {
    if (auth && authApi) {
      if (progressSession?.pending.size && !window.confirm("Còn thay đổi chưa được lưu. Thoát ngay có thể làm mất các thay đổi mới. Vẫn đăng xuất?")) return;
      await authApi.signOut(auth);
    }
  };

  $("menu-toggle").onclick = () => setSidebarOpen(true,true);
  $("menu-close").onclick = () => setSidebarOpen(false,true);
  $("sidebar-backdrop").onclick = () => setSidebarOpen(false,true);
  const mobileMedia=window.matchMedia?.("(max-width: 859px)");
  if(mobileMedia?.addEventListener)mobileMedia.addEventListener("change",()=>setSidebarOpen(false));
  else mobileMedia?.addListener?.(()=>setSidebarOpen(false));
  setSidebarOpen(false);
  document.addEventListener("keydown",e=>{
    if(e.key==="Escape"){
      if(!$("vocab-modal").hidden)closeVocabModal();
      else if($("sidebar").classList.contains("open"))setSidebarOpen(false,true);
    }
    if(e.key==="Tab"&&mobileScreen()&&$("sidebar").classList.contains("open")){
      const focusables=[...$("sidebar").querySelectorAll("button:not(:disabled),a[href],input:not(:disabled),select:not(:disabled)")];
      if(focusables.length){
        const first=focusables[0],last=focusables.at(-1);
        if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
        else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
      }
    }
  });

  document.querySelectorAll(".nav-item, .mobile-nav-btn").forEach(btn => {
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
  document.querySelectorAll("#home-topic-detail > .lesson-tabs > .lesson-tab").forEach(button => {
    button.onclick = () => setLessonTab(button.dataset.lessonTab);
  });
  $("reading-pinyin-toggle").onchange = e => {
    state.readingPinyinVisible = e.target.checked;
    document.querySelectorAll(".reading-pinyin-block").forEach(block => {
      block.hidden = !state.readingPinyinVisible;
    });
  };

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
  $("know").onclick = () => markFlashKnown();
  $("shuffle").onclick = shuffleFlash;
  $("reset").onclick = () => resetFlashProgress();

  // Vocabulary search & modal
  $("vocab-search").oninput = e => {if(!e.isComposing)scheduleVocabSearch();};
  $("vocab-search").addEventListener("compositionend",scheduleVocabSearch);
  $("vocab-page-prev").onclick=()=>changeVocabPage(vocabPage-1);
  $("vocab-page-next").onclick=()=>changeVocabPage(vocabPage+1);
  $("vocab-page-select").onchange=e=>changeVocabPage(e.target.value);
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
    if (!setWordKnown(state.modalWord, !isKnown(state.modalWord))) return;
    updateModalKnowBtn();
    renderVocabList();
    renderFlashcard();
  };

  $("ent-choose-flash").onclick = () => {
    state.ent.mode = "flash";
    state.ent.level = 1;
    state.ent.topicId = "all";
    document.querySelectorAll(".ent-level-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.level === "1");
    });
    showEntView("setup");
  };
  $("ent-choose-match").onclick = () => {
    state.ent.mode = "match";
    state.ent.level = 1;
    state.ent.topicId = "all";
    document.querySelectorAll(".ent-level-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.level === "1");
    });
    showEntView("setup");
  };
  $("ent-choose-meaning").onclick = () => {
    state.ent.mode = "meaning";
    state.ent.level = 1;
    state.ent.topicId = "all";
    document.querySelectorAll(".ent-level-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.level === "1");
    });
    showEntView("setup");
  };
  $("ent-choose-survival").onclick = () => {
    state.ent.mode = "survival";
    state.ent.level = 1;
    state.ent.topicId = "all";
    document.querySelectorAll(".ent-level-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.level === "1");
    });
    showEntView("setup");
  };
  $("ent-choose-pinyin").onclick = () => {
    state.ent.mode = "pinyin";
    state.ent.level = 1;
    state.ent.topicId = "all";
    document.querySelectorAll(".ent-level-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.level === "1");
    });
    showEntView("setup");
  };
  $("ent-choose-sort").onclick = () => {
    state.ent.mode = "sort";
    state.ent.level = 1;
    state.ent.topicId = "all";
    document.querySelectorAll(".ent-level-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.level === "1");
    });
    showEntView("setup");
  };
  $("ent-choose-grammar").onclick = () => {
    state.ent.mode = "grammar";
    showEntView("grammar");
    if (typeof window.startGrammarHub !== "function") {
      $("ent-grammar-view").textContent = "Không tải được game-nguphap.js. Hãy tải lại trang.";
      return;
    }
    window.startGrammarHub({
      host: $("ent-grammar-view"),
      onBack: () => showEntView("mode")
    });
  };
  $("ent-choose-sentence").onclick = () => {
    state.ent.mode = "sentence";
    state.ent.level = 3;
    state.ent.topicId = "all";
    document.querySelectorAll(".ent-level-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.level === "3");
    });
    showEntView("setup");
  };
  $("ent-choose-translation").onclick=()=>{
    state.ent.mode="translation";state.ent.level=1;state.ent.topicId="all";
    document.querySelectorAll(".ent-level-btn").forEach(btn=>btn.classList.toggle("active",btn.dataset.level==="1"));
    showEntView("setup");
  };
  for (const mode of ["writing","listening","speaking"]) {
    $("ent-choose-"+mode).onclick = () => {
      state.ent.mode = mode;
      state.ent.level = 1;
      state.ent.topicId = "all";
      document.querySelectorAll(".ent-level-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.level === "1");
      });
      showEntView("setup");
    };
  }
  $("ent-setup-back").onclick = () => showEntView("mode");
  $("ent-flash-back").onclick = () => showEntView("setup");
  document.querySelectorAll(".ent-level-btn").forEach(btn => {
    btn.onclick = () => {
      state.ent.level = Number(btn.dataset.level);
      state.ent.topicId = "all";
      document.querySelectorAll(".ent-level-btn").forEach(levelBtn => {
        levelBtn.classList.toggle("active", levelBtn === btn);
      });
      renderEntTopics();
    };
  });
  $("ent-start-btn").onclick = async () => {
    if(!state.user)return;
    const loadId=++entLoadSerial;
    const mode=state.ent.mode, levelAtStart=state.ent.level, topicAtStart=state.ent.topicId, uidAtStart=state.user?.uid;
    const lessonAtStart=topicAtStart==="all"?null:levelAtStart===4?Number(topicAtStart):getTopicsForLevel(levelAtStart).findIndex(item=>item.id===topicAtStart)+1;
    let sentenceLoadFailed=false;
    if(["sentence","speaking","listening"].includes(mode)){
      const host=$("ent-content-status"), startButton=$("ent-start-btn"), loader=window.HSKContent;
      const sameSelection=()=>loadId===entLoadSerial&&state.activePage==="game"&&state.ent.view==="setup"&&state.user?.uid===uidAtStart&&state.ent.mode===mode&&state.ent.level===levelAtStart&&state.ent.topicId===topicAtStart;
      host.hidden=true;
      if(!loader||!loader.ready(levelAtStart,lessonAtStart,"sentences")){
        startButton.disabled=true;host.hidden=false;host.textContent="Đang tải câu mẫu…";
        try{if(!loader)throw new Error("Thiếu content-loader.js");await loader.ensure(levelAtStart,lessonAtStart,"sentences");}
        catch(err){sentenceLoadFailed=true;console.warn("Không tải được câu mẫu",err);}
        finally{if(loadId===entLoadSerial){startButton.disabled=false;host.hidden=true;}}
        if(!sameSelection())return;
        if(sentenceLoadFailed&&mode==="sentence"){host.hidden=false;host.textContent="Không tải được câu mẫu. Kiểm tra mạng rồi bấm Bắt đầu lại.";return;}
      }
    }
    if (["writing","listening","speaking"].includes(state.ent.mode)) {
      showEntView("skills");
      if (!window.HSKSkills) {
        $("ent-skills-view").textContent = "Không tải được game kỹ năng. Hãy tải lại trang.";
        return;
      }
      const level=state.ent.level, topicId=state.ent.topicId;
      const lessonNumber=topicId==="all" ? null : level===4 ? Number(topicId)
        : getTopicsForLevel(level).findIndex(item=>item.id===topicId)+1;
      const useSentences=["speaking","listening"].includes(state.ent.mode);
      let sentences=useSentences&&!sentenceLoadFailed ? (window.HSKCollectPracticeSentences?.(level,lessonNumber)||[]) : [];
      const supplemental=useSentences&&!sentences.length&&topicId==="all";
      if(supplemental)sentences=window.HSKExtraTranslations?.[level]||[];
      window.HSKSkills.start({
        mode:state.ent.mode, words:getSelectedEntWords(), allWords:WORDS_BY_LEVEL[level], sentences, level,
        listeningSource:"sentences",
        summary:$("ent-selected-summary").textContent+(supplemental&&sentences.length?" · Câu mẫu bổ sung tự soạn":""), host:$("ent-skills-view"),
        onBack:()=>showEntView("setup"), store:window.HSKStudy
      });
    } else if (state.ent.mode === "flash") {
      prepareEntFlashWords();
      showEntView("flash");
    } else if (state.ent.mode === "match") {
      startEntMatch();
    } else if (state.ent.mode === "pinyin") {
      showEntView("pinyin");
      if (typeof window.startPinyinGame !== "function") {
        $("ent-pinyin-view").textContent = "Không tải được game-pinyin.js. Hãy tải lại trang.";
        return;
      }
      window.startPinyinGame({
        words: getSelectedEntWords(),
        level: state.ent.level,
        summary: $("ent-selected-summary").textContent,
        host: $("ent-pinyin-view"),
        onChooseLesson: () => showEntView("setup")
      });
    } else if (state.ent.mode === "sort") {
      showEntView("sort");
      if (typeof window.startSortGame !== "function") {
        $("ent-sort-view").textContent = "Không tải được game-xep.js. Hãy tải lại trang.";
        return;
      }
      window.startSortGame({
        words: getSelectedEntWords(),
        level: state.ent.level,
        summary: $("ent-selected-summary").textContent,
        host: $("ent-sort-view"),
        onChooseLesson: () => showEntView("setup")
      });
    } else if (["sentence","translation"].includes(state.ent.mode)) {
      showEntView("sentence");
      if (typeof window.startSentenceGame !== "function") {
        $("ent-sentence-view").textContent = "Không tải được game-dich-cau.js. Hãy tải lại trang.";
        return;
      }
      const level = state.ent.level;
      const topicId = state.ent.topicId;
      const lessonNumber = topicId === "all"
        ? null
        : level === 4
          ? Number(topicId)
          : getTopicsForLevel(level).findIndex(item => item.id === topicId) + 1;
      window.startSentenceGame({
        level,
        lessonNumber,
        extraOnly:state.ent.mode==="translation",
        summary: $("ent-selected-summary").textContent,
        host: $("ent-sentence-view"),
        onChooseLesson: () => showEntView("setup")
      });
    } else {
      showEntView("meaning");
      const startGame = state.ent.mode === "survival"
        ? window.startMeaningSurvival
        : window.startMeaningGame;
      if (typeof startGame !== "function") {
        $("ent-meaning-view").textContent = "Không tải được game-nghia.js. Hãy tải lại trang.";
        return;
      }
      startGame({
        words: getSelectedEntWords(),
        levelWords: WORDS_BY_LEVEL[state.ent.level] || [],
        level: state.ent.level,
        summary: $("ent-selected-summary").textContent,
        host: $("ent-meaning-view"),
        onChooseLesson: () => showEntView("setup")
      });
    }
  };
  $("ent-card").onclick = () => {
    state.ent.flipped = !state.ent.flipped;
    renderFlashcard(state.ent);
  };
  $("ent-card").onkeydown = e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      state.ent.flipped = !state.ent.flipped;
      renderFlashcard(state.ent);
    }
  };
  $("ent-prev").onclick = () => goFlash(-1, state.ent);
  $("ent-next").onclick = () => goFlash(1, state.ent);
  $("ent-listen").onclick = () => {
    const word = state.ent.flashWords[state.ent.flashIndex];
    if (word) speak(word.h);
  };
  $("ent-know").onclick = () => markFlashKnown(state.ent);
  $("ent-shuffle").onclick = () => shuffleFlash(state.ent);
  $("ent-reset").onclick = () => resetFlashProgress(state.ent);
  $("ent-match-back").onclick = () => showEntView("setup");
  $("match-restart").onclick = startEntMatch;
  $("match-skip").onclick = advanceEntMatchRound;
  $("match-finish").onclick = () => showEntView("result");
  $("match-show-pinyin").onchange = e => {
    document.querySelectorAll(".match-pin").forEach(pin => {
      pin.hidden = !e.target.checked;
    });
  };

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      closeVocabModal();
      setSidebarOpen(false);
    }
  });
}

function renderVocabularyCounts() {
  const fmt = count => count.toLocaleString("vi-VN");
  $("auth-vocab-count").textContent = `HSK 3.0 · ${fmt(ALL_WORDS.length)} từ`;
  $("vocab-total-heading").textContent = `Tra cứu toàn bộ ${fmt(ALL_WORDS.length)} từ`;
  const levelLabels = {
    1: "HSK 1 · 3.0", 2: "HSK 2 · Chuẩn 3.0",
    3: "HSK 3 · Giáo trình", 4: "HSK 4 · Giáo trình"
  };
  for (const option of $("level").options) {
    const lv = Number(option.value);
    option.textContent = `${levelLabels[lv]} (${fmt(WORDS_BY_LEVEL[lv].length)} từ)`;
  }
  for (const option of $("vocab-level").options) {
    const lv = Number(option.value);
    option.textContent = option.value === "all"
      ? `Tất cả cấp (${fmt(ALL_WORDS.length)})`
      : `${levelDisplayName(lv)} (${fmt(WORDS_BY_LEVEL[lv].length)})`;
  }
  document.querySelectorAll(".ent-level-btn").forEach(btn => {
    const lv = Number(btn.dataset.level);
    btn.textContent = `${levelDisplayName(lv)} (${fmt(WORDS_BY_LEVEL[lv].length)} từ)`;
  });
}

function initSelectors() {
  renderVocabularyCounts();
  populateLessonSelect($("lesson"), "1", true);
  populateLessonSelect($("vocab-lesson"), "all", false);
  refreshFlashWords();
}

const FONT_SCALES = [0.85, 0.92, 1, 1.1, 1.2, 1.3];
const FONT_SCALE_STORAGE_KEY = "web-font-scale";
let fontScaleIndex = 2; // 1.0 (100%)

function applyFontScale(idx, persist = true) {
  fontScaleIndex = Math.max(0, Math.min(FONT_SCALES.length - 1, idx));
  const scale = FONT_SCALES[fontScaleIndex];
  document.documentElement.style.setProperty("--fs-scale", String(scale));
  const pct = `${Math.round(scale * 100)}%`;
  document.querySelectorAll(".font-size-pct").forEach(el => {
    el.textContent = pct;
  });
  document.querySelectorAll(".font-size-btn[data-font-step='-1']").forEach(btn => {
    btn.disabled = fontScaleIndex <= 0;
  });
  document.querySelectorAll(".font-size-btn[data-font-step='1']").forEach(btn => {
    btn.disabled = fontScaleIndex >= FONT_SCALES.length - 1;
  });
  if (persist) {
    try {
      localStorage.setItem(FONT_SCALE_STORAGE_KEY, String(scale));
    } catch (_) {}
  }
}

function initFontScale() {
  let saved = 1;
  try {
    const raw = parseFloat(localStorage.getItem(FONT_SCALE_STORAGE_KEY));
    if (Number.isFinite(raw)) saved = raw;
  } catch (_) {}
  let bestIdx = 2;
  let bestDiff = Infinity;
  FONT_SCALES.forEach((v, i) => {
    const d = Math.abs(v - saved);
    if (d < bestDiff) {
      bestDiff = d;
      bestIdx = i;
    }
  });
  applyFontScale(bestIdx, false);
  document.querySelectorAll(".font-size-btn").forEach(btn => {
    btn.onclick = () => {
      const step = Number(btn.dataset.fontStep || 0);
      applyFontScale(fontScaleIndex + step, true);
    };
  });
}

// Không khởi tạo đồng bộ trên bộ từ bị thiếu do lỗi tải file bắt buộc.
function vocabularyReadyForBoot() {
  return [1,2,3,4].every(level=>WORDS_BY_LEVEL[level].length>0)
    && [19,20].every(lesson=>WORDS_BY_LEVEL[4].some(w=>Number(w.bai)===lesson));
}

initFontScale();
if(vocabularyReadyForBoot()){
  initSelectors();
  bindEvents();
  initFirebase();
}else{
  $("google-login-btn").disabled=true;
  showAuthStatus("Chưa tải đủ dữ liệu từ vựng. Tải lại trang khi có kết nối ổn định để giữ nguyên tiến độ cũ.",true);
}
