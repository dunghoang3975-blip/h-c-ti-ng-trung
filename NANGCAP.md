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

## Giai đoạn 3 — luyện viết, nghe, nói (hoàn thành)

Trong **Giải trí**, chọn một trong ba chế độ mới và cấp/bài HSK như các trò hiện có. Mỗi lượt tối đa 10 mục phù hợp; có thể bỏ qua, chọn bài khác, luyện lượt mới. Không thêm/chỉnh nội dung sách HSK, ID từ, dữ liệu đã thuộc hay Firebase.

- **Luyện viết:** xem thứ tự nét, luyện từng chữ trong từ, kiểm tra nét và gợi ý sau các lần viết sai bằng Hanzi Writer 3.7.3. Thư viện chỉ tải từ jsDelivr khi mở luyện viết, dữ liệu ký tự tải theo nhu cầu. Nếu CDN/dữ liệu không tải được thì có ô tập viết bằng chuột/cảm ứng, hoàn tác, xóa và tự đối chiếu; không tự nhận là đã chấm nét trong chế độ dự phòng.
- **Luyện nghe:** chọn giọng tiếng Trung mà trình duyệt cung cấp, tốc độ 0,75×/1×/1,15×, phát/tạm dừng/tiếp tục/dừng. Cảnh báo nếu chưa có giọng phù hợp. Nghe rồi nhập chữ Hán (có nghĩa gợi ý để hạn chế đồng âm) hoặc nghe chọn nghĩa (loại trừ phương án trùng nghĩa hoặc có Pinyin không thanh tương đương). Chấm bằng chữ Hán chuẩn hóa khoảng trắng/dấu câu, không nhận Pinyin thay chữ Hán. Lượt trả lời sai vào sổ lỗi và lịch ôn từ theo quy trình hiện có.
- **Luyện nói:** luyện từ vựng hoặc câu mẫu giáo trình nếu có cặp Hán–Pinyin đã căn chỉnh. Nghe mẫu và dùng SpeechRecognition của trình duyệt để đối chiếu chữ được nhận dạng. Đây không phải công cụ chấm thanh điệu hay đánh giá phát âm; khác chữ có thể do nhận dạng nhầm. Có nút thu âm nghe lại riêng bằng MediaRecorder nếu được hỗ trợ. Chỉ yêu cầu micrô khi bấm, giới hạn một lượt tối đa 30 giây; hủy/dừng khi đổi bài, rời trang/ẩn tab hoặc đăng xuất. Bản thu chỉ tồn tại tạm trong bộ nhớ trình duyệt, không ghi vào Firebase/localStorage. Nhận dạng của trình duyệt có thể gửi âm thanh tới dịch vụ của nhà cung cấp, đã thông báo trước khi bật.
- **Tổng hợp:** đếm riêng lượt viết, chữ được kiểm tra nét và lượt nhận dạng nói/khớp chữ mẫu, không cộng kết quả tự đánh giá hay ASR vào tỷ lệ trả lời đúng. Lưu các bộ đếm theo UID trên trình duyệt, giữ nguyên cấu trúc/khóa cũ. Giao diện mới co giãn trên màn hình nhỏ và không tải Hanzi Writer khi dùng các chức năng khác. Không thay đổi hệ thống âm thanh của bài HSK hiện có.

Kiểm thử bổ sung:
```sh
node kiem-tra-ky-nang.cjs
```
Mô phỏng DOM, Hanzi Writer, SpeechSynthesis, SpeechRecognition và MediaRecorder; kiểm tra chấm nghe, sổ lỗi, lựa chọn không trùng, nhiều chữ, fallback, nói từ/câu mẫu, hủy yêu cầu quyền đang chờ, dừng/giải phóng mic, tách UID và không thay đổi known. Chưa kiểm chứng thư viện CDN, micrô, giọng đọc hay bố cục trên trình duyệt thật trong môi trường hiện tại (không có Chromium executable). Trình duyệt/thiết bị không hỗ trợ nhận dạng hoặc giọng đọc sẽ có thông báo và phương án luyện phù hợp.

Tài liệu API:
- https://hanziwriter.org/docs.html
- https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition
- https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis/getVoices

## Giai đoạn 4 — mobile và hiệu suất (hoàn thành)

