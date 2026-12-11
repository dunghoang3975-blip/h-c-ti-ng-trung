/*
 * DỮ LIỆU GAME: TÌM LỖI SAI — HSK 2
 * Mỗi bài đầy đủ khoảng 20 câu, xếp từ dễ đến khó (capdo: "de" | "trungbinh" | "kho").
 *
 * ĐỊNH DẠNG MỘT CÂU:
 * {
 *   id: "loi-hsk2-01",               // Mã câu duy nhất
 *   capdo: "de",                     // Mức độ: "de" | "trungbinh" | "kho"
 *   cau: "...",                      // Câu tiếng Trung có đánh dấu 4 vị trí (A)(B)(C)(D)
 *   pinyin: "...",                   // Pinyin của câu (tùy chọn)
 *   dapan: ["...", "...", "...", "..."], // 4 đoạn tương ứng A, B, C, D
 *   dung: 0,                         // Vị trí đáp án đúng (0=A, 1=B, 2=C, 3=D)
 *   causua: "...",                   // Câu đúng sau khi sửa
 *   giaithich: "Giải thích lỗi sai bằng tiếng Việt..."
 * }
 */
window.NGU_PHAP_GAME_DATA = window.NGU_PHAP_GAME_DATA || {};
window.NGU_PHAP_GAME_DATA["loi_hsk2"] = [
  {
    id: "loi-hsk2-01",
    capdo: "de",
    cau: "哥哥(A) 比(B) 我(C) 很高(D)。",
    pinyin: "Gēge bǐ wǒ hěn gāo.",
    dapan: ["哥哥", "比", "我", "很高"],
    dung: 3,
    causua: "哥哥比我高得多。",
    giaithich: "Trong câu so sánh chữ '比', trước tính từ không dùng phó từ mức độ như '很', '非常'; muốn nhấn mạnh dùng '高得多' hoặc '高一点儿'."
  },
  {
    id: "loi-hsk2-02",
    capdo: "trungbinh",
    cau: "他(A) 跑(B) 得(C) 很慢地(D)。",
    pinyin: "Tā pǎo de hěn màn de.",
    dapan: ["他", "跑", "得", "很慢地"],
    dung: 3,
    causua: "他跑得很慢。",
    giaithich: "Sau bổ ngữ trạng thái '跑得' chỉ cần tính từ ('很慢'), không thêm trợ từ kết cấu '地'."
  }
  // TODO: Điền thêm các câu 03–20 (từ dễ đến khó) tại đây.
];
