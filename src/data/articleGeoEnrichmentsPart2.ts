import type { ArticleGeoEnrichment } from './articleGeoEnrichmentsPart1';

export const articleGeoPart2: Record<string, ArticleGeoEnrichment> = {
  'review-cac-loai-soundcard-livestream-tot-nhat': {
    quickAnswer:
      'Chọn soundcard (Audio Interface) cho livestream phụ thuộc vào mục đích chính: nếu tập trung nói chuyện, dạy học và bán hàng sạch tiếng hãy chọn dòng chuyên thu âm ổn định (như Focusrite Scarlett, Yamaha AG03/AG06, Rodecaster); nếu cần nhiều hiệu ứng tương tác giải trí nhanh trên điện thoại hãy chọn các dòng mixer livestream nhỏ gọn có kết nối OTG ổn định.',
    comparisonTable: {
      caption: 'So sánh nhanh 3 nhóm Soundcard / Audio Interface phổ biến cho Livestream',
      headers: ['Nhóm thiết bị', 'Đại diện tiêu biểu', 'Điểm mạnh nổi bật', 'Phù hợp với nhu cầu'],
      rows: [
        ['Audio Interface phòng thu (USB-C)', 'Focusrite Scarlett Solo/2i2, Audient iD4', 'Tiền khuếch đại (Preamp) sạch, ít nhiễu nền, độ bền cao', 'Livestream kiến thức, thu voice, dạy học online trên PC/OBS'],
        ['Mixer livestream tích hợp (USB + OTG)', 'Yamaha AG03/AG06 MK2, Maonocaster', 'Có nút chỉnh âm lượng trực quan, Loopback dễ dùng, hỗ trợ cả PC & điện thoại', 'Bán hàng livestream, talkshow 1–2 người, cần điều chỉnh nhanh'],
        ['Console All-in-One chuyên nghiệp', 'Rodecaster Duo / Pro II', 'Xử lý EQ, Compressor, Noise Gate trực tiếp phần cứng cực hay', 'Studio doanh nghiệp, podcast nhiều mic, sản xuất chương trình bài bản'],
      ],
    },
    faqs: [
      {
        question: 'Dùng soundcard chuyên phòng thu kết nối với OBS có khó cài đặt không?',
        answer:
          'Khá đơn giản: bạn chỉ cần cài đúng driver chính hãng, chọn soundcard làm thiết bị Audio Input trong OBS và giữ nút Gain sao cho tín hiệu giọng nói nằm quanh mức -12dB đến -6dB. Nếu muốn giọng ấm và đều hơn, chỉ cần thêm 1 bước lọc nhẹ trong OBS.',
      },
      {
        question: 'Có nên mua các bộ combo soundcard giá siêu rẻ vài trăm nghìn kèm mic không?',
        answer:
          'Nếu bạn làm nghề lâu dài hoặc xây hình ảnh thương hiệu uy tín, nên tránh các bộ combo quá rẻ vì dễ bị tiếng xì nền, nhanh hỏng jack cắm và làm giọng bị vang giả thiếu tự nhiên. Đầu tư gọn 1 chiếc micro cài áo hoặc micro USB chính hãng thường cho chất lượng âm thanh sạch hơn nhiều.',
      },
    ],
    relatedCourseId: 'setup-livestream',
    relatedServiceId: 'sv-1',
  },

  'nghe-thuat-ke-chuyen-storytelling-trong-ban-hang': {
    quickAnswer:
      'Storytelling trong bán hàng hiệu quả nhất khi đi theo cấu trúc 3 phần chân thật: bối cảnh vấn đề đời thường mà khách hàng từng trải qua, bước ngoặt tìm kiếm giải pháp thực tế và kết quả thay đổi cụ thể sau khi trải nghiệm. Kể chuyện bằng chi tiết thật giúp người nghe đồng cảm tự nhiên thay vì cảm thấy đang bị thuyết phục mua hàng.',
    faqs: [
      {
        question: 'Không có khiếu văn chương thì làm sao kể chuyện cuốn hút khi livestream?',
        answer:
          'Bạn không cần dùng từ ngữ hoa mỹ. Chỉ cần kể lại thật rõ một chi tiết cụ thể (ví dụ: lý do bạn từ chối 3 mẫu vải cũ trước khi chọn mẫu vải hiện tại, hoặc phản hồi thật của một khách hàng vừa dùng sản phẩm). Chi tiết cụ thể luôn tạo niềm tin mạnh hơn lời khen chung chung.',
      },
      {
        question: 'Một câu chuyện trong phiên live bán hàng nên dài khoảng bao lâu?',
        answer:
          'Trên livestream, mỗi câu chuyện nên gói gọn trong 45 đến 90 giây để giữ nhịp độ gọn gàng, sau đó nối thẳng vào phần cho xem sản phẩm thực tế và mời khách đặt câu hỏi.',
      },
    ],
    relatedCourseId: 'ban-hang-livestream',
    relatedServiceId: 'sv-3',
  },

  'cach-toi-uu-bang-thong-mang-khi-livestream': {
    quickAnswer:
      'Để livestream ổn định không giật lag, yếu tố quan trọng nhất là tốc độ tải lên (Upload Speed) và độ ổn định đường truyền chứ không chỉ nhìn vào tốc độ Download. Hãy dùng dây mạng LAN Cat6 cắm trực tiếp vào máy tính, duy trì tốc độ Upload thực tế cao gấp tối thiểu 2–3 lần mức Bitrate phát (từ 20 Mbps Upload trở lên cho 1080p) và chuẩn bị sẵn 1 nguồn 4G/5G dự phòng.',
    comparisonTable: {
      caption: 'Mức tốc độ mạng Upload tối thiểu theo chất lượng phát Livestream',
      headers: ['Chất lượng phát', 'Video Bitrate đề xuất', 'Tốc độ Upload tối thiểu cần có', 'Khuyến nghị kết nối'],
      rows: [
        ['HD 720p · 30fps', '2.500 – 3.500 Kbps', 'Tối thiểu 10 Mbps ổn định', 'Wi-Fi 5GHz gần router hoặc dây LAN'],
        ['Full HD 1080p · 30fps', '4.500 – 6.000 Kbps', 'Tối thiểu 20 Mbps ổn định', 'Bắt buộc ưu tiên dây mạng LAN Cat6'],
        ['Full HD 1080p · 60fps / Phát đa kênh', '6.000 – 8.000 Kbps / luồng', 'Tối thiểu 50 Mbps + băng thông quốc tế tốt', 'Dây LAN riêng cho máy live + router băng tần kép'],
      ],
    },
    faqs: [
      {
        question: 'Gói mạng nhà tôi 150 Mbps nhưng livestream bằng Wi-Fi vẫn hay bị xoay vòng, tại sao?',
        answer:
          'Wi-Fi dễ bị nhiễu sóng khi ở chung cư nhiều thiết bị hoặc khi nhiều người cùng xem video, gây tụt gói tin (Packet Loss) dù tốc độ đo vẫn cao. Chỉ cần chuyển sang cắm dây LAN trực tiếp (hoặc dùng cáp chuyển Ethernet cho điện thoại), độ ổn định sẽ cải thiện rõ rệt.',
      },
      {
        question: 'Livestream bằng điện thoại có nên bật song song Wi-Fi và 5G không?',
        answer:
          'Không nên để điện thoại tự nhảy qua lại giữa Wi-Fi yếu và 4G/5G vì lúc chuyển mạng phiên live sẽ bị đứng hình hoặc ngắt kết nối. Hãy kiểm tra trước và chọn cố định một đường truyền ổn định nhất.',
      },
    ],
    relatedCourseId: 'setup-livestream',
    relatedServiceId: 'sv-1',
  },

  'bi-quyet-chay-quang-cao-livestream-hieu-qua': {
    quickAnswer:
      'Quảng cáo Livestream TikTok (Live Ads) chỉ phát huy hiệu quả khi phòng live tự nhiên đã có nội dung giữ chân và tỷ lệ chuyển đổi ổn định. Nên thử nghiệm ngân sách nhỏ ở giai đoạn 15–20 phút đầu để đo phản hồi người xem, ưu tiên mục tiêu phù hợp (Lượt xem phòng live cho kênh mới, Lượt mua hàng khi đã có lịch sử đơn) và chỉ tăng dần ngân sách khi chỉ số giữ chân và ROAS đạt ngưỡng an toàn.',
    faqs: [
      {
        question: 'Phòng live chưa có đơn tự nhiên có nên đổ tiền chạy quảng cáo ngay không?',
        answer:
          'Không nên. Quảng cáo chỉ đóng vai trò đưa đúng tệp người xem ghé qua cửa phòng live; nếu ánh sáng mờ, âm thanh khó nghe hoặc kịch bản chưa đủ thuyết phục, chạy quảng cáo sẽ chỉ làm tăng chi phí mà không mang lại đơn hàng bền vững.',
      },
      {
        question: 'Khi nào là thời điểm phù hợp để bật Live Ads bổ trợ?',
        answer:
          'Thời điểm tốt nhất là sau 10–15 phút đầu phiên live khi host đã vào guồng nói tự nhiên, âm thanh hình ảnh ổn định và sản phẩm chủ lực bắt đầu được giới thiệu trực quan.',
      },
    ],
    relatedCourseId: 'ban-hang-livestream',
    relatedServiceId: 'sv-3',
  },

  'nhung-dieu-cam-ky-khi-livestream-tren-tiktok': {
    quickAnswer:
      'Để tránh bị bóp tương tác hoặc hạn chế tài khoản trên TikTok Shop, cần tuyệt đối tránh 5 nhóm lỗi phổ biến: điều hướng người xem sang nền tảng khác (đọc số điện thoại, Zalo, mã QR), dùng ngôn từ khẳng định tuyệt đối hoặc so sánh y tế không có chứng cứ, để trống khung hình không có người dẫn quá lâu, phát lại video quay sẵn và dùng hình ảnh/nhạc có bản quyền thương mại chưa được phép.',
    faqs: [
      {
        question: 'Vô tình nhắc tên nền tảng khác hoặc đọc số điện thoại trên live có bị khóa ngay không?',
        answer:
          'Hệ thống AI của TikTok quét âm thanh theo thời gian thực nên có thể gửi cảnh báo hoặc giảm phân phối luồng live ngay lập tức, lặp lại nhiều lần sẽ bị trừ điểm vi phạm cửa hàng. Hãy luôn hướng dẫn khách trao đổi qua hộp thư và giỏ hàng ngay trong nền tảng.',
      },
      {
        question: 'Làm sao nói về công dụng sản phẩm mỹ phẩm/thực phẩm bảo vệ sức khỏe mà không vi phạm chính sách?',
        answer:
          'Tránh các từ khẳng định tuyệt đối như "trị dứt điểm 100%", "chữa khỏi hoàn toàn". Thay vào đó, hãy dùng từ ngữ trung thực đúng bản chất như "hỗ trợ cải thiện", "giúp làm dịu", "phù hợp với làn da..." và chia sẻ trải nghiệm sử dụng thực tế.',
      },
    ],
    relatedCourseId: 'ban-hang-livestream',
    relatedServiceId: 'sv-3',
  },

  'tu-duy-kinh-doanh-thuc-chien-tren-nen-tang-so': {
    quickAnswer:
      'Kinh doanh bền vững trên nền tảng số không nằm ở việc chạy theo thủ thuật ngắn hạn, mà là sự kết hợp giữa sản phẩm có giá trị thật, nội dung chia sẻ trung thực giúp giải quyết nỗi đau khách hàng và quy trình vận hành đồng bộ từ online đến điểm bán offline (O2O) để khách hàng tin tưởng quay lại lâu dài.',
    faqs: [
      {
        question: 'Chủ doanh nghiệp truyền thống chưa rành công nghệ nên bắt đầu chuyển đổi lên nền tảng số từ đâu?',
        answer:
          'Hãy bắt đầu từ bước đơn giản và ít rủi ro nhất: chuẩn hóa lại câu chuyện thương hiệu, tự quay 2–3 video ngắn mỗi tuần chia sẻ chính kinh nghiệm làm nghề thật của bạn, kết hợp xây dựng website cá nhân/doanh nghiệp rõ ràng để lưu giữ uy tín dài hạn.',
      },
      {
        question: 'Có cần thuê đội ngũ lớn ngay từ đầu để làm nội dung số không?',
        answer:
          'Không cần thiết. Khi bản thân chủ doanh nghiệp hiểu rõ quy trình từ góc quay, ánh sáng, cách nói chuyện trước ống kính cho đến kịch bản cơ bản, bạn có thể tự triển khai gọn nhẹ và về sau mới tuyển nhân sự hỗ trợ đúng vị trí mà không bị phụ thuộc.',
      },
    ],
    relatedCourseId: 'xay-dung-thuong-hieu-kinh-doanh',
    relatedServiceId: 'sv-3',
  },

  'chon-mua-camera-livestream-tu-a-toi-z': {
    quickAnswer:
      'Khi chọn mua camera livestream, 4 tiêu chí bắt buộc phải kiểm tra trước khi xuống tiền là: hỗ trợ Clean HDMI (xuất hình sạch không dính thông số màn hình), không bị quá nhiệt khi quay liên tục 2–4 tiếng, lấy nét khuôn mặt/sản phẩm (Autofocus) nhanh mượt và dùng được nguồn điện giả (Dummy Battery) hoặc cấp nguồn trực tiếp qua USB-C.',
    comparisonTable: {
      caption: 'Gợi ý phân khúc thiết bị ghi hình cho Livestream theo ngân sách thực tế',
      headers: ['Phân khúc ngân sách', 'Lựa chọn gợi ý', 'Ưu điểm chính', 'Lưu ý quan trọng'],
      rows: [
        ['Dưới 5 triệu đồng', 'Điện thoại sẵn có hoặc Webcam cao cấp (Obsbot / Logitech Brio)', 'Nhanh gọn, không cần mua thêm lens và Capture Card', 'Cần ánh sáng đèn tốt để hình trong, không bị nhiễu hạt'],
        ['15 – 25 triệu đồng', 'Sony ZV-E10 / ZV-E10 II + Lens Sigma 16mm hoặc 30mm f/1.4', 'Xóa phông đẹp, lấy nét sản phẩm (Product Showcase) cực nhạy', 'Nên dùng kèm pin giả Dummy Battery để chạy liên tục nhiều giờ'],
        ['Trên 35 triệu đồng', 'Sony A6700 / FX30 / A7 IV + Lens khẩu lớn', 'Màu da chuẩn điện ảnh, chạy bền bỉ cả ngày, hỗ trợ 4K sắc nét', 'Cần đầu tư tương xứng về ánh sáng studio và cấu hình PC OBS'],
      ],
    },
    faqs: [
      {
        question: 'Giữa máy ảnh ống kính rời và điện thoại đời mới, khi nào nên nâng cấp lên máy ảnh?',
        answer:
          'Khi bạn đã có lịch livestream ổn định (từ 3 buổi/tuần trở lên), bán các dòng hàng cần thấy rõ chi tiết màu sắc/chất liệu hoặc muốn xây dựng hình ảnh thương hiệu có độ xóa phông sắc nét vượt trội thì việc nâng cấp máy ảnh kết nối OBS sẽ rất xứng đáng.',
      },
      {
        question: 'Nên mua ống kính tiêu cự nào cho phòng livestream nhỏ dưới 12m²?',
        answer:
          'Với máy ảnh cảm biến APS-C (như Sony ZV-E10) trong phòng hẹp, ống kính góc rộng 16mm f/1.4 (hoặc 15mm/18-50mm) là lựa chọn tối ưu giúp đặt máy cách người ngồi chỉ khoảng 1–1.2m mà vẫn lấy đủ khung hình thoáng đẹp.',
      },
    ],
    relatedCourseId: 'setup-livestream',
    relatedServiceId: 'sv-1',
  },

  'tai-sao-can-setup-studio-bai-ban': {
    quickAnswer:
      'Setup phòng Studio Livestream bài bản ngay từ đầu giúp doanh nghiệp và cá nhân tiết kiệm đáng kể chi phí mua sai thiết bị rời rạc, đảm bảo hình ảnh sắc nét — âm thanh trong trẻo đồng nhất trong mọi phiên phát sóng, rút ngắn thời gian chuẩn bị trước giờ lên sóng xuống còn 5 phút và nâng tầm uy tín thương hiệu trong mắt khách hàng.',
    comparisonTable: {
      caption: 'So sánh giữa việc tự mua thiết bị rời rạc và Setup Studio có thiết kế bài bản',
      headers: ['Tiêu chí', 'Tự mua thiết bị theo cảm tính', 'Setup Studio có khảo sát & thiết kế bài bản'],
      rows: [
        ['Chi phí thực tế sau 6 tháng', 'Dễ phát sinh mua lại 2–3 lần vì đèn yếu, mic vang hoặc lens quá hẹp', 'Tính đúng công suất theo diện tích phòng, đầu tư 1 lần dùng ổn định lâu dài'],
        ['Thời gian chuẩn bị trước giờ live', '30–45 phút chỉnh lại đèn, góc máy, test lỗi âm thanh mỗi buổi', 'Cố định sơ đồ dây & Preset OBS, bật công tắc lên sóng trong 5 phút'],
        ['Hình ảnh thương hiệu', 'Màu sắc lúc sáng lúc tối, dễ bị khách đánh giá thiếu chuyên nghiệp', 'Ánh sáng chuẩn màu, góc quay sạch đẹp, tạo niềm tin ngay từ 3 giây đầu'],
        ['Khả năng mở rộng nhân sự', 'Phụ thuộc người biết chỉnh, đổi nhân sự là rối thiết bị', 'Có quy trình vận hành chuẩn (SOP), ai trong đội ngũ cũng dễ tiếp quản'],
      ],
    },
    faqs: [
      {
        question: 'Chi phí setup một phòng studio livestream bài bản khoảng bao nhiêu?',
        answer:
          'Chi phí rất linh hoạt theo mục tiêu thực tế: góc quay/livestream cá nhân gọn gàng tại nhà thường tối ưu từ 10–25 triệu đồng (tận dụng điện thoại hoặc máy tính sẵn có); phòng studio doanh nghiệp dùng máy ảnh Sony, hệ thống đèn 3 điểm, âm thanh chuẩn và OBS Multi-cam thường dao động từ 35–80+ triệu đồng.',
      },
      {
        question: 'Hiến Training có hỗ trợ khảo sát phòng trực tiếp tại TP.HCM và tư vấn từ xa cho tỉnh khác không?',
        answer:
          'Có. Tại TP.HCM, Xuân Hiến trực tiếp khảo sát đo đạc diện tích, hướng sáng và âm học tại chỗ; với khách hàng ở tỉnh thành khác hoặc nước ngoài, quy trình khảo sát qua video call và bàn giao sơ đồ bố trí chi tiết giúp bạn tự lắp đặt chuẩn xác dễ dàng.',
      },
    ],
    relatedCourseId: 'build-studio-chuyen-nghiep-tai-nha',
    relatedServiceId: 'sv-1',
    resourceTip: 'Đặt lịch khảo sát & tư vấn cấu hình studio phù hợp ngân sách trực tiếp với Xuân Hiến.',
  },

  'kich-ban-khai-truong-phien-live-dau-tien': {
    quickAnswer:
      'Để phiên livestream khai trương đầu tiên diễn ra suôn sẻ và không bị bỡ ngỡ, hãy tập trung vào 3 khâu chuẩn bị: chạy thử kỹ thuật (âm thanh, ánh sáng, mạng) trước giờ lên sóng 24 giờ, chỉ chọn tối đa 3–5 sản phẩm chủ lực dễ tư vấn nhất và viết sẵn dàn ý 4 phần (chào hỏi cảm ơn — giới thiệu câu chuyện thương hiệu — demo sản phẩm kèm quà tặng mở hàng — tổng kết cảm ơn).',
    faqs: [
      {
        question: 'Phiên live khai trương đầu tiên nên chọn bao nhiêu sản phẩm là vừa sức?',
        answer:
          'Chỉ nên chuẩn bị từ 3 đến 5 sản phẩm cốt lõi mà bạn am hiểu nhất. Đưa quá nhiều mã hàng trong buổi đầu rất dễ làm bạn bị rối kịch bản, quên giá và hụt năng lượng giữa chừng.',
      },
      {
        question: 'Nên thông báo trước bao lâu để có người thân và khách hàng cũ vào ủng hộ buổi khai trương?',
        answer:
          'Hãy đăng video thông báo và gửi lời mời chân thành trước 24–48 giờ, sau đó nhắc lịch lại trước giờ lên sóng 2 tiếng để tạo lượng tương tác ấm áp ngay trong 10 phút mở đầu.',
      },
    ],
    relatedCourseId: 'ban-hang-livestream',
    relatedServiceId: 'sv-3',
    resourceTip: 'Tải ngay Checklist chuẩn bị phiên livestream bán hàng đầu tiên miễn phí tại Kho Tài liệu.',
  },

  'cac-nguyen-tac-phoi-mau-anh-sang': {
    quickAnswer:
      'Phối màu ánh sáng (Color Grading) trong studio livestream giúp khung hình có chiều sâu điện ảnh mà vẫn giữ màu da và sản phẩm trung thực: giữ ánh sáng chính chiếu vào chủ thể ở màu trắng chuẩn (5600K, CRI ≥ 95), và chỉ dùng đèn màu RGB hoặc ánh sáng tương phản bổ sung (như cam ấm kết hợp xanh teal dịu) cho phông nền phía sau ở cường độ thấp 15–30%.',
    comparisonTable: {
      caption: '3 công thức phối màu ánh sáng nền an toàn, thẩm mỹ cho Studio Livestream',
      headers: ['Cặp màu phối', 'Cảm giác mang lại', 'Ngành nghề / Nội dung phù hợp'],
      rows: [
        ['Trắng chuẩn (5600K) + Đèn hắt tường Vàng ấm (3200K)', 'Ấm áp, gần gũi, sang trọng và đáng tin cậy', 'Đào tạo, tư vấn, chia sẻ kiến thức, nội thất, ẩm thực'],
        ['Trắng chuẩn (5600K) + Nền Xanh dương / Teal dịu', 'Hiện đại, sắc nét, đậm chất công nghệ', 'Công nghệ, thiết bị điện tử, setup studio, tài chính'],
        ['Trắng chuẩn (5600K) + Điểm nhấn màu thương hiệu (20%)', 'Đồng bộ nhận diện mà không làm lệch màu sản phẩm', 'Thương hiệu thời trang, mỹ phẩm, doanh nghiệp có màu nhận diện riêng'],
      ],
    },
    faqs: [
      {
        question: 'Có nên dùng đèn màu RGB chiếu trực tiếp lên mặt hoặc lên sản phẩm quần áo không?',
        answer:
          'Tuyệt đối không. Đèn màu chiếu thẳng vào mặt sẽ làm da bị ám tím/xanh rất mất tự nhiên và làm sai hoàn toàn màu sản phẩm. Chỉ dùng đèn màu tạo điểm nhấn ở lớp phông nền phía sau lưng.',
      },
      {
        question: 'Muốn tạo ánh sáng đẹp nhưng chỉ có 1 đèn chính và 1 đèn ngủ nhỏ trong phòng có được không?',
        answer:
          'Hoàn toàn được. Bạn dùng đèn chính 5600K chiếu sáng khuôn mặt, còn chiếc đèn bàn/đèn ngủ ánh sáng vàng ấm đặt phía sau kệ sách sẽ tự động tạo ra cặp tương phản Trắng – Vàng ấm rất có chiều sâu.',
      },
    ],
    relatedCourseId: 'setup-livestream',
    relatedServiceId: 'sv-1',
  },

  'giong-noi-quyen-luc-trong-livestream': {
    quickAnswer:
      'Giọng nói trầm ấm và truyền cảm khi livestream được xây dựng từ 3 kỹ thuật nền tảng: lấy hơi bằng cơ hoành (hơi bụng) để nói liên tục không hụt hơi hay khàn cổ, mở khẩu hình tròn chữ giúp âm thanh vang rõ và biết tạo điểm nhấn bằng nhịp ngắt nghỉ có chủ đích thay vì nói nhanh đều đều một tông.',
    comparisonTable: {
      caption: 'So sánh cách lấy hơi và phát âm giữa nói theo bản năng và luyện giọng bài bản',
      headers: ['Yếu tố giọng nói', 'Nói theo bản năng (dễ mệt & chói)', 'Kỹ thuật luyện giọng bài bản'],
      rows: [
        ['Nguồn hơi thở', 'Thở nông ở ngực, phải gồng cơ cổ họng khi nói lớn', 'Hơi bụng sâu (cơ hoành), đẩy hơi đều, nói 2 tiếng vẫn nhẹ cổ'],
        ['Nhịp điệu & tốc độ', 'Nói quá nhanh hoặc đều đều không điểm nhấn', 'Chủ động ngắt nhịp 0.5–1 giây trước thông tin quan trọng'],
        ['Âm sắc lên micro', 'Giọng mỏng, dễ bị chói tai khi người xem đeo tai nghe', 'Giọng có độ trầm ấm, vang rõ và tạo cảm giác tin cậy'],
      ],
    },
    faqs: [
      {
        question: 'Tại sao tôi livestream khoảng 30 phút là bị rát cổ và khàn tiếng?',
        answer:
          'Đó là dấu hiệu bạn đang lấy hơi nông ở ngực và dùng lực cơ thanh quản để ép âm lượng lớn lên. Chỉ cần tập đúng kỹ thuật nén hơi bụng, hạ âm lượng giọng tự nhiên và đưa micro gần miệng hơn, tình trạng đau rát cổ họng sẽ giảm rõ rệt.',
      },
      {
        question: 'Giọng vùng miền hoặc giọng hơi mỏng có luyện được cho trầm ấm, dễ nghe hơn không?',
        answer:
          'Hoàn toàn cải thiện được. Luyện giọng không nhằm xóa bỏ bản sắc vùng miền của bạn, mà giúp bạn kiểm soát hơi thở, mở khoang cộng hưởng và phát âm rõ chữ để người nghe ở mọi vùng miền đều cảm thấy dễ chịu và thiện cảm.',
      },
    ],
    relatedCourseId: 'long-tieng-quang-cao',
    relatedServiceId: 'sv-4',
    resourceTip: 'Tham khảo khóa học Luyện giọng nói hay & Lồng tiếng 1 kèm 1 cùng MC Xuân Hiến.',
  },

  'tam-quan-trong-cua-viec-hoc-livestream': {
    quickAnswer:
      'Học livestream bài bản giúp bạn rút ngắn nhiều tháng tự mày mò sai lệch bằng việc nắm trọn quy trình đồng bộ: từ tâm lý tự tin trước ống kính, cấu trúc kịch bản có điểm nhấn, kỹ thuật ánh sáng — âm thanh sạch đẹp cho đến cách đọc chỉ số phiên live và xử lý tình huống bình tĩnh.',
    faqs: [
      {
        question: 'Có nhiều video hướng dẫn miễn phí trên mạng rồi, vì sao vẫn nên học kèm 1-1?',
        answer:
          'Kiến thức miễn phí giúp bạn biết khái niệm chung, nhưng rất khó tự nhìn ra lỗi sai đặc thù của chính mình (như ánh mắt đảo, nhịp nói nhanh, góc đèn bị bóng hay cách chốt ý bị gượng). Học kèm 1-1 giúp bạn được quan sát trực tiếp và sửa đúng từng điểm yếu của bản thân ngay trên thực hành.',
      },
      {
        question: 'Chưa có sẵn phòng studio xịn thì có học thực hành livestream được không?',
        answer:
          'Hoàn toàn được. Bạn có thể học Offline trực tiếp tại phòng Studio của giảng viên ở TP.HCM để thực hành trên đầy đủ thiết bị thật, hoặc học Online bằng chính chiếc điện thoại sẵn có rồi từng bước nâng cấp góc quay tại nhà theo tư vấn tiết kiệm nhất.',
      },
    ],
    relatedCourseId: 'ban-hang-livestream',
    relatedServiceId: 'sv-3',
  },

  'tam-quan-trong-cua-viec-hoc-giong-noi': {
    quickAnswer:
      'Giọng nói là ấn tượng đầu tiên và trực tiếp nhất thể hiện sự tự tin, điềm đạm và uy tín nghề nghiệp của bạn. Rèn luyện giọng nói bài bản qua hơi thở bụng, khẩu hình chuẩn và ngữ điệu chân thành giúp bạn giao tiếp thuyết phục hơn trong thuyết trình, đàm phán, đào tạo, làm MC và xây dựng thương hiệu cá nhân bền vững.',
    comparisonTable: {
      caption: 'Lộ trình cải thiện giọng nói thực tế qua 4 giai đoạn thực hành 1 kèm 1',
      headers: ['Giai đoạn', 'Kỹ năng trọng tâm', 'Kết quả dễ nhận thấy'],
      rows: [
        ['Tuần 1: Hơi thở & Thả lỏng', 'Tập thở cơ hoành, mở cổ họng, loại bỏ thói quen gồng vai gáy', 'Nói câu dài không hụt hơi, giảm hẳn cảm giác rát cổ'],
        ['Tuần 2: Khẩu hình & Phát âm', 'Chỉnh lỗi nuốt chữ, nói nhanh, chỉnh âm cuối và độ rõ phụ âm', 'Lời nói tròn vành rõ chữ, nghe lại ghi âm thấy dễ chịu hơn hẳn'],
        ['Tuần 3: Cộng hưởng & Sắc thái', 'Điều chỉnh cao độ, lực nhấn trọng âm và khoảng ngắt nghỉ', 'Giọng nói có độ trầm ấm, chiều sâu và truyền cảm xúc chân thành'],
        ['Tuần 4: Ứng dụng thực tế', 'Thực hành đọc kịch bản, thuyết trình, lên hình và thu âm sản phẩm mẫu', 'Tự tin ứng dụng ngay vào công việc, cuộc họp, video và livestream'],
      ],
    },
    faqs: [
      {
        question: 'Người trưởng thành trên 30–40 tuổi có còn luyện sửa giọng nói hiệu quả không?',
        answer:
          'Hoàn toàn hiệu quả. Giọng nói chịu ảnh hưởng lớn bởi thói quen lấy hơi và cách đặt vị trí âm thanh chứ không chỉ do bẩm sinh. Chỉ cần kiên trì luyện bài tập 15 phút mỗi ngày theo hướng dẫn đúng, mọi lứa tuổi đều có thể cải thiện rõ độ vang, độ rõ và sự truyền cảm.',
      },
      {
        question: 'Học luyện giọng 1 kèm 1 Online qua Zoom có hiệu quả như học trực tiếp không?',
        answer:
          'Rất hiệu quả nếu học viên luyện đều bài tập thu âm sau mỗi buổi. Giảng viên sẽ nghe kỹ từng bản thu âm, phân tích trực tiếp chỗ hụt hơi, chỗ nhấn chưa tự nhiên và sửa trực tiếp từng câu qua buổi kèm 1-1 nên chất lượng đầu ra vẫn đảm bảo sát sao.',
      },
    ],
    relatedCourseId: 'long-tieng-quang-cao',
    relatedServiceId: 'sv-4',
    resourceTip: 'Khám phá lộ trình luyện giọng nói hay 1 kèm 1 dành riêng cho người đi làm & chủ doanh nghiệp.',
  },
};