- **Mobile:** thanh điều hướng nhanh 4 mục ở đáy, vẫn có menu đầy đủ; drawer có aria-expanded, inert khi đóng, Escape và quản lý focus. Hỗ trợ safe area, màn hình hẹp, nút thao tác tối thiểu khoảng 44 px, input từ 16 px, popup cuộn được. Bảng từ mới trên màn hình ≤ 600 px hiển thị thành thẻ chữ Hán/Pinyin/nghĩa + hai nút lớn; ví dụ ngữ pháp xếp dọc. Sửa giới hạn chiều rộng của trang Từ mới trên điện thoại. Desktop vẫn giữ bảng và nền PNG ban đầu.
- **Tải lười:** các tab ngữ pháp/bài đọc/luyện HSK4 chỉ tải file cần thiết theo cấp, quyển và bài; chỉ dựng tab đang mở, giữ tab đã dựng và đáp án trong bài. Các bài có tài liệu gộp theo quyển vẫn tải đúng file nguồn. Đặc biệt, hai file bổ sung bài 19–20 **phải tải ngay** vì chứa cả 97 từ vựng và metadata bài; loader nhận biết chúng đã được tải nên không thực thi lần hai. Các file luyện HSK3 hiện có vẫn tải ngay để giữ tiêu đề lộ trình. Trò dịch câu/luyện nói tải dữ liệu câu mẫu đúng phạm vi đã chọn. Hủy việc dựng nội dung khi người dùng đổi bài/trang/tài khoản; retry khi file tải lỗi. Không khởi tạo đồng bộ nếu thiếu dữ liệu từ vựng bắt buộc.
- **Tra cứu:** phân trang 48 mục, điều hướng và chọn trang, tìm kiếm trên toàn bộ 2.588 mục (không chỉ trang đang xem). Cache văn bản chuẩn hóa, tránh dựng toàn bộ thẻ sau mỗi lần nhập, debounce 150 ms và hỗ trợ IME; bộ lọc và trạng thái đã thuộc giữ nguyên. Tối ưu đếm từ theo bài, tái sử dụng các thẻ lộ trình; SDK Firebase tải song song, vẫn chờ đủ trước khi khởi tạo xác thực/tiến độ.
- **Hiệu ứng:** mobile dùng hai SVG nền nhẹ có sẵn trong repo, không tải hai PNG lớn ở chế độ này, bỏ background fixed và nhiều lớp blur. Tắt canvas nền trên mobile, chế độ giảm chuyển động/dữ liệu hoặc khi ẩn tab; desktop giới hạn DPR 1,5 và redraw khoảng 30 FPS. Trình duyệt hỗ trợ content-visibility có thể bỏ qua bố cục/vẽ card câu hỏi chưa ở màn hình.
- **Số liệu đo tĩnh (byte nguồn chưa nén, bỏ qua asset đã cache và SDK bên ngoài):** JavaScript được tham chiếu lúc khởi động từ 4.181.074 byte xuống khoảng 914 KB (~78%); kết quả tra cứu tối đa 48 thay vì 2.588 thẻ một lượt (~98% ít thẻ hơn). Hai ảnh nền cho mobile giảm từ tổng 12.262.856 byte PNG xuống 22.082 byte SVG (~99,8%). Đây là dung lượng/phạm vi dựng DOM, **không phải** số đo thời gian tải thực tế, FPS trên điện thoại hoặc Lighthouse.
- Phát hiện sẵn có ở commit giai đoạn 3: URL `luyentap-hsk3-bai7-9.js` trả 404, không có file cùng tên trong repo; bỏ request hỏng, không tự tạo hoặc sửa nội dung HSK3. Các URL bìa sách PNG và `nen-tu-vung.png` cũng không tồn tại tại commit này, dùng trạng thái bìa trống/giao diện nền hiện có để tránh request hỏng. Không xóa file tài liệu, không đổi khóa localStorage/known, không sửa `firebase-config.js` hoặc Rules.

Kiểm thử bổ sung:
```sh
node kiem-tra-hieu-suat.cjs
node kiem-tra-hsk4.cjs
```
Manifest sản xuất được dùng trong kiểm thử HSK4. Kiểm tra đủ 20 bài, 60/60 phần 30/20/20 và âm thanh, 2.588 ID, tất cả từ truy cập được trên 54 trang, lọc/đếm giống trước, không mất known, script chỉ tải một lần, xử lý retry/thay tab/chuyển bài, drawer và canvas mô phỏng. Các bộ kiểm tra giai đoạn 1–3 vẫn đạt. Đã đối chiếu Git blob SHA của toàn bộ file dữ liệu HSK có sẵn được nạp trong kiểm thử và các file tiến độ/Firebase với commit trước; nội dung HSK và dữ liệu tiến độ không bị chỉnh. Chưa kiểm thử bố cục thực tế trên Chromium/điện thoại hay tài khoản Google thật: môi trường có Playwright nhưng thiếu binary Chromium chạy được. Các quy tắc responsive được kiểm tra cấu trúc/mô phỏng, cần dùng thử trên thiết bị thật.

## Bổ sung luyện tập HSK3 bài 7–9

- File bài 7–9 không có trong lịch sử nhánh main theo truy vấn lịch sử đường dẫn; biên soạn nội dung luyện mới dựa trên chủ đề, từ vựng và điểm ngữ pháp của ba bài có sẵn, không sửa tài liệu cũ.
- Theo đúng cấu trúc bài 10–12: mỗi bài 10 câu nghe có đoạn nghe/Pinyin/nghĩa, 10 câu ngữ pháp và 7 câu đọc hiểu có đoạn đọc/Pinyin. Tổng 81 câu, mỗi câu 4 lựa chọn, giải thích tiếng Việt, chấm ngay dưới câu hỏi. Nút nghe sử dụng cơ chế TTS HSK3 hiện có.
- Nạp file mới trước app.js để lộ trình đủ 18 bài HSK3. Không thay đổi app.js, từ vựng, đọc/ngữ pháp/bài tập các bài khác hoặc cơ chế lưu tiến độ, Firebase. Tổng 2.588 từ; dung lượng JS tham chiếu lúc khởi động vẫn dưới 1 MB chưa nén.
- Chạy `node kiem-tra-hsk3.cjs` và 9 bộ kiểm thử hồi quy cũ: đúng số câu, lựa chọn/đáp án, phản hồi, thống kê, ghi sổ lỗi lần đầu, TTS mô phỏng, giữ đáp án khi đổi tab, bảo toàn known và trạng thái bài khác. Cả 60 phần HSK4 tiếp tục đạt kiểm thử. Chưa nghe thử giọng đọc thật trên thiết bị của người dùng.

## Giai đoạn 5 — học tập thông minh và nâng cấp kỹ năng

