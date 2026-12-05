import type { ArticleComparisonTable, ArticleFaqItem } from '../types';

export interface ArticleGeoEnrichment {
  quickAnswer: string;
  comparisonTable?: ArticleComparisonTable;
  faqs: ArticleFaqItem[];
  relatedCourseId: string;
  relatedServiceId?: string;
  resourceTip?: string;
}

export const articleGeoPart1: Record<string, ArticleGeoEnrichment> = {
  'nguoi-livestream-la-ai': {
    quickAnswer:
      'Trong mắt người xem, người ngồi livestream chỉ có khoảng 3 giây đầu để tạo ấn tượng qua một trong ba vai trò chính: người giải quyết vấn đề (chuyên gia tư vấn), người kể chuyện đồng cảm hoặc người dẫn dắt năng lượng tích cực. Kết hợp linh hoạt cả ba vai trò theo từng khung giờ giúp phiên live giữ chân người xem lâu hơn và xây dựng niềm tin bền vững thay vì chỉ đọc giá.',
    faqs: [
      {
        question: 'Người mới bắt đầu livestream nên chọn hình mẫu nào để dễ tự nhiên nhất?',
        answer:
          'Nếu bạn có tính cách điềm đạm hoặc hướng nội, hãy bắt đầu bằng hình mẫu Người giải quyết vấn đề kết hợp kể trải nghiệm thật. Bạn không cần cố gồng mình nói thật to hay diễn hài; sự chân thành và hiểu rõ sản phẩm là cách nhanh nhất để người xem tin tưởng ở lại.',
      },
      {
        question: 'Vì sao vừa mở live đã báo giá giảm sâu nhưng người xem vẫn lướt qua nhanh?',
        answer:
          'Người dùng mạng xã hội đã quá quen với quảng cáo giảm giá. Nếu chưa chạm đúng vấn đề họ đang gặp phải hoặc chưa tạo được thiện cảm ban đầu, mức giá rẻ dễ khiến người xem nghi ngờ chất lượng hơn là thúc đẩy họ mua ngay.',
      },
    ],
    relatedCourseId: 'ban-hang-livestream',
    relatedServiceId: 'sv-3',
    resourceTip: 'Tham khảo thêm mẫu kịch bản mở đầu phiên live trong Kho Tài liệu miễn phí.',
  },

  'setup-anh-sang-livestream-30-phut': {
    quickAnswer:
      'Để thiết lập ánh sáng livestream đẹp và tự nhiên trong 30 phút, hãy áp dụng quy tắc 3 điểm: đặt đèn Key Light (nhiệt màu 5600K kèm softbox) chếch 45° trước mặt và cao hơn tầm mắt 20–30 cm, thêm đèn Fill nhẹ hoặc tấm hắt sáng ở phía đối diện để xóa bóng gắt, và dùng 1 đèn Rim/Backlight phía sau tạo độ tách nền cho chủ thể.',
    comparisonTable: {
      caption: 'Gợi ý chọn công suất đèn Key Light và kích thước Softbox theo diện tích phòng thực tế',
      headers: ['Diện tích phòng', 'Công suất đèn chính (LED COB)', 'Kích thước Softbox gợi ý', 'Khoảng cách đặt đèn'],
      rows: [
        ['Phòng nhỏ dưới 10m² (phòng ngủ, góc làm việc)', '60W – 100W (5600K / Bi-color)', 'Octabox 55cm – 65cm hoặc đèn lồng cầu 50cm', '0.8m – 1.2m, góc chếch 45°'],
        ['Phòng vừa 12m² – 20m² (studio cá nhân, shop)', '100W – 150W (CRI ≥ 96)', 'Octabox 80cm – 90cm có lưới tổ ong (Grid)', '1.2m – 1.8m, góc chếch 45°'],
        ['Phòng rộng trên 25m² (livestream 2–3 người / thời trang)', '200W – 300W (2 đèn hoặc 1 đèn chính + 1 đèn fill)', 'Parabolic 90cm – 120cm', '1.8m – 2.5m, nâng cao quá đầu'],
      ],
    },
    faqs: [
      {
        question: 'Phòng livestream nhỏ khoảng 8–10m² dùng đèn công suất lớn có tốt hơn không?',
        answer:
          'Không cần thiết. Trong phòng nhỏ, đèn 60W–100W đặt đúng góc 45° với softbox 60cm là đã đủ sáng mịn. Dùng đèn quá mạnh trong không gian hẹp dễ gây chói mắt, nóng phòng và làm cháy sáng nền phía sau.',
      },
      {
        question: 'Nên chọn đèn nhiệt màu 5600K cố định hay đèn Bi-color chỉnh được màu ấm/lạnh?',
        answer:
          'Nếu ngân sách tiết kiệm và quay cố định trong nhà, đèn Daylight 5600K cho độ sáng mạnh hơn cùng tầm giá và tái tạo màu sản phẩm chuẩn hơn. Đèn Bi-color (2700K–6500K) hữu ích khi bạn thường xuyên quay ở nhiều phòng có ánh sáng đèn trần khác nhau.',
      },
      {
        question: 'Vì sao bật đèn sáng nhưng lên camera da mặt vẫn bị xỉn hoặc ám xanh?',
        answer:
          'Nguyên nhân phổ biến nhất là đèn có chỉ số hoàn màu CRI thấp (dưới 90) hoặc bật lẫn đèn tuýp trần văn phòng với đèn studio. Hãy tắt đèn trần không cùng nhiệt màu, ưu tiên đèn LED có CRI ≥ 95 và khóa cân bằng trắng (White Balance) thủ công trên camera.',
      },
    ],
    relatedCourseId: 'setup-livestream',
    relatedServiceId: 'sv-1',
    resourceTip: 'Tải miễn phí Bảng tính ánh sáng & Checklist thiết bị phòng live tại Kho Tài liệu.',
  },

  'micro-livestream-3-trieu-xin-nhat': {
    quickAnswer:
      'Trong phân khúc khoảng 3 triệu đồng cho điện thoại, micro cài áo không dây (như DJI Mic Mini, Rode Wireless ME hoặc Hollyland Lark M2) là lựa chọn tối ưu nhất nhờ thu giọng rõ, lọc ồn môi trường tốt, gọn nhẹ khi di chuyển và cắm trực tiếp qua cổng USB-C/Lightning không cần soundcard rời.',
    comparisonTable: {
      caption: 'So sánh 3 dòng micro livestream phổ biến quanh mức 2 – 4 triệu đồng',
      headers: ['Loại Micro', 'Ưu điểm thực tế', 'Hạn chế cần lưu ý', 'Phù hợp nhất với ai?'],
      rows: [
        ['Micro cài áo không dây (Lavalier Wireless)', 'Cắm trực tiếp điện thoại, di chuyển thoải mái, ít bị ảnh hưởng độ vang phòng', 'Cần chú ý sạc pin hộp đựng; gắn sát cổ áo tránh cọ xát vải', 'Người livestream bằng điện thoại, bán thời trang, di chuyển nhiều'],
        ['Micro USB Condenser để bàn', 'Âm thanh sáng, chi tiết, cắm trực tiếp máy tính chạy OBS rất tiện', 'Nhạy với tiếng quạt, máy lạnh và phòng trống bị vang (echo)', 'Phòng làm việc yên tĩnh, ngồi cố định trước bàn máy tính'],
        ['Micro Dynamic (cổng USB/XLR)', 'Chống vang và loại bỏ tiếng ồn nền cực tốt ngay cả ở phòng chưa tiêu âm', 'Cần đặt miệng gần micro (5–10 cm) để giọng dày và ấm', 'Phòng chưa xử lý âm học, podcast, chia sẻ kiến thức chuyên sâu'],
      ],
    },
    faqs: [
      {
        question: 'Livestream bằng điện thoại trong phòng có tiếng quạt hoặc tiếng xe ngoài đường nên chọn micro nào?',
        answer:
          'Hãy ưu tiên micro cài áo không dây có chế độ lọc ồn chủ động (ENC) ở mức nhẹ và gắn mic cao ngang xương ức (cách miệng 12–15 cm). Khoảng cách gần nguồn phát giọng là yếu tố quyết định để giảm tạp âm hiệu quả nhất.',
      },
      {
        question: 'Mua micro 3 triệu rồi có cần mua thêm soundcard rời không?',
        answer:
          'Nếu bạn livestream bán hàng hoặc chia sẻ kiến thức trực tiếp bằng điện thoại, bạn không cần mua soundcard rời vì bản thân bộ thu không dây đã xử lý tín hiệu số rất sạch. Soundcard chỉ thực sự cần khi bạn hát live, cần hiệu ứng âm thanh hoặc kết nối nhiều micro cùng lúc trên máy tính.',
      },
      {
        question: 'Tại sao cắm micro vào iPhone/Android nhưng khi lên live vẫn thu âm bằng mic điện thoại?',
        answer:
          'Lỗi này thường do cáp chuyển đổi không hỗ trợ chuẩn truyền dữ liệu (OTG/MFi) hoặc bạn cắm micro sau khi đã mở ứng dụng TikTok/Facebook. Hãy cắm bộ thu micro chắc chắn trước, kiểm tra đèn báo kết nối rồi mới mở ứng dụng livestream.',
      },
    ],
    relatedCourseId: 'build-studio-chuyen-nghiep-tai-nha',
    relatedServiceId: 'sv-1',
    resourceTip: 'Xem thêm hướng dẫn xử lý 5 lỗi âm thanh thường gặp khi live ngay trong Góc kiến thức.',
  },

  'bi-quyet-quan-tri-su-tu-tin': {
    quickAnswer:
      'Quản trị sự tự tin trước đám đông và ống kính không phải là triệt tiêu hoàn toàn cảm giác hồi hộp, mà là chuyển hóa nó thành sự tập trung thông qua 3 bước: ổn định nhịp thở bụng 4-4-4 trước giờ lên sóng, chuẩn bị sẵn khung 3 ý chính rõ ràng và giao tiếp như đang trò chuyện chân thành với một người bạn cụ thể thay vì tưởng tượng hàng trăm ánh mắt phán xét.',
    comparisonTable: {
      caption: 'Chuyển đổi tư duy giúp người hướng nội vững vàng hơn trước ống kính',
      headers: ['Tình huống dễ gây run', 'Phản xạ thường gặp (dễ mất bình tĩnh)', 'Cách quản trị tự tin thực tế'],
      rows: [
        ['30 giây đầu mở camera / bước ra sân khấu', 'Hít thở nông ở ngực, nói nhanh để mong xong sớm', 'Thở bụng chậm 3 nhịp, mỉm cười nhẹ, nói câu mở đầu chậm hơn bình thường 15%'],
        ['Bất chợt quên lời giữa chừng', 'Hoảng loạn, xin lỗi liên tục hoặc đứng đơ nhìn trần nhà', 'Dừng lại 1–2 giây lấy hơi, tóm tắt lại ý vừa nói rồi chuyển tiếp bằng ý chính tiếp theo'],
        ['Sợ bị người quen hoặc khán giả đánh giá', 'Tự soi lỗi ngoại hình trên màn hình điện thoại', 'Dán một chấm nhỏ cạnh ống kính camera và tập trung vào giá trị giúp ích cho 1 người xem cụ thể'],
      ],
    },
    faqs: [
      {
        question: 'Người hướng nội, ít nói ngoài đời có thể trở thành MC hoặc nói chuyện tự tin trước camera không?',
        answer:
          'Hoàn toàn được — thậm chí người hướng nội có lợi thế rất lớn về khả năng lắng nghe, quan sát và chiều sâu câu chuyện. Chính MC Xuân Hiến cũng là người có xu hướng hướng nội; khi đi đúng lộ trình luyện hơi thở, tư duy khung ý và thực hành 1 kèm 1, sự điềm đạm lại trở thành nét cuốn hút rất riêng.',
      },
      {
        question: 'Luyện bao lâu thì hết cảm giác cứng đơ, nói vấp khi quay video?',
        answer:
          'Nếu luyện đúng phương pháp (thu video ngắn 2 phút mỗi ngày và được chỉ ra đúng 1–2 lỗi ánh mắt, nhịp thở để sửa dần), phần lớn học viên cải thiện rõ rệt cảm giác tự nhiên chỉ sau 4 đến 6 buổi thực hành 1 kèm 1.',
      },
    ],
    relatedCourseId: 'dan-chuong-trinh-mc',
    relatedServiceId: 'sv-5',
    resourceTip: 'Luyện thêm bài tập kiểm soát hơi thở và nhịp nói cùng lộ trình kèm 1-1.',
  },

  'goc-may-multi-cam-obs-pro': {
    quickAnswer:
      'Thiết lập Multi-Cam chuyên nghiệp với OBS Studio gồm 2–3 góc máy (góc toàn cảnh host, góc cận sản phẩm và góc overhead bàn demo) đưa tín hiệu HDMI sạch qua Capture Card (như CamLink 4K) hoặc bàn trộn hình (như ATEM Mini) về máy tính, kết hợp phím tắt chuyển cảnh mượt mà để phiên live sinh động như trường quay truyền hình.',
    comparisonTable: {
      caption: 'So sánh 2 phương án kết nối Multi-Cam phổ biến cho phòng Livestream',
      headers: ['Phương án', 'Thiết bị chính', 'Ưu điểm', 'Phù hợp khi nào?'],
      rows: [
        ['Dùng Capture Card rời (USB / PCIe)', '2–3 CamLink 4K hoặc Card PCIe 4 cổng HDMI', 'Tùy biến khung hình linh hoạt trong OBS, chạy được Picture-in-Picture nâng cao', 'PC cấu hình mạnh (CPU/GPU tốt), cần nhiều lớp đồ họa trong OBS'],
        ['Dùng Bàn trộn hình Switcher (ATEM Mini)', 'Blackmagic ATEM Mini / Mini Pro', 'Giảm tải cho máy tính, bấm nút chuyển góc máy tức thì không độ trễ', 'Cần độ ổn định cao, có người điều phối kỹ thuật bấm chuyển cảnh trực tiếp'],
      ],
    },
    faqs: [
      {
        question: 'Phòng live bán hàng nhỏ có nhất thiết phải dùng 2–3 máy quay không?',
        answer:
          'Chỉ cần 2 góc máy (1 góc trung cảnh lấy người dẫn, 1 góc cận cảnh rõ chất liệu/chi tiết sản phẩm) là đã tạo ra khác biệt rất lớn về độ tin cậy cho khách mua mỹ phẩm, thời trang, trang sức hoặc đồ gia dụng.',
      },
      {
        question: 'Vì sao kết nối nhiều máy quay vào OBS hình và tiếng hay bị lệch nhịp nhau?',
        answer:
          'Mỗi thiết bị Capture Card có độ trễ xử lý hình ảnh vài chục mili-giây khác nhau. Trong OBS Studio, bạn chỉ cần mở Audio Mixer → Advanced Audio Properties và chỉnh thông số Sync Offset (thường từ 50ms đến 150ms) cho khớp khẩu hình.',
      },
    ],
    relatedCourseId: 'setup-livestream',
    relatedServiceId: 'sv-2',
    resourceTip: 'Khám phá thêm dịch vụ Vận hành & Điều phối Live Multi-Cam trọn gói tại TP.HCM.',
  },

  'ky-nang-xay-dung-kich-ban-chot-don-tiktok': {
    quickAnswer:
      'Một kịch bản livestream TikTok Shop bài bản nên chia theo chu kỳ lặp 15–20 phút gồm 4 chặng rõ ràng: mở đầu giữ chân 3 giây bằng nỗi đau hoặc demo trực quan, phân tích lợi ích gắn với bối cảnh sử dụng thật, giải đáp băn khoăn phổ biến của người mua và mời đặt hàng mạch lạc kèm ưu đãi giới hạn rõ ràng.',
    comparisonTable: {
      caption: 'Khung phân bổ kịch bản chuẩn cho 1 chu kỳ 60 phút livestream TikTok Shop',
      headers: ['Khung thời gian', 'Mục tiêu chính', 'Nội dung trọng tâm của Host', 'Chỉ số cần theo dõi'],
      rows: [
        ['Phút 00 – 10 (Khởi động)', 'Ổn định luồng & giữ chân người mới vào', 'Chào tên người xem, giới thiệu chủ đề phiên live, đưa sản phẩm mồi dễ tương tác', 'Thời gian xem trung bình & lượt bình luận'],
        ['Phút 10 – 35 (Sản phẩm chủ lực)', 'Tư vấn sâu & tạo niềm tin mua hàng', 'Demo trực tiếp trên tay/mẫu, giải thích rõ ai hợp/ai không hợp, trả lời câu hỏi thật', 'Tỷ lệ nhấp vào giỏ hàng (CTR)'],
        ['Phút 35 – 50 (Tối ưu chuyển đổi)', 'Tháo gỡ rào cản & gom đơn', 'Nhắc lại chính sách đổi trả/bảo hành, so sánh combo tiết kiệm, kêu gọi đặt hàng rõ ràng', 'Tỷ lệ chuyển đổi đơn hàng (CTOR)'],
        ['Phút 50 – 60 (Tổng kết & hẹn lịch)', 'Chăm sóc khách cũ & giữ tệp theo dõi', 'Điểm lại mã sản phẩm được hỏi nhiều nhất, cảm ơn và thông báo giờ live kế tiếp', 'Lượt theo dõi mới (Follow rate)'],
      ],
    },
    faqs: [
      {
        question: 'Có nên đọc thuộc lòng kịch bản từng chữ khi lên livestream không?',
        answer:
          'Không nên. Đọc thuộc lòng khiến ánh mắt đơ và giọng điệu thiếu tự nhiên. Bạn chỉ cần ghi khung gạch đầu dòng (nỗi đau khách hàng, 3 điểm nổi bật, 5 câu hỏi thường gặp) trên bảng lớn đặt gần camera rồi diễn đạt lại bằng ngôn ngữ tự nhiên của chính mình.',
      },
      {
        question: 'Làm sao nói về ưu đãi và mời khách đặt hàng mà không bị cảm giác hối thúc khó chịu?',
        answer:
          'Hãy đặt mình vào vị trí người tư vấn giúp khách chọn đúng thứ họ cần: nêu rõ hạn mức voucher của nền tảng, minh bạch thời gian áp dụng và nhắc khách chỉ đặt khi thực sự phù hợp nhu cầu. Sự điềm đạm và trung thực giúp giảm tỷ lệ hoàn đơn rất rõ.',
      },
      {
        question: 'Mỗi phiên livestream TikTok Shop nên kéo dài tối thiểu bao lâu?',
        answer:
          'Với kênh mới hoặc kênh đang xây tệp khách ổn định, mỗi phiên nên duy trì đều đặn từ 90 đến 120 phút để hệ thống có đủ dữ liệu phân phối luồng người xem phù hợp và giúp bạn lặp lại vòng kịch bản sản phẩm chủ lực 2–3 lần.',
      },
    ],
    relatedCourseId: 'ban-hang-livestream',
    relatedServiceId: 'sv-3',
    resourceTip: 'Tải miễn phí Mẫu kịch bản Livestream & Checklist trước giờ lên sóng tại Kho Tài liệu.',
  },

  'giai-ma-thuat-toan-tiktok-shop-2026': {
    quickAnswer:
      'Thuật toán phân phối livestream TikTok Shop đánh giá phòng live theo thời gian thực dựa trên 2 nhóm tín hiệu: mức độ giữ chân nội dung (thời gian xem trung bình, tỷ lệ ở lại qua 1 phút, bình luận, thả tim) và hiệu quả thương mại (tỷ lệ bấm giỏ hàng, tỷ lệ tạo đơn và doanh thu trên mỗi 1.000 lượt xem — GPM).',
    comparisonTable: {
      caption: 'Các nhóm chỉ số cốt lõi quyết định luồng phân phối phòng Live TikTok Shop',
      headers: ['Chỉ số', 'Ý nghĩa thực tế', 'Cách cải thiện bằng nội dung 0 đồng'],
      rows: [
        ['Thời gian xem trung bình', 'Người xem ở lại phòng live lâu hay thoát sau vài giây', 'Mở đầu rõ chủ đề, ánh sáng rõ mặt, demo sản phẩm trực quan ngay trong khung hình'],
        ['Tỷ lệ tương tác (Comment/Like)', 'Phòng live có tạo được cuộc trò chuyện hai chiều không', 'Đặt câu hỏi đóng ngắn gọn (VD: chọn màu 1 hay 2, da dầu hay da khô) và đọc tên người bình luận'],
        ['CTR (Tỷ lệ click sản phẩm)', 'Mức độ quan tâm thực sự tới giỏ hàng', 'Ghim đúng sản phẩm đang cầm trên tay, nhắc vị trí mã số giỏ hàng rõ ràng'],
        ['GPM (Doanh thu / 1.000 lượt xem)', 'Khả năng tạo giá trị thương mại của phiên live', 'Tư vấn kỹ để đúng tệp khách mua, giữ lịch live cố định hàng tuần'],
      ],
    },
    faqs: [
      {
        question: 'Vì sao có những phiên live lượng mắt xem ít (15–30 người) nhưng vẫn ra đơn đều?',
        answer:
          'Đó là dấu hiệu tích cực cho thấy tệp người xem đang vào rất sát nhu cầu thực tế. Thuật toán TikTok Shop ưu tiên chất lượng tương tác và tỷ lệ chuyển đổi hơn là số lượng người xem ảo hoặc người xem giải trí không có nhu cầu mua.',
      },
      {
        question: 'Không chạy quảng cáo (Live Ads) thì kênh mới có được đề xuất tự nhiên không?',
        answer:
          'Có. Nếu bạn duy trì khung giờ live cố định, đăng 1–2 video ngắn liên quan trước giờ live 2 tiếng và đảm bảo chất lượng hình ảnh, âm thanh, ánh sáng chỉn chu ngay từ đầu, lưu lượng tự nhiên sẽ tích lũy dần qua từng tuần.',
      },
    ],
    relatedCourseId: 'ban-hang-livestream',
    relatedServiceId: 'sv-3',
  },

  'cach-chon-den-key-light-hoan-hao': {
    quickAnswer:
      'Chọn đèn Key Light tốt cho khuôn mặt cần ưu tiên 3 tiêu chí theo thứ tự: chỉ số hoàn màu CRI ≥ 95 (TLCI ≥ 95) để màu da và sản phẩm trung thực, bộ tản sáng Softbox đủ lớn so với khoảng cách ngồi để ánh sáng mềm mịn không lộ khuyết điểm da, và công suất vừa với diện tích phòng (60W–150W cho studio cá nhân).',
    comparisonTable: {
      caption: 'So sánh các loại đèn làm Key Light phổ biến trên thị trường',
      headers: ['Loại đèn', 'Chất lượng ánh sáng trên da', 'Độ gọn nhẹ', 'Gợi ý sử dụng'],
      rows: [
        ['Ring Light (Đèn vòng)', 'Ánh sáng phẳng, dễ bị in vòng tròn phản chiếu vào mắt kính', 'Rất gọn, dễ dựng', 'Người mới quay cận mặt không đeo kính, ngân sách cơ bản'],
        ['Đèn LED Panel dẹt', 'Ánh sáng khá đều nếu diện tích mặt đèn lớn, ít tốn chiều sâu phòng', 'Mỏng, hợp phòng siêu hẹp', 'Góc làm việc sát tường không đủ chỗ gắn softbox sâu'],
        ['Đèn LED COB + Softbox Octabox', 'Ánh sáng mềm mịn, có chiều sâu khối khuôn mặt chuẩn studio', 'Cần chân đèn chắc & khoảng trống 1m', 'Lựa chọn chuẩn lâu dài cho bán hàng, đào tạo & quay video thương hiệu'],
      ],
    },
    faqs: [
      {
        question: 'Người đeo kính cận nên đặt đèn Key Light thế nào để không bị lóa tròng kính?',
        answer:
          'Hãy đặt đèn Key Light lệch sang một bên khoảng 40°–45° và nâng đèn cao hơn tầm mắt (nghiêng góc xuống khoảng 30°–40°), tuyệt đối tránh đặt đèn vòng thẳng trước mặt ngang tầm mắt.',
      },
      {
        question: 'Chỉ số CRI 95+ quan trọng thế nào khi livestream bán mỹ phẩm hoặc thời trang?',
        answer:
          'Đèn có CRI thấp sẽ làm sai lệch tông màu son, màu vải và khiến da mặt lên hình bị tái hoặc ám vàng. CRI ≥ 95 giúp màu sắc hiển thị gần sát với ánh sáng tự nhiên, hạn chế tối đa tình trạng khách nhận hàng phàn nàn "khác màu trên live".',
      },
    ],
    relatedCourseId: 'setup-livestream',
    relatedServiceId: 'sv-1',
  },

  'loi-am-thanh-thuong-gap-khi-live': {
    quickAnswer:
      'Năm lỗi âm thanh phổ biến nhất khi livestream là tiếng vang phòng (echo), nhiễu nền/tiếng quạt, âm lượng quá lớn gây rè vỡ tiếng (clipping), lặp âm (loopback) do mở song song loa ngoài và lệch tiếng so với hình. Hầu hết đều xử lý dứt điểm trước khi lên sóng bằng cách kiểm tra mức âm lượng ở vùng -12dB đến -6dB, đeo tai nghe kiểm âm và bật bộ lọc Noise Suppression nhẹ trong OBS.',
    comparisonTable: {
      caption: 'Bảng chẩn đoán nhanh 5 lỗi âm thanh khi live và cách xử lý tại chỗ',
      headers: ['Hiện tượng lỗi', 'Nguyên nhân thường gặp', 'Cách khắc phục nhanh'],
      rows: [
        ['Giọng bị vang như nói trong phòng trống', 'Phòng tường trơn trống, micro đặt quá xa miệng', 'Đưa micro lại gần 10–15 cm, trải thảm/rèm vải hoặc chuyển sang micro Dynamic/cài áo'],
        ['Tiếng rè, vỡ âm khi nói lớn', 'Mức Gain quá cao chạm ngưỡng đỏ 0dB', 'Hạ Gain trên mic/soundcard về vùng vàng (-12dB đến -6dB) và thêm bộ lọc Limiter -3dB'],
        ['Tiếng bị lặp lại 2 lần (Double Audio)', 'Bật đồng thời mic máy tính và mic rời, hoặc để loa ngoài quá to', 'Tắt hẳn mic webcam/laptop trong OBS, kiểm tra âm thanh bằng tai nghe'],
        ['Tiếng xì nền hoặc tiếng quạt/máy lạnh', 'Độ nhạy mic cao thu tạp âm xung quanh', 'Chỉnh hướng gió máy lạnh tránh thổi thẳng vào mic, dùng Noise Gate & Noise Suppression nhẹ'],
        ['Hình và tiếng không khớp khẩu hình', 'Độ trễ giữa Capture Card và đường âm thanh', 'Chỉnh Sync Offset trong Advanced Audio Properties của OBS rồi ghi thử 15 giây kiểm tra'],
      ],
    },
    faqs: [
      {
        question: 'Trước khi bấm nút Go Live, nên kiểm tra âm thanh bằng cách nào chắc chắn nhất?',
        answer:
          'Luôn quay thử 1 đoạn video ngắn 20–30 giây ở đúng âm lượng bạn sẽ nói khi live, sau đó cắm tai nghe nghe lại thật kỹ. Đây là thói quen đơn giản nhưng loại bỏ được trên 90% sự cố âm thanh trước khi khán giả vào xem.',
      },
      {
        question: 'Có nên kéo thanh lọc ồn (Noise Suppression) lên mức tối đa không?',
        answer:
          'Không nên. Lọc ồn quá mạnh sẽ làm giọng nói bị méo như giọng robot và mất đi độ ấm tự nhiên. Hãy xử lý tốt nguồn ồn vật lý trước (tắt quạt thẳng vào mic, đưa mic gần miệng), sau đó chỉ lọc ồn phần mềm ở mức vừa đủ.',
      },
    ],
    relatedCourseId: 'setup-livestream',
    relatedServiceId: 'sv-1',
  },

  'xay-dung-thuong-hieu-ca-nhan-tu-con-so-0': {
    quickAnswer:
      'Xây dựng thương hiệu cá nhân trên TikTok từ con số 0 bền vững nhất là bắt đầu từ thế mạnh thực tế và câu chuyện thật của chính bạn: chọn rõ 1 nhóm khán giả cụ thể, xây dựng 3 trụ cột nội dung hữu ích (chia sẻ kinh nghiệm, giải đáp nỗi đau, hậu trường làm nghề) và duy trì nhịp xuất bản đều đặn 3–4 video/tuần với phong thái chân thành, nhất quán.',
    faqs: [
      {
        question: 'Không có ngoại hình nổi bật hoặc không thích nhảy theo trend có xây kênh cá nhân được không?',
        answer:
          'Hoàn toàn được. Với kênh chuyên gia, chủ doanh nghiệp hoặc người chia sẻ kiến thức, khán giả theo dõi bạn vì giá trị giải quyết vấn đề và sự đáng tin cậy. Ánh sáng rõ mặt, giọng nói dễ nghe và nội dung thực chất quan trọng hơn rất nhiều so với việc chạy theo trào lưu.',
      },
      {
        question: 'Mất bao lâu xây kênh từ con số 0 để bắt đầu có khách hàng tự tìm đến?',
        answer:
          'Thông thường sau 30 đến 90 ngày đăng tải đều đặn đúng một chủ đề chuyên môn, nền tảng sẽ nhận diện rõ tệp khán giả của bạn và người xem bắt đầu nhắn tin hỏi tư vấn dù lượt theo dõi chưa cần quá lớn.',
      },
    ],
    relatedCourseId: 'xay-dung-thuong-hieu-kinh-doanh',
    relatedServiceId: 'sv-3',
  },

  'bi-quyet-giu-chan-nguoi-xem-5-phut-dau': {
    quickAnswer:
      'Để giữ chân người xem hiệu quả trong 5 phút đầu phiên live, bạn không nên ngồi im chờ đủ người rồi mới nói. Hãy bắt đầu ngay bằng việc nêu rõ lợi ích của buổi live, đặt sản phẩm hoặc chủ đề trực quan ngay giữa khung hình, chào hỏi tự nhiên từng người mới ghé vào và đặt một câu hỏi ngắn dễ trả lời để kích hoạt bình luận.',
    faqs: [
      {
        question: 'Khi mới mở live chưa có ai xem (0–2 mắt xem), tôi nên nói gì để không bị ngại?',
        answer:
          'Hãy coi như bạn đang quay một đoạn video chia sẻ gửi tặng những người sẽ vào xem lại sau vài phút. Giới thiệu gọn chủ đề hôm nay, thử ánh sáng, kiểm tra sản phẩm mẫu một cách điềm tĩnh và giữ năng lượng đều — vì khi người xem lướt vào giữa chừng, họ sẽ thấy một phòng live đang vận hành rất chuyên nghiệp.',
      },
      {
        question: 'Nên đặt câu hỏi kiểu nào để người xem chịu bình luận ở đầu phiên live?',
        answer:
          'Tránh câu hỏi quá dài hoặc khó trả lời. Hãy hỏi những câu chọn ngắn 1–2 chữ như: "Âm thanh hôm nay mọi người nghe rõ không, gõ giúp mình số 1 nhé" hoặc "Cả nhà muốn mình thử trước mẫu màu be hay màu đen ạ?".',
      },
    ],
    relatedCourseId: 'ban-hang-livestream',
    relatedServiceId: 'sv-3',
  },

  'huong-dan-dung-obs-studio-cho-nguoi-moi': {
    quickAnswer:
      'Người mới làm quen OBS Studio chỉ cần nắm 4 bước cốt lõi: tạo 1 Scene (Cảnh) chính, thêm 2 Source cơ bản (Video Capture Device cho camera và Audio Input Capture cho micro), thiết lập Output ở chuẩn 1080p 30fps với Video Bitrate 4.500–6.000 Kbps (chọn Encoder phần cứng NVENC nếu có card NVIDIA), rồi bấm Start Recording ghi thử 30 giây kiểm tra trước khi phát trực tiếp.',
    comparisonTable: {
      caption: 'Bảng thông số cài đặt OBS Studio chuẩn mượt cho người mới bắt đầu',
      headers: ['Thông số trong OBS', 'Cấu hình đề xuất (Full HD 1080p)', 'Cấu hình nhẹ (HD 720p — máy yếu/mạng yếu)'],
      rows: [
        ['Base & Output Resolution', '1920x1080 (ngang) hoặc 1080x1920 (dọc TikTok)', '1280x720 (ngang) hoặc 720x1280 (dọc)'],
        ['FPS (Khung hình/giây)', '30 FPS (đủ mượt cho nói chuyện & bán hàng)', '30 FPS'],
        ['Video Bitrate (CBR)', '4.500 – 6.000 Kbps', '2.500 – 3.500 Kbps'],
        ['Video Encoder', 'NVIDIA NVENC H.264 / Apple VideoToolbox / QuickSync', 'x264 (veryfast) nếu không có card rời'],
        ['Audio Bitrate & Sample Rate', '160 Kbps · 48 kHz', '128 Kbps · 48 kHz'],
      ],
    },
    faqs: [
      {
        question: 'OBS Studio có miễn phí không và có dùng để live dọc trên TikTok được không?',
        answer:
          'OBS Studio hoàn toàn miễn phí và là phần mềm tiêu chuẩn toàn cầu. Bạn hoàn toàn có thể chỉnh khung hình dọc 1080x1920 trong OBS (hoặc dùng plugin Aitum Vertical để phát song song cả khung ngang YouTube/Facebook và khung dọc TikTok).',
      },
      {
        question: 'Laptop văn phòng không có card đồ họa rời có chạy được OBS Studio không?',
        answer:
          'Chạy được ở mức cơ bản 720p–1080p 30fps với 1 camera và ít hiệu ứng đồ họa bằng cách tận dụng bộ mã hóa tích hợp Intel QuickSync (hoặc Apple Silicon trên MacBook). Tuy nhiên nếu dùng đa góc máy hoặc chạy nhiều lớp overlay, máy có card đồ họa rời (như NVIDIA RTX) sẽ ổn định hơn rất nhiều.',
      },
      {
        question: 'Làm sao hạn chế tình trạng OBS bị rớt khung hình (Dropped Frames) giữa buổi live?',
        answer:
          'Hãy luôn cắm dây mạng LAN trực tiếp thay vì dùng Wi-Fi, đóng bớt các tab trình duyệt nặng không cần thiết, đặt Bitrate không vượt quá 50% tốc độ Upload thực tế và chạy OBS dưới quyền Administrator trên Windows.',
      },
    ],
    relatedCourseId: 'setup-livestream',
    relatedServiceId: 'sv-1',
    resourceTip: 'Tải Preset mẫu và Checklist cấu hình OBS cơ bản miễn phí tại Kho Tài liệu.',
  },

  'cach-trang-tri-background-livestream-hut-mat': {
    quickAnswer:
      'Để trang trí background livestream thu hút mà không tốn kém, hãy áp dụng nguyên tắc chiều sâu 3 lớp: ngồi cách tường sau tối thiểu 1.2–1.5 mét để tạo độ xóa phông tự nhiên, bố trí tối giản 2–3 điểm nhấn hài hòa (kệ gỗ gọn gàng, một chậu cây xanh nhỏ, tranh/khung tối giản) và dùng 1 đèn hắt tường ánh sáng ấm tách biệt khỏi chủ thể.',
    faqs: [
      {
        question: 'Nên chọn nền tường sáng hay nền tường tối khi livestream?',
        answer:
          'Tùy vào ngành hàng và phong cách cá nhân: nền sáng tối giản (trắng kem, be, gỗ nhạt) tạo cảm giác thân thiện, gọn gàng cho thời trang, mỹ phẩm, mẹ & bé; nền trung tính hoặc hơi trầm có đèn hắt ấm tạo cảm giác sâu sắc, điềm đạm rất hợp cho chuyên gia, đào tạo và tư vấn.',
      },
      {
        question: 'Có nên dùng phông xanh (Chroma Key) thay cho background thật không?',
        answer:
          'Chỉ nên dùng phông xanh khi thật sự cần chèn bảng biểu/slide phía sau như bản tin truyền hình và phòng bạn có đủ đèn đánh đều mặt phông. Với đa số cá nhân, một góc phòng thật gọn gàng với ánh sáng tốt luôn tạo cảm giác chân thật và đáng tin cậy hơn phông xanh tách viền bị lỗi.',
      },
    ],
    relatedCourseId: 'build-studio-chuyen-nghiep-tai-nha',
    relatedServiceId: 'sv-1',
  },

  'ky-nang-xu-ly-tinh-huong-khi-dang-live': {
    quickAnswer:
      'Khi gặp sự cố bất ngờ trên sóng trực tiếp (quên lời, rớt mạng, sản phẩm lỗi hoặc bình luận tiêu cực), nguyên tắc vàng là giữ nhịp thở chậm, không tranh cãi cảm tính và xử lý minh bạch trong 3 bước: thừa nhận bình tĩnh, đưa ra giải pháp ngay tại chỗ (hoặc hẹn phản hồi riêng qua tin nhắn) rồi chủ động chuyển mạch về nội dung chính.',
    faqs: [
      {
        question: 'Gặp bình luận khiếm nhã hoặc công kích cá nhân khi đang live nên phản ứng thế nào?',
        answer:
          'Giữ nét mặt điềm tĩnh, không đọc to bình luận gây tiêu cực cho cả phòng live và nhờ quản trị viên ẩn/chặn nhẹ nhàng. Nếu đó là góp ý thật về sản phẩm hoặc dịch vụ, hãy cảm ơn chân thành và mời khách nhắn tin để hỗ trợ xử lý chu đáo.',
      },
      {
        question: 'Nếu đang live mà bị quên sạch ý tiếp theo thì phải làm sao?',
        answer:
          'Đừng hoảng sợ. Hãy tận dụng ngay khu vực bình luận: đọc và trả lời một câu hỏi của khán giả hoặc cầm sản phẩm lên mô tả lại chi tiết trực quan. Khoảng đệm 15–20 giây đó đủ để bạn liếc qua giấy ghi chú và lấy lại mạch nói tự nhiên.',
      },
    ],
    relatedCourseId: 'dan-chuong-trinh-mc',
    relatedServiceId: 'sv-5',
  },
};
