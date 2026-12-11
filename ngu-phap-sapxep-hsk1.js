/*
 * DỮ LIỆU GAME: SẮP XẾP CÂU — HSK 1
 * Mỗi bài đầy đủ khoảng 20 câu, xếp từ dễ đến khó (capdo: "de" | "trungbinh" | "kho").
 *
 * ĐỊNH DẠNG MỘT CÂU:
 * {
 *   id: "sapxep-hsk1-01",            // Mã câu duy nhất
 *   capdo: "de",                     // Mức độ: "de" | "trungbinh" | "kho"
 *   goiy: "Tôi là sinh viên đại học.", // Gợi ý nghĩa tiếng Việt (tùy chọn)
 *   tu: ["我", "是", "大学生", "。"], // Mảng các mảnh từ theo ĐÚNG THỨ TỰ (game sẽ tự xáo trộn khi hiển thị)
 *   dapan: "我是大学生。",             // Câu đáp án đúng ghép lại
 *   pinyin: "Wǒ shì dàxuéshēng.",    // Pinyin câu đúng
 *   giaithich: "Giải thích trật tự ngữ pháp bằng tiếng Việt..."
 * }
 */
window.NGU_PHAP_GAME_DATA = window.NGU_PHAP_GAME_DATA || {};
window.NGU_PHAP_GAME_DATA["sapxep_hsk1"] = [
  {
    id: "sapxep-hsk1-01",
    capdo: "de",
    goiy: "Hôm nay tôi đi trường học.",
    tu: ["我", "今天", "去", "学校", "。"],
    dapan: "我今天去学校。",
    pinyin: "Wǒ jīntiān qù xuéxiào.",
    giaithich: "Trật tự cơ bản: Chủ ngữ (我) + Thời gian (今天) + Động từ (去) + Tân ngữ (学校)."
  },
  {
    id: "sapxep-hsk1-02",
    capdo: "trungbinh",
    goiy: "Cô ấy đọc sách ở thư viện.",
    tu: ["她", "在", "图书馆", "看书", "。"],
    dapan: "她在图书馆看书。",
    pinyin: "Tā zài túshūguǎn kànshū.",
    giaithich: "Trạng ngữ chỉ địa điểm '在 + nơi chốn' đặt trước động từ: 她 + 在图书馆 + 看书。"
  }
  // TODO: Điền thêm các câu 03–20 (từ dễ đến khó) tại đây.
];
