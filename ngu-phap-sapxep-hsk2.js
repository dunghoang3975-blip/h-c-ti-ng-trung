/*
 * DỮ LIỆU GAME: SẮP XẾP CÂU — HSK 2
 * Mỗi bài đầy đủ khoảng 20 câu, xếp từ dễ đến khó (capdo: "de" | "trungbinh" | "kho").
 *
 * ĐỊNH DẠNG MỘT CÂU:
 * {
 *   id: "sapxep-hsk2-01",            // Mã câu duy nhất
 *   capdo: "de",                     // Mức độ: "de" | "trungbinh" | "kho"
 *   goiy: "...",                     // Gợi ý nghĩa tiếng Việt (tùy chọn)
 *   tu: ["...", "..."],              // Mảng các mảnh từ theo ĐÚNG THỨ TỰ (game sẽ tự xáo trộn khi hiển thị)
 *   dapan: "...",                    // Câu đáp án đúng ghép lại
 *   pinyin: "...",                   // Pinyin câu đúng
 *   giaithich: "Giải thích trật tự ngữ pháp bằng tiếng Việt..."
 * }
 */
window.NGU_PHAP_GAME_DATA = window.NGU_PHAP_GAME_DATA || {};
window.NGU_PHAP_GAME_DATA["sapxep_hsk2"] = [
  {
    id: "sapxep-hsk2-01",
    capdo: "de",
    goiy: "Hôm nay nóng hơn hôm qua một chút.",
    tu: ["今天", "比", "昨天", "热", "一点儿", "。"],
    dapan: "今天比昨天热一点儿。",
    pinyin: "Jīntiān bǐ zuótiān rè yìdiǎnr.",
    giaithich: "Câu so sánh chữ '比': A (今天) + 比 + B (昨天) + Tính từ (热) + 一点儿."
  },
  {
    id: "sapxep-hsk2-02",
    capdo: "trungbinh",
    goiy: "Anh ấy nói tiếng Trung rất tốt.",
    tu: ["他", "说汉语", "说得", "很好", "。"],
    dapan: "他说汉语说得很好。",
    pinyin: "Tā shuō Hànyǔ shuō de hěn hǎo.",
    giaithich: "Khi động từ mang tân ngữ ('说汉语') đi với bổ ngữ trạng thái '得', cần lặp lại động từ: 说汉语 + 说得很好."
  }
  // TODO: Điền thêm các câu 03–20 (từ dễ đến khó) tại đây.
];
