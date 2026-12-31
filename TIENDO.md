# Tiến độ bổ sung luyện tập HSK4 (4A và 4B)

Mục tiêu mỗi bài có 3 phần, mỗi phần 30 câu nghe, 20 câu ngữ pháp, 20 câu đọc hiểu. Tổng 20 bài/60 phần/4.200 câu. Giữ bài đã đủ, bổ sung các phần thiếu. Giữ câu cũ nếu đúng; chỉnh phương án/mô tả khi cần để đáp án duy nhất. Bài đọc và Luyện tập dùng cùng nội dung đọc hiểu. Dữ liệu Firebase và cấu hình Firebase không thuộc phạm vi.

- Mỗi bài mới lưu trong tệp `hsk4-luyentap-bo-sung-baiNN.js` và nạp bằng `index.html`. Tệp chứa các đoạn/câu bổ sung, ghép với bài tập cũ qua `getHsk4ExpandedPractice` trong `app.js`. Riêng Bài 11 Phần 1 đã đầy đủ trong `hsk4b-phan12.js`.
- Dấu ✅ chỉ phần đạt đủ 30/20/20, đã kiểm tra cấu trúc câu và phản hồi đáp án. Số liệu các phần chưa đạt phản ánh dữ liệu ban đầu (nghe/ngữ pháp/đọc hiểu).
- Khi hoàn tất một bài, kiểm tra thực thi JS, số câu, đáp án, cách hiển thị và cập nhật bảng này trước khi commit/push riêng bài đó.
- Đã thêm điều khiển nghe, tạm dừng/tiếp tục và dừng cho các phần bổ sung và Bài 11 Phần 1. Kiểm thử gọi API giọng đọc bằng mô phỏng; âm thanh thực tế phụ thuộc thiết bị.
- Bài 19 đã có mục trong HSK4_LESSONS, thêm 47 từ (40 từ mới + 7 danh từ riêng) theo các trang 100, 103, 104, 106, 107. Bài 20 đã có mục trong HSK4_LESSONS, thêm 50 từ (41 từ mới + 9 danh từ riêng) theo các trang 113, 115, 117, 120. Bài 9 và 10 được người dùng chấp thuận bổ sung từ vựng, bài đọc và luyện tập từ giáo trình New HSK Course 4A. Giữ nguyên UID của các từ đã có (thêm cuối danh sách).

| Quyển | Bài | Phần 1 | Phần 2 | Phần 3 |
|---|---:|---|---|---|
| 4A | 1 | ✅ 30/20/20 | ✅ 30/20/20 | ✅ 30/20/20 |
| 4A | 2 | ✅ 30/20/20 | ✅ 30/20/20 | ✅ 30/20/20 |
| 4A | 3 | ✅ 30/20/20 | ✅ 30/20/20 | ✅ 30/20/20 |
| 4A | 4 | ✅ 30/20/20 | ✅ 30/20/20 | ✅ 30/20/20 |
| 4A | 5 | ✅ 30/20/20 | ✅ 30/20/20 | ✅ 30/20/20 |
| 4A | 6 | ✅ 30/20/20 | ✅ 30/20/20 | ✅ 30/20/20 |
| 4A | 7 | ✅ 30/20/20 | ✅ 30/20/20 | ✅ 30/20/20 |
| 4A | 8 | ✅ 30/20/20 | ✅ 30/20/20 | ✅ 30/20/20 |
| 4A | 9 | ✅ 30/20/20 | ✅ 30/20/20 | ✅ 30/20/20 |
| 4A | 10 | ✅ 30/20/20 | ✅ 30/20/20 | ✅ 30/20/20 |
| 4B | 11 | ✅ 30/20/20 | ✅ 30/20/20 | ✅ 30/20/20 |
| 4B | 12 | ✅ 30/20/20 | ✅ 30/20/20 | ✅ 30/20/20 |
| 4B | 13 | ✅ 30/20/20 | ✅ 30/20/20 | ✅ 30/20/20 |
| 4B | 14 | ✅ 30/20/20 | ✅ 30/20/20 | ✅ 30/20/20 |
| 4B | 15 | ✅ 30/20/20 | ✅ 30/20/20 | ✅ 30/20/20 |
| 4B | 16 | ✅ 30/20/20 | ✅ 30/20/20 | ✅ 30/20/20 |
| 4B | 17 | ✅ 30/20/20 | ✅ 30/20/20 | ✅ 30/20/20 |
| 4B | 18 | ✅ 30/20/20 | ✅ 30/20/20 | ✅ 30/20/20 |
| 4B | 19 | ✅ 30/20/20 | ✅ 30/20/20 | ✅ 30/20/20 |
| 4B | 20 | ✅ 30/20/20 | ✅ 30/20/20 | ✅ 30/20/20 |


