/*
 * DỮ LIỆU GAME: DỊCH VIỆT ⇄ TRUNG — HSK 2
 * Mỗi bài đầy đủ khoảng 20 câu, xếp từ dễ đến khó (capdo: "de" | "trungbinh" | "kho").
 * Hỗ trợ 2 chiều: chieu: "vi-zh" (Việt → Trung) và "zh-vi" (Trung → Việt).
 *
 * ĐỊNH DẠNG MỘT CÂU:
 * {
 *   id: "dich-hsk2-01",              // Mã câu duy nhất
 *   capdo: "de",                     // Mức độ: "de" | "trungbinh" | "kho"
 *   chieu: "vi-zh",                  // Chiều dịch: "vi-zh" | "zh-vi"
 *   debai: "...",                    // Câu gốc cần dịch
 *   pinyinDe: "",                    // Pinyin câu đề bài (dùng khi chieu là "zh-vi")
 *   dapan: ["...", "...", "...", "..."], // 4 lựa chọn cho chế độ Chọn đáp án
 *   dung: 0,                         // Vị trí đáp án đúng (0=A, 1=B, 2=C, 3=D)
 *   dapanMau: "...",                 // Đáp án mẫu
 *   chapNhan: ["..."],               // Các cách viết hợp lệ khi Tự điền (tùy chọn)
 *   pinyinMau: "...",                // Pinyin của câu tiếng Trung
 *   giaithich: "Giải thích cấu trúc ngữ pháp bằng tiếng Việt..."
 * }
 */
window.NGU_PHAP_GAME_DATA = window.NGU_PHAP_GAME_DATA || {};
window.NGU_PHAP_GAME_DATA["dich_hsk2"] = [
  {
    id: "dich-hsk2-01",
    capdo: "de",
    chieu: "vi-zh",
    debai: "Anh trai cao hơn tôi một chút.",
    pinyinDe: "",
    dapan: [
      "哥哥比我很高。",
      "哥哥比我高一点儿。",
      "我比哥哥高一点儿。",
      "哥哥高比我一点儿。"
    ],
    dung: 1,
    dapanMau: "哥哥比我高一点儿。",
    chapNhan: ["哥哥比我高一点", "哥哥比我高一点儿"],
    pinyinMau: "Gēge bǐ wǒ gāo yìdiǎnr.",
    giaithich: "So sánh hơn mức độ nhẹ dùng 'A + 比 + B + Tính từ + 一点儿'."
  },
  {
    id: "dich-hsk2-02",
    capdo: "trungbinh",
    chieu: "zh-vi",
    debai: "虽然天气很冷，但是他还去跑步。",
    pinyinDe: "Suīrán tiānqì hěn lěng, dànshì tā hái qù pǎobù.",
    dapan: [
      "Vì trời rất lạnh nên anh ấy không chạy bộ.",
      "Nếu trời lạnh thì anh ấy sẽ đi chạy bộ.",
      "Tuy thời tiết rất lạnh nhưng anh ấy vẫn đi chạy bộ.",
      "Thời tiết càng lúc càng lạnh, anh ấy thích chạy bộ."
    ],
    dung: 2,
    dapanMau: "Tuy thời tiết rất lạnh nhưng anh ấy vẫn đi chạy bộ.",
    chapNhan: ["Mặc dù trời rất lạnh nhưng anh ấy vẫn đi chạy bộ"],
    pinyinMau: "Suīrán tiānqì hěn lěng, dànshì tā hái qù pǎobù.",
    giaithich: "Câu phức chuyển ngoặt '虽然……，但是……' (tuy... nhưng...)."
  }
  // TODO: Điền thêm các câu 03–20 (từ dễ đến khó, xen kẽ 2 chiều vi-zh và zh-vi) tại đây.
];
