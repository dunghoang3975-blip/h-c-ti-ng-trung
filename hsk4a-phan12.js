/*
 * KHUNG DỮ LIỆU PHẦN 1 & PHẦN 2 — HSK 4A (Bài 1 đến Bài 10)
 * Gộp cả Bài đọc (baidoc) và Luyện tập (luyentap) của Phần 1, Phần 2 vào 1 file duy nhất.
 * Phần 3 dùng dữ liệu hiện có trong bai-doc-hsk4a.js và luyentap-hsk4a-*.js (giữ nguyên).
 *
 * MẪU ĐIỀN DỮ LIỆU CHO MỖI BÀI ("1" .. "10"):
 *   "1": {
 *     baidoc: {
 *       phan1: [
 *         {
 *           id: 1,
 *           title: "Phần 1 · Đoạn 1",
 *           type: "dialogue", // hoặc "narrative"
 *           zhBlock: "A：你好！\nB：你好！",
 *           pyBlock: "A: Nǐ hǎo!\nB: Nǐ hǎo!",
 *           lines: [
 *             { speaker: "A", speakerPy: "A", zh: "你好！", py: "Nǐ hǎo!" }
 *           ]
 *         }
 *       ],
 *       phan2: []
 *     },
 *     luyentap: {
 *       phan1: {
 *         sach: "HSK4A",
 *         bai: 1,
 *         tieude: "Tiêu đề bài · Phần 1",
 *         nghe: {
 *           doan: "Đoạn nghe chữ Hán...",
 *           pinyin: "Pinyin đoạn nghe...",
 *           nghia: "Nghĩa tiếng Việt...",
 *           cauhoi: [{ cauhoi: "...", dapan: ["A", "B", "C", "D"], dung: 0, giaithich: "..." }]
 *         },
 *         nguphap: [{ cauhoi: "...", dapan: ["A", "B", "C", "D"], dung: 1, giaithich: "..." }],
 *         dochieu: {
 *           doan: "Đoạn đọc hiểu chữ Hán...",
 *           pinyin: "Pinyin đoạn đọc hiểu...",
 *           cauhoi: [{ cauhoi: "...", dapan: ["A", "B", "C", "D"], dung: 2, giaithich: "..." }]
 *         }
 *       },
 *       phan2: null
 *     }
 *   }
 *
 * Khi phan1 / phan2 để trống ([] hoặc null), web tự động hiển thị "Sắp ra mắt".
 */

const HSK4A_PHAN12 = {
  "1": { baidoc: { phan1: [], phan2: [] }, luyentap: { phan1: null, phan2: null } },
  "2": { baidoc: { phan1: [], phan2: [] }, luyentap: { phan1: null, phan2: null } },
  "3": { baidoc: { phan1: [], phan2: [] }, luyentap: { phan1: null, phan2: null } },
  "4": { baidoc: { phan1: [], phan2: [] }, luyentap: { phan1: null, phan2: null } },
  "5": { baidoc: { phan1: [], phan2: [] }, luyentap: { phan1: null, phan2: null } },
  "6": { baidoc: { phan1: [], phan2: [] }, luyentap: { phan1: null, phan2: null } },
  "7": { baidoc: { phan1: [], phan2: [] }, luyentap: { phan1: null, phan2: null } },
  "8": { baidoc: { phan1: [], phan2: [] }, luyentap: { phan1: null, phan2: null } },
  "9": { baidoc: { phan1: [], phan2: [] }, luyentap: { phan1: null, phan2: null } },
  "10": { baidoc: { phan1: [], phan2: [] }, luyentap: { phan1: null, phan2: null } }
};
