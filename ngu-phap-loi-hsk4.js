/*
 * DỮ LIỆU GAME: TÌM LỖI SAI — HSK 4
 * Mỗi bài đầy đủ khoảng 20 câu, xếp từ dễ đến khó (capdo: "de" | "trungbinh" | "kho").
 *
 * ĐỊNH DẠNG MỘT CÂU:
 * {
 *   id: "loi-hsk4-01",               // Mã câu duy nhất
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
window.NGU_PHAP_GAME_DATA["loi_hsk4"] = [
  {
    id: "loi-hsk4-01",
    capdo: "de",
    cau: "会议(A) 延期了(B)，却(C) 她觉得这是一件好事(D)。",
    pinyin: "Huìyì yánqī le, què tā juéde zhè shì yí jiàn hǎoshì.",
    dapan: ["会议", "延期了", "却", "她觉得这是一件好事"],
    dung: 2,
    causua: "会议延期了，她却觉得这是一件好事。",
    giaithich: "'却' là phó từ chuyển ngoặt, bắt buộc phải đặt SAU chủ ngữ ('她却觉得……'), không đặt trước chủ ngữ như liên từ '但是'."
  },
  {
    id: "loi-hsk4-02",
    capdo: "trungbinh",
    cau: "这扇门(A) 叫(B) 关上(C) 了(D)。",
    pinyin: "Zhè shàn mén jiào guānshàng le.",
    dapan: ["这扇门", "叫", "关上", "了"],
    dung: 1,
    causua: "这扇门叫小明给关上了。（或：这扇门被关上了。）",
    giaithich: "Trong câu bị động khẩu ngữ với '叫' hoặc '让', bắt buộc phải nêu rõ tân ngữ gây ra hành động ngay sau '叫/让'; nếu lược bỏ tác nhân thì phải dùng '被'."
  }
  // TODO: Điền thêm các câu 03–20 (từ dễ đến khó) tại đây.
];
