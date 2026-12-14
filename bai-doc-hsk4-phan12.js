/*
 * KHUNG DỮ LIỆU BÀI ĐỌC PHẦN 1 & PHẦN 2 — HSK 4 (4A & 4B)
 * Phần 3 dùng dữ liệu đang có trong bai-doc-hsk4a.js và bai-doc-hsk4b.js (giữ nguyên).
 *
 * CÁCH ĐIỀN DỮ LIỆU SAU NÀY:
 * Mỗi bài có key là số bài ("1".."10" cho 4A, "11".."20" cho 4B), gồm phan1 và phan2.
 * Mỗi phần là mảng các đoạn bài đọc theo đúng mẫu của bai-doc-hsk4a.js:
 *
 *   "1": {
 *     phan1: [
 *       {
 *         id: 1,
 *         title: "Phần 1 · Đoạn 1",
 *         type: "dialogue", // hoặc "narrative"
 *         zhBlock: "A：你好！\nB：你好！",
 *         pyBlock: "A: Nǐ hǎo!\nB: Nǐ hǎo!",
 *         lines: [
 *           { speaker: "A", speakerPy: "A", zh: "你好！", py: "Nǐ hǎo!" },
 *           { speaker: "B", speakerPy: "B", zh: "你好！", py: "Nǐ hǎo!" }
 *         ]
 *       }
 *     ],
 *     phan2: []
 *   }
 *
 * Nếu phan1 hoặc phan2 là mảng rỗng [], web sẽ tự động hiển thị "Sắp ra mắt".
 */

const HSK4_READINGS_EXTRA = {
  "1": {
    phan1: [],
    phan2: []
  }
};
