# Nâng cấp nền tảng HSK — giai đoạn 1

## Đã hoàn thiện trong mã nguồn

- Chuẩn hóa Pinyin: ü, u:, v, thanh số, NFC, ngăn đầu vào rỗng được chấm điểm.
- Việt → Trung yêu cầu chữ Hán; hỗ trợ tập đáp án được xác nhận và một số biến thể trật tự trạng ngữ thời gian với chủ ngữ đại từ. Không dùng điểm tương đồng để tự công nhận câu sai nghĩa. Câu không khớp được ghi rõ là chưa khớp mẫu, không khẳng định sai ngữ pháp. Chưa đánh giá ngữ nghĩa tự do như giáo viên/AI.
- Đoạn không căn chỉnh số câu Hán–Pinyin được loại khỏi trò dịch từng câu; thiếu bản dịch tương ứng thì chỉ hiện trong Hán → Pinyin. Hỗ trợ dữ liệu có sẵn dạng `sentences: [{zh, py, vi, zhAlternatives}]`. Toàn bộ tài liệu HSK gốc giữ nguyên. Kiểm tra cấu trúc không thay thế rà soát bản dịch thủ công.
- Firestore: chỉ ghi những khóa `known` đã thay đổi bằng FieldPath, cập nhật thời gian máy chủ, lắng nghe tiến độ từ chính tài khoản. Không ghi lại toàn bộ map, không ghi map rỗng, không cho sửa trước khi đọc được tiến độ từ server. Khi bỏ thuộc, lưu false cho khóa tương ứng; các khóa khác không bị tác động. Cảnh báo trước khi rời trang/đăng xuất nếu còn thay đổi chưa được xác nhận.
- ID cố định `progressId` trên 2.588 mục từ; chỉ thêm metadata `legacyProgressKey`, không sửa Hán tự, Pinyin, nghĩa, bài học, từ loại, câu luyện. Các khóa tiến độ cũ được dùng làm fallback; không chạy migration hàng loạt hoặc xóa chúng. Khi đánh dấu, ghi ID mới và khóa cũ (nếu khóa cũ duy nhất). Ba cặp từ HSK2 có khóa cũ trùng vẫn giữ trạng thái cũ, từ nay có thể đánh dấu riêng bằng ID mới. Khi sửa nội dung hoặc đổi thứ tự từ, luôn giữ nguyên hai metadata. Với từ mới, cấp một progressId chưa dùng; không tái sử dụng ID.
- Thống kê từ vựng lấy trực tiếp từ dữ liệu: 500 + 772 + 483 + 833 = 2.588 mục từ (không phải số chữ Hán duy nhất).
- Người dùng nên tải lại website ở **mọi thiết bị**, tránh tab cũ tiếp tục ghi đè tiến độ bằng mã đồng bộ cũ.

## Kiểm thử

Tại thư mục repo, chạy:
```sh
node kiem-tra-he-thong.cjs
node kiem-tra-dong-bo.cjs
node kiem-tra-id-tu.cjs --verify-baseline
node kiem-tra-hsk4.cjs
```

Giá trị baseline dùng để chứng minh không đổi dữ liệu khi nâng cấp; nếu có chỉnh nội dung có chủ đích về sau, chạy kiểm thử ID không có cờ baseline. Hai thiết bị và Firebase được mô phỏng, chưa dùng tài khoản thật. 60/60 phần luyện HSK4 qua kiểm thử hồi quy.

## Firestore Security Rules: CHƯA xác minh/triển khai trên Firebase thật

Repo ban đầu không chứa Rules. Firebase Console yêu cầu đăng nhập, vì vậy chưa đọc được Rules đang chạy. `firestore.rules` là bản **đề xuất**, không có lệnh deploy tự động. Không thay thế Rules hiện hành nếu dự án còn collection hoặc tính năng khác chưa biết. Không chỉnh `firebase-config.js`, không đọc hoặc ghi tài khoản người dùng thật.

- Bản đề xuất chỉ cho người đăng nhập đọc/ghi tài liệu `users/{uid}` chính mình; không cho list, delete hay khách/UID khác truy cập.
- Tạo mới chỉ gồm known + updatedAt. Cập nhật chỉ hai trường đó, giữ trường dữ liệu cũ khác.
- Cần đối chiếu Rules đang chạy trong Firebase Console → Firestore Database → Rules. Sau khi xem Rules hiện hành, kiểm tra quyền bằng emulator hoặc Rules Playground rồi mới xem xét publish. Không publish vội.
- File kiểm thử `kiem-tra-firestore-rules.mjs` cần Firebase CLI, Firebase JS SDK và `@firebase/rules-unit-testing`; trong môi trường hiện tại chưa có emulator/CLI nên mới kiểm tra cú pháp JS. Chưa có kết quả chạy Rules thực tế.

