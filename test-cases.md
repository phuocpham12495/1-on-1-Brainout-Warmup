## [TC-US001-001] Verify Warm-up initiation and duration
**Preconditions:** Ứng dụng đã được cài đặt và người dùng đã đăng nhập thành công.

**Steps:**
1. Mở ứng dụng vào buổi sáng (hoặc thời điểm người dùng thường bắt đầu warm-up).
2. Tìm và chạm vào tùy chọn 'Bắt đầu warm-up'.
3. Quan sát thời gian chạy của chuỗi warm-up.

**Expected Result:** Ứng dụng hiển thị tùy chọn 'Bắt đầu warm-up'. Khi người dùng chạm vào, chuỗi warm-up bắt đầu và hoàn thành trong khoảng thời gian từ 3 đến 7 phút.

---

## [TC-US002-001] Verify Brain Readiness Score display after warm-up
**Preconditions:** Người dùng đã hoàn thành một chuỗi warm-up.

**Steps:**
1. Sau khi hoàn thành chuỗi warm-up, quan sát màn hình kết quả.
2. Kiểm tra các chỉ số Focus, Reaction, Memory, Stability được hiển thị.
3. Đọc nhận định tổng quan về mức độ sẵn sàng của não bộ.

**Expected Result:** Màn hình hiển thị rõ ràng các chỉ số Focus, Reaction, Memory, Stability. Ứng dụng cung cấp một nhận định tổng quan (ví dụ: 'Ready for Deep Work') dựa trên các chỉ số đó.

---

## [TC-US003-001] Verify 'Cognitive Worker Mode' selection and game filtering
**Preconditions:** Người dùng đang ở màn hình chính của ứng dụng.

**Steps:**
1. Chạm vào tùy chọn 'Cognitive Worker Mode' từ màn hình chính.
2. Quan sát danh sách các mini-game được hiển thị.

**Expected Result:** Ứng dụng chuyển sang 'Cognitive Worker Mode' và chỉ hiển thị các mini-game được thiết kế cho chế độ này (ví dụ: Reaction Grid, Context Switching, Working Memory, v.v.).

---

## [TC-US004-001] Verify 'Physical Worker Mode' selection and game filtering
**Preconditions:** Người dùng đang ở màn hình chính của ứng dụng.

**Steps:**
1. Chạm vào tùy chọn 'Physical Worker Mode' từ màn hình chính.
2. Quan sát danh sách các mini-game được hiển thị.

**Expected Result:** Ứng dụng chuyển sang 'Physical Worker Mode' và chỉ hiển thị các mini-game được thiết kế cho chế độ này (ví dụ: Peripheral Vision Test, Hazard Detection, v.v.).

---

## [TC-US005-001] Verify 'Reaction Grid' game functionality and scoring
**Preconditions:** Người dùng đã chọn 'Cognitive Worker Mode' và truy cập game 'Reaction Grid'.

**Steps:**
1. Bắt đầu game 'Reaction Grid'.
2. Quan sát các ô sáng lên trên màn hình.
3. Chạm nhanh vào các ô sáng khi chúng xuất hiện.
4. Chơi qua các biến thể của game (màu gây nhiễu, fake target, tốc độ tăng dần).
5. Kết thúc game và kiểm tra màn hình điểm số.

**Expected Result:** Game hiển thị các ô sáng lên và cho phép người dùng bấm nhanh vào. Các biến thể (màu gây nhiễu, fake target, tốc độ tăng dần) được áp dụng. Sau khi kết thúc, ứng dụng ghi nhận và hiển thị điểm số cùng thời gian phản ứng chính xác.

---

## [TC-US006-001] Verify 'Context Switching' game logic and scoring
**Preconditions:** Người dùng đã chọn 'Cognitive Worker Mode' và truy cập game 'Context Switching'.

**Steps:**
1. Bắt đầu game 'Context Switching'.
2. Quan sát các item hiển thị (số, chữ, hoặc symbol).
3. Thực hiện hành động tương ứng: cộng với số, đọc ngược với chữ, bỏ qua với symbol.
4. Kết thúc game và kiểm tra màn hình điểm số.

**Expected Result:** Game hiển thị đúng các item và yêu cầu hành động tương ứng (số → cộng, chữ → đọc ngược, symbol → ignore). Ứng dụng ghi nhận và hiển thị độ chính xác và tốc độ của người dùng.