## Tổng kết
- Hoàn thành 60/60 phần (4.200 câu đạt mục tiêu; đủ cả 4A và 4B).
- HSK4A: hoàn thành 30/30 phần, 2.100 câu. Giữ nguyên; HSK4B cũng đã hoàn thành 30/30 phần, 2.100 câu.
- Bài 1 bổ sung 123 câu; sử dụng lại 87 câu, chỉnh một vài câu ngữ pháp cũ có khả năng nhiều đáp án.
- Bài 2 bổ sung 123 câu; sử dụng lại 87 câu, chỉnh các câu ngữ pháp dễ có hơn một đáp án.
- Commit hoàn tất Bài 1: 0ba5933f0eec23e03f5ef6fc17050e26fc8b530c.
- Bài 3 bổ sung 123 câu; sử dụng lại 87 câu, sửa một số câu ngữ pháp sai chỗ trống hoặc dễ gây mơ hồ.
- Commit hoàn tất Bài 2: 88de6da05b442a3e598588b38f43783a66154894.
- Bài 4 bổ sung 118 câu; sử dụng lại 92 câu, chỉnh câu ngữ pháp có phương án mơ hồ và thêm bối cảnh về thời gian.
- Commit hoàn tất Bài 3: fd6919ac5a6954365c4f4abc126022813d3133c4.
- Commit hoàn tất Bài 4: 0748b59b5c71c8993bde34c970253115246f7375.
- Bài 5 bổ sung 118 câu; sử dụng lại 92 câu, chỉnh câu ngữ pháp dễ mơ hồ.
- Commit hoàn tất Bài 5: e8770cb32bda048c98029970115de29065ade252.
- Bài 6 bổ sung 118 câu; sử dụng lại 92 câu, làm rõ mẫu ngữ pháp và tập trung các ví dụ mới vào giao tiếp, thủ tục hành chính bệnh viện.
- Commit hoàn tất Bài 6: 16b48135db55367327e4dc68a81065adb49d6226.
- Bài 7 bổ sung 118 câu; sử dụng lại 92 câu, làm rõ một số mẫu ngữ pháp có đáp án dễ gây mơ hồ.
- Commit hoàn tất Bài 7: a7f52c535872a684aaa6df72e3fe715c545d2d2f.
- Bài 8 bổ sung 118 câu; sử dụng lại 92 câu, sửa mẫu sắp xếp câu sai và các câu mơ hồ.
- Commit hoàn tất Bài 8: 3366905daf6c22b7c676ca605e637065699d83e0.
- Bài 9: thêm 40 mục từ theo trang 96, 98, 100, 102 của giáo trình; 4 đoạn bài đọc bổ sung tự biên soạn, 178 câu mới, giữ 32 câu cũ; đã kiểm tra hiển thị điều hướng, từ vựng, bài đọc, ngữ pháp và chức năng chấm/âm thanh.
- Commit hoàn tất Bài 9: e44da501409141540528d250ce430caab1c2c743.
- Bài 10: thêm 41 mục từ theo trang 108, 111, 113, 115 của giáo trình; 7 đoạn bài đọc tự biên soạn (4 cho Phần 1–2, 3 thay vị trí OCR trống của Phần 3); hoàn thiện 3 mục ngữ pháp 有的是, 而, 再次; 178 câu mới, giữ 32 câu cũ. Đã kiểm tra điều hướng, bài đọc, đáp án, chấm ngay và điều khiển âm thanh.
- Chạy kiểm thử hồi quy tại thư mục repo: `node kiem-tra-hsk4.cjs` (chỉ dùng module chuẩn Node.js, mô phỏng DOM và Web Speech, không khởi tạo Firebase).
- Không còn phần nào thiếu số câu.

- Bài 11: bổ sung 108 câu luyện tự biên soạn theo chủ đề/ngữ pháp PDF 4B; giữ dữ liệu có sẵn. Kiểm thử 30/20/20, đáp án, chấm dưới bài đọc, điều khiển âm thanh và cú pháp JS.


- Bài 12: bổ sung 178 câu luyện tự biên soạn theo chủ đề/ngữ pháp PDF 4B; giữ dữ liệu có sẵn. Kiểm thử 30/20/20, đáp án, chấm dưới bài đọc, điều khiển âm thanh và cú pháp JS.
- Bài 12: pinyin được chuyển tự động theo âm tiết, chưa kiểm chứng thủ công toàn bộ cách đọc đa âm.


