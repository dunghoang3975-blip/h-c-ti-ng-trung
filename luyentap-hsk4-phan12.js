/*
 * KHUNG DỮ LIỆU LUYỆN TẬP PHẦN 1 & PHẦN 2 — HSK 4 (4A & 4B)
 * - Phần 1: luyện tập cho nửa từ đầu của bài.
 * - Phần 2: luyện tập cho nửa từ sau của bài.
 * - Phần 3: dùng bài luyện tập đang có trong luyentap-hsk4a-*.js và luyentap-hsk4b-*.js (giữ nguyên).
 *
 * CÁCH ĐIỀN DỮ LIỆU SAU NÀY:
 * Mỗi bài có key là số bài ("1".."10" cho 4A, "11".."20" cho 4B), gồm phan1 và phan2.
 * Mỗi phần là một object có 3 mục nghe, nguphap, dochieu giống hệt luyentap-hsk4a-bai1-3.js:
 *
 *   "1": {
 *     phan1: {
 *       sach: "HSK4A",
 *       bai: 1,
 *       tieude: "Chúng tôi đã đến Trung Quốc học tập · Phần 1",
 *       nghe: {
 *         doan: "Đoạn hội thoại / bài nghe chữ Hán...",
 *         pinyin: "Pinyin đoạn nghe...",
 *         nghia: "Dịch nghĩa tiếng Việt...",
 *         cauhoi: [
 *           {
 *             cauhoi: "Câu hỏi tiếng Trung?",
 *             dapan: ["Đáp án A", "Đáp án B", "Đáp án C", "Đáp án D"],
 *             dung: 0, // 0=A, 1=B, 2=C, 3=D
 *             giaithich: "Giải thích tiếng Việt..."
 *           }
 *         ]
 *       },
 *       nguphap: [
 *         {
 *           cauhoi: "Câu hỏi ngữ pháp...",
 *           dapan: ["A", "B", "C", "D"],
 *           dung: 1,
 *           giaithich: "Giải thích tiếng Việt..."
 *         }
 *       ],
 *       dochieu: {
 *         doan: "Đoạn đọc hiểu chữ Hán...",
 *         pinyin: "Pinyin đoạn đọc hiểu...",
 *         cauhoi: [
 *           {
 *             cauhoi: "Câu hỏi đọc hiểu?",
 *             dapan: ["A", "B", "C", "D"],
 *             dung: 2,
 *             giaithich: "Giải thích tiếng Việt..."
 *           }
 *         ]
 *       }
 *     },
 *     phan2: null
 *   }
 *
 * Nếu phan1 hoặc phan2 là null (hoặc thiếu mục nghe/nguphap/dochieu), web sẽ hiện "Sắp ra mắt".
 */

const LUYENTAP_HSK4_PHAN12 = {
  "1": {
    phan1: null,
    phan2: null
  }
};