---

## [TC-US007-001] Verify 'Working Memory' game functionality and scoring
**Preconditions:** Người dùng đã chọn 'Cognitive Worker Mode' và truy cập game 'Working Memory'.

**Steps:**
1. Bắt đầu game 'Working Memory'.
2. Quan sát chuỗi số, pattern, hoặc vị trí được hiển thị.
3. Nhập lại hoặc chọn lại đúng chuỗi/pattern/vị trí đã nhớ.
4. Kết thúc game và kiểm tra màn hình điểm số.

**Expected Result:** Game hiển thị chuỗi/pattern/vị trí và cho phép người dùng nhập lại hoặc chọn lại. Ứng dụng ghi nhận và hiển thị độ chính xác và số lượng item đã nhớ.

---

## [TC-US008-001] Verify 'Focus Tracking' game functionality and scoring
**Preconditions:** Người dùng đã chọn 'Cognitive Worker Mode' và truy cập game 'Focus Tracking'.

**Steps:**
1. Bắt đầu game 'Focus Tracking'.
2. Theo dõi một chấm di chuyển trên màn hình bằng mắt.
3. Click/chạm vào màn hình đúng thời điểm được yêu cầu (ví dụ: khi chấm dừng, hoặc thay đổi màu).
4. Kết thúc game và kiểm tra màn hình điểm số.

**Expected Result:** Game hiển thị một chấm di chuyển. Người dùng có thể giữ mắt theo chấm và click đúng thời điểm. Ứng dụng ghi nhận và hiển thị độ chính xác theo dõi của người dùng.

---

## [TC-US009-001] Verify 'Typing Precision Sprint' game functionality and scoring
**Preconditions:** Người dùng đã chọn 'Cognitive Worker Mode' và truy cập game 'Typing Precision Sprint'.

**Steps:**
1. Bắt đầu game 'Typing Precision Sprint'.
2. Quan sát đoạn văn bản (code syntax, command, thuật ngữ) hiển thị.
3. Gõ lại đoạn văn bản trong 30 giây.
4. Kết thúc game và kiểm tra màn hình điểm số.

**Expected Result:** Game hiển thị đoạn văn bản và cho phép người dùng gõ lại trong 30 giây. Ứng dụng ghi nhận và hiển thị WPM (Words Per Minute) và độ chính xác khi gõ.

---

## [TC-US010-001] Verify 'Logic Spark' game functionality and scoring
**Preconditions:** Người dùng đã chọn 'Cognitive Worker Mode' và truy cập game 'Logic Spark'.

**Steps:**
1. Bắt đầu game 'Logic Spark'.
2. Giải quyết các mini puzzle (sequence, rotate shape, bug finding, pattern) trong 10-20 giây.
3. Kết thúc game và kiểm tra màn hình điểm số.

**Expected Result:** Game hiển thị các mini puzzle và cho phép người dùng hoàn thành chúng trong khung thời gian 10-20 giây. Ứng dụng ghi nhận và hiển thị thời gian hoàn thành và độ chính xác.

---

## [TC-US011-001] Verify 'Deep Focus Breathing' exercise functionality
**Preconditions:** Người dùng đã chọn 'Cognitive Worker Mode' và truy cập bài tập 'Deep Focus Breathing'.

**Steps:**
1. Bắt đầu bài tập 'Deep Focus Breathing'.
2. Lắng nghe hướng dẫn hít thở.
3. Quan sát âm thanh và pulse animation kết hợp.

**Expected Result:** Ứng dụng hướng dẫn người dùng hít thở thông qua âm thanh và pulse animation rõ ràng. Người dùng có thể hoàn thành bài tập theo hướng dẫn.

---

## [TC-US012-001] Verify 'Peripheral Vision Test' game functionality and scoring
**Preconditions:** Người dùng đã chọn 'Physical Worker Mode' và truy cập game 'Peripheral Vision Test'.

**Steps:**
1. Bắt đầu game 'Peripheral Vision Test'.
2. Quan sát object xuất hiện nhanh ở mép màn hình.
3. Tap nhanh vào object khi nó xuất hiện.
4. Kết thúc game và kiểm tra màn hình điểm số.