- Giữ nguyên bảng `known`, ID từ vựng, lịch SRS và sổ lỗi v1. Thống kê theo từng kỹ năng được bổ sung vào `daily[ngày].skills` trong cùng khóa localStorage theo UID. Tổng lịch sử cũ giữ nguyên; thống kê chi tiết chỉ tính các lượt có dữ liệu mới, không suy đoán tỷ lệ đúng từ câu sai.
- Trang Tổng hợp → Kỹ năng: lọc 7 ngày/30 ngày/toàn bộ và HSK 1–4, tỷ lệ đúng và cỡ mẫu. Điểm mạnh từ 80%, cần cải thiện dưới 65%, tối thiểu 5 lượt chấm. Viết chữ và nhận dạng nói có thước đo riêng, không được coi là điểm phát âm.
- Đề xuất hôm nay ưu tiên từ đến hạn SRS, lỗi chưa luyện lại, kỹ năng yếu hoặc thiếu dữ liệu. Nút mở đúng khu luyện tập. SRS giữ thuật toán cũ, hiện khoảng cách ôn dự kiến trên mỗi mức nhớ và lịch sắp tới.
- Dịch Việt → Trung: thêm 48 câu tự soạn (12 câu mỗi cấp HSK 1–4, độc lập với giáo trình), có chữ Hán, Pinyin, nghĩa, biến thể chấp nhận và giải thích. Giữ hai chế độ dịch từng câu trước đây. Không dùng AI; đáp án khác hợp lệ về ngữ nghĩa có thể chưa khớp tập mẫu.
- Nghe chép chính tả: chọn câu/từ từ bài học; chọn toàn cấp có thể dùng câu tự soạn nếu không có câu mẫu phù hợp. Giữ giọng đọc, tốc độ, tạm dừng và dừng, chấm bỏ dấu câu/khoảng trắng, câu sai vào sổ lỗi. Mỗi lượt tối đa 10 câu/từ.
- Luyện viết giữ Hanzi Writer và canvas tự đối chiếu; thêm thống kê theo cấp. Luyện phát âm vẫn dùng giọng mẫu/thu âm/ASR trình duyệt và phản hồi khớp chữ; không chấm thanh điệu giả. Một số trình duyệt không hỗ trợ ASR hoặc giọng tiếng Trung, và dữ liệu nét cần kết nối CDN.
- Không sửa nội dung HSK cũ, cấu hình Firebase, mã đồng bộ known hoặc nền giao diện. Tiến độ chi tiết vẫn lưu cục bộ như trước.

Kiểm thử mới: `node kiem-tra-hoc-thong-minh.cjs` kiểm tra dữ liệu v1, thống kê/gợi ý, SRS, 48 câu dịch, nghe chính tả, sổ lỗi và phân tách UID. Chạy lại các test cũ về đồng bộ, ID, toàn bộ HSK3/HSK4, dashboard, kỹ năng, lỗi và hiệu suất. DOM, TTS, ASR và Hanzi Writer được mô phỏng; chưa thử micrô thật hoặc tài khoản thật.

## Giai đoạn 7 — Thi thử HSK 3.0

- Thêm mục Thi thử HSK trên sidebar và menu nhanh mobile; không sửa dữ liệu giáo trình, ID từ, chức năng học cũ hoặc quy tắc Firebase.
- Ưu tiên nguồn CTI chính thức: cổng trải nghiệm quốc tế và liên kết gói Sample Questions trên trang https://www.chinesetest.cn/hsk?lang=en. Không sao chép đề/âm thanh gốc vào repo; chưa xác minh được quyền tái phân phối hoặc từng đề thi đã sử dụng trong kỳ thi thật. Liên kết ngoài có thể yêu cầu điều kiện truy cập do CTI quy định. Kết quả CTI chỉ ghi tự nhập, không xác minh hay đồng bộ tự động.
- Đề mô phỏng 01 HSK 1/2/3/4: 40/60/70/70 = 240 câu nguyên gốc, cấu trúc số lượng nhóm và thời gian 35/55/78/80 phút tham chiếu https://www.chinesetest.cn/HSK/1, /HSK/2, /HSK/3, /HSK/4 (đối chiếu 29/12/2026). Dạng bài tự soạn có chuyển thể văn bản, không có hình ảnh đề thật; nghe bằng Speech Synthesis zh-CN, yêu cầu giọng Trung trên thiết bị và cho phép nghe lại. Không khẳng định tương đương độ khó, toàn bộ dạng câu, quy trình thi thật hoặc kết quả CTI.
- Một bài đang làm mỗi tài khoản; deadline theo thời gian thực kể cả khi rời trang/tải lại, hết giờ nộp khi đang thi hoặc khi mở lại. Đánh dấu câu đã làm, chuyển câu, xóa đáp án, nộp, xem lại lời nghe/đáp án; dữ liệu chỉ lưu trong localStorage key độc lập `hsk.mock.v1:<uid>` (UID được URL-encode). Tối đa 20 kết quả mỗi tài khoản trên thiết bị. Không ghi known, SRS hoặc Firestore.
- Chỉ báo số câu khớp đáp án tự động theo phần và gợi ý kỹ năng; câu viết có thể có đáp án đúng ngoài mẫu, đề viết mở tự đối chiếu bài tham khảo, không quy đổi điểm CTI. Không dùng AI/API trả phí.
- Chạy `node kiem-tra-thi-thu.cjs` sau khi chỉnh đề hoặc logic thi thử. Các kiểm thử hồi quy cũ vẫn áp dụng.

## Bổ sung 10 đề HSK4 — HSK 3.0

