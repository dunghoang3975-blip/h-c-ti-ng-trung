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
