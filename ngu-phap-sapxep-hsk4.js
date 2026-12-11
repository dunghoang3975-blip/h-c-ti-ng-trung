/*
 * DỮ LIỆU GAME: SẮP XẾP CÂU — HSK 4
 * Mỗi bài đầy đủ khoảng 20 câu, xếp từ dễ đến khó (capdo: "de" | "trungbinh" | "kho").
 *
 * ĐỊNH DẠNG MỘT CÂU:
 * {
 *   id: "sapxep-hsk4-01",            // Mã câu duy nhất
 *   capdo: "de",                     // Mức độ: "de" | "trungbinh" | "kho"
 *   goiy: "...",                     // Gợi ý nghĩa tiếng Việt (tùy chọn)
 *   tu: ["...", "..."],              // Mảng các mảnh từ theo ĐÚNG THỨ TỰ (game sẽ tự xáo trộn khi hiển thị)
 *   dapan: "...",                    // Câu đáp án đúng ghép lại
 *   pinyin: "...",                   // Pinyin câu đúng
 *   giaithich: "Giải thích trật tự ngữ pháp bằng tiếng Việt..."
 * }
 */
window.NGU_PHAP_GAME_DATA = window.NGU_PHAP_GAME_DATA || {};
window.NGU_PHAP_GAME_DATA["sapxep_hsk4"] = [
  {
    id: "sapxep-hsk4-01",
    capdo: "de",
    goiy: "Chỉ đọc sách không bằng tự mình đi thực tập một lần.",
    tu: ["光看书", "不如", "自己", "亲自", "去实习一次", "。"],
    dapan: "光看书不如自己亲自去实习一次。",
    pinyin: "Guāng kànshū bùrú zìjǐ qīnzì qù shíxí yí cì.",
    giaithich: "Cấu trúc so sánh 'A不如B' (A không bằng B): 光看书 + 不如 + 自己亲自去实习一次."
  },
  {
    id: "sapxep-hsk4-02",
    capdo: "trungbinh",
    goiy: "Tôi lại đọc quyển sách này thêm hai ngày nữa.",
    tu: ["我", "又把", "这本书", "看了", "两天", "。"],
    dapan: "我又把这本书看了两天。",
    pinyin: "Wǒ yòu bǎ zhè běn shū kàn le liǎng tiān.",
    giaithich: "Câu chữ '把' kèm bổ ngữ thời lượng: Chủ ngữ + (又)把 + Tân ngữ + Động từ + 了 + Thời lượng."
  }
  // TODO: Điền thêm các câu 03–20 (từ dễ đến khó) tại đây.
];
