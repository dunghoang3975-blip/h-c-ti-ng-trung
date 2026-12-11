/*
 * DỮ LIỆU GAME: DỊCH VIỆT ⇄ TRUNG — HSK 4
 * Mỗi bài đầy đủ khoảng 20 câu, xếp từ dễ đến khó (capdo: "de" | "trungbinh" | "kho").
 * Hỗ trợ 2 chiều: chieu: "vi-zh" (Việt → Trung) và "zh-vi" (Trung → Việt).
 *
 * ĐỊNH DẠNG MỘT CÂU:
 * {
 *   id: "dich-hsk4-01",              // Mã câu duy nhất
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
window.NGU_PHAP_GAME_DATA["dich_hsk4"] = [
  {
    id: "dich-hsk4-01",
    capdo: "de",
    chieu: "vi-zh",
    debai: "Dù thời tiết có lạnh thế nào, anh ấy cũng kiên trì chạy bộ.",
    pinyinDe: "",
    dapan: [
      "虽然天气多冷，但是他坚持跑步。",
      "无论天气多冷，他都坚持跑步。",
      "因为天气多冷，所以他坚持跑步。",
      "不仅天气多冷，而且他坚持跑步。"
    ],
    dung: 1,
    dapanMau: "无论天气多冷，他都坚持跑步。",
    chapNhan: ["无论天气多么冷，他都坚持跑步", "不管天气多冷，他都坚持跑步"],
    pinyinMau: "Wúlùn tiānqì duō lěng, tā dōu jiānchí pǎobù.",
    giaithich: "Cấu trúc điều kiện không hạn chế '无论……，都/也……' (dù... thế nào đi nữa, cũng đều...)."
  },
  {
    id: "dich-hsk4-02",
    capdo: "trungbinh",
    chieu: "zh-vi",
    debai: "要是想真正了解中国，就不能只看课本，否则只能认识纸面上的中国。",
    pinyinDe: "Yàoshi xiǎng zhēnzhèng liǎojiě Zhōngguó, jiù bù néng zhǐ kàn kèběn, fǒuzé zhǐ néng rènshi zhǐmiàn shàng de Zhōngguó.",
    dapan: [
      "Chỉ cần đọc kỹ sách giáo khoa là có thể hiểu toàn bộ Trung Quốc.",
      "Vì không muốn hiểu Trung Quốc nên họ không đọc sách giáo khoa.",
      "Nếu muốn thật sự hiểu Trung Quốc thì không thể chỉ xem sách giáo khoa, nếu không chỉ biết Trung Quốc trên trang giấy.",
      "Dù có xem sách giáo khoa hay không thì cũng không thể hiểu Trung Quốc."
    ],
    dung: 2,
    dapanMau: "Nếu muốn thật sự hiểu Trung Quốc thì không thể chỉ xem sách giáo khoa, nếu không chỉ biết Trung Quốc trên trang giấy.",
    chapNhan: ["Nếu muốn thực sự hiểu Trung Quốc thì không thể chỉ đọc sách giáo khoa, nếu không chỉ biết Trung Quốc trên giấy"],
    pinyinMau: "Yàoshi xiǎng zhēnzhèng liǎojiě Zhōngguó, jiù bù néng zhǐ kàn kèběn, fǒuzé zhǐ néng rènshi zhǐmiàn shàng de Zhōngguó.",
    giaithich: "Câu phức giả thiết '要是……，就……，否则……' nêu điều kiện và hậu quả nếu làm ngược lại."
  }
  // TODO: Điền thêm các câu 03–20 (từ dễ đến khó, xen kẽ 2 chiều vi-zh và zh-vi) tại đây.
];
