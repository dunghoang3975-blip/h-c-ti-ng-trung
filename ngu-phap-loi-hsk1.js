/*
 * DỮ LIỆU GAME: TÌM LỖI SAI — HSK 1
 * Mỗi bài đầy đủ khoảng 20 câu, xếp từ dễ đến khó (capdo: "de" | "trungbinh" | "kho").
 *
 * ĐỊNH DẠNG MỘT CÂU:
 * {
 *   id: "loi-hsk1-01",               // Mã câu duy nhất
 *   capdo: "de",                     // Mức độ: "de" | "trungbinh" | "kho"
 *   cau: "我(A) 很(B) 喜欢(C) 吃苹果很(D)。", // Câu tiếng Trung có đánh dấu 4 vị trí (A)(B)(C)(D)
 *   pinyin: "Wǒ hěn xǐhuan chī píngguǒ hěn.", // Pinyin của câu (tùy chọn)
 *   dapan: ["我", "很", "喜欢", "吃苹果很"],   // 4 đoạn tương ứng A, B, C, D
 *   dung: 3,                         // Vị trí đáp án đúng (0=A, 1=B, 2=C, 3=D)
 *   causua: "我非常喜欢吃苹果。",        // Câu đúng sau khi sửa
 *   giaithich: "Giải thích lỗi sai bằng tiếng Việt..."
 * }
 */
window.NGU_PHAP_GAME_DATA = window.NGU_PHAP_GAME_DATA || {};
window.NGU_PHAP_GAME_DATA["loi_hsk1"] = [
  {
    id: "loi-hsk1-01",
    capdo: "de",
    cau: "我(A) 昨天(B) 不(C) 去(D) 学校。",
    pinyin: "Wǒ zuótiān bù qù xuéxiào.",
    dapan: ["我", "昨天", "不", "去"],
    dung: 2,
    causua: "我昨天没去学校。",
    giaithich: "Phủ định hành động đã xảy ra trong quá khứ ('昨天' — hôm qua) phải dùng '没' (没去), không dùng '不'."
  },
  {
    id: "loi-hsk1-02",
    capdo: "trungbinh",
    cau: "他(A) 在图书馆(B) 看书(C) 昨天(D)。",
    pinyin: "Tā zài túshūguǎn kànshū zuótiān.",
    dapan: ["他", "在图书馆", "看书", "昨天"],
    dung: 3,
    causua: "他昨天在图书馆看书。",
    giaithich: "Trạng ngữ chỉ thời gian ('昨天') trong tiếng Trung phải đặt trước động từ (trước hoặc sau chủ ngữ), không đặt cuối câu."
  }
  // TODO: Điền thêm các câu 03–20 (từ dễ đến khó) tại đây.
];
