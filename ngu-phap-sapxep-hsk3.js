/*
 * DỮ LIỆU GAME: SẮP XẾP CÂU — HSK 3
 * Mỗi bài đầy đủ khoảng 20 câu, xếp từ dễ đến khó (capdo: "de" | "trungbinh" | "kho").
 *
 * ĐỊNH DẠNG MỘT CÂU:
 * {
 *   id: "sapxep-hsk3-01",            // Mã câu duy nhất
 *   capdo: "de",                     // Mức độ: "de" | "trungbinh" | "kho"
 *   goiy: "...",                     // Gợi ý nghĩa tiếng Việt (tùy chọn)
 *   tu: ["...", "..."],              // Mảng các mảnh từ theo ĐÚNG THỨ TỰ (game sẽ tự xáo trộn khi hiển thị)
 *   dapan: "...",                    // Câu đáp án đúng ghép lại
 *   pinyin: "...",                   // Pinyin câu đúng
 *   giaithich: "Giải thích trật tự ngữ pháp bằng tiếng Việt..."
 * }
 */
window.NGU_PHAP_GAME_DATA = window.NGU_PHAP_GAME_DATA || {};
window.NGU_PHAP_GAME_DATA["sapxep_hsk3"] = [
  {
    id: "sapxep-hsk3-01",
    capdo: "de",
    goiy: "Xin hãy đặt hộ chiếu lên trên bàn.",
    tu: ["请", "把", "护照", "放在", "桌子上", "。"],
    dapan: "请把护照放在桌子上。",
    pinyin: "Qǐng bǎ hùzhào fàng zài zhuōzi shàng.",
    giaithich: "Câu chữ '把': 请 + 把 + Tân ngữ (护照) + Động từ + 在 + Vị trí (桌子上)."
  },
  {
    id: "sapxep-hsk3-02",
    capdo: "trungbinh",
    goiy: "Ngoài uống trà ra, anh ấy còn thích uống cà phê.",
    tu: ["除了", "喝茶", "以外，", "他", "还喜欢", "喝咖啡", "。"],
    dapan: "除了喝茶以外，他还喜欢喝咖啡。",
    pinyin: "Chúle hēchá yǐwài, tā hái xǐhuan hē kāfēi.",
    giaithich: "Cấu trúc '除了……以外，……还……' diễn tả bổ sung thêm ngoài đối tượng đã nêu."
  }
  // TODO: Điền thêm các câu 03–20 (từ dễ đến khó) tại đây.
];
