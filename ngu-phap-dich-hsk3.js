/*
 * DỮ LIỆU GAME: DỊCH VIỆT ⇄ TRUNG — HSK 3
 * Mỗi bài đầy đủ khoảng 20 câu, xếp từ dễ đến khó (capdo: "de" | "trungbinh" | "kho").
 * Hỗ trợ 2 chiều: chieu: "vi-zh" (Việt → Trung) và "zh-vi" (Trung → Việt).
 *
 * ĐỊNH DẠNG MỘT CÂU:
 * {
 *   id: "dich-hsk3-01",              // Mã câu duy nhất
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
window.NGU_PHAP_GAME_DATA["dich_hsk3"] = [
  {
    id: "dich-hsk3-01",
    capdo: "de",
    chieu: "vi-zh",
    debai: "Tiếng Trung càng học càng thú vị.",
    pinyinDe: "",
    dapan: [
      "中文越学越有意思。",
      "中文一边学一边有意思。",
      "中文又学又有意思。",
      "中文很学很有意思。"
    ],
    dung: 0,
    dapanMau: "中文越学越有意思。",
    chapNhan: ["汉语越学越有意思", "中文越学越有意思"],
    pinyinMau: "Zhōngwén yuè xué yuè yǒuyìsi.",
    giaithich: "Cấu trúc '越 A 越 B' diễn tả mức độ tăng tiến theo điều kiện (càng học càng thú vị)."
  },
  {
    id: "dich-hsk3-02",
    capdo: "trungbinh",
    chieu: "zh-vi",
    debai: "我把作业做完了才去看电影。",
    pinyinDe: "Wǒ bǎ zuòyè zuòwán le cái qù kàn diànyǐng.",
    dapan: [
      "Tôi vừa làm bài tập vừa xem phim.",
      "Tôi chưa làm bài tập đã đi xem phim.",
      "Tôi làm xong bài tập rồi mới đi xem phim.",
      "Tôi xem phim xong mới bắt đầu làm bài tập."
    ],
    dung: 2,
    dapanMau: "Tôi làm xong bài tập rồi mới đi xem phim.",
    chapNhan: ["Tôi làm xong bài tập mới đi xem phim"],
    pinyinMau: "Wǒ bǎ zuòyè zuòwán le cái qù kàn diànyǐng.",
    giaithich: "Kết hợp câu chữ '把' ('把作业做完了') và phó từ '才' (rồi mới) biểu thị điều kiện hoàn thành trước."
  }
  // TODO: Điền thêm các câu 03–20 (từ dễ đến khó, xen kẽ 2 chiều vi-zh và zh-vi) tại đây.
];
