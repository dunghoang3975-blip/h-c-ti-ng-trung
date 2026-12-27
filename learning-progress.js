// Dữ liệu học phiên bản 1, nằm trên trình duyệt và tách theo UID Google.
// Không gửi sổ lỗi, thời gian học hoặc lịch ôn lên Firebase.
(function (root) {
  "use strict";
  const DAY = 86400000, MINUTE = 60000;
  const intervals = [1, 3, 7, 14, 30, 60, 120];
  const isObject = v => v && typeof v === "object" && !Array.isArray(v);
  const copy = v => JSON.parse(JSON.stringify(v));
  const dayKey = ms => {
    const d = new Date(ms);
    return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
  };
  const empty = () => ({version:1, known:{}, localOnly:false, mistakes:{}, reviews:{}, daily:{}});
  const boolMap = value => Object.fromEntries(Object.entries(isObject(value) ? value : {}).filter(([k,v]) => k && typeof v === "boolean"));
  const normalize = raw => {
    if (!isObject(raw) || raw.version !== 1) return empty();
    return {version:1, known:boolMap(raw.known), localOnly:raw.localOnly === true,
      mistakes:isObject(raw.mistakes) ? raw.mistakes : {},
      reviews:isObject(raw.reviews) ? raw.reviews : {},
      daily:isObject(raw.daily) ? raw.daily : {}};
  };
  function createStudyStore(storage, now = () => Date.now()) {
    let key = "", data = empty(), dirty = false, error = "";
    function load() {
      if (!key || dirty) return data;
      try {
        if (!storage) throw new Error("Không có bộ nhớ trình duyệt");
        const raw = storage.getItem(key);
        data = raw ? normalize(JSON.parse(raw)) : empty();
        error = "";
      } catch (e) { error = "Không đọc được dữ liệu học cục bộ: " + e.message; }
      return data;
    }
    function persist() {
      if (!key) return false;
      try {
        if (!storage) throw new Error("Không có bộ nhớ trình duyệt");
        storage.setItem(key, JSON.stringify(data));
        dirty = false; error = "";
        return true;
      } catch (e) {
        dirty = true; error = "Chưa lưu được dữ liệu học: " + e.message;
        return false;
      }
    }
    function mutate(fn) {
      if (!key) return false;
      load();
      try { fn(data); dirty = true; return persist(); }
      catch (e) { error = "Không ghi được dữ liệu học: " + e.message; return false; }
    }
    function daily(d, ms = now()) {
      const k = dayKey(ms);
      if (!isObject(d.daily[k])) d.daily[k] = {attempts:0, correct:0, reviews:0, timeMs:0};
      return d.daily[k];
    }
    function seed(d, id, dueAt) {
      if (!id || typeof id !== "string") return;
      if (!Object.prototype.hasOwnProperty.call(d.reviews,id)) {
        d.reviews[id] = {dueAt, step:-1, intervalDays:0, lastReviewAt:null, lapses:0};
      }
    }
    function flag(d, id, at) {
      if (!id || typeof id !== "string") return;
      seed(d,id,at);
      const r = d.reviews[id];
      r.dueAt = Math.min(Number.isFinite(r.dueAt) ? r.dueAt : at, at);
    }
    function record(input) {
      if (!input || !input.kind || !input.prompt || input.expected == null) return false;
      const at = now();
      const record = {
        kind:String(input.kind), level:Number(input.level)||0, prompt:String(input.prompt),
        expected:String(input.expected), actual:String(input.actual ?? ""),
        wordId:typeof input.wordId === "string" ? input.wordId : "",
        answerType:input.answerType || "exact",
        options:Array.isArray(input.options) ? [...new Set(input.options.map(String))] : [],
        accepted:Array.isArray(input.accepted) ? input.accepted.filter(x=>typeof x==="string") : [],
        pinyin:typeof input.pinyin === "string" ? input.pinyin : "",
        context:typeof input.context === "string" ? input.context : "",
        explanation:typeof input.explanation === "string" ? input.explanation : ""
      };
      const id = input.id || JSON.stringify([record.kind, record.level, record.wordId, record.prompt, record.expected]);
      return mutate(d => {
        const stats = daily(d,at); stats.attempts++;
        if (input.correct === true) stats.correct++;
        const prior = d.mistakes[id];
        if (input.correct === true) {
          if (prior) {
            prior.lastCorrectAt = at;
            if (input.retry) prior.resolvedAt = at;
          }
        } else {
          d.mistakes[id] = {...record, id, count:(prior?.count||0)+1, firstWrongAt:prior?.firstWrongAt||at,
            lastWrongAt:at, resolvedAt:null, lastCorrectAt:prior?.lastCorrectAt||null};
          flag(d,record.wordId,at);
        }
      });
    }
    function rateWord(id, rating) {
      if (!id || !["again","hard","good","easy"].includes(rating)) return false;
      const at = now();
      return mutate(d => {
        seed(d,id,at);
        const r = d.reviews[id];
        const step = Number.isInteger(r.step) ? r.step : -1;
        let interval;
        if (rating === "again") {
          r.step = -1; interval = 10 * MINUTE / DAY; r.lapses = (r.lapses||0)+1;
        } else if (rating === "hard") {
          r.step = Math.max(-1,step-1); interval = Math.max(1, (r.intervalDays||1)/2);
        } else {
          r.step = Math.min(intervals.length-1, Math.max(0,step+(rating === "easy" ? 2 : 1)));
          interval = intervals[r.step];
        }
        r.intervalDays = interval;
        r.dueAt = at + interval * DAY;
        r.lastReviewAt = at;
        daily(d,at).reviews++;
      });
    }
    return {
      useAccount(uid) {
        key = typeof uid === "string" && uid ? "hsk:study:v1:"+encodeURIComponent(uid) : "";
        data = empty(); dirty = false; error = ""; return copy(load());
      },
      snapshot() { return copy(load()); },
      error() { return error; },
      isLocalOnly() { return load().localOnly; },
      enterLocalMode(known) {
        return mutate(d => { d.known = {...boolMap(known), ...d.known}; d.localOnly = true; });
      },
      backupKnown(known) {
        if (load().localOnly) return false;
        return mutate(d => { d.known = boolMap(known); });
      },
      patchKnown(patch) { return mutate(d => { d.known = {...d.known, ...boolMap(patch)}; d.localOnly = true; }); },
      seedKnown(ids) {
        const reviews = load().reviews;
        if (!Array.isArray(ids) || !ids.some(id => id && !Object.prototype.hasOwnProperty.call(reviews,id))) return true;
        return mutate(d => { const at = now(); ids.forEach(id => seed(d,id,at)); });
      },
      wordKnown(id, value) {
        if (!id) return false;
        return mutate(d => { const at = now(); if (value) seed(d,id,at+DAY); else flag(d,id,at); });
      },
      record, rateWord,
      // Đếm kỹ năng riêng, không đánh đồng tự đối chiếu/ASR với đáp án đúng-sai.
      recordSkill(kind, result = {}) {
        if (!["writing","speaking"].includes(kind)) return false;
        return mutate(d => {
          const stats = daily(d);
          const add = (key, n = 1) => { stats[key] = (Number(stats[key]) || 0) + n; };
          if (kind === "writing") {
            add("writingChars");
            if (result.checked === true) {
              add("writingChecked");
              add("writingMistakes", Math.max(0, Math.floor(Number(result.mistakes) || 0)));
            }
          } else {
            add("speakingAttempts");
            if (result.matched === true) add("speakingMatches");
          }
        });
      },
      recordTime(ms) {
        if (!Number.isFinite(ms) || ms <= 0) return false;
        return mutate(d => { daily(d).timeMs += Math.min(ms, 60000); });
      },
      dayKey,
      dueIds() {
        const d = load(), at = now();
        return Object.entries(d.reviews).filter(([,r]) => Number.isFinite(r?.dueAt) && r.dueAt <= at)
          .sort((a,b)=>a[1].dueAt-b[1].dueAt).map(([id])=>id);
      }
    };
  }
  let storage = null;
  try { storage = root.localStorage; } catch (_) {}
  root.HSKStudy = createStudyStore(storage);
  root.HSKStudyCreate = createStudyStore;
})(window);
