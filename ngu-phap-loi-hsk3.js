/*
 * DỮ LIỆU GAME: TÌM LỖI SAI — HSK 3
 * Mỗi bài đầy đủ khoảng 20 câu, xếp từ dễ đến khó (capdo: "de" | "trungbinh" | "kho").
 *
 * ĐỊNH DẠNG MỘT CÂU:
 * {
 *   id: "loi-hsk3-01",               // Mã câu duy nhất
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
window.NGU_PHAP_GAME_DATA["loi_hsk3"] = [
  {
    id: "loi-hsk3-01",
    capdo: "de",
    cau: "我(A) 把(B) 房间(C) 打扫(D)。",
    pinyin: "Wǒ bǎ fángjiān dǎsǎo.",
    dapan: ["我", "把", "房间", "打扫"],
    dung: 3,
    causua: "我把房间打扫干净了。",
    giaithich: "Trong câu chữ '把', động từ không thể đứng trơ một mình mà cần có thành phần khác đi kèm (bổ ngữ kết quả '干净', '了' hoặc động từ láy)."
  },
  {
    id: "loi-hsk3-02",
    capdo: "trungbinh",
    cau: "虽然(A) 下雨了(B)，所以(C) 我们还是去爬山了(D)。",
    pinyin: "Suīrán xiàyǔ le, suǒyǐ wǒmen háishi qù páshān le.",
    dapan: ["虽然", "下雨了", "所以", "我们还是去爬山了"],
    dung: 2,
    causua: "虽然下雨了，但是我们还是去爬山了。",
    giaithich: "'虽然' (tuy rằng) phải đi cặp với '但是/可是' (nhưng), không đi với '所以' (cho nên)."
  }
  // TODO: Điền thêm các câu 03–20 (từ dễ đến khó) tại đây.
];