**Expected Result:** Game hiển thị object nhanh ở mép màn hình và cho phép người dùng tap vào. Ứng dụng ghi nhận và hiển thị thời gian phản ứng và độ chính xác.

---

## [TC-US013-001] Verify 'Hazard Detection' game functionality and scoring
**Preconditions:** Người dùng đã chọn 'Physical Worker Mode' và truy cập game 'Hazard Detection'.

**Steps:**
1. Bắt đầu game 'Hazard Detection'.
2. Quan sát hình ảnh hiển thị có chứa các mối nguy hiểm (dây điện, vật cản, lỗi an toàn).
3. Chạm vào các mối nguy hiểm nhanh chóng khi phát hiện.
4. Kết thúc game và kiểm tra màn hình điểm số.

**Expected Result:** Game hiển thị hình ảnh có các mối nguy hiểm và cho phép người dùng phát hiện và chạm vào chúng. Ứng dụng ghi nhận và hiển thị độ chính xác và thời gian phát hiện.

---

## [TC-US014-001] Verify 'Hand Coordination' game functionality and scoring
**Preconditions:** Người dùng đã chọn 'Physical Worker Mode' và truy cập game 'Hand Coordination'.

**Steps:**
1. Bắt đầu game 'Hand Coordination'.
2. Thực hiện các thao tác được yêu cầu: kéo (drag), xoay (rotate), canh thời gian (timing), giữ thăng bằng.
3. Kết thúc game và kiểm tra màn hình điểm số.

**Expected Result:** Game bao gồm các thao tác drag, rotate, timing, giữ thăng bằng và cho phép người dùng thực hiện chúng. Ứng dụng ghi nhận và hiển thị độ chính xác và tốc độ thực hiện.

---

## [TC-US015-001] Verify 'Decision Reflex' game functionality and scoring
**Preconditions:** Người dùng đã chọn 'Physical Worker Mode' và truy cập game 'Decision Reflex'.

**Steps:**
1. Bắt đầu game 'Decision Reflex'.
2. Quan sát các tình huống hiển thị (đèn đỏ, cảnh báo, obstacle).
3. Chọn hành động đúng (stop, avoid, continue) trong thời gian nhanh nhất.
4. Kết thúc game và kiểm tra màn hình điểm số.

**Expected Result:** Game hiển thị các tình huống và yêu cầu người dùng chọn hành động đúng. Ứng dụng ghi nhận và hiển thị độ chính xác và thời gian ra quyết định.

---

## [TC-US016-001] Verify 'Breathing + Body Activation' exercise functionality
**Preconditions:** Người dùng đã chọn 'Physical Worker Mode' và truy cập bài tập 'Breathing + Body Activation'.

**Steps:**
1. Bắt đầu bài tập 'Breathing + Body Activation'.
2. Quan sát hướng dẫn hoạt ảnh (animated guide) cho các động tác hít thở, xoay cổ tay, cổ, vai, mắt.
3. Thực hiện theo các động tác được hướng dẫn.

**Expected Result:** Ứng dụng cung cấp hướng dẫn hoạt ảnh rõ ràng và chính xác cho các động tác hít thở và kích hoạt cơ thể. Người dùng có thể hoàn thành bài tập theo hướng dẫn.

---

## [TC-US017-001] Verify 'Audio Awareness' game functionality and scoring
**Preconditions:** Người dùng đã chọn 'Physical Worker Mode' và truy cập game 'Audio Awareness'.

**Steps:**
1. Bắt đầu game 'Audio Awareness'.
2. Lắng nghe các âm thanh phát ra (beep, machine warning, direction sound).
3. Phản ứng đúng với âm thanh (ví dụ: chạm vào màn hình, chạm vào hướng phát ra âm thanh).
4. Kết thúc game và kiểm tra màn hình điểm số.

**Expected Result:** Game phát ra các âm thanh và yêu cầu người dùng phản ứng đúng. Ứng dụng ghi nhận và hiển thị độ chính xác và thời gian phản ứng với âm thanh.

---

## [TC-US018-001] Verify progress tracking and sleep correlation display
**Preconditions:** Người dùng đã thực hiện nhiều phiên warm-up và chơi game, có dữ liệu hiệu suất và có thông tin về giấc ngủ (nếu tích hợp).