- Bài 13: bổ sung 178 câu luyện tự biên soạn theo chủ đề/ngữ pháp PDF 4B; giữ dữ liệu có sẵn. Kiểm thử 30/20/20, đáp án, chấm dưới bài đọc, điều khiển âm thanh và cú pháp JS.
- Bài 13: pinyin được chuyển tự động theo âm tiết, chưa kiểm chứng thủ công toàn bộ cách đọc đa âm.


- Bài 14: bổ sung 178 câu luyện tự biên soạn theo chủ đề/ngữ pháp PDF 4B; giữ dữ liệu có sẵn. Kiểm thử 30/20/20, đáp án, chấm dưới bài đọc, điều khiển âm thanh và cú pháp JS.
- Bài 14: pinyin được chuyển tự động theo âm tiết, chưa kiểm chứng thủ công toàn bộ cách đọc đa âm.


- Bài 15: bổ sung 178 câu luyện tự biên soạn theo chủ đề/ngữ pháp PDF 4B; giữ dữ liệu có sẵn. Kiểm thử 30/20/20, đáp án, chấm dưới bài đọc, điều khiển âm thanh và cú pháp JS.
- Bài 15: pinyin được chuyển tự động theo âm tiết, chưa kiểm chứng thủ công toàn bộ cách đọc đa âm.


- Bài 16: bổ sung 178 câu luyện tự biên soạn theo chủ đề/ngữ pháp PDF 4B; giữ dữ liệu có sẵn. Kiểm thử 30/20/20, đáp án, chấm dưới bài đọc, điều khiển âm thanh và cú pháp JS.
- Bài 16: pinyin được chuyển tự động theo âm tiết, chưa kiểm chứng thủ công toàn bộ cách đọc đa âm.


- Bài 17: bổ sung 178 câu luyện tự biên soạn theo chủ đề/ngữ pháp PDF 4B; giữ dữ liệu có sẵn. Kiểm thử 30/20/20, đáp án, chấm dưới bài đọc, điều khiển âm thanh và cú pháp JS.
- Bài 17: pinyin được chuyển tự động theo âm tiết, chưa kiểm chứng thủ công toàn bộ cách đọc đa âm.


- Bài 18: bổ sung 178 câu luyện tự biên soạn theo chủ đề/ngữ pháp PDF 4B; giữ dữ liệu có sẵn. Kiểm thử 30/20/20, đáp án, chấm dưới bài đọc, điều khiển âm thanh và cú pháp JS.
- Bài 18: pinyin được chuyển tự động theo âm tiết, chưa kiểm chứng thủ công toàn bộ cách đọc đa âm.


- Bài 19: bổ sung 178 câu luyện tự biên soạn theo chủ đề/ngữ pháp PDF 4B; giữ dữ liệu có sẵn. Kiểm thử 30/20/20, đáp án, chấm dưới bài đọc, điều khiển âm thanh và cú pháp JS.
- Bài 19: thêm 47 mục từ ở cuối danh sách và kiểm thử điều hướng; pinyin đoạn luyện chuyển tự động theo âm tiết, chưa kiểm chứng thủ công toàn bộ cách đọc đa âm.


- Bài 20: bổ sung 178 câu luyện tự biên soạn theo chủ đề/ngữ pháp PDF 4B; giữ dữ liệu có sẵn. Kiểm thử 30/20/20, đáp án, chấm dưới bài đọc, điều khiển âm thanh và cú pháp JS.
- Bài 20: thêm 50 mục từ và kiểm thử điều hướng; pinyin đoạn luyện chuyển tự động theo âm tiết, chưa kiểm chứng thủ công toàn bộ cách đọc đa âm.

## Kiểm định nội dung — giai đoạn 14 (31/12/2026)

- Rà soát cấu trúc toàn bộ từ vựng và bài tập HSK3–4; sửa Pinyin đa âm ở 107 trường thuộc 9 bộ HSK4 B12–20, tổng 260 âm tiết; làm rõ nghĩa 有的 ở HSK1, thêm ngữ cảnh/yêu cầu cho 69 câu trắc nghiệm và sửa 2 giải thích ngữ pháp HSK3.
- Giữ nguyên mọi ID/khóa tiến độ và số câu, kiểm tra hồi quy cả 18 bộ Node. Xem chi tiết, giới hạn kiểm định và nhật ký kiểm tra tại NANGCAP.md và kiem-dinh-giai-doan14.json.
