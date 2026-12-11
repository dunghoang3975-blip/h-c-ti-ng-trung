/*
 * DỮ LIỆU GAME: DỊCH VIỆT ⇄ TRUNG — HSK 1
 * Mỗi bài đầy đủ khoảng 20 câu, xếp từ dễ đến khó (capdo: "de" | "trungbinh" | "kho").
 * Hỗ trợ 2 chiều: chieu: "vi-zh" (Việt → Trung) và "zh-vi" (Trung → Việt).
 *
 * ĐỊNH DẠNG MỘT CÂU:
 * {
 *   id: "dich-hsk1-01",              // Mã câu duy nhất
 *   capdo: "de",                     // Mức độ: "de" | "trungbinh" | "kho"
 *   chieu: "vi-zh",                  // Chiều dịch: "vi-zh" | "zh-vi"
 *   debai: "Tôi rất thích uống trà.", // Câu gốc cần dịch
 *   pinyinDe: "",                    // Pinyin câu đề bài (dùng khi chieu là "zh-vi")
 *   dapan: ["...", "...", "...", "..."], // 4 lựa chọn cho chế độ Chọn đáp án
 *   dung: 0,                         // Vị trí đáp án đúng (0=A, 1=B, 2=C, 3=D)
 *   dapanMau: "我很喜欢喝茶。",        // Đáp án mẫu (dùng cho cả 2 chế độ Chọn và Tự điền)
 *   chapNhan: ["我很喜欢喝茶"],       // Các cách viết hợp lệ khi Tự điền (tùy chọn)
 *   pinyinMau: "Wǒ hěn xǐhuan hēchá.", // Pinyin của câu tiếng Trung
 *   giaithich: "Giải thích cấu trúc ngữ pháp bằng tiếng Việt..."
 * }
 */
window.NGU_PHAP_GAME_DATA = window.NGU_PHAP_GAME_DATA || {};
window.NGU_PHAP_GAME_DATA["dich_hsk1"] = [
  {
    id: "dich-hsk1-01",
    capdo: "de",
    chieu: "vi-zh",
    debai: "Tôi rất thích uống trà.",
    pinyinDe: "",
    dapan: [
      "我很喜欢喝茶。",
      "我喝茶很喜欢。",
      "我喜欢很喝茶。",
      "茶我很喜欢喝。"
    ],
    dung: 0,
    dapanMau: "我很喜欢喝茶。",
    chapNhan: ["我很喜欢喝茶"],
    pinyinMau: "Wǒ hěn xǐhuan hēchá.",
    giaithich: "Cấu trúc 'Chủ ngữ + 很喜欢 + Động từ + Tân ngữ': 我很喜欢喝茶。"
  },
  {
    id: "dich-hsk1-02",
    capdo: "trungbinh",
    chieu: "zh-vi",
    debai: "明天上午九点我去医院。",
    pinyinDe: "Míngtiān shàngwǔ jiǔ diǎn wǒ qù yīyuàn.",
    dapan: [
      "Hôm qua lúc 9 giờ sáng tôi đến bệnh viện.",
      "9 giờ sáng mai tôi đi bệnh viện.",
      "9 giờ tối mai tôi ở bệnh viện.",
      "Sáng mai tôi đi trường học lúc 9 giờ."
    ],
    dung: 1,
    dapanMau: "9 giờ sáng mai tôi đi bệnh viện.",
    chapNhan: ["Sáng mai 9 giờ tôi đi bệnh viện", "9 giờ sáng mai tôi đến bệnh viện"],
    pinyinMau: "Míngtiān shàngwǔ jiǔ diǎn wǒ qù yīyuàn.",
    giaithich: "Thời gian tiếng Trung sắp xếp từ lớn đến nhỏ: 明天 (ngày mai) → 上午 (buổi sáng) → 九点 (9 giờ)."
  }
  // TODO: Điền thêm các câu 03–20 (từ dễ đến khó, xen kẽ 2 chiều vi-zh và zh-vi) tại đây.
];