**Steps:**
1. Truy cập vào phần 'Tiến độ' hoặc 'Thống kê' của ứng dụng.
2. Quan sát biểu đồ/thống kê về các chỉ số (reaction time, focus consistency, fatigue, sleep correlation) theo thời gian.
3. Tìm kiếm mục hiển thị mối tương quan giữa giấc ngủ và hiệu suất.

**Expected Result:** Ứng dụng hiển thị biểu đồ hoặc thống kê rõ ràng về sự cải thiện của các chỉ số theo thời gian. Mối tương quan giữa giấc ngủ và hiệu suất được hiển thị một cách dễ hiểu.

---

## [TC-US019-001] Verify AI-suggested warm-up sequences based on user state
**Preconditions:** Người dùng đã đăng nhập và ứng dụng có thể thu thập dữ liệu trạng thái (ví dụ: qua khảo sát nhanh, dữ liệu hiệu suất gần đây).

**Steps:**
1. Kích hoạt trạng thái người dùng 'mệt mỏi' (ví dụ: mô phỏng hiệu suất thấp hoặc nhập thông tin mệt mỏi vào ứng dụng).
2. Yêu cầu ứng dụng gợi ý chuỗi warm-up.
3. Lặp lại với trạng thái 'distracted' (phân tâm), 'stress' (căng thẳng), 'thiếu ngủ'.
4. Quan sát chuỗi warm-up được gợi ý trong mỗi trường hợp.

**Expected Result:** AI phân tích trạng thái người dùng (mệt, distracted, stress, thiếu ngủ) và tạo ra một chuỗi warm-up phù hợp với trạng thái đó (ví dụ: mệt -> bài tập thư giãn, distracted -> bài tập tập trung cao).

---

## [TC-US020-001] Verify AI-adjusted game difficulty
**Preconditions:** Người dùng đang chơi một mini-game có khả năng điều chỉnh độ khó bằng AI (ví dụ: Reaction Grid, Context Switching).

**Steps:**
1. Chơi game 'Reaction Grid' với hiệu suất rất cao (phản xạ nhanh liên tục).
2. Quan sát sự thay đổi của tốc độ game.
3. Chơi game 'Working Memory' với hiệu suất kém (nhớ sai liên tục).
4. Quan sát sự thay đổi của tác vụ liên quan đến trí nhớ (ví dụ: số lượng item cần nhớ).

**Expected Result:** Nếu người dùng phản xạ nhanh, AI tự động tăng tốc độ game. Nếu trí nhớ yếu, AI tăng cường các tác vụ liên quan đến trí nhớ hoặc giảm độ phức tạp ban đầu để người dùng làm quen.

---

## [TC-US021-001] Verify AI Voice Coach guidance and encouragement
**Preconditions:** Người dùng đang trong quá trình warm-up hoặc chơi game.

**Steps:**
1. Bắt đầu một chuỗi warm-up hoặc game.
2. Lắng nghe các câu lệnh và lời động viên từ AI Voice Coach.
3. Đánh giá độ rõ ràng và tính hỗ trợ của giọng nói.

**Expected Result:** AI phát ra các câu lệnh như 'Tập trung hơn', 'Hít sâu', 'Ready in 30 seconds' hoặc các lời động viên phù hợp. Giọng nói rõ ràng, dễ nghe và hỗ trợ người dùng duy trì tập trung và tinh thần tốt hơn.

---

## [TC-US022-001] Verify XP, Rank, and Streak display
**Preconditions:** Người dùng đã hoàn thành ít nhất một warm-up hoặc game.

**Steps:**
1. Hoàn thành một chuỗi warm-up.
2. Kiểm tra XP nhận được sau khi hoàn thành.
3. Kiểm tra Rank hiện tại của người dùng (ví dụ: Focus Level, Reflex Rank).
4. Hoàn thành warm-up/game vào các ngày liên tiếp và kiểm tra số ngày streak.
5. Truy cập phần thành tích để xem các huy hiệu hoặc thông báo đặc biệt.

**Expected Result:** Người dùng nhận được XP sau mỗi warm-up/game. Ứng dụng hiển thị Rank hiện tại (ví dụ: Focus Level, Reflex Rank, Flow Master). Số ngày streak liên tục được hiển thị chính xác. Ứng dụng hiển thị các thành tích đạt được (ví dụ: '15 ngày vào flow dưới 5 phút').