Cách chạy test ở máy có các công cụ chính thức (dùng project demo, không phải project thật):
```sh
npm install --no-save firebase @firebase/rules-unit-testing firebase-tools
npx firebase emulators:exec --only firestore --project demo-hsk-rules-test --config firebase.rules-test.json "node kiem-tra-firestore-rules.mjs"
```

Tài liệu:
- https://firebase.google.com/docs/firestore/manage-data/add-data
- https://firebase.google.com/docs/firestore/query-data/listen
- https://firebase.google.com/docs/firestore/security/rules-conditions
- https://firebase.google.com/docs/rules/unit-tests

## Giai đoạn 2 — học tập cá nhân (hoàn thành)

Sau khi người dùng xác nhận không cần tạo Firestore Database, không triển khai Rules và không chỉnh cấu hình Firebase. Google Authentication vẫn như cũ. Nếu Firestore không truy cập được, trang có thể lưu trạng thái đã thuộc cục bộ theo UID, bao gồm bản sao tiến độ cũ nếu từng tải thành công; không ghi đè dữ liệu cloud. Lựa chọn lưu cục bộ được giữ giữa các lần mở để tránh trộn dữ liệu khi Firestore có mặt sau này.

- **Sổ lỗi tự động:** các chế độ chọn nghĩa, Pinyin, dịch câu, phân loại, ghép từ, ngữ pháp và bài luyện trong giáo trình ghi câu sai, đáp án, số lần sai và bài/cấp tương ứng. Bài trắc nghiệm trong giáo trình thống kê lượt chọn đầu tiên cho từng câu trong phiên, không đếm việc đổi đáp án sau khi đã chấm. Ôn lại từ tab Tổng hợp → Sổ lỗi, lọc HSK/trạng thái, ôn từng câu hoặc nhóm tối đa 10 câu. Chỉ luyện lại đúng mới đánh dấu đã hoàn thành. Dùng chung bộ chấm của trò luyện; không tự nhận định mọi biến thể dịch tự do.
- **Ôn tập ngắt quãng:** nếu chưa có lịch, từ đã thuộc đến hạn ôn lần đầu; từ làm sai được đưa vào lịch ôn. Có chế độ từ chưa có lịch, hiện Pinyin và nghĩa, tự đánh giá Quên/Khó/Nhớ/Dễ. Quên hẹn 10 phút, các mức khác dùng chu kỳ tăng dần. Không thay đổi trạng thái đã thuộc khi đánh giá.
- **Tổng hợp:** số từ đã thuộc và tiến độ từng HSK dựa trên dữ liệu thật; số từ đến hạn, tỷ lệ đúng và thời gian học ước tính trong 7 ngày, số câu cần luyện lại và biểu đồ lượt luyện/ôn. Thời gian chỉ tính khi tab hiện và tương tác trong vòng 90 giây; không phải thời gian học chính xác tuyệt đối.
- Dữ liệu mới lưu bằng localStorage riêng theo UID Google. Không truyền sổ lỗi, lịch ôn và thống kê lên mạng. Không đồng bộ giữa các trình duyệt/thiết bị; xóa dữ liệu trang sẽ mất dữ liệu cục bộ. Thống kê lượt luyện/thời gian chỉ bắt đầu từ sau nâng cấp; không tạo số liệu giả. Tải lại trang giữ dữ liệu, tài khoản khác không đọc qua giao diện của mình.

Kiểm thử bổ sung:
```sh
node kiem-tra-hoc-tap.cjs
node kiem-tra-so-loi.cjs
node kiem-tra-dashboard.cjs
```

Các kiểm thử trên dùng dữ liệu/DOM mô phỏng, không truy cập tài khoản Google thật hoặc ghi vào Firestore. Kiểm thử hồi quy ID so với baseline xác nhận giữ nguyên 2.588 mục từ và nội dung HSK; 60/60 phần HSK4 vẫn đủ câu, chấm đáp án và hỗ trợ điều khiển âm thanh. Chưa thực hiện được smoke test trình duyệt thật trong môi trường này vì Chromium thiếu binary chạy được.
