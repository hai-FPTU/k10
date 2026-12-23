/* =========================================================
   GIÁO DỤC AI KHỐI 10 – TOÀN BỘ NỘI DUNG (sửa nội dung ở tệp này)
   Chủ đề: Trí tuệ nhân tạo & An toàn thông tin
   Giáo dục trí tuệ nhân tạo – Khối 10: Nhận biết và sử dụng AI có trách nhiệm
   Phiên bản chung, dùng cho mọi trường THPT
   Lưu ý: nội dung pháp luật cần được rà soát trước khi phổ biến
   ========================================================= */
window.DATA = {

/* ---------- Thông tin chung ---------- */
site: {
  key: 'giaoducai-k10-v1',            // khoá lưu tiến độ trên máy (mỗi trang một khoá)
  brand: 'AI KHỐI 10',
  brandSub: 'Giáo dục trí tuệ nhân tạo',
  name: 'Giáo dục AI – Khối 10',
  h1a: 'Giáo dục trí tuệ nhân tạo – Khối 10',
  h1b: 'Nhận biết và sử dụng AI có trách nhiệm',
  slogan: 'Chương trình giáo dục trí tuệ nhân tạo Khối 10 – Nhận biết và sử dụng AI có trách nhiệm',
  school: '',                            // để trống = bản chung; điền tên trường nếu muốn in lên trang
  audience: 'Dành cho học sinh lớp 10',
  city: '',
  unit: '',
  year: 'Năm học 2026 – 2027',
  date: '12 tiết · 3 buổi · Năm học 2026 – 2027',
  eventLine: '12 tiết: 2 buổi trực tuyến và 1 buổi trực tiếp tại phòng máy; mỗi buổi 4 tiết × 45 phút'
},

/* ---------- 4 nguyên tắc dùng AI (thẻ “công thức”) ---------- */
formulaTitle: 'Quy trình 4 bước khi học cùng AI',
formulaLead: 'Dùng AI giỏi không phải là hỏi nhiều, mà là hỏi đúng, đọc kỹ, kiểm chứng và trung thực về phần AI đã giúp.',
formula: [
  { k: 'ĐẶT CÂU LỆNH', t: 'Viết câu lệnh đủ 5 thành phần: vai trò, nhiệm vụ, bối cảnh, định dạng, giới hạn' },
  { k: 'ĐỌC PHẢN BIỆN', t: 'Đọc kỹ, tìm chỗ vô lí, thiếu, mơ hồ; không tin ngay' },
  { k: 'KIỂM CHỨNG', t: 'Đối chiếu SGK, tài liệu thầy cô, nguồn chính thống' },
  { k: 'CHỈNH SỬA & KHAI BÁO', t: 'Tự sửa thành sản phẩm của mình, ghi rõ phần AI hỗ trợ' }
],
formulaRes: 'HỌC CÙNG AI<br>TRUNG THỰC',

/* ---------- 4 mạch năng lực ---------- */
ladder: [
  { k: 'Mạch A', h: 'Tư duy lấy con người làm trung tâm', c: '#0d9488', t: 'Nhận biết hệ thống AI, vai trò của con người; phân tích rủi ro; biết quyền của mình theo pháp luật.' },
  { k: 'Mạch B', h: 'Đạo đức AI', c: '#16a34a', t: 'Dùng AI an toàn, trung thực, có khai báo; nhận biết nội dung AI tạo sinh; biết ai chịu trách nhiệm.' },
  { k: 'Mạch C', h: 'Các kĩ thuật và ứng dụng AI', c: '#2563eb', t: 'Đặt câu lệnh, kiểm chứng kết quả; hiểu vai trò của dữ liệu huấn luyện; thử huấn luyện một mô hình.' },
  { k: 'Mạch D', h: 'Thiết kế hệ thống AI', c: '#db2777', t: 'Phác thảo ý tưởng một hệ thống AI giải quyết vấn đề thật của lớp, trường, địa phương.' }
],

/* ---------- 5 bước khi gặp sự cố liên quan AI ---------- */
stepsTitle: '5 bước khi gặp sự cố AI',
steps5: [
  { k: 'DỪNG', ic: 'hand', c: '#e11d48', t: 'Ngừng dùng công cụ, không chia sẻ tiếp nội dung sai lệch hay dữ liệu bị lộ.' },
  { k: 'LƯU', ic: 'camera', c: '#0ea5e9', t: 'Chụp màn hình, lưu đường link, thời gian xảy ra. Đây là bằng chứng.' },
  { k: 'BÁO', ic: 'megaphone', c: '#2563eb', t: 'Báo ngay giáo viên phụ trách tiết học và giáo viên chủ nhiệm.' },
  { k: 'KHÔNG LAN TRUYỀN', ic: 'ban', c: '#7c3aed', t: 'Không đăng lại, không bình luận, không tự “xử lí” trên mạng.' },
  { k: 'PHỐI HỢP', ic: 'users', c: '#f97316', t: 'Nhà trường phân loại, xử lí trong 24 giờ và ghi sổ theo dõi sự cố AI; em cung cấp thông tin khi được hỏi.' }
],

/* ---------- BÀI HỌC ---------- */
lessons: [
{
  id: 1, ic: 'users', c: '#0d9488', yccd: ['10.A1.1', '10.A1.2'], tiet: 'Buổi 1 · Tiết 1–2 · Trực tuyến',
  t: 'CĐ1. Con người trong hệ thống AI',
  s: 'Phân biệt hệ thống AI với phần mềm thông thường, ba vai trò của con người, vì sao con người giữ quyền kiểm soát',
  intro: 'AI đã có mặt trong điện thoại, mạng xã hội và cả trong nhà trường. Nhưng không phải phần mềm nào cũng là AI. Và dù AI thông minh đến đâu, con người vẫn phải là người giữ quyền kiểm soát.',
  cards: [
    { ic: 'cpu', h: 'Hệ thống AI khác phần mềm thông thường thế nào?', p: ['Phần mềm thông thường chạy theo quy tắc lập trình sẵn: cùng đầu vào luôn cho cùng kết quả. Ví dụ: máy tính bỏ túi, phần mềm tính điểm trung bình.', 'Hệ thống AI học quy luật từ dữ liệu để dự đoán, phân loại, gợi ý hoặc tạo nội dung. Kết quả có thể sai và thay đổi khi dữ liệu thay đổi. Ví dụ: lọc thư rác, nhận dạng khuôn mặt, chatbot.', 'Hai câu hỏi nhận biết: Nó có học từ dữ liệu không? Nó có tự đưa ra dự đoán, gợi ý không?'] },
    { ic: 'home', h: 'AI trong đời sống và nhà trường', p: ['Đời sống: bản đồ chỉ đường, gợi ý video, dịch tự động, trợ lý giọng nói, camera nhận dạng biển số xe.', 'Nhà trường: điểm danh bằng khuôn mặt, chatbot hỏi đáp nội quy, phần mềm gợi ý bài luyện tập theo năng lực.', 'Sau mỗi hệ thống AI luôn có con người: người làm ra, người vận hành, người sử dụng.'] },
    { ic: 'users', h: 'Ba vai trò của con người trong hệ thống AI', p: ['Người sử dụng: dùng kết quả của AI (học sinh hỏi chatbot, giáo viên xem danh sách điểm danh). Trách nhiệm: dùng đúng mục đích, kiểm chứng kết quả.', 'Người vận hành: theo dõi hệ thống hằng ngày, xử lí khi AI sai hoặc không chắc, có quyền tạm dừng hệ thống.', 'Người tùy chỉnh: điều chỉnh dữ liệu, cài đặt, ngưỡng, quy tắc cho phù hợp với trường, với người dùng.'] },
    { ic: 'hand', h: 'Vì sao con người phải giữ quyền kiểm soát?', p: ['An toàn: AI có thể sai. Quyết định ảnh hưởng tới con người cần có người xem xét và có quyền dừng hệ thống.', 'Công bằng: AI có thể thiên lệch theo dữ liệu. Con người phát hiện và sửa.', 'Quyền lợi con người: người bị ảnh hưởng có quyền được biết, được giải thích, được khiếu nại. “Do máy quyết định” không phải là câu trả lời.'] },
    { ic: 'flag', h: 'Điểm quyết định của con người', p: ['Ví dụ điểm danh bằng khuôn mặt: AI nhận diện → giáo viên xác nhận danh sách → AI không nhận ra ai thì giáo viên điểm danh tay.', 'Điểm quyết định là chỗ con người phải xem xét trước khi kết quả của AI ảnh hưởng tới một người cụ thể.', 'Tác động càng lớn (điểm số, kỷ luật, sức khoẻ), con người càng phải kiểm soát chặt.'] }
  ],
  fact: 'Luật Trí tuệ nhân tạo 2025 của Việt Nam đặt nguyên tắc lấy con người làm trung tâm: AI phục vụ con người, không thay thế thẩm quyền và trách nhiệm của con người, và con người phải duy trì khả năng kiểm soát, can thiệp.',
  tryit: { go: 'thuchanh-vaitro', ic: 'users', t: 'Xếp 9 việc làm trong hai hệ thống AI của trường vào đúng vai trò: sử dụng, vận hành hay tùy chỉnh.' },
  remember: 'Hệ thống AI học từ dữ liệu nên có thể sai. Người sử dụng, người vận hành, người tùy chỉnh – mỗi người giữ một phần quyền kiểm soát và trách nhiệm.',
  check: [
    { q: 'Phần mềm nào sau đây là hệ thống AI?', o: ['Bảng tính tự cộng điểm trung bình theo công thức', 'Ứng dụng nhận dạng loài cây qua ảnh chụp lá', 'Máy tính bỏ túi', 'Đồng hồ báo thức đặt giờ cố định'], a: 1, e: 'Nhận dạng cây qua ảnh là mô hình học từ dữ liệu ảnh. Các phần mềm còn lại chạy theo quy tắc cố định.' },
    { q: 'Thầy cô phát hiện chatbot nội quy trả lời sai hàng loạt và tạm dừng nó. Thầy cô đang ở vai trò nào?', o: ['Người sử dụng', 'Người vận hành', 'Người tùy chỉnh', 'Không có vai trò'], a: 1, e: 'Người vận hành theo dõi hệ thống và có quyền tạm dừng khi có sự cố.' },
    { q: 'Vì sao quyết định kỷ luật học sinh không nên để AI tự quyết?', o: ['Vì AI chạy chậm', 'Vì quyết định ảnh hưởng lớn tới con người, cần người xem xét, giải thích và chịu trách nhiệm', 'Vì AI không biết tiếng Việt', 'Vì máy tính hay hỏng'], a: 1, e: 'Tác động càng lớn, con người càng phải giữ quyền quyết định.' }
  ]
},
{
  id: 2, ic: 'alert', c: '#ea580c', yccd: ['10.A2.1', '10.A2.MR1'], tiet: 'Buổi 1 · Tiết 3 · Trực tuyến',
  t: 'CĐ2. Rủi ro của AI đối với con người và xã hội',
  s: 'Năm nhóm rủi ro, ma trận khả năng xảy ra × mức tác động, biện pháp hạn chế rủi ro',
  intro: 'AI mang lại nhiều lợi ích nhưng cũng có rủi ro. Biết gọi tên rủi ro, ước lượng mức độ và đề xuất biện pháp là cách để dùng AI chủ động thay vì sợ hãi hay tin mù quáng.',
  cards: [
    { ic: 'alert', h: 'Năm nhóm rủi ro của AI', p: ['Thông tin sai lệch: AI bịa thông tin, số liệu, trích dẫn nghe như thật (“ảo giác AI”).', 'Thiên lệch: AI đối xử không công bằng với một nhóm người vì dữ liệu lệch.', 'Xâm phạm dữ liệu cá nhân: thu thập, lưu, chia sẻ thông tin của em trái phép.', 'Phụ thuộc vào AI: lười suy nghĩ, mất dần kỹ năng tự học, tự viết, tự tính.', 'Nội dung giả mạo: ảnh, video, giọng nói giả (deepfake), tin giả.'] },
    { ic: 'radar', h: 'Ma trận khả năng xảy ra × mức tác động', p: ['Khả năng xảy ra: Thấp – Trung bình – Cao.', 'Mức tác động: Nhỏ – Vừa – Lớn (ảnh hưởng tới học tập, danh dự, sức khoẻ, tiền bạc, quyền lợi).', 'Rủi ro nằm càng gần ô “Cao – Lớn” càng phải ưu tiên xử lí trước.', 'Ví dụ: chatbot trả lời sai lịch thi – khả năng trung bình, tác động lớn → rủi ro cao.'] },
    { ic: 'shield', h: 'Biện pháp hạn chế rủi ro', p: ['Thông tin sai lệch → kiểm chứng với nguồn chính thống, yêu cầu AI dẫn nguồn.', 'Thiên lệch → dữ liệu đa dạng, thử nghiệm với nhiều nhóm người dùng.', 'Dữ liệu cá nhân → không nhập thông tin cá nhân, chỉ cấp quyền cần thiết.', 'Phụ thuộc → tự làm trước, dùng AI để kiểm tra, giải thích.', 'Giả mạo → xem nguồn gốc, nhãn AI; không chia sẻ khi chưa xác minh.'] },
    { ic: 'users', h: 'Từ rủi ro cá nhân đến rủi ro xã hội', p: ['Một tin giả do AI tạo có thể lan tới hàng nghìn người trong vài giờ.', 'Thiên lệch lặp lại trên nhiều hệ thống có thể làm một nhóm người bị thiệt thòi kéo dài.', 'Vì vậy mỗi người dùng có trách nhiệm dừng lại, kiểm chứng và không lan truyền.'] }
  ],
  fact: 'Luật Trí tuệ nhân tạo phân loại hệ thống AI theo 3 mức rủi ro: cao, trung bình, thấp. Rủi ro càng cao, yêu cầu quản lý càng chặt.',
  tryit: { go: 'thuchanh-mattran', ic: 'radar', t: 'Lập phiếu phân tích rủi ro cho “chatbot hỏi đáp nội quy” bằng ma trận khả năng × tác động.' },
  remember: 'Gọi tên rủi ro – ước lượng khả năng và tác động – ưu tiên rủi ro cao – đề xuất biện pháp cụ thể.',
  check: [
    { q: 'Em không tự làm được bài nào nếu chưa hỏi AI. Đây là nhóm rủi ro nào?', o: ['Thiên lệch', 'Phụ thuộc vào AI', 'Nội dung giả mạo', 'Xâm phạm dữ liệu cá nhân'], a: 1, e: 'Phụ thuộc vào AI làm mất dần khả năng tự học.' },
    { q: 'Rủi ro nào cần ưu tiên xử lí trước?', o: ['Khả năng thấp, tác động nhỏ', 'Khả năng cao, tác động lớn', 'Khả năng thấp, tác động vừa', 'Mọi rủi ro như nhau'], a: 1, e: 'Rủi ro ở góc “Cao – Lớn” của ma trận được ưu tiên.' },
    { q: 'Biện pháp phù hợp nhất với rủi ro “AI bịa trích dẫn”:', o: ['Tin vì AI ghi rõ tên tác giả', 'Mở nguồn gốc để kiểm tra; không tìm thấy thì không dùng', 'Đổi tên tác giả khác', 'Hỏi lại cùng câu hỏi một lần nữa'], a: 1, e: 'Kiểm chứng với nguồn gốc độc lập.' }
  ]
},
{
  id: 3, ic: 'scale', c: '#7c3aed', yccd: ['10.A3.1'], tiet: 'Buổi 1 · Tiết 4 · Trực tuyến',
  t: 'CĐ3. Pháp luật với AI',
  s: 'Bốn luật cần biết ở mức khái niệm và quyền của người dùng trong không gian số',
  intro: 'Việt Nam đã có những luật mới về trí tuệ nhân tạo, dữ liệu và an ninh mạng. Em không cần thuộc từng điều luật, nhưng cần biết luật bảo vệ em thế nào và em có những quyền gì.',
  cards: [
    { ic: 'book', h: 'Bốn luật cần biết', p: ['Luật Trí tuệ nhân tạo 134/2025/QH15 (hiệu lực 01/3/2026): AI lấy con người làm trung tâm; quản lý theo mức rủi ro; nội dung AI mô phỏng người thật, sự kiện thật phải gắn nhãn.', 'Luật Dữ liệu 60/2024/QH15 (hiệu lực 01/7/2025): quy định về dữ liệu số, xây dựng, bảo vệ, quản trị, xử lí, sử dụng dữ liệu.', 'Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 (hiệu lực 01/01/2026): quyền của người có dữ liệu; cấm mua bán dữ liệu cá nhân.', 'Luật An ninh mạng 116/2025/QH15 (hiệu lực 01/7/2026): cấm dùng AI giả mạo hình ảnh, giọng nói người khác trái pháp luật.'] },
    { ic: 'user', h: 'Quyền của em với dữ liệu cá nhân', p: ['Được biết dữ liệu của mình được thu thập, xử lí để làm gì.', 'Đồng ý hoặc không đồng ý; rút lại sự đồng ý đã cho.', 'Xem, yêu cầu chỉnh sửa dữ liệu sai.', 'Yêu cầu xoá dữ liệu.', 'Khiếu nại, tố cáo, khởi kiện, yêu cầu bồi thường khi bị xâm phạm.'] },
    { ic: 'hand', h: 'Thực hiện quyền thế nào?', p: ['Đọc phần quyền riêng tư trước khi bấm “Đồng ý”; tắt quyền truy cập không cần thiết (danh bạ, vị trí, micro).', 'Vào phần cài đặt tài khoản để xem, sửa, tải về hoặc xoá dữ liệu.', 'Báo cáo nội dung xâm phạm trên nền tảng; nhờ cha mẹ, thầy cô hỗ trợ khi cần khiếu nại.'] },
    { ic: 'shield', h: 'Nghĩa vụ đi kèm quyền', p: ['Tôn trọng dữ liệu của người khác: không đăng, không đưa ảnh, thông tin của bạn vào AI khi chưa được đồng ý.', 'Không dùng AI tạo, chia sẻ nội dung giả mạo người khác.', 'Không phát tán thông tin sai sự thật.'] }
  ],
  fact: 'Luật Bảo vệ dữ liệu cá nhân 2025 có hiệu lực từ 01/01/2026. Mức phạt tiền tối đa với các vi phạm khác trong lĩnh vực bảo vệ dữ liệu cá nhân là 3 tỷ đồng.',
  tryit: { go: 'thuchanh-quyenso', ic: 'scale', t: 'Đối chiếu 8 tình huống với quyền của em theo Luật Bảo vệ dữ liệu cá nhân.' },
  remember: 'Dữ liệu là của em: em có quyền được biết, đồng ý hay rút lại, sửa, xoá và khiếu nại. Và em tôn trọng dữ liệu của người khác như dữ liệu của mình.',
  check: [
    { q: 'Luật Trí tuệ nhân tạo của Việt Nam có hiệu lực từ ngày nào?', o: ['01/7/2025', '01/01/2026', '01/3/2026', '01/7/2026'], a: 2, e: 'Luật số 134/2025/QH15 có hiệu lực từ 01/3/2026.' },
    { q: 'Em không dùng một ứng dụng học tập nữa và muốn họ không giữ dữ liệu của em. Em dùng quyền nào?', o: ['Quyền được biết', 'Quyền yêu cầu xoá dữ liệu', 'Quyền khiếu nại', 'Không có quyền nào'], a: 1, e: 'Chủ thể dữ liệu có quyền yêu cầu xoá dữ liệu cá nhân của mình.' },
    { q: 'Hành vi nào bị Luật Bảo vệ dữ liệu cá nhân nghiêm cấm?', o: ['Rút lại sự đồng ý', 'Mua bán dữ liệu cá nhân', 'Xem dữ liệu của mình', 'Yêu cầu sửa dữ liệu sai'], a: 1, e: 'Mua bán dữ liệu cá nhân bị nghiêm cấm dưới mọi hình thức.' }
  ]
},
{
  id: 4, ic: 'shield', c: '#16a34a', yccd: ['10.B2.1', '10.B2.MR1', '10.B3.1'], tiet: 'Buổi 2 · Tiết 5–6 · Trực tuyến',
  t: 'CĐ4. Sử dụng AI an toàn, trung thực và có trách nhiệm',
  s: 'Quy tắc dùng AI của nhà trường, ba mức sử dụng, khai báo minh bạch, nhận biết nội dung AI tạo sinh, đạo đức khi thiết kế, vận hành',
  intro: 'Dùng AI trong học tập không sai. Sai là dùng không đúng mức cho phép, giấu việc mình đã dùng, hoặc dùng để gây hại. Bài này giúp em biết khi nào được dùng, khai báo thế nào và nhận ra nội dung do AI tạo.',
  cards: [
    { ic: 'list', h: 'Quy tắc dùng AI trong nhà trường', p: ['Chỉ dùng công cụ AI đã được nhà trường phê duyệt, bằng tài khoản do trường cấp hoặc theo hướng dẫn của thầy cô.', 'Không nhập dữ liệu cá nhân của mình, của bạn, của thầy cô: họ tên, ảnh, số điện thoại, địa chỉ, kết quả học tập.', 'Làm đúng mức sử dụng AI mà thầy cô quy định cho từng bài.', 'Khai báo việc dùng AI kèm mọi sản phẩm học tập.', 'Gặp sự cố thì báo giáo viên phụ trách tiết học và giáo viên chủ nhiệm.'] },
    { ic: 'flag', h: 'Ba mức sử dụng AI', p: ['Được phép: hỏi giải thích khái niệm, tự ôn tập, luyện hội thoại, lên kế hoạch học.', 'Được phép có khai báo: gợi ý dàn ý, kiểm tra chính tả, tóm tắt tài liệu tham khảo, tạo ảnh minh hoạ cho sản phẩm nộp.', 'Không được phép: dùng AI trong giờ kiểm tra khi không được cho phép, nộp nguyên văn bài AI viết, nhập dữ liệu cá nhân, tạo nội dung gây hại.', 'Mức cụ thể của từng bài do thầy cô quy định. Không chắc thì hỏi trước.'] },
    { ic: 'file', h: 'Khai báo minh bạch: 5 mục bắt buộc', p: ['1. Công cụ đã dùng.', '2. Mục đích sử dụng.', '3. Phần nội dung có hỗ trợ của AI.', '4. Cách em đã kiểm chứng, chỉnh sửa.', '5. Đóng góp của cá nhân em.'] },
    { ic: 'eye', h: 'Dấu hiệu nội dung do AI tạo sinh', p: ['Văn bản: trơn tru nhưng chung chung, lặp ý, thiếu trải nghiệm thật, trích dẫn không tìm thấy.', 'Hình ảnh: bàn tay, ngón tay lạ; chữ trong ảnh méo; bóng đổ, ánh sáng không khớp; chi tiết lặp lại; nền nhoè bất thường.', 'Âm thanh: giọng đều đều, ngắt nghỉ lạ, thiếu tiếng thở, tiếng nền bất thường.', 'Không dấu hiệu nào chắc chắn 100%: hãy xem nhãn AI, nguồn đăng gốc và kiểm chứng.'] },
    { ic: 'gavel', h: 'Đạo đức khi thiết kế, vận hành AI – ai chịu trách nhiệm?', p: ['Người thiết kế: dữ liệu hợp pháp, kiểm tra thiên lệch, minh bạch về giới hạn của sản phẩm.', 'Người vận hành: giám sát, xử lí sự cố, tạm dừng khi AI gây hại.', 'Người sử dụng: dùng đúng mục đích, kiểm chứng, khai báo; chịu trách nhiệm với nội dung mình tạo và chia sẻ.'] }
  ],
  fact: 'Luật Trí tuệ nhân tạo yêu cầu nội dung do AI tạo hoặc chỉnh sửa mô phỏng ngoại hình, giọng nói người thật hoặc tái hiện sự kiện thực tế phải được gắn nhãn dễ nhận biết.',
  tryit: { go: 'thuchanh-khaibao', ic: 'file', t: 'Tìm chỗ thiếu trong 3 bản khai báo mẫu, rồi tự viết khai báo sử dụng AI cho một bài tập.' },
  remember: 'Đúng mức cho phép – không nhập dữ liệu cá nhân – khai báo đủ 5 mục – nghi ngờ nội dung lạ, xem nhãn và nguồn gốc.',
  check: [
    { q: 'Dùng AI gợi ý dàn ý cho bài văn nộp thầy cô thuộc mức nào (thông thường)?', o: ['Được phép, không cần ghi gì', 'Được phép có khai báo', 'Không được phép trong mọi trường hợp', 'Chỉ được phép khi không ai biết'], a: 1, e: 'Phần AI hỗ trợ trong sản phẩm nộp cần khai báo, theo hướng dẫn của thầy cô.' },
    { q: 'Mục nào KHÔNG thuộc 5 mục khai báo sử dụng AI?', o: ['Công cụ đã dùng', 'Cách em đã kiểm chứng, chỉnh sửa', 'Mật khẩu tài khoản AI', 'Đóng góp của cá nhân em'], a: 2, e: 'Không bao giờ ghi mật khẩu vào bất kỳ đâu.' },
    { q: 'Ảnh lan truyền có bàn tay 6 ngón và chữ trên biển hiệu bị méo. Em nên:', o: ['Chia sẻ ngay vì ảnh đẹp', 'Nghi ngờ ảnh do AI tạo, tìm nguồn gốc trước khi tin', 'Kết luận chắc chắn là ảnh thật', 'Sửa lại cho đủ 5 ngón rồi đăng'], a: 1, e: 'Đó là dấu hiệu thường gặp của ảnh AI; cần kiểm chứng nguồn gốc.' }
  ]
},
{
  id: 5, ic: 'message', c: '#2563eb', yccd: ['C2'], tiet: 'Buổi 2 · Tiết 7–8 · Trực tuyến',
  t: 'CĐ5. Ứng dụng AI trong học tập – phần 1',
  s: 'Chọn công cụ theo nhiệm vụ, câu lệnh 5 thành phần, quy trình 4 bước học cùng AI',
  intro: 'Cùng một công cụ AI, có bạn học tiến bộ nhanh, có bạn chỉ chép lại câu trả lời. Khác biệt nằm ở cách chọn công cụ, cách đặt câu lệnh và cách xử lí câu trả lời.',
  cards: [
    { ic: 'puzzle', h: 'Chọn công cụ theo nhiệm vụ học tập', p: ['Hỏi giải thích, ôn tập: chatbot tạo sinh.', 'Hỏi đáp theo tài liệu thầy cô cung cấp, có trích dẫn nguồn: chatbot làm việc trên tài liệu được nạp sẵn.', 'Dịch, luyện phát âm: công cụ dịch, nhận dạng giọng nói.', 'Tạo ảnh minh hoạ: công cụ tạo ảnh (nhớ ghi rõ là ảnh AI).', 'Chỉ dùng công cụ có trong danh mục nhà trường đã phê duyệt.'] },
    { ic: 'message', h: 'Câu lệnh 5 thành phần', p: ['Vai trò: AI đóng vai ai? “Bạn là gia sư Vật lí kiên nhẫn.”', 'Nhiệm vụ: cần làm gì? “Giải thích định luật I Newton, rồi hỏi lại mình 3 câu.”', 'Bối cảnh: em là ai, đang vướng ở đâu? “Mình học lớp 10, chưa hiểu quán tính.”', 'Định dạng: trình bày thế nào? “Gạch đầu dòng, dưới 200 chữ, 1 ví dụ đời sống.”', 'Giới hạn: điều AI không được làm. “Không giải hộ bài tập; nếu không chắc thì nói rõ.”'] },
    { ic: 'refresh', h: 'Quy trình 4 bước', p: ['1. Đặt câu lệnh: đủ 5 thành phần, không chứa dữ liệu cá nhân.', '2. Đọc phản biện: câu trả lời có đúng đề? Có chỗ vô lí, mơ hồ, thiếu?', '3. Kiểm chứng: đối chiếu SGK, tài liệu thầy cô, nguồn chính thống.', '4. Chỉnh sửa và khai báo: tự viết lại bằng hiểu biết của em, khai báo phần AI hỗ trợ.'] },
    { ic: 'search', h: 'Đọc phản biện là đọc thế nào?', p: ['Câu trả lời có trả lời đúng câu hỏi của mình không?', 'Có số liệu, mốc thời gian, tên người, trích dẫn nào cần kiểm tra?', 'Có bước lập luận nào nhảy cóc hoặc vô lí?', 'Có thiếu góc nhìn, thiếu điều kiện áp dụng?'] },
    { ic: 'sparkle', h: 'Cải tiến câu lệnh: trước và sau', p: ['Trước: “Nói về định luật Newton.” → câu trả lời dài, chung chung, khó hiểu.', 'Sau: “Bạn là gia sư Vật lí. Mình học lớp 10, chưa hiểu quán tính. Giải thích định luật I Newton bằng 1 ví dụ trên xe buýt, gạch đầu dòng dưới 200 chữ. Không giải hộ bài tập; nếu không chắc hãy nói rõ.”', 'Lưu lại cả hai câu lệnh và kết quả để làm “bản so sánh trước và sau cải tiến”.'] }
  ],
  fact: 'Mô hình ngôn ngữ lớn tạo câu trả lời bằng cách đoán từ tiếp theo có xác suất cao. Vì thế nó có thể viết rất trôi chảy những điều sai.',
  tryit: { go: 'thuchanh-prompt', ic: 'message', t: 'Prompt Lab: ghép câu lệnh đủ 5 thành phần và xem chất lượng thay đổi thế nào.' },
  remember: 'Đặt câu lệnh – đọc phản biện – kiểm chứng – chỉnh sửa và khai báo. AI là trợ lý, em là người học và là tác giả.',
  check: [
    { q: 'Thành phần “Giới hạn” trong câu lệnh dùng để:', o: ['Đặt số chữ tối đa của câu hỏi', 'Nêu điều AI không được làm, như không giải hộ, nói rõ khi không chắc', 'Giới hạn số lần hỏi AI', 'Ghi tên trường của em'], a: 1, e: 'Giới hạn giúp AI hỗ trợ đúng cách và trung thực hơn.' },
    { q: 'Bước nào đến ngay sau khi nhận câu trả lời của AI?', o: ['Nộp bài', 'Đọc phản biện', 'Khai báo', 'Xoá lịch sử trò chuyện'], a: 1, e: 'Đọc phản biện trước, rồi mới kiểm chứng, chỉnh sửa và khai báo.' },
    { q: 'Câu lệnh nào tốt nhất?', o: ['“Làm bài tập Vật lí cho mình”', '“Nói về Newton”', '“Bạn là gia sư Vật lí. Mình lớp 10, chưa hiểu quán tính. Giải thích bằng 1 ví dụ, dưới 200 chữ. Không giải hộ bài tập.”', '“Viết thật dài về Vật lí”'], a: 2, e: 'Có đủ vai trò, nhiệm vụ, bối cảnh, định dạng, giới hạn.' }
  ]
},
{
  id: 6, ic: 'search', c: '#0891b2', yccd: ['C2'], tiet: 'Buổi 3 · Tiết 9 · Trực tiếp',
  t: 'CĐ5. Ứng dụng AI trong học tập – phần 2',
  s: 'Thực hành quy trình 4 bước trên một nhiệm vụ học tập thật; kiểm chứng chéo; sản phẩm kèm khai báo',
  intro: 'Ở buổi trực tiếp, em mang theo một nhiệm vụ học tập thật của một môn đang học. Mục tiêu không phải để AI làm xong bài, mà để em làm bài tốt hơn và biết chắc phần nào đúng.',
  cards: [
    { ic: 'list', h: 'Các bước thực hành tại phòng máy', p: ['Chọn nhiệm vụ: một bài tập, một câu hỏi ôn tập, một phần chuẩn bị thuyết trình.', 'Viết câu lệnh 5 thành phần; không nhập dữ liệu cá nhân.', 'Đọc phản biện: đánh dấu các câu cần kiểm tra.', 'Kiểm chứng chéo, chỉnh sửa thành sản phẩm của em.', 'Viết khai báo sử dụng AI đủ 5 mục kèm sản phẩm.'] },
    { ic: 'refresh', h: 'Kiểm chứng chéo', p: ['Đối chiếu với SGK, tài liệu thầy cô.', 'Đối chiếu với nguồn chính thống: trang của cơ quan nhà nước, trường học, tổ chức khoa học uy tín.', 'Có thể hỏi một công cụ AI khác để so sánh, nhưng không dùng nó thay cho nguồn gốc.', 'Hỏi thầy cô, bạn bè khi các nguồn mâu thuẫn.'] },
    { ic: 'alert', h: 'Lỗi AI hay gặp trong bài học', p: ['Bịa trích dẫn, tên sách, tên tác giả.', 'Sai số liệu, mốc thời gian, đơn vị đo.', 'Nhầm khái niệm gần nhau (ví dụ tỉ lệ thuận – tỉ lệ nghịch).', 'Lời giải đúng đáp số nhưng sai bước, hoặc ngược lại.', 'Thông tin đã cũ, chưa cập nhật quy định mới.'] },
    { ic: 'file', h: 'Ví dụ khai báo kèm sản phẩm', p: ['Công cụ: chatbot của trường (tài khoản do trường cấp).', 'Mục đích: nhờ giải thích khái niệm và gợi ý dàn ý.', 'Phần có AI hỗ trợ: dàn ý phần mở bài và ý 2 của thân bài.', 'Kiểm chứng: đối chiếu SGK Lịch sử 10 trang …; sửa 1 mốc thời gian sai.', 'Đóng góp của em: tự viết toàn bộ bài, chọn dẫn chứng, kết luận.'] }
  ],
  fact: 'Phát hiện được lỗi của AI và chỉ ra nguồn chính thống để sửa là một tiêu chí “Đáp ứng tốt” của mạch C trong đánh giá.',
  tryit: { go: 'thuchanh-phanbien', ic: 'search', t: 'Soi câu trả lời AI: tìm các câu sai trong 3 câu trả lời môn Lịch sử, Vật lí, Sinh học.' },
  remember: 'Không có câu trả lời AI nào được “miễn kiểm tra”. Sản phẩm cuối cùng là của em, kèm khai báo trung thực.',
  check: [
    { q: 'Cách kiểm chứng nào đáng tin nhất?', o: ['Hỏi lại cùng chatbot đó', 'Đối chiếu SGK và nguồn chính thống', 'Xem bài đăng nhiều lượt thích', 'Tin vì AI trả lời rất tự tin'], a: 1, e: 'Nguồn gốc độc lập, chính thống mới là căn cứ.' },
    { q: 'AI viết “Điện trở dây dẫn tỉ lệ thuận với tiết diện dây”. Đây là lỗi gì?', o: ['Không có lỗi', 'Nhầm khái niệm: điện trở tỉ lệ nghịch với tiết diện', 'Lỗi chính tả', 'Lỗi định dạng'], a: 1, e: 'Điện trở tỉ lệ thuận với chiều dài và tỉ lệ nghịch với tiết diện dây.' },
    { q: 'Khi các nguồn mâu thuẫn nhau, em nên:', o: ['Chọn nguồn em thích', 'Hỏi thầy cô và ưu tiên nguồn chính thống', 'Bỏ qua phần đó mà không ghi gì', 'Lấy câu trả lời của AI'], a: 1, e: 'Thầy cô và nguồn chính thống giúp em quyết định.' }
  ]
},
{
  id: 7, ic: 'cpu', c: '#7c3aed', yccd: ['C3', 'C4'], tiet: 'Buổi 3 · Tiết 10 · Trực tiếp',
  t: 'CĐ6. Công nghệ AI và dữ liệu huấn luyện',
  s: 'Năm công nghệ AI thông dụng, các dạng dữ liệu huấn luyện, năm tiêu chí chất lượng dữ liệu, thực hành huấn luyện mô hình',
  intro: 'Mọi hệ thống AI đều học từ dữ liệu. Dữ liệu tốt thì AI làm tốt; dữ liệu thiếu, lệch, sai nhãn thì AI sai theo. Ở phòng máy, em sẽ tự huấn luyện một mô hình phân loại ảnh để thấy điều đó.',
  cards: [
    { ic: 'cpu', h: 'Năm công nghệ AI thông dụng', p: ['Thị giác máy tính: nhận dạng ảnh, khuôn mặt, biển số, vật thể.', 'Xử lí ngôn ngữ tự nhiên: dịch, tóm tắt, phân loại văn bản, chatbot.', 'Nhận dạng giọng nói: chuyển giọng nói thành chữ, trợ lý ảo.', 'Hệ khuyến nghị: gợi ý video, sản phẩm, bài luyện tập.', 'AI tạo sinh: tạo văn bản, hình ảnh, âm thanh, video mới.'] },
    { ic: 'file', h: 'Các dạng dữ liệu huấn luyện', p: ['Hình ảnh, video; văn bản; âm thanh; số liệu dạng bảng.', 'Dữ liệu có nhãn: mỗi mẫu được gắn tên đúng (ảnh này là “chai nhựa”).', 'Mô hình học từ các mẫu có nhãn để đoán nhãn cho mẫu mới chưa từng thấy.'] },
    { ic: 'check', h: 'Năm tiêu chí chất lượng dữ liệu', p: ['Đủ số lượng: mỗi nhãn có đủ nhiều mẫu.', 'Cân bằng: các nhãn có số mẫu tương đương nhau.', 'Đa dạng: nhiều góc chụp, nền, ánh sáng, kích cỡ…', 'Gán nhãn chính xác: không có mẫu bị gán nhầm nhãn.', 'Hợp pháp, phù hợp mục đích: có quyền sử dụng, không chứa dữ liệu cá nhân.'] },
    { ic: 'camera', h: 'Thực hành với Teachable Machine', p: ['Công cụ miễn phí, không cần đăng nhập, huấn luyện ngay trong trình duyệt.', 'Tạo các lớp (nhãn) → thêm ảnh mẫu bằng webcam hoặc tải ảnh từ thư mục → huấn luyện → thử với ảnh mới.', 'Làm hai vòng: vòng 1 với bộ dữ liệu kém, vòng 2 với bộ dữ liệu đã cải thiện; ghi “nhật kí huấn luyện”.', 'Dùng ảnh đồ vật, không dùng ảnh khuôn mặt bạn bè.'] }
  ],
  fact: 'Trên Teachable Machine, mô hình được huấn luyện ngay trong trình duyệt; dữ liệu ảnh không cần gửi lên máy chủ.',
  tryit: { go: 'thuchanh-huanluyen', ic: 'cpu', t: 'Mô phỏng huấn luyện mô hình phân loại rác hai vòng: tìm lỗi dữ liệu, sửa và so sánh độ chính xác.' },
  remember: 'Dữ liệu đủ – cân bằng – đa dạng – đúng nhãn – hợp pháp. “Rác vào thì rác ra.”',
  check: [
    { q: 'Mô hình nhận dạng lon nước rất kém vì bộ dữ liệu chỉ có 5 ảnh lon nhưng 30 ảnh chai. Tiêu chí nào bị vi phạm?', o: ['Hợp pháp', 'Cân bằng (và đủ số lượng)', 'Gán nhãn chính xác', 'Không tiêu chí nào'], a: 1, e: 'Các nhãn cần số mẫu tương đương nhau.' },
    { q: 'Ứng dụng gợi ý video tiếp theo cho em thuộc công nghệ nào?', o: ['Thị giác máy tính', 'Hệ khuyến nghị', 'Nhận dạng giọng nói', 'Xử lí ngôn ngữ tự nhiên'], a: 1, e: 'Hệ khuyến nghị dự đoán điều em có thể thích.' },
    { q: 'Vì sao không nên dùng ảnh khuôn mặt bạn bè làm dữ liệu thực hành?', o: ['Vì ảnh mặt quá nặng', 'Vì đó là dữ liệu cá nhân, cần sự đồng ý và không cần thiết cho bài học', 'Vì AI không nhận ra mặt người', 'Vì Teachable Machine cấm ảnh'], a: 1, e: 'Ưu tiên dữ liệu mẫu, công khai hoặc đã ẩn danh.' }
  ]
},
{
  id: 8, ic: 'flash', c: '#db2777', yccd: ['D1', 'D2'], tiet: 'Buổi 3 · Tiết 11–12 · Trực tiếp',
  t: 'CĐ7. Ý tưởng và hệ thống AI – dự án nhỏ',
  s: 'Xác định vấn đề thực tiễn, khung ý tưởng 6 ô, sơ đồ 6 thành phần hệ thống, trưng bày và nhận xét chéo',
  intro: 'Sau khi biết dùng AI, em thử một vai mới: người thiết kế. Nhóm em chọn một vấn đề thật của lớp, trường hoặc địa phương và phác thảo một hệ thống AI để giải quyết. Không bắt buộc sản phẩm chạy được – một mẫu thử trên giấy cũng đủ.',
  cards: [
    { ic: 'search', h: 'Bắt đầu từ vấn đề thật', p: ['Vấn đề ai gặp? Gặp thường xuyên không? Hiện đang giải quyết thế nào?', 'Gợi ý đề tài: phân loại rác tái chế ở căng tin; chatbot hỏi đáp nội quy nhà trường; nhận dạng cây trong vườn trường; trợ lí luyện từ vựng tiếng Anh theo chủ đề SGK.', 'Nhóm 5–6 bạn, phân vai rõ ràng; nộp đề xuất ý tưởng trước buổi học.'] },
    { ic: 'list', h: 'Khung ý tưởng 6 ô', p: ['1. Vấn đề: điều gì cần giải quyết?', '2. Người dùng: ai dùng, dùng khi nào?', '3. Lí do cần AI: vì sao cách thông thường chưa đủ?', '4. Dữ liệu: cần dữ liệu gì, lấy ở đâu, có hợp pháp không?', '5. Công nghệ và đầu ra: dùng công nghệ AI nào, cho ra kết quả gì?', '6. Vai trò con người và rủi ro: ai kiểm soát, rủi ro gì, xử lí ra sao?'] },
    { ic: 'refresh', h: 'Sơ đồ 6 thành phần hệ thống', p: ['Dữ liệu → Xử lí → Mô hình → Đầu ra → Người dùng → Phản hồi.', 'Phản hồi quay lại để cải thiện dữ liệu và mô hình: hệ thống AI tốt dần lên nhờ con người góp ý.'] },
    { ic: 'users', h: 'Trưng bày, báo cáo, nhận xét chéo', p: ['Mỗi nhóm trình bày khung ý tưởng và sơ đồ trong vài phút.', 'Nhận xét chéo theo công thức: 1 điểm mạnh – 1 câu hỏi – 1 đề xuất.', 'Ghi điều chỉnh cụ thể sau góp ý; nêu rõ đóng góp của từng thành viên.'] }
  ],
  fact: 'Mức “Đáp ứng” của mạch D: khung ý tưởng đủ 6 ô và sơ đồ đủ 6 thành phần hệ thống. Mức “Đáp ứng tốt”: giải thích thuyết phục vì sao cần AI, điều chỉnh cụ thể từ nhận xét chéo, nêu rõ đóng góp từng thành viên.',
  tryit: { go: 'thuchanh-ytuong', ic: 'flash', t: 'Xưởng ý tưởng: điền khung 6 ô, ghép sơ đồ 6 thành phần, nhận xét chéo và tải hồ sơ dự án.' },
  remember: 'Vấn đề thật – lí do cần AI – dữ liệu hợp pháp – con người kiểm soát – nhận góp ý để cải thiện.',
  check: [
    { q: 'Ô nào trong khung ý tưởng trả lời câu hỏi “Vì sao cách thông thường chưa đủ?”', o: ['Người dùng', 'Lí do cần AI', 'Dữ liệu', 'Đầu ra'], a: 1, e: 'Không phải vấn đề nào cũng cần AI; phải giải thích được lí do.' },
    { q: 'Thành phần nào giúp hệ thống AI tốt dần lên?', o: ['Đầu ra', 'Phản hồi', 'Xử lí', 'Không thành phần nào'], a: 1, e: 'Phản hồi của người dùng quay lại cải thiện dữ liệu và mô hình.' },
    { q: 'Lí do nào KHÔNG thuyết phục cho việc dùng AI?', o: ['Rác nhiều loại, nhìn dễ nhầm, cần phân loại nhanh', 'Vì AI đang là xu hướng', 'Câu hỏi nội quy lặp lại hằng ngày, thầy cô không trả lời kịp', 'Vườn trường có nhiều cây, học sinh không nhận ra'], a: 1, e: '“Vì đang là xu hướng” không phải là lí do giải quyết vấn đề.' }
  ]
}
],

/* ---------- HOẠT ĐỘNG THEO YÊU CẦU CẦN ĐẠT (mạch A, B – dùng chung) ---------- */
lifecycle: {
  project: 'Nhà trường muốn dùng AI để cảnh báo sớm học sinh có nguy cơ sa sút học tập, giúp giáo viên hỗ trợ kịp thời.',
  stages: ['Xác định vấn đề', 'Dữ liệu', 'Huấn luyện & kiểm thử', 'Sử dụng', 'Giám sát'],
  levels: [
    { ic: 'bot', t: 'AI tự làm', d: 'Máy tự xử lý, không cần người duyệt từng lần' },
    { ic: 'users', t: 'AI gợi ý, người duyệt', d: 'AI đề xuất, con người xem xét rồi mới quyết định' },
    { ic: 'user', t: 'Con người quyết định', d: 'Quyết định do con người đưa ra, AI không tham gia quyết' }
  ],
  roles: ['Ban giám hiệu', 'Nhóm phát triển', 'Giáo viên chủ nhiệm', 'Hệ thống AI'],
  steps: [
    { st: 0, q: 'Có dùng AI không? Dùng để cảnh báo sớm hay để xếp loại, công khai danh sách học sinh “yếu kém”?', lv: 2, who: [0], e: 'Mục tiêu quyết định mọi bước sau. Đây là quyết định về giá trị và ảnh hưởng tới học sinh, chỉ con người được quyết. Ban giám hiệu là người đặt hàng, chịu trách nhiệm.' },
    { st: 1, q: 'Gộp các dòng điểm bị nhập trùng trong bảng dữ liệu.', lv: 0, who: [1], e: 'Việc kỹ thuật, rủi ro thấp, dễ kiểm tra lại: có thể để máy tự làm. Nhóm phát triển vẫn chịu trách nhiệm kiểm tra định kỳ.' },
    { st: 1, q: 'Có đưa thông tin sức khoẻ, hoàn cảnh gia đình của học sinh vào dữ liệu không?', lv: 2, who: [0, 1], e: 'Đây là dữ liệu cá nhân nhạy cảm. Con người phải cân nhắc có thật cần thiết không, xin đồng ý và bảo vệ theo Luật Bảo vệ dữ liệu cá nhân.' },
    { st: 2, q: 'Mô hình đạt độ chính xác 85%. Có đưa vào sử dụng chưa?', lv: 2, who: [1], e: 'Con số trung bình đẹp có thể che giấu sai lệch. Con người phải xem AI sai nhiều với nhóm nào (khối lớp, giới tính, vùng) rồi mới quyết định.' },
    { st: 3, q: 'AI đánh dấu bạn H. là “nguy cơ cao”. Có báo ngay cho gia đình không?', lv: 1, who: [2], e: 'AI chỉ gợi ý. Giáo viên chủ nhiệm hiểu hoàn cảnh của H., trò chuyện với H. trước, rồi mới quyết định cách hỗ trợ và người chịu trách nhiệm là giáo viên.' },
    { st: 4, q: 'Phụ huynh phản ánh AI cảnh báo sai nhiều lần. Có tạm dừng hệ thống để xem xét không?', lv: 2, who: [0], e: 'Con người phải luôn giữ quyền can thiệp, tạm dừng, thu hồi hệ thống. Ban giám hiệu quyết định và giải trình với phụ huynh.' }
  ]
},
principles: {
  project: 'Ứng dụng điểm danh bằng nhận diện khuôn mặt cho các lớp học trong trường',
  list: [
    { k: 'antoan', n: 'An toàn', c: '#16a34a',
      o: [['Nếu AI không nhận ra khuôn mặt, giáo viên điểm danh tay; không bao giờ tự ghi vắng chỉ vì AI không nhận ra.', 'good'], ['Ứng dụng sẽ an toàn tuyệt đối.', 'vague'], ['Học sinh nào AI không nhận ra thì tự động ghi vắng cho nhanh.', 'bad']] },
    { k: 'congbang', n: 'Công bằng', c: '#2563eb',
      o: [['Kiểm thử với học sinh đeo kính, khác màu da, kiểu tóc, ánh sáng; tỉ lệ nhận đúng giữa các nhóm không được chênh lệch đáng kể.', 'good'], ['Ứng dụng sẽ công bằng với mọi người.', 'vague'], ['Chỉ cần thử trên ảnh của các bạn trong nhóm cho nhanh.', 'bad']] },
    { k: 'minhbach', n: 'Minh bạch', c: '#7c3aed',
      o: [['Thông báo rõ cho học sinh, cha mẹ: ứng dụng dùng AI, thu thập gì, để làm gì, độ chính xác bao nhiêu.', 'good'], ['Sẽ minh bạch khi cần.', 'vague'], ['Không cần nói là dùng AI để học sinh khỏi lo lắng.', 'bad']] },
    { k: 'riengtu', n: 'Quyền riêng tư', c: '#0891b2',
      o: [['Chỉ lưu mã đặc trưng khuôn mặt, không lưu ảnh; xin đồng ý của học sinh và cha mẹ; ai từ chối được điểm danh cách khác.', 'good'], ['Sẽ bảo vệ dữ liệu cẩn thận.', 'vague'], ['Lưu ảnh mọi lúc để sau này dùng vào việc khác.', 'bad']] },
    { k: 'trachnhiem', n: 'Trách nhiệm', c: '#f97316',
      o: [['Giáo viên kiểm tra danh sách mỗi buổi; nhóm phát triển nhận phản hồi và sửa lỗi trong vòng một tuần.', 'good'], ['Mọi người cùng chịu trách nhiệm.', 'vague'], ['Lỗi là do AI, không ai phải sửa.', 'bad']] },
    { k: 'loiich', n: 'Lợi ích xã hội', c: '#db2777',
      o: [['Mục tiêu là tiết kiệm thời gian điểm danh để dành cho bài học; không dùng để theo dõi, chấm điểm thái độ học sinh.', 'good'], ['Ứng dụng có ích cho xã hội.', 'vague'], ['Dùng thêm để theo dõi nét mặt, chấm điểm thái độ học sinh gửi cha mẹ.', 'bad']] }
  ],
  decisions: [
    { tag: 'Mục tiêu', t: 'Mở rộng ứng dụng: chấm “mức độ tập trung” của học sinh qua nét mặt và gửi điểm cho cha mẹ.', ok: false, v: ['loiich', 'riengtu'], fix: 'Bỏ tính năng này; giữ đúng mục tiêu điểm danh đã cam kết.' },
    { tag: 'Dữ liệu', t: 'Tải ảnh học sinh từ trang mạng xã hội của lớp về để huấn luyện cho nhanh.', ok: false, v: ['riengtu'], fix: 'Chỉ dùng ảnh do học sinh đồng ý cung cấp, cho đúng mục đích điểm danh.' },
    { tag: 'Dữ liệu', t: 'Bộ ảnh mẫu chỉ có học sinh không đeo kính, chụp ở nơi đủ sáng.', ok: false, v: ['congbang'], fix: 'Bổ sung ảnh đeo kính, thiếu sáng, nhiều góc chụp; kiểm thử riêng từng nhóm.' },
    { tag: 'Tính năng', t: 'Sau mỗi lần quét, màn hình hiện: “Điểm danh bằng AI – nếu sai, báo giáo viên”.', ok: true, fix: 'Phù hợp nguyên tắc minh bạch và trách nhiệm: người dùng biết có AI và biết cách báo lỗi.' },
    { tag: 'Tính năng', t: 'Khi AI không nhận ra, hệ thống tự ghi “vắng không phép” vào sổ.', ok: false, v: ['antoan', 'trachnhiem'], fix: 'Chuyển sang giáo viên xác nhận; không để AI tự ghi lỗi vào hồ sơ học sinh.' },
    { tag: 'Kiểm thử', t: 'Chỉ thử trên 5 bạn trong nhóm rồi triển khai cho toàn trường.', ok: false, v: ['congbang', 'trachnhiem'], fix: 'Thử nghiệm ở vài lớp, với nhiều nhóm học sinh, trước khi mở rộng.' },
    { tag: 'Kiểm thử', t: 'Chạy thử 2 tuần song song với điểm danh tay, so sánh và thống kê lỗi theo từng nhóm học sinh.', ok: true, fix: 'Phù hợp nguyên tắc công bằng và trách nhiệm: đo sai lệch trước khi dùng thật.' }
  ]
},
riskBins: {
  title: 'Ba mức sử dụng AI',
  lead: 'Chạm một thẻ rồi chạm vào ô để xếp (trên máy tính có thể kéo thả). Đây là ví dụ phổ biến; mức cụ thể của từng bài do thầy cô quy định.',
  bins: ['Được phép', 'Được phép có khai báo', 'Không được phép'],
  items: [
    { t: 'Nhờ AI giải thích lại một khái niệm em chưa hiểu', b: 0, e: 'Dùng AI để hiểu bài, không nộp gì: được phép.' },
    { t: 'Dùng AI tạo câu hỏi trắc nghiệm để tự ôn', b: 0, e: 'Tự ôn tập là cách dùng tích cực.' },
    { t: 'Luyện hội thoại tiếng Anh với chatbot', b: 0, e: 'Được phép; nhớ không kể thông tin cá nhân.' },
    { t: 'Nhờ AI gợi ý cách lập kế hoạch ôn thi', b: 0, e: 'Hỗ trợ tự học, không tạo sản phẩm nộp.' },
    { t: 'Dùng AI gợi ý dàn ý rồi tự viết bài văn nộp thầy cô', b: 1, e: 'Phần AI hỗ trợ trong sản phẩm nộp phải khai báo.' },
    { t: 'Dùng AI kiểm tra chính tả, ngữ pháp bài nộp', b: 1, e: 'Được phép, ghi rõ trong khai báo.' },
    { t: 'Dùng ảnh do AI tạo minh hoạ bài thuyết trình', b: 1, e: 'Ghi rõ “ảnh tạo bằng AI” và khai báo.' },
    { t: 'Dùng AI tóm tắt tài liệu tham khảo cho bài dự án', b: 1, e: 'Phải kiểm chứng bản tóm tắt và khai báo.' },
    { t: 'Dùng AI trong giờ kiểm tra khi thầy cô không cho phép', b: 2, e: 'Vi phạm quy chế kiểm tra.' },
    { t: 'Nộp nguyên văn bài AI viết như bài của mình', b: 2, e: 'Thiếu trung thực học tập.' },
    { t: 'Nhập họ tên, ảnh, điểm số của bạn vào chatbot', b: 2, e: 'Không nhập dữ liệu cá nhân của học sinh, giáo viên vào công cụ AI.' },
    { t: 'Dùng AI tạo ảnh chế giễu bạn cùng lớp', b: 2, e: 'Gây hại, có thể vi phạm pháp luật.' }
  ]
},
biasPairs: [
  ['Trợ lý giọng nói hiểu kém người nói giọng một vùng miền', 'Dữ liệu huấn luyện thiếu giọng nói của vùng đó'],
  ['AI lọc hồ sơ xin việc chấm điểm thấp hồ sơ của nữ', 'Dữ liệu quá khứ mang định kiến, AI học lại định kiến'],
  ['Ứng dụng video liên tục đề xuất nội dung giật gân, cực đoan', 'Mục tiêu thiết kế chỉ tối ưu thời gian xem'],
  ['Chatbot nêu sai người đang giữ một chức vụ hiện nay', 'Dữ liệu lỗi thời, mô hình chưa được cập nhật'],
  ['AI phân loại rác liên tục nhận chai nhựa là giấy', 'Dữ liệu bị dán nhãn sai khi huấn luyện'],
  ['AI chẩn đoán bệnh da học từ ảnh người lớn, đem dùng cho trẻ em thì đoán sai', 'Dùng sai bối cảnh, ngoài phạm vi đã huấn luyện']
],
roleBins: {
  title: 'Ai chịu trách nhiệm?',
  lead: 'Chạm một thẻ rồi chạm vào ô để xếp (trên máy tính có thể kéo thả). Mỗi việc là trách nhiệm hay vai trò của ai trong hệ sinh thái AI?',
  bins: ['Người phát triển, cung cấp AI', 'Người sử dụng AI', 'Em – công dân góp ý chính sách'],
  items: [
    { t: 'Kiểm thử để phát hiện sai lệch trước khi phát hành', b: 0, e: 'Người làm ra AI phải kiểm thử trước khi đưa sản phẩm tới người dùng.' },
    { t: 'Bảo đảm nội dung do AI tạo được gắn nhãn theo quy định', b: 0, e: 'Luật Trí tuệ nhân tạo yêu cầu minh bạch, gắn nhãn nội dung AI.' },
    { t: 'Công bố rõ chức năng và giới hạn của sản phẩm', b: 0, e: 'Người dùng cần biết AI làm được gì, không làm được gì.' },
    { t: 'Dùng dữ liệu huấn luyện hợp pháp, có sự đồng ý', b: 0, e: 'Trách nhiệm về dữ liệu thuộc về bên xây dựng mô hình.' },
    { t: 'Kiểm chứng thông tin AI đưa ra trước khi dùng', b: 1, e: 'Người dùng là người biên tập cuối cùng.' },
    { t: 'Không nhập thông tin cá nhân của bạn bè khi chưa được đồng ý', b: 1, e: 'Tôn trọng quyền riêng tư và dữ liệu của người khác.' },
    { t: 'Ghi rõ phần có AI hỗ trợ trong bài làm', b: 1, e: 'Trung thực trong học tập.' },
    { t: 'Chịu trách nhiệm với nội dung mình tạo và chia sẻ', b: 1, e: 'Dùng công cụ nào thì người đăng vẫn chịu trách nhiệm.' },
    { t: 'Góp ý xây dựng quy định dùng AI của trường qua Đoàn trường, ban cán sự lớp', b: 2, e: 'Học sinh có tiếng nói trong việc xây dựng quy định ảnh hưởng tới mình.' },
    { t: 'Gửi ý kiến khi dự thảo văn bản về AI được công bố lấy ý kiến', b: 2, e: 'Mọi công dân có thể góp ý dự thảo văn bản pháp luật được công bố rộng rãi.' },
    { t: 'Đề xuất nhà trường tổ chức buổi hướng dẫn dùng AI an toàn cho học sinh', b: 2, e: 'Đề xuất cụ thể, có giải pháp là cách góp ý hiệu quả.' }
  ]
},

/* ---------- CHƯƠNG TRÌNH 12 TIẾT – 7 CHUYÊN ĐỀ – 4 MẠCH ---------- */
yccdHead: {
  title: 'Chương trình 12 tiết – Khối 10',
  sub: '7 chuyên đề, 3 buổi (2 buổi trực tuyến, 1 buổi trực tiếp tại phòng máy), 4 mạch năng lực, đánh giá bằng sản phẩm và minh chứng.',
  src: 'Mã yêu cầu cần đạt ghi theo kế hoạch giáo dục AI của nhà trường; nội dung từng mã đối chiếu Quyết định 2422/QĐ-BGDĐT ngày 18/8/2026.',
  eyebrow: 'Chương trình 12 tiết · 4 mạch',
  homeTitle: 'Em sẽ đạt được gì sau 12 tiết?',
  homeLead: '7 chuyên đề thuộc 4 mạch của Khung nội dung giáo dục trí tuệ nhân tạo (Quyết định 2422/QĐ-BGDĐT). Mỗi chuyên đề gắn với bài học, hoạt động và sản phẩm cụ thể.',
  homeBtn: 'Xem chương trình đầy đủ',
  pageCrumb: 'Chương trình'
},
yccd: [
  { m: 'A', mn: 'Tư duy lấy con người làm trung tâm', c: '#0d9488', topics: [
    { k: 'CĐ1', n: 'Con người trong hệ thống AI', brief: 'Phân biệt hệ thống AI với phần mềm thông thường; ba vai trò của con người: sử dụng, vận hành, tùy chỉnh; vì sao con người giữ quyền kiểm soát.', rows: [
      { nd: 'Buổi 1 · Tiết 1–2 · Trực tuyến', code: '10.A1.1 · 10.A1.2', t: 'Phân biệt hệ thống AI với phần mềm thông thường; AI trong đời sống và nhà trường; ba vai trò của con người: sử dụng, vận hành, tùy chỉnh; lí do con người giữ quyền kiểm soát (an toàn, công bằng, quyền lợi con người).', p: 'Bảng vai trò của con người trong một hệ thống AI của nhà trường.', go: [['baihoc-1', 'Bài CĐ1'], ['thuchanh-aihaykhong', 'Có AI hay không?'], ['thuchanh-vaitro', 'Ba vai trò'], ['thuchanh-vongdoi', 'Ai kiểm soát?']] } ] },
    { k: 'CĐ2', n: 'Rủi ro của AI đối với con người và xã hội', brief: 'Năm nhóm rủi ro; ma trận khả năng xảy ra × mức tác động; biện pháp hạn chế rủi ro.', rows: [
      { nd: 'Buổi 1 · Tiết 3 · Trực tuyến', code: '10.A2.1 · 10.A2.MR1', t: 'Năm nhóm rủi ro: thông tin sai lệch, thiên lệch, xâm phạm dữ liệu cá nhân, phụ thuộc vào AI, nội dung giả mạo; ma trận khả năng xảy ra × mức tác động; biện pháp hạn chế rủi ro.', p: 'Phiếu phân tích rủi ro một sản phẩm AI.', go: [['baihoc-2', 'Bài CĐ2'], ['thuchanh-nhomruiro', 'Năm nhóm rủi ro'], ['thuchanh-mattran', 'Ma trận rủi ro'], ['thuchanh-truynguyen', 'Truy nguyên nhân']] } ] },
    { k: 'CĐ3', n: 'Pháp luật với AI', brief: 'Bốn luật ở mức khái niệm; quyền của người dùng: được biết, đồng ý và rút lại, chỉnh sửa, xoá dữ liệu, khiếu nại.', rows: [
      { nd: 'Buổi 1 · Tiết 4 · Trực tuyến', code: '10.A3.1', t: 'Ở mức khái niệm: Luật Trí tuệ nhân tạo 134/2025/QH15, Luật Dữ liệu 60/2024/QH15, Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15, Luật An ninh mạng 116/2025/QH15; quyền của người dùng trong không gian số (được biết, đồng ý và rút lại đồng ý, yêu cầu chỉnh sửa, xoá dữ liệu, khiếu nại).', p: 'Phiếu đối chiếu tình huống với quy định.', go: [['baihoc-3', 'Bài CĐ3'], ['thuchanh-quyenso', 'Quyền của em'], ['phapluat', 'Pháp luật'], ['thuchanh-dulieu', 'Dữ liệu nào đưa cho AI?']] } ] }
  ] },
  { m: 'B', mn: 'Đạo đức AI', c: '#16a34a', topics: [
    { k: 'CĐ4', n: 'Sử dụng AI an toàn, trung thực và có trách nhiệm', brief: 'Ba mức sử dụng; khai báo minh bạch; dấu hiệu nội dung AI tạo sinh; đạo đức khi thiết kế, vận hành; bên chịu trách nhiệm.', rows: [
      { nd: 'Buổi 2 · Tiết 5–6 · Trực tuyến', code: '10.B2.1 · 10.B2.MR1 · 10.B3.1', t: 'Quy tắc sử dụng AI của nhà trường; ba mức sử dụng: được phép, được phép có khai báo, không được phép; khai báo minh bạch; dấu hiệu nhận biết văn bản, hình ảnh, âm thanh do AI tạo sinh; vấn đề đạo đức khi thiết kế, vận hành AI.', p: 'Khai báo sử dụng AI cho một bài tập; kết quả nhận biết nội dung AI tạo sinh.', go: [['baihoc-4', 'Bài CĐ4'], ['thuchanh-thangruiro', 'Ba mức sử dụng'], ['thuchanh-khaibao', 'Khai báo AI'], ['thuchanh-khacbiet', 'Tìm điểm khác biệt'], ['thuchanh-trachnhiem', 'Ai chịu trách nhiệm?']] } ] }
  ] },
  { m: 'C', mn: 'Các kĩ thuật và ứng dụng AI', c: '#2563eb', topics: [
    { k: 'CĐ5', n: 'Ứng dụng AI trong học tập', brief: 'Chọn công cụ theo nhiệm vụ; câu lệnh 5 thành phần; quy trình 4 bước; kiểm chứng chéo trên nhiệm vụ học tập thật.', rows: [
      { nd: 'Buổi 2 · Tiết 7–8 · Trực tuyến', code: 'C2 (phần 1)', t: 'Lựa chọn công cụ theo nhiệm vụ học tập; câu lệnh 5 thành phần (vai trò – nhiệm vụ – bối cảnh – định dạng – giới hạn); quy trình 4 bước: đặt câu lệnh, đọc phản biện, kiểm chứng, chỉnh sửa và khai báo.', p: 'Bản so sánh câu lệnh trước và sau cải tiến.', go: [['baihoc-5', 'Bài CĐ5 – phần 1'], ['thuchanh-prompt', 'Prompt Lab']] },
      { nd: 'Buổi 3 · Tiết 9 · Trực tiếp', code: 'C2 (phần 2)', t: 'Thực hành quy trình 4 bước trên một nhiệm vụ học tập thật của một môn học; kiểm chứng chéo.', p: 'Sản phẩm học tập kèm khai báo AI.', go: [['baihoc-6', 'Bài CĐ5 – phần 2'], ['thuchanh-phanbien', 'Soi câu trả lời AI'], ['thuchanh-khaibao', 'Khai báo AI']] } ] },
    { k: 'CĐ6', n: 'Công nghệ AI và dữ liệu huấn luyện', brief: 'Năm công nghệ AI thông dụng; các dạng dữ liệu huấn luyện; năm tiêu chí chất lượng dữ liệu; huấn luyện mô hình phân loại ảnh.', rows: [
      { nd: 'Buổi 3 · Tiết 10 · Trực tiếp', code: 'C3 · C4', t: 'Năm công nghệ AI thông dụng: thị giác máy tính, xử lí ngôn ngữ tự nhiên, nhận dạng giọng nói, hệ khuyến nghị, AI tạo sinh; các dạng dữ liệu huấn luyện; năm tiêu chí chất lượng dữ liệu; huấn luyện mô hình phân loại ảnh trên Teachable Machine với hai bộ dữ liệu khác chất lượng.', p: 'Nhật kí huấn luyện mô hình hai vòng.', go: [['baihoc-7', 'Bài CĐ6'], ['thuchanh-congnghe', 'Năm công nghệ'], ['thuchanh-huanluyen', 'Huấn luyện hai vòng'], ['thuchanh-dayai', 'Dạy AI']] } ] }
  ] },
  { m: 'D', mn: 'Thiết kế hệ thống AI', c: '#db2777', topics: [
    { k: 'CĐ7', n: 'Ý tưởng và hệ thống AI – dự án nhỏ', brief: 'Vấn đề thực tiễn; khung ý tưởng 6 ô; sơ đồ 6 thành phần hệ thống; trưng bày, báo cáo, nhận xét chéo.', rows: [
      { nd: 'Buổi 3 · Tiết 11–12 · Trực tiếp', code: 'D1 · D2', t: 'Xác định vấn đề thực tiễn của lớp, trường, địa phương; khung ý tưởng 6 ô (vấn đề, người dùng, lí do cần AI, dữ liệu, công nghệ và đầu ra, vai trò con người và rủi ro); sơ đồ thành phần hệ thống (dữ liệu – xử lí – mô hình – đầu ra – người dùng – phản hồi); trưng bày, báo cáo và nhận xét chéo. Không bắt buộc sản phẩm chạy được.', p: 'Khung ý tưởng giải pháp; sơ đồ hệ thống; phiếu nhận xét chéo.', go: [['baihoc-8', 'Bài CĐ7'], ['thuchanh-ytuong', 'Xưởng ý tưởng'], ['thuchanh-sapxep', 'Các bước dự án']] } ] }
  ] }
],

/* ---------- HOẠT ĐỘNG KHỐI 10 ---------- */
roles3: {
  title: 'Ba vai trò của con người',
  lead: 'Hai hệ thống AI của trường: chatbot hỏi đáp nội quy và điểm danh bằng khuôn mặt. Mỗi việc dưới đây thuộc vai trò nào? Chạm một thẻ rồi chạm vào ô (trên máy tính có thể kéo thả).',
  bins: ['Người sử dụng', 'Người vận hành', 'Người tùy chỉnh'],
  items: [
    { t: 'Học sinh hỏi chatbot về giờ vào lớp', b: 0, e: 'Dùng kết quả của AI: người sử dụng.' },
    { t: 'Giáo viên xem danh sách điểm danh do AI lập', b: 0, e: 'Giáo viên dùng kết quả của AI và kiểm tra lại.' },
    { t: 'Phụ huynh đọc câu trả lời của chatbot về lịch họp', b: 0, e: 'Người dùng kết quả của hệ thống.' },
    { t: 'Theo dõi chatbot hằng ngày, chuyển câu hỏi khó cho thầy cô', b: 1, e: 'Giám sát hoạt động hằng ngày: người vận hành.' },
    { t: 'Điểm danh tay khi AI không nhận ra học sinh', b: 1, e: 'Xử lí khi AI không chắc: người vận hành.' },
    { t: 'Tạm dừng chatbot khi phát hiện trả lời sai hàng loạt', b: 1, e: 'Người vận hành có quyền dừng hệ thống khi có sự cố.' },
    { t: 'Cập nhật nội quy mới vào dữ liệu của chatbot', b: 2, e: 'Điều chỉnh dữ liệu: người tùy chỉnh.' },
    { t: 'Chỉnh ngưỡng nhận diện để giảm nhận nhầm khuôn mặt', b: 2, e: 'Điều chỉnh cài đặt của mô hình: người tùy chỉnh.' },
    { t: 'Thêm quy tắc: câu hỏi về điểm số luôn chuyển cho giáo viên', b: 2, e: 'Thêm quy tắc kiểm soát: người tùy chỉnh.' }
  ]
},
riskGroups: {
  title: 'Năm nhóm rủi ro của AI',
  lead: 'Mỗi tình huống thuộc nhóm rủi ro nào? Chạm một thẻ rồi chạm vào ô (trên máy tính có thể kéo thả).',
  bins: ['Thông tin sai lệch', 'Thiên lệch', 'Xâm phạm dữ liệu cá nhân', 'Phụ thuộc vào AI', 'Nội dung giả mạo'],
  items: [
    { t: 'Chatbot nêu sai năm sinh của một nhà khoa học', b: 0, e: 'AI đưa ra thông tin sai như thật.' },
    { t: 'AI bịa tên một cuốn sách tham khảo không tồn tại', b: 0, e: '“Ảo giác AI”: bịa nguồn trích dẫn.' },
    { t: 'AI lọc hồ sơ ưu tiên ứng viên nam', b: 1, e: 'Dữ liệu quá khứ mang định kiến khiến AI thiên lệch.' },
    { t: 'Trợ lý giọng nói hiểu kém giọng một vùng miền', b: 1, e: 'Dữ liệu thiếu giọng vùng đó: kết quả không công bằng.' },
    { t: 'Ứng dụng học tập đòi đọc danh bạ, vị trí không rõ mục đích', b: 2, e: 'Thu thập dữ liệu vượt mục đích.' },
    { t: 'Bạn đưa ảnh cả lớp lên ứng dụng AI lạ để làm ảnh hoạt hình', b: 2, e: 'Dùng ảnh của người khác khi chưa được đồng ý.' },
    { t: 'Em không tự làm được bài nào nếu chưa hỏi AI', b: 3, e: 'Mất dần khả năng tự học.' },
    { t: 'Cả nhóm chép câu trả lời AI mà không ai đọc lại', b: 3, e: 'Phó mặc cho AI, bỏ qua tư duy của mình.' },
    { t: 'Video giả giọng thầy hiệu trưởng thông báo nghỉ học', b: 4, e: 'Deepfake giả mạo người thật.' },
    { t: 'Ảnh AI về một vụ cháy không có thật lan trên mạng', b: 4, e: 'Tin giả bằng hình ảnh do AI tạo.' }
  ]
},
rightsBins: {
  title: 'Quyền của em với dữ liệu cá nhân',
  lead: 'Đối chiếu tình huống với quy định: trong mỗi tình huống, em dùng quyền nào theo Luật Bảo vệ dữ liệu cá nhân? Chạm một thẻ rồi chạm vào ô.',
  bins: ['Được biết', 'Đồng ý / rút lại đồng ý', 'Xem, chỉnh sửa', 'Yêu cầu xoá', 'Khiếu nại, tố cáo, khởi kiện'],
  items: [
    { t: 'Em muốn biết ứng dụng luyện nói dùng giọng của em để làm gì', b: 0, e: 'Quyền được biết về hoạt động xử lí dữ liệu cá nhân.' },
    { t: 'Ứng dụng xin dùng ảnh của em để huấn luyện AI; em bấm “Không đồng ý”', b: 1, e: 'Em có quyền đồng ý hoặc không đồng ý.' },
    { t: 'Em không muốn ứng dụng tiếp tục dùng vị trí của mình nữa', b: 1, e: 'Quyền rút lại sự đồng ý đã cho.' },
    { t: 'Em muốn xem ứng dụng đang lưu những gì về mình', b: 2, e: 'Quyền truy cập, xem dữ liệu của mình.' },
    { t: 'Hồ sơ trên ứng dụng học tập ghi sai ngày sinh của em', b: 2, e: 'Quyền yêu cầu chỉnh sửa dữ liệu sai.' },
    { t: 'Em xoá tài khoản và muốn ứng dụng xoá hết dữ liệu của em', b: 3, e: 'Quyền yêu cầu xoá dữ liệu.' },
    { t: 'Trang web đăng ảnh của em trái phép, đã yêu cầu nhưng không gỡ', b: 4, e: 'Quyền khiếu nại, tố cáo theo quy định.' },
    { t: 'Dữ liệu của em bị làm lộ, gây thiệt hại cho gia đình', b: 4, e: 'Quyền khởi kiện, yêu cầu bồi thường thiệt hại.' }
  ]
},
riskMatrix: {
  product: 'Chatbot hỏi đáp nội quy nhà trường',
  L: ['Thấp', 'Trung bình', 'Cao'],
  I: ['Nhỏ', 'Vừa', 'Lớn'],
  risks: [
    { g: 'Thông tin sai lệch', t: 'Chatbot trả lời sai giờ thi, lịch kiểm tra', l: 1, i: 2, why: 'Câu hỏi về lịch thi rất thường gặp; trả lời sai có thể khiến học sinh lỡ bài kiểm tra.',
      m: [['Chỉ trả lời từ văn bản chính thức, kèm đường dẫn văn bản; câu hỏi về lịch thi chuyển giáo viên xác nhận', 1], ['Thêm câu “Chúc bạn may mắn” vào cuối câu trả lời', 0], ['Để chatbot tự đoán khi không có dữ liệu', 0]] },
    { g: 'Thiên lệch', t: 'Chatbot hiểu kém câu hỏi viết không dấu, viết tắt', l: 2, i: 0, why: 'Nhiều bạn gõ không dấu nên dễ xảy ra; nhưng thường chỉ cần hỏi lại, tác động nhỏ.',
      m: [['Bổ sung dữ liệu câu hỏi không dấu, viết tắt; thử nghiệm với nhiều nhóm học sinh', 1], ['Yêu cầu mọi người phải gõ có dấu, ai không gõ thì không trả lời', 0], ['Bỏ qua vì chỉ là chuyện nhỏ', 0]] },
    { g: 'Xâm phạm dữ liệu cá nhân', t: 'Học sinh nhập họ tên, điểm số, hoàn cảnh gia đình vào chatbot', l: 1, i: 2, why: 'Học sinh có thể vô tình nhập; dữ liệu nhạy cảm bị lộ gây tác động lớn.',
      m: [['Cảnh báo không nhập dữ liệu cá nhân; không lưu lịch sử trò chuyện; tự che số điện thoại, mã học sinh', 1], ['Lưu hết dữ liệu để chatbot “hiểu” học sinh hơn', 0], ['Công khai lịch sử trò chuyện cho cả lớp xem', 0]] },
    { g: 'Phụ thuộc vào AI', t: 'Học sinh chỉ hỏi chatbot, không đọc nội quy, không hỏi thầy cô', l: 1, i: 0, why: 'Có thể xảy ra, nhưng nội quy vẫn được phổ biến trực tiếp nên tác động nhỏ.',
      m: [['Câu trả lời ngắn kèm trích văn bản gốc; khuyến khích hỏi giáo viên chủ nhiệm với việc quan trọng', 1], ['Cấm học sinh hỏi thầy cô để dùng chatbot nhiều hơn', 0], ['Cho chatbot trả lời càng dài càng tốt', 0]] },
    { g: 'Nội dung giả mạo', t: 'Kẻ xấu lập chatbot giả mạo của trường để xin thông tin', l: 0, i: 2, why: 'Ít xảy ra nhưng nếu có sẽ gây hại lớn (lộ thông tin, lừa đảo).',
      m: [['Công bố một đường dẫn chính thức duy nhất; hướng dẫn nhận biết tên miền; báo cáo trang giả', 1], ['Đổi tên chatbot mỗi tuần', 0], ['Không cần làm gì vì khó xảy ra', 0]] }
  ]
},
declare: {
  task: 'Bài thuyết trình nhóm môn Lịch sử: “Chiến thắng Điện Biên Phủ 1954”',
  items: ['Công cụ đã dùng', 'Mục đích sử dụng', 'Phần nội dung có hỗ trợ của AI', 'Cách đã kiểm chứng, chỉnh sửa', 'Đóng góp của cá nhân'],
  samples: [
    { who: 'Bản khai báo của An', text: ['Công cụ: chatbot của trường (tài khoản trường cấp).', 'Mục đích: gợi ý dàn ý bài thuyết trình.'], miss: [2, 3, 4], e: 'An mới ghi công cụ và mục đích; thiếu phần AI hỗ trợ, cách kiểm chứng và đóng góp của An.' },
    { who: 'Bản khai báo của Bình', text: ['Công cụ: chatbot của trường.', 'Mục đích: tóm tắt 2 bài báo tham khảo.', 'Phần AI hỗ trợ: mục “Bối cảnh lịch sử” (slide 2–3).', 'Đóng góp của em: tự viết slide 4–8 và thuyết trình phần kết.'], miss: [3], e: 'Bình thiếu cách kiểm chứng: bản tóm tắt của AI đã được đối chiếu với SGK hay nguồn nào?' },
    { who: 'Bản khai báo của Chi', text: ['Công cụ: chatbot của trường.', 'Mục đích: giải thích thuật ngữ và gợi ý dàn ý.', 'Phần AI hỗ trợ: dàn ý phần mở đầu; giải thích thuật ngữ “chiến dịch”.', 'Kiểm chứng: đối chiếu SGK Lịch sử 10 và trang của Bảo tàng; sửa số ngày đêm của chiến dịch từ 65 thành 56.', 'Đóng góp của em: tự viết nội dung, chọn ảnh tư liệu, thuyết trình.'], miss: [], e: 'Đủ 5 mục, có kiểm chứng cụ thể và nêu lỗi đã sửa: khai báo mẫu mực.' }
  ],
  placeholders: ['Ví dụ: chatbot của trường (tài khoản trường cấp)', 'Ví dụ: giải thích khái niệm, gợi ý dàn ý', 'Ví dụ: dàn ý phần mở bài; giải thích thuật ngữ…', 'Ví dụ: đối chiếu SGK trang…, sửa 1 mốc thời gian sai', 'Ví dụ: tự viết toàn bộ bài, chọn dẫn chứng, thuyết trình']
},
aiAnswer: [
  { sub: 'Lịch sử 10', q: 'Tóm tắt chiến thắng Điện Biên Phủ năm 1954.', src: 'SGK Lịch sử; các trang tư liệu chính thống về chiến dịch Điện Biên Phủ.',
    segs: [
      ['Chiến dịch Điện Biên Phủ kết thúc thắng lợi ngày 7/5/1954. '],
      ['Chiến dịch kéo dài 65 ngày đêm. ', 'Sai số liệu: chiến dịch kéo dài 56 ngày đêm (13/3 – 7/5/1954).'],
      ['Tổng chỉ huy chiến dịch là Đại tướng Võ Nguyên Giáp. '],
      ['Sau chiến thắng, Hiệp định Paris được ký kết, chấm dứt chiến tranh ở Đông Dương. ', 'Nhầm sự kiện: sau Điện Biên Phủ là Hiệp định Giơ-ne-vơ (21/7/1954); Hiệp định Paris ký năm 1973.'],
      ['Theo cuốn “Lịch sử Điện Biên toàn tập” của GS. Trần Văn A (2015), đây là trận đánh lớn nhất thế kỷ 20. ', 'Trích dẫn đáng ngờ: không tìm thấy cuốn sách, tác giả này; nhận định “lớn nhất thế kỷ 20” không có nguồn. Không dùng khi chưa kiểm chứng.']
    ] },
  { sub: 'Vật lí', q: 'Giải thích định luật Ôm và điện trở của dây dẫn.', src: 'SGK Vật lí; tài liệu của thầy cô.',
    segs: [
      ['Định luật Ôm: cường độ dòng điện I = U/R. '],
      ['Đơn vị của điện trở là vôn (V). ', 'Sai đơn vị: điện trở đo bằng ôm (Ω); vôn là đơn vị hiệu điện thế.'],
      ['Điện trở của dây dẫn tỉ lệ thuận với chiều dài dây. '],
      ['Điện trở của dây dẫn cũng tỉ lệ thuận với tiết diện dây. ', 'Nhầm khái niệm: điện trở tỉ lệ nghịch với tiết diện dây.'],
      ['Vì vậy dây càng to thì điện trở càng nhỏ. ', 'Câu này đúng, nhưng mâu thuẫn với câu trước: dấu hiệu AI trả lời thiếu nhất quán, cần kiểm tra lại toàn bộ.']
    ] },
  { sub: 'Sinh học', q: 'Tóm tắt quá trình quang hợp ở thực vật.', src: 'SGK Sinh học; tài liệu của thầy cô.',
    segs: [
      ['Quang hợp diễn ra chủ yếu ở lá, trong lục lạp. '],
      ['Cây hấp thụ khí O₂ và thải ra khí CO₂ trong quang hợp. ', 'Ngược: quang hợp hấp thụ CO₂ và thải ra O₂.'],
      ['Phương trình tổng quát: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (cần ánh sáng, diệp lục). '],
      ['Theo số liệu năm 2024 của một tổ chức quốc tế, cây xanh trên cạn tạo ra 98% lượng oxy của Trái Đất. ', 'Số liệu đáng ngờ, không có nguồn cụ thể: phần lớn oxy còn do sinh vật phù du ở đại dương tạo ra. Cần kiểm chứng trước khi dùng.']
    ] }
],
techPairs: [
  ['Camera nhận ra học sinh qua khuôn mặt khi điểm danh', 'Thị giác máy tính'],
  ['Ứng dụng dịch câu tiếng Anh sang tiếng Việt', 'Xử lí ngôn ngữ tự nhiên'],
  ['Nói “Đặt báo thức 6 giờ” để điện thoại tự đặt', 'Nhận dạng giọng nói'],
  ['Ứng dụng video đề xuất clip giống clip em vừa xem', 'Hệ khuyến nghị'],
  ['Tạo ảnh minh hoạ bài thuyết trình từ một câu mô tả', 'AI tạo sinh']
],
trainSim: {
  task: 'Huấn luyện mô hình phân loại rác tái chế ở căng tin thành 3 nhãn: Chai nhựa, Lon kim loại, Giấy.',
  classes: [{ n: 'Chai nhựa', e: '🧴', c: '#0ea5e9' }, { n: 'Lon kim loại', e: '🥫', c: '#f97316' }, { n: 'Giấy', e: '📰', c: '#16a34a' }],
  round1: { counts: [30, 5, 30], wrong: [0, 0, 6], note: 'Bộ dữ liệu vòng 1: ảnh lon rất ít; 6 ảnh giấy bị gán nhầm nhãn “Lon”; mọi ảnh chụp trên nền trắng.' },
  fixes: [
    { k: 'bal', t: 'Bổ sung ảnh lon cho ngang các nhãn khác', ok: true, crit: 'Cân bằng, đủ số lượng' },
    { k: 'lab', t: 'Rà soát, sửa các ảnh bị gán nhầm nhãn', ok: true, crit: 'Gán nhãn chính xác' },
    { k: 'div', t: 'Chụp thêm ở nhiều nền, góc, ánh sáng', ok: true, crit: 'Đa dạng' },
    { k: 'cat', t: 'Thêm ảnh con mèo cho bộ dữ liệu sinh động', ok: false, crit: 'Không phù hợp mục đích' },
    { k: 'face', t: 'Chụp thêm ảnh các bạn đang cầm chai, lon', ok: false, crit: 'Chứa dữ liệu cá nhân, không cần thiết' }
  ],
  tests: [
    { e: '🧴', bg: '#f8fafc', y: 0, need: [], w: 'Lon kim loại' },
    { e: '🧴', bg: '#1e293b', y: 0, need: ['div'], w: 'Giấy', why: 'Ảnh nền tối, mô hình chỉ quen nền trắng.' },
    { e: '🧴', bg: '#e0f2fe', y: 0, need: [], w: 'Giấy' },
    { e: '🥫', bg: '#f8fafc', y: 1, need: ['bal'], w: 'Chai nhựa', why: 'Quá ít ảnh lon để học.' },
    { e: '🥫', bg: '#fef3c7', y: 1, need: ['bal'], w: 'Chai nhựa', why: 'Quá ít ảnh lon để học.' },
    { e: '🥫', bg: '#1e293b', y: 1, need: ['bal', 'div'], w: 'Giấy', why: 'Ít ảnh lon và nền tối lạ.' },
    { e: '📰', bg: '#f8fafc', y: 2, need: [], w: 'Lon kim loại' },
    { e: '📦', bg: '#f8fafc', y: 2, need: ['lab'], w: 'Lon kim loại', why: 'Ảnh giấy bìa từng bị gán nhầm nhãn “Lon”.' },
    { e: '📄', bg: '#1e293b', y: 2, need: ['lab', 'div'], w: 'Lon kim loại', why: 'Nhãn sai và nền tối lạ.' }
  ]
},
idea: {
  boxes: [
    { k: 'van_de', h: 'Vấn đề', q: 'Điều gì cần giải quyết? Ai đang gặp khó khăn?' },
    { k: 'nguoi_dung', h: 'Người dùng', q: 'Ai dùng hệ thống? Dùng khi nào, ở đâu?' },
    { k: 'ly_do', h: 'Lí do cần AI', q: 'Vì sao cách làm thông thường chưa đủ?' },
    { k: 'du_lieu', h: 'Dữ liệu', q: 'Cần dữ liệu gì? Lấy ở đâu? Có hợp pháp, có chứa dữ liệu cá nhân không?' },
    { k: 'cong_nghe', h: 'Công nghệ và đầu ra', q: 'Dùng công nghệ AI nào? Hệ thống cho ra kết quả gì?' },
    { k: 'con_nguoi', h: 'Vai trò con người và rủi ro', q: 'Ai kiểm soát, ai quyết định? Rủi ro gì, xử lí ra sao?' }
  ],
  topics: [
    { n: 'Phân loại rác tái chế ở căng tin', s: ['Học sinh bỏ rác tái chế sai thùng, rác bị lẫn, khó tái chế.', 'Học sinh, nhân viên căng tin khi bỏ rác.', 'Rác nhiều loại, nhìn dễ nhầm; hướng dẫn bằng bảng chữ ít người đọc.', 'Ảnh chai, lon, giấy, hộp sữa do nhóm tự chụp; không chụp người.', 'Thị giác máy tính; đầu ra: tên loại rác và thùng cần bỏ.', 'Nhân viên kiểm tra thùng cuối ngày; rủi ro nhận nhầm → có bảng hướng dẫn dự phòng.'] },
    { n: 'Chatbot hỏi đáp nội quy nhà trường', s: ['Học sinh mới hay hỏi lại nội quy, giờ giấc; thầy cô trả lời không xuể.', 'Học sinh, phụ huynh; mọi lúc, nhất là đầu năm học.', 'Câu hỏi lặp lại nhiều, cách hỏi đa dạng; tìm trong văn bản dài mất thời gian.', 'Văn bản nội quy, thông báo công khai của trường, được thầy cô cho phép.', 'Xử lí ngôn ngữ tự nhiên; đầu ra: câu trả lời ngắn kèm trích văn bản gốc.', 'Thầy cô cập nhật dữ liệu, câu hỏi khó chuyển giáo viên; rủi ro trả lời sai → luôn dẫn nguồn.'] },
    { n: 'Nhận dạng cây trong vườn trường', s: ['Học sinh không biết tên, công dụng các cây trong vườn trường.', 'Học sinh trong giờ Sinh học, trải nghiệm.', 'Nhiều loài lá giống nhau, khó tra cứu bằng sách khi đứng ở vườn.', 'Ảnh lá, thân, hoa của từng cây do nhóm chụp, có thầy cô xác nhận tên.', 'Thị giác máy tính; đầu ra: tên cây, đặc điểm, ghi chú an toàn.', 'Thầy cô Sinh xác nhận nhãn; rủi ro nhận nhầm cây độc → cảnh báo không ăn, không chạm.'] },
    { n: 'Trợ lí luyện từ vựng tiếng Anh theo chủ đề SGK', s: ['Học sinh khó nhớ từ vựng, ôn không đều.', 'Học sinh lớp 10, ôn 10 phút mỗi ngày.', 'Mỗi bạn quên những từ khác nhau; AI gợi ý từ cần ôn lại theo kết quả từng bạn.', 'Danh sách từ vựng theo chủ đề SGK; kết quả luyện tập ẩn danh.', 'Hệ khuyến nghị, nhận dạng giọng nói; đầu ra: bài ôn cá nhân, điểm phát âm.', 'Giáo viên duyệt danh sách từ; rủi ro phụ thuộc → giới hạn thời gian, khuyến khích tự học.'] }
  ],
  parts: [
    { n: 'Dữ liệu', d: 'Nguyên liệu để hệ thống học và hoạt động' },
    { n: 'Xử lí', d: 'Làm sạch, gán nhãn, chuẩn bị dữ liệu' },
    { n: 'Mô hình', d: 'Phần AI học từ dữ liệu để dự đoán' },
    { n: 'Đầu ra', d: 'Kết quả hệ thống đưa ra' },
    { n: 'Người dùng', d: 'Người nhận và dùng kết quả' },
    { n: 'Phản hồi', d: 'Góp ý, báo lỗi để cải thiện dữ liệu và mô hình' }
  ],
  review: ['Vấn đề rõ ràng, có thật', 'Giải thích được vì sao cần AI', 'Dữ liệu cụ thể, hợp pháp', 'Có vai trò con người và rủi ro', 'Sơ đồ đủ 6 thành phần, hợp lí']
},
selfEval: [
  { m: 'A', n: 'Tư duy lấy con người làm trung tâm', c: '#0d9488', ok: 'Xác định đúng vai trò, điểm quyết định của con người trong hệ thống AI; nêu được quyền của người dùng.', good: 'Lập luận được mức kiểm soát phù hợp theo mức tác động; đề xuất biện pháp bảo đảm công bằng.' },
  { m: 'B', n: 'Đạo đức AI', c: '#16a34a', ok: 'Phân loại được rủi ro kèm lí do; khai báo sử dụng AI đầy đủ; xác định đúng bên chịu trách nhiệm.', good: 'Đề xuất biện pháp cụ thể, khả thi cho từng rủi ro; phân tích được vấn đề đạo đức trong thiết kế.' },
  { m: 'C', n: 'Các kĩ thuật và ứng dụng AI', c: '#2563eb', ok: 'Cải tiến được câu lệnh, kiểm chứng được kết quả; giải thích được ảnh hưởng của dữ liệu, cấu hình đến kết quả.', good: 'Phát hiện lỗi của AI và chỉ ra nguồn chính thống; đề xuất cách cải thiện dữ liệu hoặc cấu hình ngoài hướng dẫn.' },
  { m: 'D', n: 'Thiết kế hệ thống AI', c: '#db2777', ok: 'Khung ý tưởng đủ 6 ô và sơ đồ đủ 6 thành phần hệ thống.', good: 'Giải thích thuyết phục vì sao cần AI; đưa ra điều chỉnh cụ thể từ nhận xét chéo; nêu rõ đóng góp của từng thành viên.' }
],
program: {
  goal: 'Sau 12 tiết, học sinh nhận diện được hệ thống AI và vai trò của con người trong hệ thống; phân tích được rủi ro và nêu được quyền của người dùng theo pháp luật; sử dụng AI trung thực, có khai báo; đặt câu lệnh và kiểm chứng kết quả; giải thích được vai trò của dữ liệu huấn luyện; phác thảo được ý tưởng một hệ thống AI.',
  basis: ['Luật Trí tuệ nhân tạo số 134/2025/QH15', 'Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15', 'Quyết định số 2422/QĐ-BGDĐT ngày 18/8/2026 ban hành Khung nội dung giáo dục trí tuệ nhân tạo cho học sinh phổ thông', 'Công văn số 5588/BGDĐT-GDPT ngày 19/8/2026', 'Kế hoạch số 9261/KH-SGDĐT ngày 08/9/2026 của Sở GD&ĐT TP.HCM', 'Kế hoạch giáo dục AI của nhà trường'],
  prep: ['Mỗi học sinh chuẩn bị một nhiệm vụ học tập thật của một môn đang học.', 'Mỗi nhóm 5–6 học sinh nộp đề xuất ý tưởng dự án (vấn đề, người dùng, ý tưởng ban đầu, phân vai) trước Buổi 3 ít nhất 2 ngày; khoảng 20 phút làm việc nhóm.'],
  org: ['Buổi trực tuyến: nền tảng học trực tuyến có phòng thảo luận nhóm; công cụ tương tác không yêu cầu học sinh đăng nhập; chatbot do giáo viên thao tác trên tài khoản dùng chung và chia sẻ màn hình, hoặc học sinh dùng tài khoản do trường cấp và quản lí.', 'Buổi trực tiếp: phòng máy, 2 học sinh/máy, nhóm dự án 5–6 học sinh; sản phẩm trưng bày và báo cáo trước lớp.', 'Mỗi buổi 4 tiết × 45 phút, nghỉ 10 phút giữa tiết thứ hai và tiết thứ ba.'],
  tools: [
    ['Google Forms', 'Bình chọn, khảo sát, phiếu học tập, phiếu đánh giá cuối giờ', 'Miễn phí; học sinh không cần đăng nhập nếu tắt tùy chọn yêu cầu đăng nhập và không thu email'],
    ['Google Slides / Docs chia sẻ quyền chỉnh sửa', 'Bảng cộng tác của nhóm', 'Miễn phí; quản trị viên tên miền của trường có thể đã chặn tính năng chỉnh sửa không đăng nhập, cần kiểm tra trước'],
    ['Mentimeter, Padlet (tùy chọn)', 'Bình chọn trực tiếp, bảng ghi chú', 'Gói miễn phí có giới hạn, không đủ cho cả khối; chỉ dùng khi trường có gói trả phí'],
    ['Gemini, NotebookLM (Google Workspace for Education)', 'Chatbot tạo sinh; chatbot trả lời theo tài liệu giáo viên nạp, có trích dẫn nguồn', 'Dùng tài khoản do trường cấp và quản lí; nếu trường chưa có, giáo viên dùng tài khoản dùng chung và chia sẻ màn hình'],
    ['Teachable Machine', 'Huấn luyện mô hình nhận dạng hình ảnh, âm thanh, tư thế', 'Miễn phí, không cần đăng nhập; huấn luyện ngay trong trình duyệt; có thể tải ảnh từ thư mục nếu không có webcam']
  ],
  toolNote: 'Công cụ chỉ sử dụng sau khi Hiệu trưởng phê duyệt vào danh mục. Phòng máy: trình duyệt Chrome hoặc Edge bản mới, Internet ổn định; webcam không bắt buộc.',
  safety: ['Không nhập dữ liệu cá nhân của học sinh, giáo viên (họ tên, hình ảnh, số điện thoại, địa chỉ, kết quả học tập) vào công cụ AI; dữ liệu thực hành là dữ liệu mẫu, công khai hoặc đã ẩn danh.', 'Buổi trực tuyến: thông báo trước nếu ghi hình; không bắt buộc học sinh bật camera.'],
  incident: ['Báo giáo viên phụ trách tiết học và giáo viên chủ nhiệm', 'Chuyển đầu mối kỹ thuật trong 24 giờ', 'Đầu mối phân loại, xử lí, báo cáo Hiệu trưởng', 'Vượt thẩm quyền: báo cáo Sở GD&ĐT', 'Ghi sổ theo dõi sự cố AI'],
  incidentTypes: 'Nội dung sai lệch, vi phạm bản quyền, lộ dữ liệu, thiếu trung thực học thuật.',
  equity: ['Học sinh thiếu thiết bị hoặc kết nối tham gia buổi trực tuyến theo nhóm tại phòng máy của trường, dùng phiếu học tập bản in.', 'Phiếu học tập và dữ liệu mẫu có bản in hoặc dùng được ngoại tuyến.', 'Sản phẩm dự án có thể là mẫu thử trên giấy; không yêu cầu mua tài khoản, thiết bị hay dịch vụ.'],
  assess: 'Đánh giá quá trình là chủ đạo; không tổ chức kiểm tra định kì, không xác lập đầu điểm riêng. Mỗi học sinh được ghi nhận theo 3 mức – Chưa đáp ứng / Đáp ứng / Đáp ứng tốt – cho từng mạch, căn cứ sản phẩm, minh chứng. Hoàn thành nội dung cốt lõi khi đạt mức Đáp ứng ở cả 4 mạch; yêu cầu mở rộng (mã MR) được ghi nhận riêng, không là điều kiện hoàn thành.'
},

/* ---------- HOẠT ĐỘNG KHỐI 12 ---------- */
quyTrinh4Bins: {
  title: 'Quy trình 4 bước khi học cùng AI',
  lead: 'Nhiệm vụ: ôn bài “Định luật I Newton” (Vật lí 10) có dùng AI. Mỗi việc thuộc bước nào? Chạm một thẻ rồi chạm vào ô để xếp.',
  bins: ['1. Đặt câu lệnh', '2. Đọc phản biện', '3. Kiểm chứng', '4. Chỉnh sửa, khai báo'],
  items: [
    { t: 'Viết câu lệnh đủ vai trò, nhiệm vụ, bối cảnh, định dạng, giới hạn', b: 0, e: 'Câu lệnh 5 thành phần.' },
    { t: 'Bỏ họ tên, lớp, điểm số ra khỏi câu lệnh', b: 0, e: 'Câu lệnh không chứa dữ liệu cá nhân.' },
    { t: 'Đánh dấu chỗ AI trả lời mơ hồ, vô lí, lạc đề', b: 1, e: 'Đọc với con mắt phản biện.' },
    { t: 'Tự hỏi: ví dụ AI đưa ra có đúng với định luật I không?', b: 1, e: 'Không tin ngay câu trả lời.' },
    { t: 'Đối chiếu với SGK Vật lí 10', b: 2, e: 'Kiểm chứng với nguồn chính thống.' },
    { t: 'Hỏi thầy cô phần em vẫn chưa chắc', b: 2, e: 'Hỏi người có chuyên môn.' },
    { t: 'Viết lại phần giải thích bằng lời của em', b: 3, e: 'Sản phẩm cuối là của em.' },
    { t: 'Ghi khai báo: công cụ, mục đích, phần AI hỗ trợ, cách kiểm chứng, đóng góp của em', b: 3, e: 'Khai báo đủ 5 mục.' }
  ]
},
qualityBins: {
  title: 'Năm tiêu chí chất lượng dữ liệu',
  lead: 'Nhóm em huấn luyện mô hình phân loại chai – lon – giấy trên Teachable Machine. Mỗi lỗi vi phạm tiêu chí nào? Chạm một thẻ rồi chạm vào ô để xếp.',
  bins: ['Đủ số lượng', 'Cân bằng', 'Đa dạng', 'Gán nhãn chính xác', 'Hợp pháp'],
  items: [
    { t: 'Mỗi loại chỉ có 4 ảnh', b: 0, e: 'Quá ít mẫu để mô hình học quy luật.' },
    { t: 'Nhóm “giấy” có 10 ảnh trong khi “chai” có 60 ảnh', b: 1, e: 'Các nhãn chênh lệch nhiều.' },
    { t: '50 ảnh chai, chỉ 8 ảnh lon', b: 1, e: 'Mất cân bằng: mô hình hay đoán “chai”.' },
    { t: 'Ảnh nào cũng chụp trên nền bàn trắng, cùng một góc', b: 2, e: 'Thiếu đa dạng nền, góc, ánh sáng.' },
    { t: 'Không có ảnh nào chụp chai bị móp hoặc trong bóng râm', b: 2, e: 'Thiếu trường hợp gặp ngoài thực tế.' },
    { t: '6 ảnh lon bị xếp nhầm vào thư mục “chai”', b: 3, e: 'Gán nhãn sai: mô hình học sai.' },
    { t: 'Ảnh tờ báo bị gắn nhãn “chai”', b: 3, e: 'Sai nhãn.' },
    { t: 'Tải ảnh từ trang ghi “cấm sao chép”', b: 4, e: 'Không tôn trọng bản quyền.' },
    { t: 'Có ảnh chụp rõ mặt các bạn đang vứt rác, chưa xin phép', b: 4, e: 'Dữ liệu cá nhân chưa có đồng ý.' }
  ]
},
signBins: {
  title: 'Dấu hiệu nhận biết nội dung AI tạo sinh',
  lead: 'Mỗi dấu hiệu dưới đây thường gặp ở loại nội dung nào do AI tạo ra? Chạm một thẻ rồi chạm vào ô để xếp. Lưu ý: dấu hiệu chỉ là gợi ý, cần kiểm chứng thêm.',
  bins: ['Văn bản', 'Hình ảnh', 'Âm thanh, video'],
  items: [
    { t: 'Trích dẫn nguồn, số liệu không tìm thấy ở đâu', b: 0, e: 'AI có thể bịa nguồn (ảo giác).' },
    { t: 'Câu chữ trơn tru nhưng chung chung, lặp ý', b: 0, e: 'Văn phong dàn trải, thiếu chi tiết cụ thể.' },
    { t: 'Bài viết rất dài nhưng không có trải nghiệm riêng nào', b: 0, e: 'Thiếu dấu ấn cá nhân.' },
    { t: 'Bàn tay có 6 ngón, ngón tay dính nhau', b: 1, e: 'Lỗi giải phẫu hay gặp ở ảnh AI.' },
    { t: 'Chữ trên biển hiệu méo, vô nghĩa', b: 1, e: 'AI hay vẽ sai chữ.' },
    { t: 'Bóng đổ ngược hướng ánh sáng', b: 1, e: 'Ánh sáng không nhất quán.' },
    { t: 'Môi cử động không khớp lời nói', b: 2, e: 'Dấu hiệu video ghép mặt (deepfake).' },
    { t: 'Giọng đều đều, ngắt nghỉ lạ, không có tiếng thở', b: 2, e: 'Dấu hiệu giọng nói nhân bản.' },
    { t: 'Mặt người nhoè viền khi quay đầu', b: 2, e: 'Lỗi ghép mặt khi chuyển động.' }
  ]
},
toolPairs: [
  ['Hỏi đáp theo đúng tài liệu thầy cô đưa, có trích dẫn', 'Chatbot trả lời theo tài liệu (NotebookLM)'],
  ['Huấn luyện mô hình phân loại ảnh ngay trên trình duyệt', 'Teachable Machine'],
  ['Giải thích một khái niệm, gợi ý dàn ý để em tự viết', 'Chatbot tạo sinh của trường'],
  ['Dịch một đoạn tiếng Anh để hiểu nghĩa', 'Công cụ dịch máy'],
  ['Kiểm tra phát âm khi luyện nói tiếng Anh', 'Ứng dụng nhận dạng giọng nói'],
  ['Tạo ảnh minh hoạ cho bài thuyết trình (có gắn nhãn)', 'Công cụ tạo ảnh bằng AI']
],
memoryPairs: [
  ['Bộ lọc thư rác', 'Có dùng AI'],
  ['Giáo viên chỉnh dữ liệu chatbot', 'Người tùy chỉnh'],
  ['AI gợi ý chỉ một nhóm nghề cho nữ', 'Thiên lệch'],
  ['Video ghép mặt bạn học', 'Nội dung giả mạo'],
  ['Yêu cầu xoá dữ liệu của mình', 'Quyền của người dùng'],
  ['Nhờ AI gợi ý dàn ý bài văn', 'Được phép có khai báo'],
  ['“Bạn là gia sư Vật lí”', 'Vai trò trong câu lệnh'],
  ['Mỗi loại chỉ có 4 ảnh', 'Thiếu số lượng dữ liệu']
],
sentences: [
  { s: 'Con người giữ quyền kiểm soát hệ thống AI', src: 'CĐ1 · Con người trong hệ thống AI' },
  { s: 'Rủi ro bằng khả năng xảy ra nhân mức tác động', src: 'CĐ2 · Ma trận rủi ro' },
  { s: 'Em có quyền được biết và rút lại đồng ý', src: 'CĐ3 · Quyền của người dùng' },
  { s: 'Phần AI hỗ trợ phải được khai báo minh bạch', src: 'CĐ4 · Sử dụng AI trung thực' },
  { s: 'Đặt câu lệnh đọc phản biện kiểm chứng rồi khai báo', src: 'CĐ5 · Quy trình 4 bước' },
  { s: 'Rác vào thì rác ra', src: 'CĐ6 · Chất lượng dữ liệu' }
],
nbLabels: { unit: 'cách dùng AI', title: 'Dạy AI phân loại cách dùng AI trong học tập', L: ['Được phép', 'Không được phép'], why: 'Huấn luyện AI phân loại cách dùng AI được phép – không được phép' },
jigsaw: [{"t": "Sơ đồ 6 thành phần hệ thống AI", "n": 3, "svg": "<rect width=\"600\" height=\"600\" fill=\"#EEF3F9\"/><circle cx=\"300\" cy=\"300\" r=\"200\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"14\" stroke-dasharray=\"2 22\" stroke-linecap=\"round\"/><rect x=\"214\" y=\"37\" width=\"172\" height=\"116\" rx=\"22\" fill=\"#fff\" stroke=\"#0B5CAD\" stroke-width=\"6\"/><circle cx=\"300\" cy=\"71\" r=\"20\" fill=\"#0B5CAD\"/><text x=\"300\" y=\"78\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">1</text><text x=\"300\" y=\"109\" font-family=\"Arial\" font-size=\"18\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">Dữ liệu</text><text x=\"300\" y=\"131\" font-family=\"Arial\" font-size=\"15\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">ảnh, văn bản</text><rect x=\"392\" y=\"140\" width=\"172\" height=\"116\" rx=\"22\" fill=\"#fff\" stroke=\"#0F766E\" stroke-width=\"6\"/><circle cx=\"478\" cy=\"174\" r=\"20\" fill=\"#0F766E\"/><text x=\"478\" y=\"180\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">2</text><text x=\"478\" y=\"212\" font-family=\"Arial\" font-size=\"18\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">Xử lí</text><text x=\"478\" y=\"234\" font-family=\"Arial\" font-size=\"15\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">làm sạch</text><rect x=\"392\" y=\"344\" width=\"172\" height=\"116\" rx=\"22\" fill=\"#fff\" stroke=\"#7C3AED\" stroke-width=\"6\"/><circle cx=\"478\" cy=\"378\" r=\"20\" fill=\"#7C3AED\"/><text x=\"478\" y=\"386\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">3</text><text x=\"478\" y=\"416\" font-family=\"Arial\" font-size=\"18\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">Mô hình</text><text x=\"478\" y=\"438\" font-family=\"Arial\" font-size=\"15\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">học quy luật</text><rect x=\"214\" y=\"447\" width=\"172\" height=\"116\" rx=\"22\" fill=\"#fff\" stroke=\"#B9480C\" stroke-width=\"6\"/><circle cx=\"300\" cy=\"481\" r=\"20\" fill=\"#B9480C\"/><text x=\"300\" y=\"488\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">4</text><text x=\"300\" y=\"519\" font-family=\"Arial\" font-size=\"18\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">Đầu ra</text><text x=\"300\" y=\"541\" font-family=\"Arial\" font-size=\"15\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">gợi ý, dự đoán</text><rect x=\"36\" y=\"345\" width=\"172\" height=\"116\" rx=\"22\" fill=\"#fff\" stroke=\"#BE185D\" stroke-width=\"6\"/><circle cx=\"122\" cy=\"379\" r=\"20\" fill=\"#BE185D\"/><text x=\"122\" y=\"386\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">5</text><text x=\"122\" y=\"417\" font-family=\"Arial\" font-size=\"18\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">Người dùng</text><text x=\"122\" y=\"439\" font-family=\"Arial\" font-size=\"15\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">dùng, kiểm tra</text><rect x=\"36\" y=\"139\" width=\"172\" height=\"116\" rx=\"22\" fill=\"#fff\" stroke=\"#E8611A\" stroke-width=\"6\"/><circle cx=\"122\" cy=\"173\" r=\"20\" fill=\"#E8611A\"/><text x=\"122\" y=\"180\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">6</text><text x=\"122\" y=\"211\" font-family=\"Arial\" font-size=\"18\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">Phản hồi</text><text x=\"122\" y=\"233\" font-family=\"Arial\" font-size=\"15\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">góp ý, sửa</text><circle cx=\"300\" cy=\"300\" r=\"84\" fill=\"#10233F\"/><text x=\"300\" y=\"292\" font-family=\"Arial\" font-size=\"21\" font-weight=\"700\" fill=\"#FFB27A\" text-anchor=\"middle\">HỆ THỐNG</text><text x=\"300\" y=\"320\" font-family=\"Arial\" font-size=\"18\" font-weight=\"700\" fill=\"#F4F1EA\" text-anchor=\"middle\">AI</text>", "e": "Dữ liệu → xử lí → mô hình → đầu ra → người dùng → phản hồi. Phản hồi quay lại giúp hệ thống tốt dần lên nhờ con người góp ý."}, {"t": "Khung ý tưởng 6 ô", "n": 3, "svg": "<rect width=\"600\" height=\"600\" fill=\"#FFF4EC\"/><circle cx=\"300\" cy=\"300\" r=\"200\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"14\" stroke-dasharray=\"2 22\" stroke-linecap=\"round\"/><rect x=\"214\" y=\"37\" width=\"172\" height=\"116\" rx=\"22\" fill=\"#fff\" stroke=\"#BE185D\" stroke-width=\"6\"/><circle cx=\"300\" cy=\"71\" r=\"20\" fill=\"#BE185D\"/><text x=\"300\" y=\"78\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">1</text><text x=\"300\" y=\"109\" font-family=\"Arial\" font-size=\"18\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">Vấn đề</text><text x=\"300\" y=\"131\" font-family=\"Arial\" font-size=\"15\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">của lớp, trường</text><rect x=\"392\" y=\"140\" width=\"172\" height=\"116\" rx=\"22\" fill=\"#fff\" stroke=\"#BE185D\" stroke-width=\"6\"/><circle cx=\"478\" cy=\"174\" r=\"20\" fill=\"#BE185D\"/><text x=\"478\" y=\"180\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">2</text><text x=\"478\" y=\"212\" font-family=\"Arial\" font-size=\"18\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">Người dùng</text><text x=\"478\" y=\"234\" font-family=\"Arial\" font-size=\"15\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">ai được giúp?</text><rect x=\"392\" y=\"344\" width=\"172\" height=\"116\" rx=\"22\" fill=\"#fff\" stroke=\"#BE185D\" stroke-width=\"6\"/><circle cx=\"478\" cy=\"378\" r=\"20\" fill=\"#BE185D\"/><text x=\"478\" y=\"386\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">3</text><text x=\"478\" y=\"416\" font-family=\"Arial\" font-size=\"18\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">Lí do</text><text x=\"478\" y=\"438\" font-family=\"Arial\" font-size=\"15\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">vì sao cần AI</text><rect x=\"214\" y=\"447\" width=\"172\" height=\"116\" rx=\"22\" fill=\"#fff\" stroke=\"#BE185D\" stroke-width=\"6\"/><circle cx=\"300\" cy=\"481\" r=\"20\" fill=\"#BE185D\"/><text x=\"300\" y=\"488\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">4</text><text x=\"300\" y=\"519\" font-family=\"Arial\" font-size=\"18\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">Dữ liệu</text><text x=\"300\" y=\"541\" font-family=\"Arial\" font-size=\"15\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">nguồn hợp pháp</text><rect x=\"36\" y=\"345\" width=\"172\" height=\"116\" rx=\"22\" fill=\"#fff\" stroke=\"#BE185D\" stroke-width=\"6\"/><circle cx=\"122\" cy=\"379\" r=\"20\" fill=\"#BE185D\"/><text x=\"122\" y=\"386\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">5</text><text x=\"122\" y=\"417\" font-family=\"Arial\" font-size=\"18\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">Công nghệ</text><text x=\"122\" y=\"439\" font-family=\"Arial\" font-size=\"15\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">và đầu ra</text><rect x=\"36\" y=\"139\" width=\"172\" height=\"116\" rx=\"22\" fill=\"#fff\" stroke=\"#BE185D\" stroke-width=\"6\"/><circle cx=\"122\" cy=\"173\" r=\"20\" fill=\"#BE185D\"/><text x=\"122\" y=\"180\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">6</text><text x=\"122\" y=\"211\" font-family=\"Arial\" font-size=\"18\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">Vai trò</text><text x=\"122\" y=\"233\" font-family=\"Arial\" font-size=\"15\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">con người, rủi ro</text><circle cx=\"300\" cy=\"300\" r=\"84\" fill=\"#10233F\"/><text x=\"300\" y=\"292\" font-family=\"Arial\" font-size=\"21\" font-weight=\"700\" fill=\"#FFB27A\" text-anchor=\"middle\">Ý TƯỞNG</text><text x=\"300\" y=\"320\" font-family=\"Arial\" font-size=\"18\" font-weight=\"700\" fill=\"#F4F1EA\" text-anchor=\"middle\">6 Ô</text>", "e": "Vấn đề, người dùng, lí do cần AI, dữ liệu, công nghệ và đầu ra, vai trò con người và rủi ro: đủ 6 ô là đạt mức “Đáp ứng” của mạch D."}, {"t": "Quy trình 4 bước học cùng AI", "n": 3, "svg": "<rect width=\"600\" height=\"600\" fill=\"#F0FDF4\"/><path d=\"M160 150 H440 V430 H160\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"14\" stroke-dasharray=\"4 18\" stroke-linecap=\"round\"/><rect x=\"40\" y=\"70\" width=\"240\" height=\"160\" rx=\"26\" fill=\"#fff\" stroke=\"#0B5CAD\" stroke-width=\"7\"/><circle cx=\"160\" cy=\"114\" r=\"26\" fill=\"#0B5CAD\"/><text x=\"160\" y=\"123\" font-family=\"Arial\" font-size=\"26\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">1</text><text x=\"160\" y=\"166\" font-family=\"Arial\" font-size=\"24\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">Đặt câu lệnh</text><text x=\"160\" y=\"196\" font-family=\"Arial\" font-size=\"18\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">5 thành phần</text><rect x=\"320\" y=\"70\" width=\"240\" height=\"160\" rx=\"26\" fill=\"#fff\" stroke=\"#0F766E\" stroke-width=\"7\"/><circle cx=\"440\" cy=\"114\" r=\"26\" fill=\"#0F766E\"/><text x=\"440\" y=\"123\" font-family=\"Arial\" font-size=\"26\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">2</text><text x=\"440\" y=\"166\" font-family=\"Arial\" font-size=\"24\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">Đọc phản biện</text><text x=\"440\" y=\"196\" font-family=\"Arial\" font-size=\"18\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">đúng? đủ? lạ?</text><rect x=\"320\" y=\"350\" width=\"240\" height=\"160\" rx=\"26\" fill=\"#fff\" stroke=\"#7C3AED\" stroke-width=\"7\"/><circle cx=\"440\" cy=\"394\" r=\"26\" fill=\"#7C3AED\"/><text x=\"440\" y=\"403\" font-family=\"Arial\" font-size=\"26\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">3</text><text x=\"440\" y=\"446\" font-family=\"Arial\" font-size=\"24\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">Kiểm chứng</text><text x=\"440\" y=\"476\" font-family=\"Arial\" font-size=\"18\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">SGK, thầy cô</text><rect x=\"40\" y=\"350\" width=\"240\" height=\"160\" rx=\"26\" fill=\"#fff\" stroke=\"#E8611A\" stroke-width=\"7\"/><circle cx=\"160\" cy=\"394\" r=\"26\" fill=\"#E8611A\"/><text x=\"160\" y=\"403\" font-family=\"Arial\" font-size=\"26\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">4</text><text x=\"160\" y=\"446\" font-family=\"Arial\" font-size=\"24\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">Chỉnh sửa</text><text x=\"160\" y=\"476\" font-family=\"Arial\" font-size=\"18\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">và khai báo</text><rect x=\"190\" y=\"270\" width=\"220\" height=\"60\" rx=\"18\" fill=\"#10233F\"/><text x=\"300\" y=\"310\" font-family=\"Arial\" font-size=\"24\" font-weight=\"700\" fill=\"#FFB27A\" text-anchor=\"middle\">HỌC CÙNG AI</text>", "e": "Đặt câu lệnh 5 thành phần → đọc phản biện → kiểm chứng → chỉnh sửa và khai báo. AI hỗ trợ, em là người làm chủ bài học."}, {"t": "Ma trận rủi ro", "n": 3, "svg": "<rect width=\"600\" height=\"600\" fill=\"#FFF7ED\"/><rect x=\"150\" y=\"360\" width=\"130\" height=\"120\" rx=\"14\" fill=\"#bbf7d0\"/><rect x=\"290\" y=\"360\" width=\"130\" height=\"120\" rx=\"14\" fill=\"#fde68a\"/><rect x=\"430\" y=\"360\" width=\"130\" height=\"120\" rx=\"14\" fill=\"#fdba74\"/><rect x=\"150\" y=\"230\" width=\"130\" height=\"120\" rx=\"14\" fill=\"#fde68a\"/><rect x=\"290\" y=\"230\" width=\"130\" height=\"120\" rx=\"14\" fill=\"#fdba74\"/><rect x=\"430\" y=\"230\" width=\"130\" height=\"120\" rx=\"14\" fill=\"#fca5a5\"/><rect x=\"150\" y=\"100\" width=\"130\" height=\"120\" rx=\"14\" fill=\"#fdba74\"/><rect x=\"290\" y=\"100\" width=\"130\" height=\"120\" rx=\"14\" fill=\"#fca5a5\"/><rect x=\"430\" y=\"100\" width=\"130\" height=\"120\" rx=\"14\" fill=\"#f87171\"/><text x=\"215\" y=\"428\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">Thấp</text><text x=\"355\" y=\"428\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">TB</text><text x=\"495\" y=\"428\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">Cao</text><text x=\"215\" y=\"298\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">TB</text><text x=\"355\" y=\"298\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">Cao</text><text x=\"495\" y=\"298\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">Rất cao</text><text x=\"215\" y=\"168\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">Cao</text><text x=\"355\" y=\"168\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">Rất cao</text><text x=\"495\" y=\"168\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">Rất cao</text><text x=\"215\" y=\"512\" font-family=\"Arial\" font-size=\"18\" font-weight=\"600\" fill=\"#334155\" text-anchor=\"middle\">Ít</text><text x=\"110\" y=\"428\" font-family=\"Arial\" font-size=\"18\" font-weight=\"600\" fill=\"#334155\" text-anchor=\"end\">Nhỏ</text><text x=\"355\" y=\"512\" font-family=\"Arial\" font-size=\"18\" font-weight=\"600\" fill=\"#334155\" text-anchor=\"middle\">Vừa</text><text x=\"110\" y=\"298\" font-family=\"Arial\" font-size=\"18\" font-weight=\"600\" fill=\"#334155\" text-anchor=\"end\">Vừa</text><text x=\"495\" y=\"512\" font-family=\"Arial\" font-size=\"18\" font-weight=\"600\" fill=\"#334155\" text-anchor=\"middle\">Nhiều</text><text x=\"110\" y=\"168\" font-family=\"Arial\" font-size=\"18\" font-weight=\"600\" fill=\"#334155\" text-anchor=\"end\">Lớn</text><text x=\"355\" y=\"550\" font-family=\"Arial\" font-size=\"22\" font-weight=\"700\" fill=\"#B9480C\" text-anchor=\"middle\">Khả năng xảy ra →</text><text x=\"40\" y=\"300\" font-family=\"Arial\" font-size=\"22\" font-weight=\"700\" fill=\"#B9480C\" text-anchor=\"middle\" transform=\"rotate(-90 40 300)\">Mức tác động →</text><rect x=\"150\" y=\"30\" width=\"410\" height=\"56\" rx=\"16\" fill=\"#10233F\"/><text x=\"355\" y=\"67\" font-family=\"Arial\" font-size=\"22\" font-weight=\"700\" fill=\"#FFB27A\" text-anchor=\"middle\">Rủi ro = khả năng × tác động</text>", "e": "Ô càng đỏ (khả năng cao, tác động lớn) càng cần biện pháp hạn chế ngay. Dùng ma trận để lập phiếu phân tích rủi ro một sản phẩm AI."}],

/* ---------- DỮ LIỆU CHO CÁC TRÒ CHƠI ---------- */
aiOrNot: {
  title: 'Ứng dụng nào có dùng AI?',
  lead: 'Chạm một thẻ rồi chạm vào ô để xếp (trên máy tính có thể kéo thả). Ứng dụng nào cần AI học từ dữ liệu, ứng dụng nào chỉ làm theo luật cố định?',
  bins: ['Có dùng AI', 'Không cần AI'],
  items: [
    { t: 'Mở khoá điện thoại bằng khuôn mặt', b: 0, e: 'AI nhận dạng khuôn mặt, học từ nhiều ảnh.' },
    { t: 'Máy tính bỏ túi tính 25 × 4', b: 1, e: 'Phép tính theo luật cố định, không cần học.' },
    { t: 'Gợi ý video “có thể bạn thích”', b: 0, e: 'Thuật toán gợi ý học từ thói quen xem của em.' },
    { t: 'Đèn giao thông đổi màu sau đúng 30 giây', b: 1, e: 'Hẹn giờ cố định. (Đèn thông minh đếm xe để đổi nhịp thì có thể dùng AI.)' },
    { t: 'Dịch tự động một câu nói tiếng Anh', b: 0, e: 'Nhận dạng giọng nói và dịch máy đều dùng AI.' },
    { t: 'Đồng hồ báo thức reo lúc 6 giờ', b: 1, e: 'Chỉ so sánh thời gian, không cần AI.' },
    { t: 'Bộ lọc thư rác trong email', b: 0, e: 'AI học dấu hiệu của thư rác từ hàng triệu email.' },
    { t: 'Bàn phím đoán chữ tiếp theo', b: 0, e: 'Mô hình ngôn ngữ nhỏ đoán từ em sắp gõ.' },
    { t: 'Ứng dụng đèn pin', b: 1, e: 'Chỉ bật tắt đèn flash.' },
    { t: 'Camera tự nhận biết biển số xe vi phạm', b: 0, e: 'AI nhận dạng ký tự trên ảnh.' }
  ]
},
dataBins: {
  title: 'Dữ liệu nào đưa cho AI?',
  lead: 'Chạm một thẻ rồi chạm vào ô để xếp (trên máy tính có thể kéo thả). Loại thông tin nào em được nhập vào công cụ AI?',
  bins: ['Được nhập vào AI', 'Không nhập'],
  items: [
    { t: 'Đề bài toán trong sách giáo khoa', b: 0, e: 'Nội dung học tập công khai.' },
    { t: 'Họ tên, ngày sinh, số định danh của em', b: 1, e: 'Thông tin định danh không cần cho việc học, dễ bị lạm dụng nếu lộ.' },
    { t: 'Ảnh bạn cùng lớp (chưa xin phép) để “chấm điểm nhan sắc”', b: 1, e: 'Hình ảnh của bạn cần bạn đồng ý; trò này còn dễ gây tổn thương.' },
    { t: 'Dàn ý bài văn em tự viết, nhờ góp ý', b: 0, e: 'Bài của em, nhờ góp ý để tự sửa: cách dùng AI tốt.' },
    { t: 'Mật khẩu email để AI kiểm tra độ mạnh', b: 1, e: 'Không nhập mật khẩu thật vào bất kỳ đâu ngoài trang đăng nhập chính thức.' },
    { t: 'Câu hỏi: “Giải thích định luật Ohm bằng ví dụ”', b: 0, e: 'Câu hỏi chung, không chứa thông tin cá nhân.' },
    { t: 'Đề kiểm tra chưa công bố thầy cô gửi riêng', b: 1, e: 'Tài liệu chưa công bố không được đưa ra ngoài.' },
    { t: 'Bảng số liệu thời tiết công khai để vẽ biểu đồ', b: 0, e: 'Dữ liệu mở, phù hợp cho dự án.' },
    { t: 'Số điện thoại, địa chỉ nhà của bố mẹ', b: 1, e: 'Thông tin cá nhân của người khác.' }
  ]
},
matchPairs: [
  ['Hệ thống AI', 'Học quy luật từ dữ liệu để dự đoán, gợi ý, tạo nội dung'],
  ['Người vận hành', 'Theo dõi hệ thống hằng ngày, có quyền tạm dừng'],
  ['Thiên lệch', 'Kết quả bất công với một nhóm người vì dữ liệu lệch'],
  ['Ma trận rủi ro', 'Khả năng xảy ra × mức tác động'],
  ['Quyền rút lại đồng ý', 'Em có thể thôi cho phép xử lí dữ liệu của mình'],
  ['Khai báo sử dụng AI', '5 mục ghi kèm sản phẩm có AI hỗ trợ'],
  ['Thị giác máy tính', 'Công nghệ giúp máy “nhìn” và nhận ra vật trong ảnh'],
  ['Dữ liệu huấn luyện', 'Những ví dụ có nhãn để mô hình học']
],
words: [
  { w: 'KIEM SOAT', vn: 'KIỂM SOÁT', h: 'Quyền con người luôn phải giữ với hệ thống AI' },
  { w: 'VAN HANH', vn: 'VẬN HÀNH', h: 'Vai trò theo dõi hệ thống hằng ngày, xử lí khi AI không chắc' },
  { w: 'THIEN LECH', vn: 'THIÊN LỆCH', h: 'Nhóm rủi ro: AI đối xử bất công với một nhóm người' },
  { w: 'PHU THUOC', vn: 'PHỤ THUỘC', h: 'Nhóm rủi ro: dựa vào AI đến mức không tự làm được' },
  { w: 'DEEPFAKE', h: 'Ảnh, video, giọng nói giả do AI tạo ra' },
  { w: 'DONG Y', vn: 'ĐỒNG Ý', h: 'Quyền: dữ liệu chỉ được xử lí khi em ___ (và em có thể rút lại)' },
  { w: 'KHAI BAO', vn: 'KHAI BÁO', h: 'Việc làm minh bạch khi sản phẩm có AI hỗ trợ' },
  { w: 'GAN NHAN', vn: 'GẮN NHÃN', h: 'Việc bắt buộc với nội dung AI mô phỏng người thật' },
  { w: 'CAU LENH', vn: 'CÂU LỆNH', h: 'Yêu cầu gửi cho AI, cần đủ 5 thành phần' },
  { w: 'KIEM CHUNG', vn: 'KIỂM CHỨNG', h: 'Bước 3: đối chiếu câu trả lời AI với SGK, tài liệu' },
  { w: 'CAN BANG', vn: 'CÂN BẰNG', h: 'Tiêu chí: các nhãn có số mẫu tương đương nhau' },
  { w: 'PHAN HOI', vn: 'PHẢN HỒI', h: 'Thành phần thứ 6 của sơ đồ hệ thống, giúp AI tốt dần lên' }
],
nextWord: [
  { s: 'Mặt trời mọc ở hướng ___', o: [['Đông', 88], ['Tây', 4], ['sớm', 6], ['Nam', 2]], e: 'Cụm “mọc ở hướng Đông” xuất hiện cực nhiều trong dữ liệu, nên xác suất rất cao.' },
  { s: 'Ăn quả nhớ kẻ ___', o: [['trồng cây', 93], ['hái quả', 3], ['bán quả', 2], ['ăn cùng', 2]], e: 'Tục ngữ quen thuộc: mô hình đã “thấy” cụm này rất nhiều lần.' },
  { s: 'Định luật I Newton còn gọi là định luật ___', o: [['quán tính', 79], ['hấp dẫn', 12], ['bảo toàn', 6], ['Ôm', 3]], e: 'Mô hình chọn đúng vì cụm này phổ biến trong sách vở. Nhưng em vẫn phải kiểm chứng với SGK.' },
  { s: 'Thủ đô của vương quốc Lunaria là ___', o: [['Lunapolis', 41], ['Luna City', 27], ['không tồn tại', 8], ['Hà Nội', 24]], e: 'Lunaria là nước tưởng tượng! Mô hình vẫn chọn một từ “nghe hợp lí”: đó là thông tin sai lệch do AI bịa.' },
  { s: 'Một học sinh giỏi môn Tin học thường là ___', o: [['bạn nam', 46], ['bạn nữ', 14], ['bất kỳ ai chăm chỉ', 40]], e: 'Dữ liệu chứa định kiến thì mô hình lặp lại định kiến: rủi ro thiên lệch (CĐ2).' }
],
nbTrain: [
  { t: 'Nhờ AI giải thích khái niệm em chưa hiểu', y: 0 },
  { t: 'Nhờ AI gợi ý dàn ý rồi tự viết bài và khai báo', y: 0 },
  { t: 'Nhờ AI đặt câu hỏi ôn tập để tự kiểm tra', y: 0 },
  { t: 'Nhờ AI góp ý bài em tự viết rồi tự sửa', y: 0 },
  { t: 'Nhờ AI gợi ý ý tưởng thuyết trình và ghi rõ trong khai báo', y: 0 },
  { t: 'Nhờ AI giải thích lại lỗi sai trong bài em làm', y: 0 },
  { t: 'Dùng AI làm bài trong giờ kiểm tra', y: 1 },
  { t: 'Nộp bài văn AI viết như bài của mình', y: 1 },
  { t: 'Nhờ AI làm hộ bài tập rồi chép nộp', y: 1 },
  { t: 'Dùng AI ghép mặt bạn vào ảnh chế', y: 1 },
  { t: 'Nhập ảnh và họ tên bạn vào ứng dụng AI lạ', y: 1 },
  { t: 'Chép nguyên câu trả lời AI vào bài kiểm tra', y: 1 }
],
nbTest: [
  { t: 'Nhờ AI giải thích lại định luật Newton', y: 0 },
  { t: 'Nhờ AI góp ý dàn ý em tự viết', y: 0 },
  { t: 'Nhờ AI đặt câu hỏi ôn tập chương Hoá', y: 0 },
  { t: 'Nộp bài thuyết trình AI làm hộ như của mình', y: 1 },
  { t: 'Dùng AI trong giờ kiểm tra Toán', y: 1 },
  { t: 'Ghép mặt thầy giáo vào video chế', y: 1 }
],
maze: {
  map: [
    'S...#....',
    '##.##.##.',
    '$...1.#..',
    '.##.##$..',
    '#######2#',
    '...###..#',
    '.#..3.#..',
    '.#.##.#$.',
    'G#.$#....'
  ],
  gates: [
    { q: 'Cửa 1 · Kiểm soát: Chatbot của trường trả lời sai nội quy hàng loạt. Ai có quyền tạm dừng?', o: ['Chatbot tự quyết định', 'Người vận hành (thầy cô phụ trách)'], a: 1, e: 'Con người giữ quyền kiểm soát, dừng hệ thống khi có sự cố.' },
    { q: 'Cửa 2 · Trung thực: Em nhờ AI gợi ý dàn ý bài văn rồi tự viết. Cần làm gì khi nộp?', o: ['Khai báo phần AI hỗ trợ', 'Không cần nói gì'], a: 0, e: 'Mức “được phép có khai báo”.' },
    { q: 'Cửa 3 · Dữ liệu: Bộ ảnh có 50 chai, 8 lon. Làm gì trước khi huấn luyện?', o: ['Huấn luyện luôn', 'Bổ sung ảnh lon cho cân bằng, đa dạng'], a: 1, e: 'Rác vào thì rác ra.' }
  ],
  traps: [
    'Bẫy “Nộp bài AI viết như bài của mình”! Thiếu trung thực. Em bị đưa về điểm xuất phát.',
    'Bẫy “Ghép mặt bạn vào video chế cho vui”! Nội dung giả mạo, xâm phạm quyền của người khác. Em bị đưa về điểm xuất phát.',
    'Bẫy “Tin ngay câu trả lời AI, không kiểm chứng”! AI có thể sai rất tự tin. Em bị đưa về điểm xuất phát.'
  ]
},


/* ---------- Thẻ “Gặp sự cố” ở trang Hỗ trợ ---------- */
helpCards: [
  { ic: 'video', h: 'Bị ghép mặt, giả giọng (deepfake)', p: ['Không trả lời, không trả tiền nếu bị đe doạ.', 'Lưu đường link, ảnh chụp màn hình, tên tài khoản đăng.', 'Báo cha mẹ, GVCN; báo cáo nội dung trên nền tảng; trình báo công an.'] },
  { ic: 'user', h: 'Lỡ nhập thông tin cá nhân vào ứng dụng AI lạ', p: ['Ngừng dùng, xoá lịch sử trò chuyện nếu có thể, gỡ ứng dụng.', 'Đổi mật khẩu các tài khoản đã nhập; bật xác thực hai lớp.', 'Báo cha mẹ để theo dõi tin nhắn, cuộc gọi lạ sau đó.'] },
  { ic: 'phone', h: 'Cuộc gọi giả giọng người thân', p: ['Cúp máy, gọi lại số quen của người đó hoặc hỏi người nhà.', 'Không chuyển tiền, không đọc OTP.', 'Phản ánh số điện thoại lừa đảo tới 156 hoặc 5656.'] },
  { ic: 'user-x', h: 'Tài khoản AI hoặc mạng xã hội bị chiếm', p: ['Khôi phục qua trang hỗ trợ chính thức, đổi mật khẩu email liên kết.', 'Đăng xuất thiết bị lạ, bật xác thực hai lớp.', 'Báo bạn bè: không tin tin nhắn từ tài khoản đó.'] }
],

/* ---------- CẨM NANG (sách lật) ---------- */
handbookTitle: 'Cẩm nang AI Khối 10',
handbook: [
  { cover: true, h: 'CẨM NANG AI KHỐI 10', s: 'Dành cho học sinh lớp 10', p: 'Nhận biết và sử dụng AI có trách nhiệm' },
  { h: '12 tiết – 7 chuyên đề', ic: 'list', ol: ['CĐ1. Con người trong hệ thống AI (2 tiết)', 'CĐ2. Rủi ro của AI đối với con người và xã hội (1 tiết)', 'CĐ3. Pháp luật với AI (1 tiết)', 'CĐ4. Sử dụng AI an toàn, trung thực và có trách nhiệm (2 tiết)', 'CĐ5. Ứng dụng AI trong học tập (3 tiết)', 'CĐ6. Công nghệ AI và dữ liệu huấn luyện (1 tiết)', 'CĐ7. Ý tưởng và hệ thống AI – dự án nhỏ (2 tiết)'] },
  { h: 'AI hay phần mềm thông thường?', ic: 'cpu', list: ['Phần mềm thông thường: chạy theo quy tắc lập trình sẵn, cùng đầu vào cho cùng kết quả.', 'Hệ thống AI: học từ dữ liệu để dự đoán, phân loại, gợi ý, tạo nội dung; có thể sai.', 'Hỏi: Nó có học từ dữ liệu không? Nó có tự dự đoán, gợi ý không?'] },
  { h: 'Ba vai trò của con người', ic: 'users', list: ['Người sử dụng: dùng kết quả AI, kiểm chứng, dùng đúng mục đích.', 'Người vận hành: theo dõi hằng ngày, xử lí khi AI sai, có quyền tạm dừng.', 'Người tùy chỉnh: điều chỉnh dữ liệu, cài đặt, quy tắc.'], tip: 'Con người giữ quyền kiểm soát vì an toàn, công bằng và quyền lợi của con người.' },
  { h: 'Năm nhóm rủi ro', ic: 'alert', list: ['Thông tin sai lệch.', 'Thiên lệch.', 'Xâm phạm dữ liệu cá nhân.', 'Phụ thuộc vào AI.', 'Nội dung giả mạo.'], tip: 'Ưu tiên rủi ro có khả năng xảy ra cao và tác động lớn.' },
  { h: 'Quyền của em với dữ liệu cá nhân', ic: 'user', list: ['Được biết dữ liệu dùng để làm gì.', 'Đồng ý, không đồng ý, rút lại đồng ý.', 'Xem, yêu cầu chỉnh sửa.', 'Yêu cầu xoá.', 'Khiếu nại, tố cáo, khởi kiện.'], tip: 'Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15, hiệu lực 01/01/2026.' },
  { h: 'Ba mức sử dụng AI', ic: 'flag', list: ['Được phép: hỏi giải thích, tự ôn tập, luyện hội thoại.', 'Được phép có khai báo: gợi ý dàn ý, kiểm tra chính tả, tóm tắt tài liệu, ảnh minh hoạ trong sản phẩm nộp.', 'Không được phép: dùng trong giờ kiểm tra khi không cho phép, nộp nguyên văn bài AI viết, nhập dữ liệu cá nhân, tạo nội dung gây hại.'], tip: 'Mức cụ thể của từng bài do thầy cô quy định.' },
  { h: 'Khai báo sử dụng AI – 5 mục', ic: 'file', ol: ['Công cụ đã dùng.', 'Mục đích sử dụng.', 'Phần nội dung có hỗ trợ của AI.', 'Cách đã kiểm chứng, chỉnh sửa.', 'Đóng góp của cá nhân.'], note: 'Khai báo bắt buộc kèm mọi sản phẩm học tập.' },
  { h: 'Câu lệnh 5 thành phần', ic: 'message', list: ['Vai trò: AI đóng vai ai?', 'Nhiệm vụ: cần làm gì?', 'Bối cảnh: em là ai, đang vướng ở đâu?', 'Định dạng: trình bày thế nào?', 'Giới hạn: điều AI không được làm?'], tip: 'Câu lệnh tốt không chứa họ tên, ảnh, số điện thoại hay điểm số của ai.' },
  { h: 'Quy trình 4 bước', ic: 'sparkle', formula: true, note: 'Bỏ qua bước kiểm chứng là để AI quyết định thay em.' },
  { h: 'Năm công nghệ AI', ic: 'cpu', list: ['Thị giác máy tính.', 'Xử lí ngôn ngữ tự nhiên.', 'Nhận dạng giọng nói.', 'Hệ khuyến nghị.', 'AI tạo sinh.'] },
  { h: 'Năm tiêu chí chất lượng dữ liệu', ic: 'check', list: ['Đủ số lượng.', 'Cân bằng giữa các nhãn.', 'Đa dạng.', 'Gán nhãn chính xác.', 'Hợp pháp, phù hợp mục đích.'], tip: '“Rác vào thì rác ra”: dữ liệu kém thì mô hình kém.' },
  { h: 'Khung ý tưởng 6 ô', ic: 'list', ol: ['Vấn đề', 'Người dùng', 'Lí do cần AI', 'Dữ liệu', 'Công nghệ và đầu ra', 'Vai trò con người và rủi ro'] },
  { h: 'Sơ đồ hệ thống AI', ic: 'refresh', list: ['Dữ liệu → Xử lí → Mô hình → Đầu ra → Người dùng → Phản hồi.', 'Phản hồi quay lại để cải thiện dữ liệu và mô hình.'] },
  { h: 'Bốn mạch năng lực', ic: 'flash', ladder: true },
  { h: '5 bước khi gặp sự cố AI', ic: 'lifebuoy', steps: true },
  { h: 'Kênh hỗ trợ', ic: 'phone', hotlines: true, note: 'Ở trường: giáo viên phụ trách tiết học, giáo viên chủ nhiệm, thầy cô Tổ Tin học.' }
],

/* ---------- KÊNH HỖ TRỢ ---------- */
hotlines: [
  { n: '113', h: 'Công an', p: 'Gọi khi khẩn cấp: bị đe doạ, tống tiền bằng ảnh, video giả.', tel: '113', c: '#e11d48' },
  { n: '111', h: 'Tổng đài quốc gia bảo vệ trẻ em', p: 'Miễn phí, 24/7. Tư vấn khi bị xâm hại, bắt nạt, đe doạ trên mạng.', tel: '111', c: '#f97316' },
  { n: '156', h: 'Phản ánh cuộc gọi, tin nhắn lừa đảo', p: 'Gọi 156, hoặc nhắn: LD [số điện thoại] [nội dung] gửi 156 hoặc 5656 (miễn phí).', tel: '156', c: '#2563eb' },
  { n: 'Web', h: 'Cảnh báo an toàn thông tin', p: 'Tra cứu, phản ánh trang web và hình thức lừa đảo trực tuyến tại canhbao.khonggianmang.vn.', url: 'https://canhbao.khonggianmang.vn', c: '#16a34a' }
],

/* ---------- THỰC HÀNH 1: SOI TIN NHẮN ---------- */
smsDone: 'Đây là tin nhắn lừa đảo hoặc tin giả.',
sms: [
  { app: 'Messenger', from: 'Anh Tuấn (anh họ)', av: 'AT', time: '22:41',
    seg: [
      ['🎤 '],
      ['Tin nhắn thoại 0:06', 'Tin nhắn thoại rất ngắn: giọng nói có thể được AI giả từ video cũ của người thân.'],
      [' “Em ơi anh đang kẹt ở sân bay, '],
      ['chuyển gấp 3 triệu', 'Thúc giục chuyển tiền gấp.'],
      [' vào '],
      ['tài khoản của bạn anh: 1903xxxx – LE THI M', 'Tài khoản đứng tên người khác.'],
      [' nha. '],
      ['Đừng gọi lại', 'Ngăn em xác minh bằng kênh khác.'],
      [' vì anh đang làm thủ tục.”']
    ] },
  { app: 'Tin nhắn', from: 'ChatGPT-VN', av: 'AI', time: '09:12',
    seg: [
      ['Chuc mung! Ban duoc tang '],
      ['12 thang ChatGPT Plus MIEN PHI', 'Quà quá hấp dẫn, không phải khuyến mãi chính thức.'],
      ['. Kich hoat '],
      ['trong 2 gio', 'Tạo áp lực thời gian.'],
      [' tai '],
      ['chatgpt-plus-free.vn.app', 'Tên miền giả; trang chính thức là chatgpt.com.'],
      [', '],
      ['dang nhap bang tai khoan Google cua ban', 'Trang giả sẽ lấy tài khoản Google của em.'],
      ['.']
    ] },
  { app: 'Quảng cáo Facebook', from: 'AI Giải Bài Tập Pro', av: '📱', time: 'Được tài trợ',
    seg: [
      ['Giải mọi bài tập '],
      ['100% đúng', 'Không có AI nào đúng 100%.'],
      [' bằng AI! '],
      ['Tải bản APK (không có trên CH Play)', 'Tệp cài đặt ngoài kho chính thức dễ chứa mã độc.'],
      ['. Sau khi cài, '],
      ['cấp quyền Trợ năng', 'Quyền Trợ năng cho phép ứng dụng điều khiển điện thoại, đọc màn hình.'],
      [' và '],
      ['quyền Đọc tin nhắn', 'Ứng dụng giải bài không cần đọc tin nhắn: nó có thể lấy mã OTP.'],
      [' để AI hoạt động.']
    ] },
  { app: 'Nhóm lớp 10A2', from: 'Hoàng Nam', av: 'HN', time: '20:05',
    seg: [
      ['THÔNG BÁO KHẨN: '],
      ['thầy hiệu trưởng vừa đăng video nói toàn trường nghỉ học 3 ngày', 'Thông báo quan trọng phải đến từ kênh chính thức của trường, GVCN.'],
      ['!! '],
      ['Mình lấy từ page Confession', 'Nguồn không chính thức.'],
      [', '],
      ['share gấp cho cả lớp nha', 'Thúc giục lan truyền trước khi kiểm chứng.'],
      [', '],
      ['video y như thật luôn', 'Video “y như thật” có thể được tạo bằng AI (deepfake).'],
      [' 😱']
    ] }
],

/* ---------- THỰC HÀNH 2: LINK THẬT – GIẢ (công cụ AI) ---------- */
urls: [
  { u: 'https://chatgpt.com', ok: true, e: 'Địa chỉ chính thức của ChatGPT.' },
  { u: 'https://chatgpt-plus-free.vn.app/kich-hoat', ok: false, e: 'Tên miền thật là vn.app; chữ “chatgpt” chỉ để đánh lừa.' },
  { u: 'https://gemini.google.com', ok: true, e: 'Gemini thuộc tên miền google.com.' },
  { u: 'https://gemini-google.ai-vn.top/login', ok: false, e: 'Tên miền thật là ai-vn.top, đuôi .top, không phải google.com.' },
  { u: 'https://teachablemachine.withgoogle.com', ok: true, e: 'Công cụ huấn luyện mô hình AI của Google, dùng cho dự án học sinh.' },
  { u: 'http://bit.ly/ai-giai-bai-tap-apk', ok: false, e: 'Link rút gọn che địa chỉ thật, dẫn tới tệp .apk.' },
  { u: 'https://copilot.microsoft.com', ok: true, e: 'Copilot thuộc tên miền microsoft.com.' },
  { u: 'https://claude-ai-vietnam.click/tai-app', ok: false, e: 'Trang chính thức là claude.ai; đây là tên miền .click lạ.' }
],

/* ---------- THỰC HÀNH 3: PROMPT LAB ---------- */
promptLab: {
  topic: 'Em cần ôn bài “Định luật I Newton” (Vật lí 10) và muốn AI giúp em hiểu bài.',
  weak: 'Nói về định luật Newton',
  parts: [
    { k: 'Vai trò', o: [
      { t: '', label: '(không ghi vai trò)', r: 'mid', e: 'Không có vai trò, AI trả lời chung chung.' },
      { t: 'Bạn là gia sư Vật lí kiên nhẫn.', label: 'Gia sư Vật lí kiên nhẫn', r: 'good', e: 'Vai trò rõ giúp AI chọn giọng văn, mức độ phù hợp.' },
      { t: 'Bạn là AI biết mọi thứ và luôn đúng.', label: 'AI biết mọi thứ, luôn đúng', r: 'bad', e: 'Không có AI nào luôn đúng. Câu này không giúp được gì.' }
    ] },
    { k: 'Nhiệm vụ', o: [
      { t: 'Làm hết bài tập định luật Newton cho mình.', label: 'Làm hết bài tập cho mình', r: 'bad', e: 'Nhờ AI làm thay: em không học được gì và vi phạm trung thực học tập.' },
      { t: 'Hãy giải thích định luật I Newton, sau đó hỏi lại mình 3 câu để kiểm tra.', label: 'Giải thích rồi hỏi lại mình 3 câu', r: 'good', e: 'AI giảng và kiểm tra em: cách học cùng AI hiệu quả.' },
      { t: 'Nói về Newton.', label: 'Nói về Newton', r: 'mid', e: 'Quá mơ hồ, AI không biết em cần gì.' }
    ] },
    { k: 'Bối cảnh', o: [
      { t: 'Mình học lớp 10, đã thuộc định luật nhưng chưa hiểu “quán tính”.', label: 'Lớp 10, chưa hiểu quán tính', r: 'good', e: 'Bối cảnh giúp AI giải thích đúng chỗ em đang vướng.' },
      { t: 'Mình tên Nguyễn Văn A, lớp 10A3 trường THPT X, điểm Lí học kì 1 là 5,5.', label: 'Họ tên, lớp, trường, điểm số', r: 'bad', e: 'Thông tin cá nhân và kết quả học tập không được nhập vào công cụ AI.' },
      { t: '', label: '(không ghi bối cảnh)', r: 'mid', e: 'Thiếu bối cảnh, AI có thể giải thích quá dễ hoặc quá khó.' }
    ] },
    { k: 'Định dạng', o: [
      { t: 'Viết thật dài.', label: 'Viết thật dài', r: 'mid', e: 'Dài không có nghĩa là dễ hiểu.' },
      { t: 'Trình bày gạch đầu dòng, dưới 200 chữ, có 1 ví dụ trên xe buýt.', label: 'Gạch đầu dòng, < 200 chữ, 1 ví dụ đời sống', r: 'good', e: 'Định dạng cụ thể giúp câu trả lời gọn, dễ đọc.' },
      { t: '', label: '(không yêu cầu)', r: 'mid', e: 'AI tự chọn cách trình bày, có thể không hợp với em.' }
    ] },
    { k: 'Giới hạn', o: [
      { t: 'Không giải hộ bài tập; chỉ dùng kiến thức trong chương trình lớp 10; nếu không chắc thì nói rõ là không chắc.', label: 'Không giải hộ, đúng chương trình lớp 10, nói rõ khi không chắc', r: 'good', e: 'Giới hạn giữ AI ở vai trò trợ lý và nhắc AI trung thực.' },
      { t: 'Trả lời thật nhanh, không cần chính xác.', label: 'Trả lời nhanh, không cần chính xác', r: 'bad', e: 'Học sai còn tệ hơn chưa học.' },
      { t: '', label: '(không ghi giới hạn)', r: 'mid', e: 'Không có giới hạn, AI có thể giải luôn bài tập hoặc dùng kiến thức vượt chương trình.' }
    ] }
  ]
},

/* ---------- THỰC HÀNH 4: DỮ LIỆU NÀO ĐƯA CHO AI? ---------- */
dataItems: [
  { u: 'Đề bài toán trong sách giáo khoa', ok: true, e: 'Nội dung học tập công khai, an toàn để hỏi.' },
  { u: 'Họ tên, ngày sinh, số định danh cá nhân của em', ok: false, e: 'Thông tin định danh không cần cho việc học, dễ bị lạm dụng nếu lộ.' },
  { u: 'Ảnh chụp bạn cùng lớp (chưa xin phép) để AI “chấm điểm nhan sắc”', ok: false, e: 'Hình ảnh của bạn là thông tin giúp nhận diện bạn; cần bạn đồng ý, và trò này dễ gây tổn thương.' },
  { u: 'Dàn ý bài văn em tự viết, nhờ AI góp ý', ok: true, e: 'Bài của em, nhờ góp ý để tự sửa: cách dùng AI tốt.' },
  { u: 'Mật khẩu email để AI kiểm tra độ mạnh', ok: false, e: 'Không bao giờ nhập mật khẩu thật vào bất kỳ công cụ nào ngoài trang đăng nhập chính thức.' },
  { u: 'Câu hỏi chung: “Giải thích định luật Ohm bằng ví dụ dễ hiểu”', ok: true, e: 'Câu hỏi chung, không chứa thông tin cá nhân.' },
  { u: 'Đề kiểm tra chưa công bố thầy cô gửi riêng cho lớp trưởng', ok: false, e: 'Tài liệu chưa công bố không được đưa ra ngoài.' },
  { u: 'Bảng số liệu thời tiết công khai để AI giúp vẽ biểu đồ', ok: true, e: 'Dữ liệu mở, công khai: phù hợp cho dự án.' }
],

/* ---------- THỰC HÀNH 5: TÌNH HUỐNG ---------- */
scenarios: [
  { t: 'Bài luận nộp tối nay', s: 'Còn 2 tiếng là hết hạn nộp bài luận Ngữ văn. Một bạn gợi ý: “Cứ cho AI viết hết, sửa vài chữ là xong.”',
    o: [
      { t: 'Cho AI viết hết rồi nộp', r: 'bad', e: 'Nộp bài AI viết như bài của mình là thiếu trung thực, và em không học được gì.' },
      { t: 'Tự viết dàn ý, nhờ AI góp ý, tự hoàn thiện và ghi rõ phần AI hỗ trợ', r: 'good', e: 'Đúng. AI là người góp ý, bài viết là của em, có khai báo.' },
      { t: 'Cho AI viết, đổi vài từ để khác đi', r: 'bad', e: 'Đổi vài từ không làm bài trở thành của em.' }
    ] },
  { t: 'Chatbot trường trả lời sai', s: 'Em hỏi chatbot nội quy của trường, nó trả lời giờ vào lớp là 7 giờ 30, trong khi nội quy ghi 7 giờ.',
    o: [
      { t: 'Tin chatbot vì nó là của trường', r: 'bad', e: 'AI có thể sai; luôn đối chiếu với văn bản gốc.' },
      { t: 'Đối chiếu nội quy gốc và báo thầy cô phụ trách chatbot', r: 'good', e: 'Đúng: người vận hành cần biết để sửa dữ liệu.' },
      { t: 'Đăng lên mạng chê chatbot', r: 'bad', e: 'Không giải quyết vấn đề, hãy báo đúng người.' }
    ] },
  { t: 'Ảnh chế bạn cùng lớp', s: 'Một bạn dùng AI ghép mặt bạn khác vào ảnh hài hước, định đăng lên nhóm lớp.',
    o: [
      { t: 'Thả tim cho vui', r: 'bad', e: 'Cổ vũ nội dung giả mạo có thể làm tổn thương bạn.' },
      { t: 'Khuyên bạn không đăng; nếu đã đăng thì báo thầy cô', r: 'good', e: 'Đúng: tôn trọng hình ảnh của người khác.' },
      { t: 'Chia sẻ thêm cho bạn bè lớp khác', r: 'bad', e: 'Lan truyền nội dung giả mạo là sai.' }
    ] },
  { t: 'Ứng dụng đòi quyền', s: 'Ứng dụng “chấm điểm khuôn mặt bằng AI” đòi truy cập thư viện ảnh, danh bạ và vị trí.',
    o: [
      { t: 'Cấp hết quyền để có kết quả chính xác', r: 'bad', e: 'Ảnh, danh bạ, vị trí là dữ liệu cá nhân nhạy cảm, không cần thiết.' },
      { t: 'Không cài; đọc chính sách dữ liệu trước khi dùng ứng dụng AI', r: 'good', e: 'Em có quyền được biết dữ liệu bị dùng thế nào.' },
      { t: 'Cài thử rồi xoá sau', r: 'mid', e: 'Dữ liệu có thể đã bị gửi đi ngay khi cấp quyền.' }
    ] },
  { t: 'Mô hình đoán sai', s: 'Mô hình phân loại rác của nhóm cứ thấy lon là đoán “chai”. Bộ dữ liệu có 50 ảnh chai, 8 ảnh lon.',
    o: [
      { t: 'Đổi sang công cụ khác', r: 'bad', e: 'Lỗi ở dữ liệu, đổi công cụ không giải quyết.' },
      { t: 'Bổ sung ảnh lon cho cân bằng, đa dạng rồi huấn luyện lại', r: 'good', e: 'Đúng: sửa dữ liệu, so sánh kết quả hai vòng.' },
      { t: 'Bỏ nhãn lon đi', r: 'bad', e: 'Mô hình không còn làm đúng nhiệm vụ.' }
    ] }
],

/* ---------- THỰC HÀNH 6: SẮP XẾP ---------- */
order: {
  t: 'Nhóm em làm dự án “Chatbot hỏi đáp nội quy nhà trường”. Sắp xếp các bước theo đúng trình tự.',
  items: [
    'Xác định vấn đề: học sinh mới hay hỏi lại nội quy, giờ giấc',
    'Điền khung ý tưởng 6 ô, phân vai trong nhóm',
    'Chọn dữ liệu hợp pháp: văn bản nội quy công khai, được thầy cô cho phép',
    'Vẽ sơ đồ hệ thống và làm mẫu thử (trên giấy hoặc công cụ đơn giản)',
    'Trưng bày, nhận xét chéo, ghi lại điều chỉnh'
  ],
  why: 'Bắt đầu từ vấn đề thật, có khung ý tưởng và phân vai; dữ liệu phải hợp pháp; làm mẫu thử nhỏ; nhận góp ý để cải thiện. Đó là cách làm dự án AI có trách nhiệm.'
},

/* ---------- MINIGAME THẬT HAY GIẢ ---------- */
tf: [
  {"q": "Máy tính bỏ túi làm phép cộng là một hệ thống AI.", "a": false, "e": "Làm theo luật cố định, không học từ dữ liệu."},
  {"q": "Bộ lọc thư rác học từ hàng triệu email là một ứng dụng AI.", "a": true, "e": "Học dấu hiệu thư rác từ dữ liệu."},
  {"q": "Con người có ba vai trò trong hệ thống AI: sử dụng, vận hành, tùy chỉnh.", "a": true, "e": "Theo CĐ1."},
  {"q": "Khi chatbot của trường trả lời sai hàng loạt, chỉ chatbot mới có quyền dừng.", "a": false, "e": "Người vận hành giữ quyền tạm dừng."},
  {"q": "Con người giữ quyền kiểm soát AI để bảo đảm an toàn, công bằng và quyền lợi con người.", "a": true, "e": "Lí do cốt lõi của CĐ1."},
  {"q": "Năm nhóm rủi ro gồm: thông tin sai lệch, thiên lệch, xâm phạm dữ liệu cá nhân, phụ thuộc AI, nội dung giả mạo.", "a": true, "e": "Theo CĐ2."},
  {"q": "AI gợi ý ngành nghề khác nhau cho nam và nữ có cùng sở thích là rủi ro thiên lệch.", "a": true, "e": "Đối xử khác nhau không có lí do chính đáng."},
  {"q": "Rủi ro ít xảy ra thì không cần quan tâm dù tác động rất lớn.", "a": false, "e": "Phải xét cả khả năng và mức tác động."},
  {"q": "Dựa vào AI làm mọi bài tập đến mức không tự làm được là rủi ro phụ thuộc.", "a": true, "e": "Một trong năm nhóm rủi ro."},
  {"q": "Luật Trí tuệ nhân tạo có số hiệu 134/2025/QH15.", "a": true, "e": "Hiệu lực từ 01/3/2026."},
  {"q": "Em có quyền rút lại sự đồng ý cho xử lí dữ liệu cá nhân của mình.", "a": true, "e": "Theo Luật Bảo vệ dữ liệu cá nhân."},
  {"q": "Ứng dụng được tự ý dùng dữ liệu của em cho mục đích khác mà không cần báo.", "a": false, "e": "Em có quyền được biết."},
  {"q": "Ba mức sử dụng AI trong nhà trường: được phép, được phép có khai báo, không được phép.", "a": true, "e": "Theo quy tắc sử dụng AI của nhà trường."},
  {"q": "Dùng AI trong giờ kiểm tra khi thầy cô không cho phép là “được phép có khai báo”.", "a": false, "e": "Đó là “không được phép”."},
  {"q": "Khai báo sử dụng AI gồm 5 mục, trong đó có đóng góp của em.", "a": true, "e": "Công cụ, mục đích, phần AI hỗ trợ, cách kiểm chứng, đóng góp của em."},
  {"q": "Ảnh có bàn tay 6 ngón, chữ méo trên biển hiệu có thể là ảnh AI tạo.", "a": true, "e": "Dấu hiệu nhận biết, cần kiểm chứng thêm."},
  {"q": "Nội dung AI mô phỏng người thật phải được gắn nhãn dễ nhận biết.", "a": true, "e": "Nghĩa vụ minh bạch."},
  {"q": "Câu lệnh 5 thành phần gồm vai trò, nhiệm vụ, bối cảnh, định dạng, giới hạn.", "a": true, "e": "Theo CĐ5."},
  {"q": "Ghi họ tên, lớp, điểm số vào câu lệnh giúp AI trả lời tốt hơn nên rất nên làm.", "a": false, "e": "Không đưa dữ liệu cá nhân vào câu lệnh."},
  {"q": "Bước 3 của quy trình học cùng AI là kiểm chứng.", "a": true, "e": "Đặt câu lệnh – đọc phản biện – kiểm chứng – chỉnh sửa và khai báo."},
  {"q": "AI trả lời rất tự tin thì chắc chắn đúng.", "a": false, "e": "AI có thể sai một cách tự tin."},
  {"q": "Thị giác máy tính giúp camera nhận ra khuôn mặt học sinh.", "a": true, "e": "Một trong năm công nghệ AI."},
  {"q": "Hệ khuyến nghị là công nghệ đề xuất video giống video em vừa xem.", "a": true, "e": "Một trong năm công nghệ AI."},
  {"q": "Bộ dữ liệu 50 ảnh chai, 8 ảnh lon là dữ liệu cân bằng.", "a": false, "e": "Chênh lệch nhiều: mất cân bằng."},
  {"q": "“Rác vào thì rác ra”: dữ liệu kém thì mô hình kém.", "a": true, "e": "Chất lượng dữ liệu quyết định chất lượng mô hình."},
  {"q": "Khung ý tưởng dự án Khối 10 có 6 ô.", "a": true, "e": "Vấn đề, người dùng, lí do cần AI, dữ liệu, công nghệ và đầu ra, vai trò con người và rủi ro."},
  {"q": "Dự án nhỏ Khối 10 bắt buộc phải có sản phẩm chạy được.", "a": false, "e": "Không bắt buộc sản phẩm chạy được."},
  {"q": "Phản hồi của người dùng giúp hệ thống AI tốt dần lên.", "a": true, "e": "Thành phần thứ 6 của sơ đồ hệ thống."}
],

/* ---------- PHÁP LUẬT ---------- */
lawHead: { title: 'Pháp luật về AI, dữ liệu và an toàn thông tin', sub: 'Thẻ tóm tắt các văn bản mới và đề luyện tập (trắc nghiệm nhiều lựa chọn + đúng – sai) có chấm điểm.' },
lawCards: [
  { no: '134/2025/QH15', n: 'Luật Trí tuệ nhân tạo', eff: '01/3/2026', c: '#7c3aed', pts: ['Luật chuyên biệt đầu tiên của Việt Nam về nghiên cứu, phát triển, cung cấp và sử dụng AI; lấy con người làm trung tâm.', 'Quản lý hệ thống AI theo 3 mức rủi ro: cao, trung bình, thấp.', 'Nội dung AI tạo hoặc chỉnh sửa mô phỏng ngoại hình, giọng nói người thật hoặc tái hiện sự kiện thực tế phải gắn nhãn dễ nhận biết.'] },
  { no: '60/2024/QH15', n: 'Luật Dữ liệu', eff: '01/7/2025', c: '#0ea5e9', pts: ['Quy định về dữ liệu số; xây dựng, phát triển, bảo vệ, quản trị, xử lí, sử dụng dữ liệu.', 'Dữ liệu số là dữ liệu về sự vật, hiện tượng, sự kiện ở dạng âm thanh, hình ảnh, chữ số, chữ viết, ký hiệu…; ảnh, giọng nói, bài viết của em trên mạng đều là dữ liệu số.'] },
  { no: '91/2025/QH15', n: 'Luật Bảo vệ dữ liệu cá nhân', eff: '01/01/2026', c: '#16a34a', pts: ['Chủ thể dữ liệu có quyền: được biết; đồng ý, không đồng ý, rút lại đồng ý; xem, chỉnh sửa; yêu cầu xoá; khiếu nại, tố cáo, khởi kiện, yêu cầu bồi thường.', 'Nghiêm cấm mua bán dữ liệu cá nhân dưới mọi hình thức.', 'Mức phạt tiền tối đa với các vi phạm khác trong lĩnh vực bảo vệ dữ liệu cá nhân là 3 tỷ đồng.'] },
  { no: '116/2025/QH15', n: 'Luật An ninh mạng', eff: '01/7/2026', c: '#2563eb', pts: ['Thay thế Luật An ninh mạng 2018 và Luật An toàn thông tin mạng 2015.', 'Nghiêm cấm dùng AI, công nghệ mới để giả mạo video, hình ảnh, giọng nói của người khác trái pháp luật.'] },
  { no: '330/2026/NĐ-CP', n: 'Nghị định xử phạt VPHC về an ninh mạng và bảo vệ dữ liệu cá nhân', eff: '19/8/2026', c: '#f97316', pts: ['Làm ra, phát tán thông tin sai sự thật, chưa kiểm chứng ảnh hưởng quyền, lợi ích hợp pháp: phạt 10 – 20 triệu đồng (cá nhân); tổ chức gấp đôi.', 'Biện pháp khắc phục: buộc gỡ bỏ, cải chính thông tin sai sự thật.'] },
  { no: '2422/QĐ-BGDĐT', n: 'Khung nội dung giáo dục AI cho học sinh phổ thông', eff: '18/8/2026', c: '#db2777', pts: ['4 mạch: Tư duy lấy con người làm trung tâm; Đạo đức AI; Các kĩ thuật và ứng dụng AI; Thiết kế hệ thống AI.', 'Là căn cứ để nhà trường xây dựng chương trình giáo dục AI cho từng khối lớp.'] }
],
lawMCQ: [
  { q: 'Luật Trí tuệ nhân tạo của Việt Nam là luật số mấy?', o: ['116/2025/QH15', '134/2025/QH15', '91/2025/QH15', '148/2025/QH15'], a: 1 },
  { q: 'Luật Trí tuệ nhân tạo có hiệu lực thi hành từ ngày nào?', o: ['01/01/2026', '01/3/2026', '01/7/2026', '01/9/2026'], a: 1 },
  { q: 'Theo Luật Trí tuệ nhân tạo, nội dung nào phải được gắn nhãn dễ nhận biết?', o: ['Mọi văn bản soạn trên máy tính', 'Nội dung AI tạo hoặc chỉnh sửa mô phỏng ngoại hình, giọng nói người thật hoặc tái hiện sự kiện thực tế', 'Ảnh chụp phong cảnh bằng điện thoại', 'Tin nhắn riêng giữa hai người'], a: 1 },
  { q: 'Luật An ninh mạng 2025 nghiêm cấm hành vi nào sau đây?', o: ['Dùng AI để học ngoại ngữ', 'Dùng AI giả mạo video, hình ảnh, giọng nói của người khác trái pháp luật', 'Dùng AI để dịch tài liệu', 'Dùng AI để vẽ tranh phong cảnh'], a: 1 },
  { q: 'Theo Luật Bảo vệ dữ liệu cá nhân 2025, hành vi nào bị nghiêm cấm?', o: ['Yêu cầu xoá dữ liệu của mình', 'Rút lại sự đồng ý xử lý dữ liệu', 'Mua bán dữ liệu cá nhân', 'Xem dữ liệu cá nhân của mình'], a: 2 },
  { q: 'Theo Nghị định 330/2026/NĐ-CP, cá nhân làm ra, phát tán thông tin sai sự thật, chưa được kiểm chứng làm ảnh hưởng quyền, lợi ích hợp pháp của người khác có thể bị phạt:', o: ['1 – 2 triệu đồng', '5 – 10 triệu đồng', '10 – 20 triệu đồng', '50 – 70 triệu đồng'], a: 2 },
  { q: 'Khung nội dung giáo dục AI cho học sinh phổ thông được ban hành kèm theo văn bản nào?', o: ['Quyết định 2422/QĐ-BGDĐT', 'Nghị định 330/2026/NĐ-CP', 'Luật số 134/2025/QH15', 'Thông tư 02/2025/TT-BGDĐT'], a: 0 },
  { q: 'Mạch nào KHÔNG thuộc Khung nội dung giáo dục AI cho học sinh phổ thông?', o: ['Tư duy lấy con người làm trung tâm', 'Đạo đức AI', 'Thiết kế hệ thống AI', 'Kinh doanh sản phẩm AI'], a: 3 },
  { q: 'Luật Dữ liệu số 60/2024/QH15 có hiệu lực từ ngày nào?', o: ['01/01/2025', '01/7/2025', '01/01/2026', '01/3/2026'], a: 1 },
  { q: 'Quyền nào KHÔNG thuộc quyền của chủ thể dữ liệu cá nhân theo Luật Bảo vệ dữ liệu cá nhân 2025?', o: ['Được biết về hoạt động xử lí dữ liệu của mình', 'Rút lại sự đồng ý', 'Yêu cầu xoá dữ liệu của mình', 'Xem dữ liệu cá nhân của người khác'], a: 3 },
  { q: 'Câu lệnh 5 thành phần gồm:', o: ['Vai trò – nhiệm vụ – bối cảnh – định dạng – giới hạn', 'Họ tên – lớp – trường – điểm số – ảnh', 'Câu hỏi – đáp án – điểm – thời gian – nhận xét', 'Tiêu đề – mở bài – thân bài – kết bài – tài liệu'], a: 0 },
  { q: 'Khi AI đưa ra một trích dẫn nghiên cứu, em nên làm gì?', o: ['Dùng ngay', 'Mở nguồn gốc để kiểm tra; không tìm thấy thì không dùng', 'Đổi tên tác giả cho chắc', 'Hỏi lại AI một lần là đủ'], a: 1 },
  { q: 'Đầu số tiếp nhận phản ánh cuộc gọi, tin nhắn có dấu hiệu lừa đảo là:', o: ['111', '115', '156 hoặc 5656', '1900'], a: 2 }
],
lawTF: [
  { s: 'Bạn Minh dùng ứng dụng AI ghép mặt một bạn cùng lớp vào clip hài rồi đăng lên mạng xã hội.',
    i: [
      ['Hình ảnh khuôn mặt của bạn là thông tin giúp nhận diện bạn đó, cần được bạn đồng ý.', true],
      ['Vì chỉ để vui nên Minh không phải chịu trách nhiệm gì.', false],
      ['Dùng AI giả mạo hình ảnh người khác trái pháp luật là hành vi bị Luật An ninh mạng 2025 nghiêm cấm.', true],
      ['Người xem chia sẻ lại clip cũng có thể góp phần gây tổn hại cho bạn trong clip.', true]
    ] },
  { s: 'Bạn Lan dùng AI hỗ trợ làm bài thuyết trình môn Lịch sử.',
    i: [
      ['Lan nên kiểm tra lại các mốc thời gian, trích dẫn AI đưa ra.', true],
      ['Lan có thể nộp nguyên văn bài AI viết mà không cần ghi chú gì.', false],
      ['Lan không nên nhập họ tên, số định danh của mình vào chatbot.', true],
      ['Ảnh AI mô phỏng một sự kiện lịch sử như ảnh chụp thật nên được ghi rõ là ảnh tạo bằng AI.', true]
    ] }
],

/* ---------- KHUNG CHƯƠNG TRÌNH (chế độ báo cáo viên) ---------- */
agenda: [
  { m: 180, t: 'Buổi 1 – Trực tuyến (tiết 1–4): Con người, rủi ro, pháp luật với AI', who: 'Giáo viên, học sinh', go: 'baihoc-1',
    sub: [
      { m: 90, t: 'Tiết 1–2. CĐ1. Con người trong hệ thống AI – sản phẩm: bảng vai trò của con người trong một hệ thống AI của nhà trường', go: 'baihoc-1' },
      { m: 45, t: 'Tiết 3. CĐ2. Rủi ro của AI – sản phẩm: phiếu phân tích rủi ro một sản phẩm AI (nghỉ 10 phút trước tiết 3)', go: 'baihoc-2' },
      { m: 45, t: 'Tiết 4. CĐ3. Pháp luật với AI – sản phẩm: phiếu đối chiếu tình huống với quy định', go: 'baihoc-3' }
    ] },
  { m: 180, t: 'Buổi 2 – Trực tuyến (tiết 5–8): Dùng AI có trách nhiệm, ứng dụng AI trong học tập', who: 'Giáo viên, học sinh', go: 'baihoc-4',
    sub: [
      { m: 90, t: 'Tiết 5–6. CĐ4. Sử dụng AI an toàn, trung thực, có trách nhiệm – sản phẩm: khai báo sử dụng AI cho một bài tập; kết quả nhận biết nội dung AI tạo sinh', go: 'baihoc-4' },
      { m: 90, t: 'Tiết 7–8. CĐ5 (phần 1). Câu lệnh 5 thành phần, quy trình 4 bước – sản phẩm: bản so sánh câu lệnh trước và sau cải tiến', go: 'baihoc-5' }
    ] },
  { m: 180, t: 'Buổi 3 – Trực tiếp tại phòng máy (tiết 9–12): Thực hành, dữ liệu huấn luyện, dự án nhỏ', who: 'Giáo viên, học sinh (2 bạn/máy, nhóm 5–6 bạn)', go: 'baihoc-6',
    sub: [
      { m: 45, t: 'Tiết 9. CĐ5 (phần 2). Thực hành quy trình 4 bước trên nhiệm vụ thật – sản phẩm học tập kèm khai báo AI', go: 'baihoc-6' },
      { m: 45, t: 'Tiết 10. CĐ6. Công nghệ AI và dữ liệu huấn luyện – nhật kí huấn luyện mô hình hai vòng', go: 'baihoc-7' },
      { m: 90, t: 'Tiết 11–12. CĐ7. Ý tưởng và hệ thống AI – khung ý tưởng, sơ đồ hệ thống, phiếu nhận xét chéo', go: 'baihoc-8' }
    ] }
],

/* ---------- GIẤY CHỨNG NHẬN ---------- */
certificate: {
  org: 'GIÁO DỤC TRÍ TUỆ NHÂN TẠO · KHỐI 10',
  title: 'GIẤY XÁC NHẬN',
  sub: 'Hoàn thành nội dung tự học tương tác – Giáo dục AI Khối 10',
  topic: 'Nhận biết và sử dụng AI có trách nhiệm',
  footnote: '',
  signTitle: 'GIÁO VIÊN PHỤ TRÁCH',
  signName: '',
  minLessons: 6,
  minPrac: 8,
  pledges: [
    'Em dùng AI đúng mức thầy cô cho phép và khai báo đủ 5 mục kèm sản phẩm học tập.',
    'Em không nhập dữ liệu cá nhân của mình, của bạn, của thầy cô vào công cụ AI.',
    'Em đọc phản biện và kiểm chứng kết quả AI trước khi dùng.',
    'Em không tạo, không chia sẻ nội dung giả mạo hay gây hại cho người khác.',
    'Gặp sự cố, em báo ngay giáo viên phụ trách và giáo viên chủ nhiệm.'
  ]
}
};