- Giữ nguyên byte dữ liệu đề 01 và HSK1–3 (`hsk-mock-data.js`), không chỉnh từ vựng, bài học, bài tập hoặc Firestore. Thêm đề 02–10 (630 câu mới), tổng 10 đề HSK4/700 câu; tổng kho HSK1–4 là 870 câu. Đề cũ vẫn là phiên bản chuyển thể văn bản, các đề mới sát dạng đề mẫu hơn.
- Nguồn chính thức ưu tiên: [HSK4 mẫu CTI (PDF)](https://download.chinesetest.cn/newhsk-site/model/HSK4_yj_1110.pdf) và [cấu trúc CTI](https://www.chinesetest.cn/HSK/4), đối chiếu 29/12/2026. Giữ đường dẫn cổng thi thử quốc tế và gói đề mẫu CTI. PDF là đề mẫu chính thức, chưa xác minh là đề đã sử dụng trong kỳ thi thật. Không tái đăng câu hỏi/ảnh/audio gốc; 10 đề nội bộ là tự biên soạn, từng đề ghi rõ tác giả/nguồn cấu trúc.
- Đề 02–10: 32 nghe (14+18, 4 lựa chọn, ẩn câu hỏi chữ và đọc cả câu hỏi bằng TTS); 32 đọc (10 điền từ theo 2 nhóm 5/6 lựa chọn, 15 đọc hiểu gồm đoạn đơn/đoạn nhiều câu, 7 điền câu theo 2 đoạn 3+4); 6 viết (5 đặt câu với từ và cảnh minh họa bằng biểu tượng, 1 đoạn văn ít nhất 80 chữ Hán, có đếm chữ và mẫu để đối chiếu). Không có ảnh/audio chính thức, tự luận không được chấm bằng thang điểm CTI. Đồng hồ tổng 80 phút, không khóa từng phần, nghe lại được; không mô phỏng phần nói riêng hoặc mọi thủ tục thi thật.
- Mã đề/ID từng câu cố định, phân giải bài nháp và lịch sử theo `examId` (không chỉ theo level). Giữ key localStorage `hsk.mock.v1:<uid>`; tăng giới hạn lịch sử tối đa từ 20 lên 60, không xóa các kết quả hiện có. Mỗi tài khoản trên một thiết bị vẫn có một bài nháp.
- Dữ liệu mới tải lười khi mở mục thi thử, không tăng JS tải ban đầu ngoài kiểm tra cầu nối. Chạy `node kiem-tra-thi-thu.cjs` kiểm tra từng đề, các nhóm, lựa chọn, mã câu duy nhất, điểm, lưu/khôi phục, mô phỏng DOM, mã cũ và checksum dữ liệu cũ. Không đảm bảo kiểm định ngôn ngữ, độ khó hoặc điểm đỗ tương đương CTI; chưa có kiểm tra trình duyệt thật/giọng thật ở môi trường này.

## Giai đoạn 8 — kiểm định chất lượng và hồi quy (31/12/2026)

**Phạm vi:** chỉ sửa lỗi phần mềm và thêm kiểm thử. Không đổi file từ vựng, giáo trình, đề thi, ID từ, khóa localStorage, mã đồng bộ, Firebase config hoặc Rules. Không dùng tài khoản thật.

### Lỗi đã sửa

- HSK4A bài 9 và 10 có script bổ sung gán trực tiếp vào `HSK4A_PHAN12`; bài 10 còn gán vào `HSK4A_READINGS` và `HSK4A_GRAMMAR`. Loader cũ tải song song các script không bảo đảm thứ tự. Vào thẳng bài 9/10 từ phiên mới có thể gây ReferenceError, hoặc bài 10 ở tab Ngữ pháp/ Bài đọc chưa nhận phần đã bổ sung trước đây.
- Loader mới khai báo dependency, chờ đúng file gốc trước khi thực thi file bổ sung, deduplicate lượt tải đồng thời, giữ cơ chế retry khi tải lỗi; riêng Ngữ pháp bài 10 cũng yêu cầu đủ các dependency. Tăng version của loader từ 3 lên 4 trong HTML để tải bản sửa mới. Không chuyển các file nặng này thành script khởi động.
- Thêm `kiem-tra-chat-luong.cjs`: tái hiện mỗi đường vào bài 9/10 trên ngữ cảnh sạch, mô phỏng mạng tải đảo thứ tự, hai tab yêu cầu cùng lúc và dependency lỗi rồi thử lại. Kiểm tra cả nội dung bổ sung bài đọc và ngữ pháp đã được áp dụng.

### Kết quả kiểm định dữ liệu

| Hạng mục | Kết quả |
|---|---|
| Từ vựng HSK1–4 | 500 + 772 + 483 + 833 = 2.588 mục. Không trùng progressId; không thiếu trường Hán/Pinyin/nghĩa/chủ đề. |
| HSK3 | Đủ 18 bài: bài 1–6 mỗi bài 15 câu nghe mẫu (không phải 15 câu hỏi chấm điểm); bài 7–18 mỗi bài 10 câu hỏi nghe. Mỗi bài 10 ngữ pháp, 7 đọc hiểu. Tổng 426 câu hỏi và 90 câu nghe mẫu. |
| HSK4 | 20 bài × 3 phần: 1.800 nghe, 1.200 ngữ pháp, 1.200 đọc hiểu = 4.200 câu. |
| Cấu trúc câu hỏi HSK3–4 | 0 lỗi cấu trúc phát hiện: câu hỏi, bốn phương án không trùng (bỏ nhãn A/B/C/D), chỉ số đáp án hợp lệ, giải thích, đoạn Hán/Pinyin. Không phát hiện cùng câu hỏi/bối cảnh/phương án có hai đáp án khác nhau trong phạm vi kiểm tra. |
| Thi thử | Kiểm thử hiện có: 10 đề HSK4/700 câu, toàn bộ HSK1–4/870 câu, ID và đáp án, lưu/khôi phục lịch sử, dữ liệu v1. |
| Từ trùng chữ Hán/Pinyin trong cùng cấp | 12 nhóm cảnh báo (HSK2: 3, HSK3: 4, HSK4: 5); có thể là nghĩa/từ loại hoặc bài khác. Giữ nguyên ID và không gộp/xóa. |

### Các lỗi nội dung chờ người dùng duyệt

- Rà soát có mục tiêu ba chữ đa âm trong file bổ sung: 6 đoạn chứa 重新 với `zhòng xīn` (đúng: chóng xīn), 13 đoạn chứa 调整 với `diào zhěng` (đúng: tiáo zhěng), 3 đoạn chứa 音乐 với `yīn lè` (đúng: yīn yuè). Ví dụ: `hsk4-luyentap-bo-sung-bai12.js:705,2063`; `hsk4-luyentap-bo-sung-bai16.js:1523`. Các số liệu là cờ rà soát theo cặp đoạn/Pinyin, có thể cùng xuất hiện trong một đoạn, không phải tổng số lỗi ngôn ngữ của toàn bộ giáo trình. Test in từng vị trí để tiện kiểm tra.
- Chưa kiểm chứng ngôn ngữ 100% từng câu, Pinyin, bản dịch và đáp án bằng chuyên gia. Kiểm thử cấu trúc không đồng nghĩa đáp án chắc chắn đúng nghĩa. Giữ nguyên các dữ liệu này theo yêu cầu, không tự đổi tiến độ, không tuyên bố đề tự soạn là đề thi thật.
- Bài HSK3 1–6 chưa có dạng câu hỏi nghe chấm điểm như 7–18; không tự bổ sung để giữ nội dung cũ.

### Kiểm thử và giới hạn

```sh
node kiem-tra-chat-luong.cjs
node kiem-tra-id-tu.cjs --verify-baseline
for f in kiem-tra-*.cjs; do node "$f" || exit 1; done
```

- Kiểm tra trang GitHub Pages đang chạy bằng Chrome thật trước cập nhật: màn hình đăng nhập hiển thị đúng, số lượng 2.588 mục từ và nút đăng nhập Google. Không đăng nhập hay dùng mic/tài khoản thật, tránh tác động dữ liệu.
- Môi trường Node có Playwright và lệnh `chromium` nhưng thiếu executable Chromium thực tế (`/usr/lib/chromium/chromium`); không thể kiểm thử E2E phần sau đăng nhập trên máy cục bộ. Các kịch bản tải, chấm, tiến độ, giọng đọc và kỹ năng phía sau đăng nhập vẫn dùng thiết lập mô phỏng. Chưa kiểm thử Firestore Rules bằng emulator hoặc trên dự án thật; không đụng đến Rules hiện hành.

## Giai đoạn 9 — Luyện thi nói HSKK trung cấp (31/12/2026)

- Thêm mục **Luyện nói HSKK** tại sidebar và nút truy cập từ Thi thử HSK (cả mobile). Không sửa ngân hàng từ vựng, bài học, bài tập, đề thi HSK, Firebase config/Rules, ID từ, mã lưu/đồng bộ tiến độ cũ. JS của HSKK chỉ tải khi mở mục này.
- Tham chiếu cấu trúc HSKK trung cấp truyền thống của [ChineseTest](https://admin.chinesetest.cn/gonewcontent.do?flag=kdnew&id=40576416): 10 câu nghe–nhắc lại (3 phút), 2 câu nhìn ảnh nói (4 phút), 2 câu trả lời câu hỏi (4 phút), thêm 10 phút chuẩn bị, tổng khoảng 21 phút. Không tuyên bố đây là cấu trúc thi nói HSK 3.0 tích hợp hay đề thi đã sử dụng. Cần đối chiếu định dạng kỳ thi đăng ký thực tế.
- 3 đề **tự biên soạn** (42 câu: 30 nghe–nhắc lại, 6 miêu tả tranh, 6 trả lời câu hỏi); chủ đề học tập, công việc, gia đình/đời sống. Sáu ảnh tình huống được tạo mới bằng AI, không sao chép ảnh/đề chính thức, nén WebP (272 KB), mỗi câu hiển thị một ô ảnh riêng. Câu nghe và câu hỏi có Pinyin và nghĩa Việt; câu 11–14 có dàn ý, bài nói tiếng Trung và bản dịch; tranh có từ khóa bổ trợ.
- Hai chế độ: luyện tự do theo từng phần hoặc cả đề (nghe lại, gợi ý, tự đánh giá); thi thử có 10 phút xem trước câu 11–14, mốc 18 giây/câu nghe và 120 giây/câu nói, tổng 21 phút nếu không chuyển sớm. Đồng hồ dùng deadline, tự chuyển câu/hết giờ; khi rời mục hay ẩn tab dừng mic/âm thanh, thời gian thi tiếp tục theo thời gian thực. Có nút bỏ qua chuẩn bị, chuyển sớm và kết thúc; đây là mô phỏng đơn giản, không tái hiện đầy đủ quy trình thi thật. Phần nghe bấm phát 1 lần trong chế độ thi (có thể thử lại nếu phát lỗi), ẩn câu Hán, gợi ý và mẫu đến cuối; giọng TTS zh-CN phụ thuộc trình duyệt/thiết bị.
- **Thu âm và nghe lại:** MediaRecorder, xin quyền mic khi người học bấm nút, chặn thu lúc câu mẫu đang phát, dừng khi chuyển câu, rời trang, ẩn tab, hết giờ, đổi tài khoản hoặc đăng xuất. Giới hạn thời gian thu theo câu, không quá 120 giây. Xử lý mic trả về muộn sau khi rời câu/tài khoản. Blob URL chỉ giữ trong bộ nhớ phiên, thu hồi khi đổi lượt/quay về danh sách/đăng xuất; không upload hoặc lưu bản thu trong localStorage. Nếu thiết bị không có mic/TTS hoặc từ chối quyền, vẫn có thể sử dụng phần luyện và tự đối chiếu phù hợp.
- **Tự đánh giá:** Cần luyện lại/Tạm ổn/Tự tin; kiểm tra từ, trật tự, thanh điệu, đúng chủ đề, liên kết và độ trôi chảy. Thống kê số câu đã thao tác, số có bản thu, số đã tự đánh giá (không phải số câu đúng hoặc điểm HSKK). Không có AI chấm điểm phát âm, không tự nhận định thanh điệu.
- Lịch sử tối đa 50 lượt hoàn thành, lưu metadata độc lập theo UID tại `hsk.hskk.v1:<uid đã encode>`, không sửa known/SRS/sổ lỗi/lịch sử thi HSK. Bản thu và bài đang làm không lưu qua tải lại trang; có thể tiếp tục lượt khi điều hướng trong cùng phiên nếu không đăng xuất, đồng hồ thi vẫn chạy. Dữ liệu này không đồng bộ nhiều thiết bị. HSKK sơ cấp/cao cấp chưa triển khai.
- Kiểm thử mới: `node kiem-tra-hskk.cjs` kiểm tra cấu trúc 3 đề/42 ID/6 ảnh, các mốc 21 phút, ẩn đáp án, mô phỏng DOM, tiếp tục sau khi ẩn/rời trang, TTS, MediaRecorder, mic trả về muộn, thu hồi Blob URL, lịch sử riêng UID, dữ liệu cũ, manifest và điều hướng. Chạy lại tất cả bộ kiểm tra cũ và checksum baseline. Chưa kiểm tra mic thật/TTS thật và giao diện sau đăng nhập trên trình duyệt thực vì môi trường vẫn thiếu Chromium executable và không dùng tài khoản thật của người học. Bài nói tham khảo được tự soạn, không phải đáp án duy nhất hay tài liệu được CTI kiểm duyệt.

## Giai đoạn 10 — Ngữ pháp chuyên sâu HSK 1–4 (31/12/2026)

- Thêm trang **Ngữ pháp chuyên sâu** trong menu và thẻ truy cập nhanh tại Giải trí. Giữ nguyên ngữ pháp giáo trình, mọi trò luyện ngữ pháp cũ, nội dung HSK, ID từ, Firebase config/Rules và khóa tiến độ cũ. JS mới chỉ tải khi mở mục.
- 32 chuyên đề tự biên soạn (HSK1: 6, HSK2: 7, HSK3: 9, HSK4: 10), có công thức, giải thích sắc thái và trật tự từ, 64 cặp phân biệt, 64 ví dụ Hán–Pinyin–Việt kèm phân tích và 32 lỗi thường gặp. Ưu tiên cấu trúc dễ nhầm: 不/没, 了/过, 在/着, 比/没有, 就/才, 再/又, 把/被, 的/地/得, bổ ngữ kết quả/xu hướng/khả năng, 只要/只有, 即使/虽然, 原来/本来, 仍然/竟然/果然. Cấp HSK dùng làm gợi ý độ khó; không tuyên bố đây là danh mục chính thức đầy đủ hay thay thế giáo trình.
- 128 câu luyện nguyên bản: 96 trắc nghiệm 4 lựa chọn và 32 câu ghép từ. Chọn đáp án thì chấm ngay, hiển thị đáp án mẫu và giải thích; phương án/tokens được xáo trộn, khóa chấm sau lần trả lời đầu tiên. Câu sắp xếp có thể khai báo nhiều trật tự được chấp nhận; thí dụ hai vế đồng thời của 一边…一边…; không tự chấm mọi biến thể ngôn ngữ ngoài tập đáp án. Có luyện 4 câu theo chuyên đề, hỗn hợp tối đa 12 câu phân bổ nhiều chuyên đề theo bộ lọc hiện tại, ôn câu sai trong lượt hoặc theo bộ lọc.
- Tìm kiếm chữ Hán và tiếng Việt có/không dấu; lọc HSK, trạng thái. Mỗi câu lưu kết quả lần gần nhất và số lượt trả lời; trạng thái Chưa học/Đang học/Cần ôn/Đạt bộ câu luyện. “Đạt” chỉ khi cả 4 câu của chuyên đề đã được trả lời đúng lần gần nhất, không phải chứng nhận thành thạo hay điểm thi chính thức. Xác nhận đọc lý thuyết riêng.
- Metadata mới lưu cục bộ theo UID trong `hsk.grammardeep.v1:<uid đã encode>`; không ghi vào HSKStudy, known, sổ lỗi/srs và lịch sử thi/tài khoản thật. Đổi tài khoản/đăng xuất xóa trạng thái đang luyện; kết quả đã chấm lưu ngay, có thể tiếp tục trong phiên nếu chỉ đổi trang. Bài đang làm không khôi phục sau reload; dữ liệu mới không đồng bộ đa thiết bị. Nếu localStorage bị chặn, hiển thị cảnh báo và giữ phiên tạm.
- Kiểm thử `node kiem-tra-ngu-phap-chuyen-sau.cjs`: cấu trúc 32 chuyên đề/128 ID câu/64 ví dụ, chỉ số/đáp án trắc nghiệm, từng đáp án sắp xếp có thể ghép bằng đúng tokens (kể cả hai token giống nhau và nhiều đáp án), tìm kiếm, lọc, phân bổ lượt hỗn hợp, DOM chấm/khóa, sửa câu sai, tiếp tục sau điều hướng, UID, lỗi localStorage, không đổi khóa cũ, manifest. Chạy lại 14 bộ cũ và checksum baseline. Chưa kiểm thử giao diện sau đăng nhập trên Chromium thật (môi trường thiếu binary); chưa có giáo viên kiểm duyệt thủ công toàn bộ nội dung tự soạn, không bảo đảm bao phủ mọi cách dùng.

## Giai đoạn 12 — Lộ trình học cá nhân (31/12/2026)

- Bỏ qua giai đoạn 11 theo yêu cầu. Thêm mục **Lộ trình cá nhân** trong menu và nút vào nhanh tại Tổng hợp (dùng được trên mobile); JS tải lười. Không sửa bất kỳ ngân hàng từ vựng, giáo trình, bài tập, đề HSK/HSKK, mã ID từ, Firebase config/Rules hay logic lưu tiến độ HSK cũ nào.
- Đặt mục tiêu HSK 1–4 (mặc định HSK 4); chọn chỉ cấp mục tiêu hoặc ôn cả các cấp trước, mốc 30/60/90 ngày hoặc ngày kết thúc tùy chọn trong 365 ngày, thời lượng 15–120 phút/ngày học, lịch 5/6/7 ngày/tuần. Hạn bao gồm hôm nay; 5 ngày nghỉ thứ 7 và Chủ nhật, 6 ngày nghỉ Chủ nhật.
- Đọc số từ đã thuộc bằng hàm `isKnown` cũ (gồm tương thích khóa legacy), SRS đến hạn, câu sai chưa luyện đúng và thống kê kỹ năng 30 ngày gần nhất theo phạm vi. Chờ tải tiến độ thành công trước khi tính số liệu; có nút cập nhật. Điểm yếu ưu tiên khi dưới 65% và ít nhất 5 lượt chấm; không dùng nhận dạng nói hoặc viết chữ để suy đoán mức thành thạo, không biến thiếu dữ liệu thành 0% điểm kỹ năng.
- Lịch ngày phân bổ ôn SRS, học từ chưa thuộc, luyện lỗi và kỹ năng xoay vòng; ưu tiên kỹ năng có tỷ lệ đúng thấp nếu đủ mẫu. Mỗi ngày học thứ 7 dành khối kỹ năng cho luyện một phần/chữa đề thi thử (không phải thi đủ đề trong thời lượng ngắn). Mỗi nhiệm vụ có cấp HSK và nút mở đúng khu luyện: SRS/sổ lỗi lọc cấp, flashcard/từ vựng, ngữ pháp, nghe, đọc, dịch, viết, nói, đề thi (chọn cấp/đề phù hợp trong khu chọn bài). Lịch 7 ngày là chủ đề dự kiến; nhiệm vụ ngày học được tạo khi mở lộ trình, cố định trong ngày và không tự thay đổi khi đã đánh dấu.
- Ước tính khối từ mới tối đa 40% ngân sách, 2 phút/từ, ôn 30 giây/từ, sổ lỗi 1,5 phút/câu. Cảnh báo nếu khối từ mới không đủ theo số ngày học còn lại. Đây là giới hạn ước tính, số thực tế phụ thuộc từ đến hạn, mức độ nhớ và thời gian từng người; không phải dự báo điểm thi hay cam kết đỗ HSK.
- Checklist xác nhận thủ công, không tự chấm điểm/đánh dấu thuộc. Mục tiêu và checklist lưu độc lập tại `hsk.studyplan.v1:<uid đã encode>`; giữ tối đa 365 ngày đã lập, hiển thị lịch sử 30 ngày đã lập gần nhất. Đổi cấu hình tạo checklist mới của hôm nay, không sửa ngày cũ; bấm lưu mà không đổi cấu hình giữ checklist. Không tạo bản ghi ngày chưa mở, không đồng bộ đa thiết bị. Khi storage hỏng/chặn, có cảnh báo chế độ tạm thời, không ghi đè dữ liệu hỏng.
- Kiểm thử mới `node kiem-tra-lo-trinh.cjs`: ngày giáp năm/tháng nhuận, mốc 30/60/90, giới hạn 365 ngày, lịch nghỉ, cấp/phạm vi, lọc SRS/lỗi, ngưỡng mẫu kỹ năng, bộ ngân sách 15–120 phút, ngày thi thử, checklist, ngày kế, đổi mục tiêu/UID, lỗi storage, bảo toàn snapshot và khóa cũ, DOM mô phỏng, lazy-load chống callback muộn và điều hướng. Chạy lại 15 bộ cũ + checksum 2.588 ID từ. Không kiểm thử tài khoản/Firebase thực hay giao diện sau đăng nhập bằng Chromium thật do môi trường thiếu executable.

## Giai đoạn 13 — Sao lưu và khôi phục tiến độ (31/12/2026)

- Mục **Sao lưu & khôi phục** tại sidebar và nút vào nhanh ở Tổng hợp. Tiện ích JS tải lười. File JSON phiên bản 1, có UID và thời điểm xuất; toàn bộ thao tác cục bộ, không upload, không cần thêm Firebase/Rules, không đổi nội dung HSK, ID từ hoặc khóa lưu tiến độ hiện có.
- Danh mục cho phép: `hsk:study:v1:<uid>` (known ổn định/legacy đang dùng, trạng thái lưu cục bộ, SRS, sổ lỗi, thống kê ngày/kỹ năng); `hsk.mock.v1:<uid>` (lịch sử và một bài đang lưu); `hsk.hskk.v1:<uid>` (lịch sử hoàn thành và tự đánh giá); `hsk.grammardeep.v1:<uid>` (đã đọc, lần chấm); `hsk.studyplan.v1:<uid>` (mục tiêu, checklist). UID được encode trong khóa. Tùy chọn riêng cho 4 kỷ lục trò chọn nghĩa dùng chung thiết bị (chỉ phục hồi điểm cao hơn; không gán chúng riêng cho tài khoản).
- File không chứa token/mật khẩu, Firebase config, dữ liệu tài khoản khác, cài đặt giao diện, bản thu mic hay phiên luyện chưa lưu. Chỉ xuất tiến độ đã lưu; chờ tiến độ được xác nhận, không còn thay đổi đang gửi và không có lỗi đọc/ghi ở các module đã tải. File chứa câu trả lời học tập và UID, không mã hóa; giữ riêng tư. Giới hạn 12 MiB, kiểm tra phiên bản, UID, cấu trúc, dữ liệu lồng sâu, tên thuộc tính nguy hiểm, hỗ trợ lịch sử HSK cũ thiếu metadata tùy chọn. Không chạy mã từ file hay dùng tên khóa tùy ý.
- Mặc định **gộp không ghi đè**: giữ bản ghi hiện tại (kể cả đã bỏ thuộc/false ở khóa legacy), chỉ bổ sung mục thiếu; xử lý ID ổn định và khóa legacy trùng của HSK2; không cộng dồn thống kê cùng ngày; giữ lịch SRS/câu sai/ngữ pháp đã có theo ID, mục tiêu và checklist ngày đã có, lịch sử theo ID và bài thi đang lưu. Lịch sử không loại bỏ bản ghi hiện tại khi đạt giới hạn 60 HSK/50 HSKK/365 ngày đã lập. Không biến đề hoàn thành thành bài nháp; bài thi nhập lại giữ deadline cũ. Xem trước số bản ghi/khóa hiện có, bổ sung, trùng khác hoặc bỏ qua; đây không phải thao tác quay lùi toàn bộ dữ liệu về ngày sao lưu.
- Nếu tài khoản đang lưu cục bộ, nhập khóa từ còn thiếu như các nhóm khác. Nếu đang đồng bộ Google, mặc định không nhập khóa từ còn thiếu vào cloud, chỉ khôi phục các nhóm cục bộ. Có lựa chọn tường minh để bổ sung từ còn thiếu và chuyển sang chế độ lưu cục bộ của thiết bị; khi chọn, giữ nguyên tiến độ Google hiện có trong bản gộp, dừng listener đồng bộ sau khi lưu thành công. **Không gọi setDoc/updateDoc hoặc chỉnh Firebase/Rules**. Tiến độ trên cloud không thay đổi. Không tự chuyển chế độ theo cờ trong file.
- Trước khi nhập cần tải file sao lưu của dữ liệu đang có, xác nhận đã lưu và đóng tab khác. Tính lại bản gộp trên dữ liệu mới nhất; kiểm tra từng khóa chưa bị thay đổi, ghi từng khóa và xác minh lại, hoàn tác các thay đổi do tiện ích ghi nếu gặp lỗi/quota. localStorage không có giao dịch đa khóa; không bảo đảm rollback nếu bộ nhớ bị khóa hoặc tab khác ghi đúng lúc. Hiện cảnh báo và cho tải lại bản sao chính xác trước lần nhập nếu rollback không hoàn tất. Không tự ghi đè dữ liệu hiện có bị hỏng. Làm mới cache HSKMock và HSKStudy sau thành công; giữ phiên HSKK, ngữ pháp đang luyện trong bộ nhớ, module đọc lại tiến độ khi mở; không reset các phiên đó.
- Kiểm thử `node kiem-tra-sao-luu.cjs`: round-trip tất cả 5 kho, UID/allowlist, token không xuất, JSON sai/phiên bản sai, khóa legacy/ID ổn định cả true/false, gộp lịch sử/lộ trình không mất bản ghi, không cộng thống kê, giới hạn lịch sử, mode cloud cục bộ, quota/hoàn tác/rollback bị chặn, phát hiện cập nhật đồng thời, mock DOM chọn file/xem trước/xác nhận/đổi tài khoản, kết nối app không ghi Firebase. Các kiểm thử manifest cũ chỉ đổi tham số phiên bản JS tải lười. Chạy lại 16 bộ cũ và checksum baseline 2.588 ID/dữ liệu HSK. Không dùng tài khoản hoặc database thật; môi trường thiếu executable Chromium nên chưa chạy tải file/nhập file qua trình duyệt thật.

## Giai đoạn 14 — Kiểm định và sửa nội dung tiếng Trung (31/12/2026)

- Kiểm kê cấu trúc 2.588 mục từ HSK1–4, 426 câu trắc nghiệm HSK3, 4.200 câu HSK4 (20 bài × 3 phần × 70 câu); quét các cặp Hán/Pinyin có thể căn chỉnh, đối chiếu từ đa âm theo cụm từ/ngữ cảnh thay vì thay hàng loạt một chữ. Đây là rà soát có hỗ trợ tự động và duyệt có chọn lọc, không phải chứng nhận tất cả bản dịch/Pinyin/đáp án đều đúng chuẩn đề thi.
- HSK4 B12–20: sửa 260 âm tiết sai trong 107 trường Pinyin, ví dụ 重新 chóng xīn, 调整 tiáo zhěng, 音乐 yīn yuè, 地点 dì diǎn, 了解 liǎo jiě, 便宜 pián yi, 觉得 jué de. Giữ nguyên chữ Hán, dấu câu, cấu trúc đoạn và nội dung không khớp lỗi đã xác định; không tự sửa các biến thể đọc/thanh nhẹ chưa đủ căn cứ. HSK1: làm rõ 有的 = một số, có những (người/vật).
- Bổ sung trường `cue` (yêu cầu diễn đạt) tại 69 câu ngữ pháp HSK3 và HSK4 B16 từng mơ hồ về ý nghĩa/cấu trúc cần luyện; sửa 2 giải thích tuyệt đối hóa cách dùng 刚才/刚刚 ở HSK3 B18. Không đổi prompt, lựa chọn, đáp án đúng, số câu, thứ tự hoặc quizKey. Yêu cầu hiển thị riêng trước lựa chọn; câu không có yêu cầu vẫn hoạt động như cũ.
- `kiem-dinh-giai-doan14.json` ghi checksum trước/sau và vùng chỉnh sửa có thể đảo ngược của 15 file nội dung, số âm tiết theo cụm từ và tổng số chỉnh sửa. `kiem-tra-noi-dung.cjs` xác minh hoàn nguyên đúng byte, phạm vi thay đổi, render yêu cầu, giữ mảng đáp án đã có và không chấm lại. Checksum nội dung HSK1 và B19–20 trong bài test ID cập nhật có chủ đích; checksum toàn bộ 2.588 cặp ID/khóa legacy vẫn trùng baseline giai đoạn 13. Không đụng Firebase, rules, các kho localStorage, sổ lỗi/lịch sử đã lưu hay tiến độ tài khoản hiện tại. Bản ghi lịch sử đã lưu tiếp tục giữ nội dung theo thời điểm ghi.
- Chạy đủ 18 bộ `kiem-tra-*.cjs` và `node kiem-tra-id-tu.cjs --verify-baseline`; 0 lỗi cấu trúc, 12 cảnh báo mục từ trùng chữ/âm (giữ nguyên vì có thể khác nghĩa hoặc thuộc bài khác). Các cảnh báo cụ thể 重新/调整/音乐 nay thành kiểm tra hồi quy. Chưa kiểm tra tài khoản/Firestore thật hoặc trực tiếp giao diện sau đăng nhập bằng trình duyệt thật. HSK3 B1–6 vẫn có 90 câu mẫu nghe chưa chấm điểm; chưa thêm câu hỏi mới trong đợt kiểm định này.
