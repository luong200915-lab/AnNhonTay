/**
 * Kho tri thức chuyên sâu về Xã An Nhơn Tây (TP. Hồ Chí Minh) hiện nay,
 * các đơn vị tiền thân (An Nhơn Tây cũ, An Phú, Phú Mỹ Hưng), di tích, văn hóa,
 * địa lý - thiên nhiên và định hướng phát triển.
 */

export type KnowledgeScope =
  | 'an_nhon_tay_current'
  | 'an_nhon_tay_history_site'
  | 'cuchi_context'
  | 'project_12a5';

export interface KnowledgeDocument {
  id: string;
  category:
    | 'history'
    | 'geography_admin'
    | 'culture'
    | 'tourism'
    | 'people'
    | 'economy'
    | 'cuisine'
    | 'education';
  scope: KnowledgeScope;
  priorityWeight: number;
  title: string;
  keywords: string[];
  content: string;
  source: string;
  verifiedDate: string;
}

export const AN_NHON_TAY_CORE_ANCHOR = `[HỒ SƠ CỐT LÕI VỀ XÃ AN NHƠN TÂY HIỆN NAY]:
- Tên gọi & Cấp hành chính: Xã An Nhơn Tây, Thành phố Hồ Chí Minh (xã mới thành lập theo Nghị quyết số 1685/NQ-UBTVQH15 của Ủy ban Thường vụ Quốc hội, hiệu lực từ 01/07/2025). Cần phân biệt rõ: Xã An Nhơn Tây là đơn vị hành chính cấp xã hiện nay; còn "Huyện Củ Chi" là tên đơn vị hành chính cấp huyện trước khi sắp xếp (luôn giữ đúng cấp xã cho An Nhơn Tây).
- Cơ sở hợp nhất: Sáp nhập toàn bộ diện tích và dân số của 3 xã cũ thuộc huyện Củ Chi trước đây là: (1) Xã An Nhơn Tây cũ, (2) Xã An Phú, và (3) Xã Phú Mỹ Hưng.
- Quy mô sau sáp nhập: Diện tích tự nhiên 77,70 km²; dân số 40.896 người (số liệu 31/12/2024; một số thống kê cập nhật khoảng 40.896 – 41.508 người); mật độ dân số 526 người/km².
- Trụ sở & Đơn vị trực thuộc: Trụ sở UBND xã đặt tại số 1407 Tỉnh lộ 7 (khu vực ấp Chợ Củ, xã An Nhơn Tây). Địa bàn gồm 14 ấp: An Bình, An Hòa, An Phú, Ba Sòng, Bến Mương, Chợ Củ, Gò Nổi, Gót Chàng, Phú Bình, Phú Hiệp, Phú Mỹ Hưng, Phú Thuận, Xóm Mới, Xóm Thuốc.
- Vị trí & Tiếp giáp: Nằm ở cửa ngõ phía Tây Bắc TP.HCM (cách phường Bình Dương khoảng 37 km về phía Tây, cách phường Sài Gòn khoảng 47 km về phía Bắc). Phía Bắc và Đông giáp phường Tây Nam qua ranh giới sông Sài Gòn; phía Nam giáp xã Nhuận Đức; phía Tây Nam giáp xã Thái Mỹ; phía Tây Bắc giáp xã Trung Lập Thượng.`;

export const AN_NHON_TAY_DOCS: KnowledgeDocument[] = [
  // PHẠM VI 1: XÃ AN NHƠN TÂY HIỆN NAY (ƯU TIÊN CAO NHẤT)
  {
    id: 'ant-admin-1',
    category: 'geography_admin',
    scope: 'an_nhon_tay_current',
    priorityWeight: 25,
    title: 'Tổng quan Xã An Nhơn Tây hiện nay và quá trình hình thành theo Nghị quyết 1685/NQ-UBTVQH15',
    keywords: [
      'an nhon tay',
      'xa an nhon tay',
      'an nhon tay la gi',
      'hinh thanh',
      'sap nhap',
      'hop nhat',
      'don vi hanh chinh',
      'nghi quyet 1685',
      '1685/nq-ubtvqh15',
      'phu my hung',
      'an phu',
      '14 ap',
      '77,7',
      '77.7',
      '40896',
      '40.896',
      'tru so',
      'tinh lo 7',
      'cho cu',
    ],
    content: `Xã An Nhơn Tây là đơn vị hành chính cấp xã thuộc Thành phố Hồ Chí Minh, tọa lạc ở vùng cửa ngõ phía Tây Bắc Thành phố (thuộc địa bàn huyện Củ Chi trước đây).

1. Cơ sở pháp lý và quá trình hình thành sau sắp xếp ĐVHC:
- Theo khoản 126 Điều 1 Nghị quyết số 1685/NQ-UBTVQH15 của Ủy ban Thường vụ Quốc hội về việc sắp xếp các đơn vị hành chính cấp xã của TP. Hồ Chí Minh (có hiệu lực từ ngày 01/07/2025), xã An Nhơn Tây mới được thành lập trên cơ sở hợp nhất toàn bộ diện tích tự nhiên và quy mô dân số của 3 xã tiền thân:
  + Xã An Nhơn Tây (cũ)
  + Xã Phú Mỹ Hưng (cũ)
  + Xã An Phú (cũ)
- Lưu ý phân biệt cấp hành chính: An Nhơn Tây là CẤP XÃ trực thuộc TP.HCM theo mô hình hành chính mới sau sắp xếp năm 2025; luôn phân biệt rõ với "huyện Củ Chi" trước đây (đơn vị cấp huyện bao gồm 21 xã/thị trấn cũ).

2. Quy mô diện tích, dân số và bộ máy cơ sở:
- Tổng diện tích tự nhiên: 77,70 km² (là một trong những xã có diện tích lớn nhất khu vực Tây Bắc TP.HCM sau sắp xếp).
- Quy mô dân số: 40.896 người (số liệu thống kê 31/12/2024; một số thống kê hành chính giai đoạn sáp nhập ghi nhận khoảng 40.896 – 41.508 người), mật độ dân số đạt 526 người/km².
- Trụ sở UBND xã An Nhơn Tây đặt tại số 1407 Tỉnh lộ 7, khu vực ấp Chợ Củ.
- Hệ thống 14 ấp trực thuộc sau sắp xếp: An Bình, An Hòa, An Phú, Ba Sòng, Bến Mương, Chợ Củ, Gò Nổi, Gót Chàng, Phú Bình, Phú Hiệp, Phú Mỹ Hưng, Phú Thuận, Xóm Mới, Xóm Thuốc.`,
    source: 'Nghị quyết số 1685/NQ-UBTVQH15, Đề án sắp xếp ĐVHC UBND TP.HCM & Cổng TTĐT Xã An Nhơn Tây',
    verifiedDate: '2025',
  },
  {
    id: 'ant-geo-1',
    category: 'geography_admin',
    scope: 'an_nhon_tay_current',
    priorityWeight: 22,
    title: 'Vị trí địa lý, ranh giới, địa hình, đất đai và thủy hệ Xã An Nhơn Tây',
    keywords: [
      'dia ly',
      'vi tri',
      'ranh gioi',
      'tiep giap',
      'dia hinh',
      'dat dai',
      'dia chat',
      'da ong',
      'laterite',
      'song sai gon',
      'rach bu cap',
      'kenh dong',
      'thien nhien',
      'yeu to thien nhien',
      'tu nhien',
      'canh quan',
      'moi truong',
      'tinh lo 7',
      'tinh lo 15',
      'giao thong',
    ],
    content: `Xã An Nhơn Tây sở hữu vị trí địa chiến lược đặc biệt ở phía Tây Bắc TP. Hồ Chí Minh, là cầu nối tự nhiên giữa TP.HCM với khu vực Bình Dương cũ (nay thuộc phường Tây Nam qua sông Sài Gòn) và tỉnh Tây Ninh.

1. Vị trí và ranh giới tiếp giáp hiện nay:
- Khoảng cách vùng: Cách phường Bình Dương khoảng 37 km về phía Tây và cách phường Sài Gòn khoảng 47 km về phía Bắc.
- Phía Bắc và phía Đông: Giáp phường Tây Nam với ranh giới tự nhiên là sông Sài Gòn (trải dài dọc hữu ngạn sông Sài Gòn).
- Phía Nam: Giáp xã Nhuận Đức.
- Phía Tây Nam: Giáp xã Thái Mỹ.
- Phía Tây Bắc: Giáp xã Trung Lập Thượng.

2. Đặc điểm địa hình và thổ nhưỡng (Đất Thép):
- Địa hình: Thuộc vùng bán sơn địa đồi gò chuyển tiếp từ cao nguyên Đông Nam Bộ xuống đồng bằng sông Cửu Long, lượn sóng nhẹ và cao ráo (cao độ trung bình vùng Bắc Củ Chi cũ từ 8m – 35m so với mực nước biển, không bị ngập úng triều cường như vùng nội đô).
- Địa chất – đất đai: Lớp mặt là đất xám phù sa cổ, bên dưới là tầng đất sét pha đá ong (Laterite) và sỏi đỏ phong hóa giàu oxit sắt. Đặc tính khoa học độc đáo: khi có độ ẩm sâu trong lòng đất, đất dẻo vừa phải nên dễ dùng cuốc chim đào khoét; khi tiếp xúc không khí khô ráo, vách đất thoát ẩm và kết khối rắn chắc như xi măng tự nhiên — lý do cốt lõi giúp hệ thống địa đạo Bến Dược không cần bê tông cốt thép vẫn đứng vững qua bom đạn.

3. Hệ thống sông rạch, thủy lợi và tác động tự nhiên:
- Sông Sài Gòn chạy dọc rìa Bắc và Đông tạo bãi bồi ven sông, nguồn phù sa, khí hậu điều hòa và hành lang giao thông – du lịch đường sông.
- Hệ thống rạch tự nhiên (tiêu biểu là Rạch Bù Cạp thông ra sông Sài Gòn) phủ xanh bởi rặng dừa nước bản địa, giữ vai trò tiêu thoát nước tự nhiên và tạo cảnh quan miệt vườn nguyên sơ.
- Hệ thống thủy nông Kênh Đông (thuộc công trình Dầu Tiếng – Kênh Đông xây dựng sau năm 1975, đặc biệt từ thập niên 1980): Mạng lưới kênh chính và kênh nhánh dẫn nước ngọt xuyên qua địa bàn An Nhơn Tây – Phú Mỹ Hưng cũ, biến vùng đất từng bị nhiễm phèn, hoang hóa và cày xới bởi bom đạn thành vùng chuyên canh lúa, rau an toàn VietGAP, cây ăn trái và đồng cỏ chăn nuôi bò sữa.

4. Giao thông huyết mạch:
- Tỉnh lộ 7 (Đường Tỉnh 7): Trục xương sống chạy ngang qua địa bàn xã (kết nối khu vực trụ sở UBND xã tại ấp Chợ Củ, cụm Đền Bến Dược và hướng đi Tây Ninh).
- Tỉnh lộ 15 (Đường Tỉnh 15): Trục đường dọc chiến lược xuyên qua địa bàn xã An Nhơn Tây (nơi tọa lạc Nghĩa trang Liệt sĩ Củ Chi) nối từ Hóc Môn – Quận 12 lên vùng căn cứ Bến Dược và vượt sông qua Bến Cát.`,
    source: 'Tổng quan Địa lý UBND TP.HCM, Sở Tài nguyên & Môi trường, Cổng TTĐT Xã An Nhơn Tây',
    verifiedDate: '2025',
  },
  {
    id: 'ant-hist-timeline',
    category: 'history',
    scope: 'an_nhon_tay_history_site',
    priorityWeight: 22,
    title: 'Lịch sử vùng đất An Nhơn Tây và các khu vực tiền thân qua từng giai đoạn (1698 – 2025)',
    keywords: [
      'lich su an nhon tay',
      'giai doan lich su',
      'tien than',
      'an phu',
      'phu my hung',
      'khang chien',
      'chong phap',
      'chong my',
      'tam giac sat',
      'cedar falls',
      'can cu dia',
      'khu uy',
      'sai gon gia dinh',
      'dat thep thanh dong',
      'hoc mon',
      'gia dinh',
      '1948',
      '1967',
      '1975',
    ],
    content: `Lịch sử xã An Nhơn Tây hiện nay là sự tiếp nối liền mạch của 3 vùng đất tiền thân giàu truyền thống cách mạng ở Bắc Củ Chi: An Nhơn Tây (cũ), Phú Mỹ Hưng và An Phú.

1. Thời kỳ khai phá, phong kiến và thuộc địa (1698 – 1945):
- Từ công cuộc mở cõi phương Nam (1698, thời Nguyễn Hữu Cảnh lập phủ Gia Định), vùng đất này thuộc tổng Bình Dương, huyện Tân Bình, phủ Gia Định.
- Thời Pháp thuộc (1880 – 1944): Thôn An Nhơn Tây và các làng lân cận lần lượt thuộc hạt Sài Gòn, sau thuộc quận Hóc Môn, tỉnh Gia Định. Người dân thuần nông chất phác nhưng kiên cường, sớm nuôi giấu cán bộ và xây dựng cơ sở cách mạng tiền khởi nghĩa.

2. Thời kỳ Kháng chiến chống thực dân Pháp (1945 – 1954):
- Từ năm 1946–1948, hưởng ứng phong trào đào hầm bí mật khởi phát ở Củ Chi, nhân dân vùng An Nhơn Tây – Phú Mỹ Hưng – An Phú đào các đoạn hầm ngầm, công sự cá nhân để che chở du kích, cất giấu vũ khí, bám trụ ngay trong lòng vùng địch kiểm soát.
- Khu vực Bến Dược (bên bờ sông Sài Gòn thuộc Phú Mỹ Hưng cũ, nay thuộc An Nhơn Tây) ghi dấu nhiều trận phục kích tàu chiến và đồn bốt Pháp dọc tuyến sông Sài Gòn – Tỉnh lộ 15.

3. Thời kỳ Kháng chiến chống Mỹ (1954 – 1975) — Trung tâm vùng "Đất Thép Thành Đồng":
- Giai đoạn 1961–1965: Sau Đồng Khởi 1960, vùng giải phóng Bắc Củ Chi mở rộng liên hoàn. Tại khu vực Phú Mỹ Hưng – An Nhơn Tây – An Phú (thuộc vành đai Bắc Củ Chi sát khu vực "Tam giác sắt"), hệ thống Địa đạo Bến Dược được đào 3 tầng kiên cố, trở thành căn cứ đầu não của Khu ủy và Bộ Tư lệnh Quân khu Sài Gòn – Chợ Lớn – Gia Định.
- Các tuyến Tỉnh lộ 7, Tỉnh lộ 15, Ngã ba Dược (ấp Phú Hiệp) và các ấp Phú Hiệp, An Phú, Bến Mương trở thành "tọa độ lửa" hứng chịu bom B.52, chất độc hóa học và các cuộc hành quân càn quét lớn của Mỹ – VNCH (như chiến dịch Crimp năm 1966, Cedar Falls năm 1967). Quân dân địa phương bám trụ bằng chiến thuật địa đạo kết hợp hầm chông, mìn tự tạo, súng chống tăng, bắn rơi trực thăng và chặn đánh xe bọc thép M.113.
- Ngày 17/9/1967: Quân và dân vùng Đất Thép được phong tặng danh hiệu cao quý "Đất Thép Thành Đồng". Mùa Xuân 1968 và Chiến dịch Hồ Chí Minh 1975, vùng căn cứ An Nhơn Tây – Bến Dược là bàn đạp xuất phát quan trọng tiến vào giải phóng Sài Gòn.

4. Thời kỳ sau 1975 đến giai đoạn đổi mới & sáp nhập (1975 – 2025):
- 1975–1976: Sau ngày 30/4/1975, quận Phú Hòa (Bình Dương) và quận Củ Chi (Hậu Nghĩa) hợp nhất thành huyện Củ Chi trực thuộc TP.HCM. Ba xã An Nhơn Tây, An Phú, Phú Mỹ Hưng bắt tay rà phá bom mìn, phục hóa đất hoang và đào Kênh Đông (thập niên 1980) để hồi sinh sản xuất nông nghiệp.
- 1993–1995: Xây dựng và khánh thành Đền Tưởng niệm Liệt sĩ Bến Dược tại ấp Phú Hiệp.
- 23/12/2015: Quần thể Địa đạo Củ Chi (trọng tâm cơ sở Bến Dược tại xã An Nhơn Tây hiện nay) được xếp hạng Di tích Quốc gia Đặc biệt (Quyết định 2367/QĐ-TTg).
- 2020: Xã An Nhơn Tây đạt chuẩn Xã Nông thôn mới nâng cao.
- 2022–2025: Tiên phong xây dựng Không gian Văn hóa Hồ Chí Minh (Chùa Hoằng Linh 11/2022, trường học 2023–2025) và chính thức hợp nhất 3 xã (An Nhơn Tây, An Phú, Phú Mỹ Hưng) thành Xã An Nhơn Tây mới từ 01/07/2025 theo Nghị quyết 1685/NQ-UBTVQH15.`,
    source: 'Lịch sử Đảng bộ & Di tích Củ Chi, Cục Di sản Văn hóa, Báo Quân khu 7, Đề án ĐVHC TP.HCM',
    verifiedDate: '2025',
  },
  {
    id: 'ant-site-ben-duoc',
    category: 'history',
    scope: 'an_nhon_tay_history_site',
    priorityWeight: 22,
    title: 'Khu Di tích Địa đạo Bến Dược và Đền Tưởng niệm Liệt sĩ Bến Dược tại Xã An Nhơn Tây',
    keywords: [
      'ben duoc',
      'den ben duoc',
      'dia dao ben duoc',
      'dia dao cu chi',
      'phu hiep',
      'ap phu hiep',
      'tran van giau',
      '44752',
      '44.752',
      '44520',
      '44.520',
      'thap 9 tang',
      'bep hoang cam',
      'nga ba duoc',
      'di tich quoc gia dac biet',
    ],
    content: `Khu Di tích Địa đạo Bến Dược và Đền Tưởng niệm Liệt sĩ Bến Dược là cụm di tích lịch sử – văn hóa – tâm linh trọng điểm tọa lạc trực tiếp trên địa bàn xã An Nhơn Tây hiện nay (cụ thể tại ấp Phú Hiệp, thuộc xã Phú Mỹ Hưng cũ trước khi sáp nhập vào xã An Nhơn Tây).

1. Nguồn gốc tên gọi & Vị trí:
- Tên gọi "Bến Dược" bắt nguồn từ bến đò, bến ghe xuồng dân sinh lâu đời bên hữu ngạn sông Sài Gòn, gắn với Ngã ba Dược tại ấp Phú Hiệp.
- Nằm cách trung tâm TP.HCM khoảng 70 km về phía Tây Bắc, kết nối thuận tiện qua Tỉnh lộ 15 và Tỉnh lộ 7.

2. Cụm Địa đạo Bến Dược (Cơ sở chỉ huy chiến lược):
- Vai trò lịch sử: Là căn cứ đầu não của Khu ủy và Bộ Tư lệnh Quân khu Sài Gòn – Chợ Lớn – Gia Định trong kháng chiến chống Mỹ (khác với Bến Đình là căn cứ của Huyện ủy Củ Chi).
- Kiến trúc ngầm 3 tầng độc đáo: Tầng 1 sâu ~3m chống pháo và sức nặng xe tăng; Tầng 2 sâu ~6m chống bom cỡ nhỏ; Tầng 3 sâu 8–12m chống bom xuyên lớn. Bên trong có phòng họp Bộ Tư lệnh, bệnh xá dã chiến, giếng nước, xưởng chế tạo vũ khí và bếp Hoàng Cầm giấu khói qua rãnh đất.
- Không gian hiện nay: Còn giữ được nhiều mảng rừng chồi nguyên sinh, hồ mô phỏng Biển Đông và mô hình tái hiện đời sống chiến đấu của chiến sĩ vùng Đất Thép.
- Xếp hạng: Thuộc quần thể Di tích Quốc gia Đặc biệt theo Quyết định số 2367/QĐ-TTg ngày 23/12/2015.

3. Đền Tưởng niệm Liệt sĩ Bến Dược:
- Quá trình xây dựng: Khởi công ngày 19/5/1993, khánh thành giai đoạn 1 ngày 19/12/1995 bên bờ sông Sài Gòn.
- Kiến trúc: Mang đậm kiến trúc truyền thống Việt Nam với cổng tam quan, nhà văn bia và tháp 9 tầng cao 39m. Bài văn bia bất hủ do cố Giáo sư Trần Văn Giàu phụng thảo khắc họa khí phách: "Máu đọng ngàn năm chưa dễ xóa / Bia truyền muôn thuở mãi còn ghi".
- Ý nghĩa tri ân: Ngôi đền thờ Chủ tịch Hồ Chí Minh, các Mẹ Việt Nam Anh hùng và khắc danh 44.752 anh hùng liệt sĩ (theo số liệu cập nhật của Ủy ban MTTQ Việt Nam TP.HCM năm 2024 là 44.520 liệt sĩ, trong đó có 9.322 liệt sĩ quê ở 40 tỉnh, thành cả nước) đã hy sinh trên chiến trường Sài Gòn – Chợ Lớn – Gia Định.
- Giá trị giáo dục & tham quan: Mở cửa 07:00 – 17:00 hằng ngày; vào viếng Đền Bến Dược miễn phí; tham quan cụm địa đạo có vé tham khảo (khoảng 35.000 VNĐ/khách Việt Nam; có chính sách ưu đãi học sinh, sinh viên, cựu chiến binh).`,
    source: 'Ban Quản lý Khu Di tích Lịch sử Địa đạo Củ Chi (diadaocuchi.com.vn), Cục Di sản Văn hóa & Ủy ban MTTQ VN TP.HCM',
    verifiedDate: '2025',
  },
  {
    id: 'ant-site-ben-dinh',
    category: 'history',
    scope: 'cuchi_context',
    priorityWeight: 16,
    title: 'Địa đạo Bến Đình — Căn cứ Huyện ủy Củ Chi (Vị trí lân cận xã An Nhơn Tây)',
    keywords: [
      'ben dinh',
      'dia dao ben dinh',
      'nhuan duc',
      'huyen uy cu chi',
      'so sanh ben duoc ben dinh',
      'ben cat',
    ],
    content: `Địa đạo Bến Đình là một trong hai cụm tham quan chính thuộc quần thể Di tích Quốc gia Đặc biệt Địa đạo Củ Chi, có mối liên hệ lịch sử mật thiết nhưng khác ranh giới hành chính với Bến Dược của xã An Nhơn Tây:

1. Vị trí chính xác & Phân biệt hành chính:
- Địa chỉ: Tọa lạc tại ấp Bến Đình, xã Nhuận Đức, TP. Hồ Chí Minh (nằm dọc tuyến Tỉnh lộ 15 bên bờ sông Sài Gòn, tiếp giáp phía Nam xã An Nhơn Tây — tức nằm NGOÀI ranh giới hành chính xã An Nhơn Tây hiện nay).
- Cách trung tâm TP.HCM khoảng 50 km về phía Tây Bắc (gần trung tâm thành phố hơn Bến Dược khoảng 13–20 km), diện tích khuôn viên khoảng 17 ha.

2. Lịch sử hình thành & Vai trò chiến lược:
- Khởi nguồn từ phong trào đào hầm bí mật thời kháng chiến chống Pháp (1946–1948), sau được mở rộng thành mạng lưới 2–3 tầng liên hoàn trong kháng chiến chống Mỹ.
- Vai trò: Là căn cứ lãnh đạo của Huyện ủy Củ Chi (khác với Bến Dược ở xã An Nhơn Tây là căn cứ cấp Khu ủy Sài Gòn – Gia Định).
- Đường hầm có phòng họp, nơi học tập, bệnh xá dã chiến, cửa thông hơi ngụy trang và các nhánh chính hướng mở ra sông Sài Gòn để lực lượng có thể cơ động vượt sông sang vùng căn cứ Bến Cát khi khẩn cấp. Ghi dấu nhiều chiến công trong Tết Mậu Thân 1968 và Xuân 1975.

3. Đặc điểm tham quan & So sánh với Bến Dược (xã An Nhơn Tây):
- Bến Đình thuận tiện di chuyển ngắn ngày từ nội đô TP.HCM, nổi bật với khu tái hiện hố chông mìn, bẫy ngầm thời chiến và khu bắn súng thể thao quốc phòng (giá vé tham khảo 35.000 VNĐ khách Việt Nam / 125.000 VNĐ khách quốc tế, mở cửa 07:00 – 17:00).
- Trong khi đó, Địa đạo & Đền Bến Dược nằm ngay trong xã An Nhơn Tây, quy mô rộng lớn hơn, bảo tồn rừng chồi nguyên sinh và là trung tâm tưởng niệm lớn nhất Nam Bộ.`,
    source: 'Ban Quản lý Khu Di tích Lịch sử Địa đạo Củ Chi & Dữ liệu Bản đồ số An Nhơn Tây',
    verifiedDate: '2025',
  },
  {
    id: 'ant-site-nghia-trang',
    category: 'history',
    scope: 'an_nhon_tay_history_site',
    priorityWeight: 20,
    title: 'Nghĩa trang Liệt sĩ huyện Củ Chi tại Xã An Nhơn Tây',
    keywords: [
      'nghia trang',
      'nghia trang liet si',
      'nghia trang cu chi',
      'dia danh lich su',
      'dia danh',
      'di tich',
      'dia chi do',
      'tinh lo 15',
      '8000',
      '8.000',
      '9,4 ha',
      '9.4',
      'uong nuoc nho nguon',
    ],
    content: `Nghĩa trang Liệt sĩ huyện Củ Chi là địa chỉ đỏ tâm linh và lịch sử đặc biệt quan trọng nằm ngay trên địa bàn xã An Nhơn Tây hiện nay.

1. Vị trí và quy mô:
- Địa chỉ: Mặt tiền tuyến đường Tỉnh lộ 15, xã An Nhơn Tây, TP. Hồ Chí Minh (mở cửa 07:00 – 17:00 hằng ngày, vào viếng miễn phí).
- Diện tích: 9,4 hecta (được trùng tu, nâng cấp và mở rộng khang trang vào giai đoạn 2011 – 2012).
- Quy mô phần mộ: Nơi an nghỉ của gần 8.000 phần mộ anh hùng liệt sĩ (gồm gần 5.000 phần mộ có đầy đủ danh tính, quê quán từ khắp mọi miền Tổ quốc và hơn 3.000 phần mộ liệt sĩ chưa xác định được thông tin).

2. Kiến trúc, ý nghĩa lịch sử và giáo dục:
- Các dãy mộ phần thẳng tắp trải dài trong không gian xanh mát, trang nghiêm, đồng loạt hướng về Đài tưởng niệm Tổ quốc ghi công uy nghiêm và khu nhà thờ, bia ghi danh các liệt sĩ chưa xác định danh tính.
- Là điểm tựa tinh thần cho thân nhân các gia đình chính sách tìm về thăm viếng và là "bài học lịch sử không lời" giáo dục thế hệ trẻ xã An Nhơn Tây về truyền thống "Uống nước nhớ nguồn" và giá trị của hòa bình.`,
    source: 'Cổng TTĐT TP.HCM, Ban Quản lý Nghĩa trang & Tư liệu Nghiên cứu Lớp 12A5',
    verifiedDate: '2025',
  },
  {
    id: 'ant-hcm-space',
    category: 'culture',
    scope: 'an_nhon_tay_history_site',
    priorityWeight: 24,
    title: 'Không gian Văn hóa Hồ Chí Minh tại Xã An Nhơn Tây',
    keywords: [
      'khong gian van hoa ho chi minh',
      'khong gian ho chi minh',
      'bac ho',
      'ho chi minh',
      'chua hoang linh',
      'thpt an nhon tay',
      'mam non an nhon tay',
      'hoang linh',
      'ton giao',
      'giao duc',
    ],
    content: `Tại xã An Nhơn Tây, việc xây dựng "Không gian văn hóa Hồ Chí Minh" được triển khai thực chất, gắn kết chặt chẽ giữa cơ sở tôn giáo, nhà trường và di tích lịch sử với đời sống cộng đồng địa phương:

1. Các điểm Không gian Văn hóa Hồ Chí Minh tiêu biểu đã xác minh tại xã:
- Chùa Hoằng Linh (tọa lạc tại ấp Chợ Củ, xã An Nhơn Tây): Khánh thành ngày 11/11/2022, là một trong những cơ sở Phật giáo tiên phong trên địa bàn TP.HCM xây dựng Không gian văn hóa Hồ Chí Minh (do Ủy ban MTTQ Việt Nam phối hợp chính quyền xã và Ban Trị sự GHPGVN tổ chức). Không gian trưng bày hình ảnh, sách báo, thước phim về Bác Hồ gắn với lời dạy về đại đoàn kết dân tộc, tinh thần "hộ quốc an dân", "tốt đời đẹp đạo", phục vụ đồng bào Phật tử và nhân dân tham quan vào các ngày lễ, rằm, mùng Một.
- Trường THPT An Nhơn Tây: Khánh thành ngày 31/03/2023 và duy trì kế hoạch xuyên suốt năm học 2024–2025; trở thành không gian học tập trực quan phục vụ giảng dạy lịch sử, sinh hoạt Chi bộ và hoạt động Đoàn – Đội cho học sinh vùng Đất Thép.
- Trường Mầm non An Nhơn Tây (2024–2025): Xây dựng góc trưng bày tranh ảnh, câu chuyện về Bác phù hợp lứa tuổi mầm non kết hợp chuyển đổi số, giới thiệu sách điện tử "Những tấm gương bình dị tỏa sáng giữa đời thường".
- Khu Di tích Địa đạo Bến Dược & Công sở xã: Lưu giữ tư liệu lịch sử và lan tỏa giá trị tư tưởng Hồ Chí Minh cho du khách, cán bộ và nhân dân.

2. Ý nghĩa đối với xã An Nhơn Tây hiện nay:
- Biến tư tưởng, đạo đức, phong cách Hồ Chí Minh thành nếp sống văn hóa tự nhiên trong trường học, cơ sở tín ngưỡng và 14 ấp dân cư.
- Gắn kết chặt chẽ giữa chính quyền, đoàn thể, cơ sở tôn giáo và nhân dân, tạo nền tảng tinh thần vững chắc khi xã bước vào giai đoạn phát triển mới nhiệm kỳ 2025–2030.`,
    source: 'Báo Giác Ngộ, Cổng TTĐT TP.HCM, Trường THPT An Nhơn Tây & Trường Mầm non An Nhơn Tây (Sở GD&ĐT TP.HCM)',
    verifiedDate: '2025',
  },
  {
    id: 'ant-culture-life',
    category: 'culture',
    scope: 'an_nhon_tay_current',
    priorityWeight: 22,
    title: 'Văn hóa, con người, làng nghề truyền thống và đời sống cộng đồng tại Xã An Nhơn Tây',
    keywords: [
      'van hoa',
      'con nguoi',
      'doi song',
      'truyen thong',
      'phong tuc',
      'tap quan',
      'cong dong',
      'lang nghe',
      'dan dat',
      'ap got chang',
      'got chang',
      'don ca tai tu',
      'sac mau lang que',
      'thu nhap',
      'nong thon moi',
      'an sinh',
    ],
    content: `Văn hóa và đời sống người dân xã An Nhơn Tây mang đậm cốt cách mộc mạc, nghĩa tình của vùng nông thôn Nam Bộ kết hợp với khí chất kiên cường của vùng căn cứ "Đất Thép Thành Đồng".

1. Đặc trưng văn hóa truyền thống và tinh thần cộng đồng:
- Truyền thống cách mạng và đạo lý "Uống nước nhớ nguồn": Gắn bó mật thiết với các hoạt động tri ân tại Đền Bến Dược, Nghĩa trang Liệt sĩ Củ Chi và phong trào Không gian văn hóa Hồ Chí Minh trong khu dân cư, trường học, chùa chiền (Chùa Hoằng Linh).
- Nghệ thuật dân gian: Lưu giữ di sản phi vật thể UNESCO **Đờn ca tài tử Nam Bộ** thông qua các câu lạc bộ sinh hoạt văn nghệ quần chúng tại các ấp.
- Văn hóa làng quê chuyển mình: Giao thoa hài hòa giữa nếp sống làng xóm gắn bó qua các ấp truyền thống (Chợ Củ, Gót Chàng, Phú Hiệp, Bến Mương, An Phú...) với tác phong đô thị văn minh, chuyển đổi số cộng đồng.

2. Nghề thủ công truyền thống tiêu biểu tại xã — Làng nghề đan đát Ấp Gót Chàng:
- Tồn tại qua nhiều thế hệ tại ấp Gót Chàng, xã An Nhơn Tây.
- Quy trình & sản phẩm: Nghệ nhân tận dụng nguồn tre già, trúc, nứa bản địa để thực hiện hoàn toàn thủ công từ khâu chọn tre, chẻ nan, chuốt nan đến đan hoa văn, cạp vành, tạo ra rổ, rá, rế, nia, sàng, thúng và giỏ tráp bền đẹp.
- Bảo tồn hiện đại: Địa phương đã thành lập **Tổ hợp tác đan đát ấp Gót Chàng**, ứng dụng chuyển đổi số quảng bá sản phẩm và kết nối vào tour trải nghiệm "Sắc màu làng quê" cho học sinh, du khách (phân biệt với nghề bánh tráng Phú Hòa Đông hoặc đan lát Thái Mỹ ở các xã lân cận).

3. Đời sống dân cư và chỉ tiêu an sinh xã hội đã xác minh:
- Xã An Nhơn Tây đã đạt chuẩn **Xã Nông thôn mới nâng cao** (từ năm 2020) và duy trì vững chắc các chỉ tiêu an sinh.
- Thu nhập bình quân đầu người đạt **trên 75 triệu đồng/người/năm**.
- 100% hộ dân được sử dụng nước sạch và điện lưới quốc gia; tỷ lệ hộ nghèo giảm sâu theo chuẩn nghèo đa chiều; trên 70% lực lượng lao động thuộc khu vực phi nông nghiệp hoặc đã qua đào tạo.`,
    source: 'UBND TP.HCM, Báo Dân Việt, Tổ hợp tác đan đát Ấp Gót Chàng & Sở Văn hóa Thể thao TP.HCM',
    verifiedDate: '2025',
  },
  {
    id: 'ant-cuisine',
    category: 'cuisine',
    scope: 'an_nhon_tay_current',
    priorityWeight: 18,
    title: 'Ẩm thực đặc trưng và sản vật địa phương tại Xã An Nhơn Tây',
    keywords: [
      'am thuc',
      'dac san',
      'mon an',
      'banh xeo',
      'banh xeo bep trau',
      'sac mau lang que',
      'cu mi',
      'khoai mi',
      'nuoc cot dua',
      'muoi me',
      'bo to',
      'rau rung',
      'ca nuong trui',
    ],
    content: `Ẩm thực xã An Nhơn Tây phản ánh chân thực sự giao thoa giữa ký ức kháng chiến vùng Đất Thép và sản vật miệt vườn ven sông Sài Gòn:

1. Bánh xèo bếp trấu (Điểm nhấn mô hình du lịch cộng đồng "Sắc màu làng quê"):
- Khác biệt độc đáo: Người dân An Nhơn Tây dùng lò đất đun bằng vỏ trấu và củi khô; nhiệt tro trấu âm ỉ giữ chảo gang nóng đều giúp vỏ bánh vàng ươm, giòn rụm và thoang thoảng hương khói bếp đồng quê.
- Nguyên liệu bản địa: Bột gạo xay pha nước cốt dừa và bột nghệ; nhân bánh gồm tép đồng, thịt ba rọi, đậu xanh, giá đỗ hoặc măng tươi địa phương, ăn kèm rổ rau vườn và rau rừng hái tại chỗ. Du khách có thể trực tiếp ngồi bên bếp trấu tự tay đổ bánh.

2. Củ mì (Khoai mì) hấp nước cốt dừa chấm muối mè:
- Nguồn gốc lịch sử: Trong những năm tháng chiến tranh ác liệt ở căn cứ An Nhơn Tây – Bến Dược, khoai mì là lương thực cứu đói chủ lực nuôi sống bộ đội và du kích dưới lòng địa đạo.
- Ngày nay trở thành đặc sản ký ức quen thuộc tại khu vực Bến Dược, hấp cùng lá dứa và nước cốt dừa béo thơm, chấm muối mè rang giã nhỏ.

3. Ẩm thực miệt vườn ven Rạch Bù Cạp & Bò tơ vùng Củ Chi:
- Dọc vùng sinh thái Rạch Bù Cạp có các món đồng quê như cá nướng trui, gỏi ngó sen tôm thịt, trái cây hái tại vườn; cùng đặc sản vùng Đất Thép là thịt bò tơ (bê 5–6 tháng tuổi) cuộn bánh tráng và rau rừng sông Sài Gòn.`,
    source: 'Tạp chí Du lịch TP.HCM, Sở Du lịch TP.HCM & Du lịch cộng đồng Sắc màu làng quê An Nhơn Tây',
    verifiedDate: '2025',
  },
  {
    id: 'ant-eco-tourism',
    category: 'tourism',
    scope: 'an_nhon_tay_current',
    priorityWeight: 22,
    title: 'Hệ thống điểm du lịch sinh thái, văn hóa và tiềm năng du lịch Xã An Nhơn Tây',
    keywords: [
      'du lich',
      'tiem nang du lich',
      'tham quan',
      'diem den',
      'green noen',
      'nong trang xanh',
      'mot thoang viet nam',
      'rach bu cap',
      'nong trai hoa lua',
      'sac mau lang que',
      'an phu',
      'du lich cong dong',
      'du lich duong song',
    ],
    content: `Sau khi hợp nhất 3 xã An Nhơn Tây, An Phú và Phú Mỹ Hưng, xã An Nhơn Tây mới hội tụ mật độ tài nguyên du lịch lịch sử – văn hóa – sinh thái hàng đầu Tây Bắc TP.HCM:

1. Các điểm tham quan, du lịch tiêu biểu nằm trên địa bàn xã An Nhơn Tây hiện nay:
- Cụm Di tích Quốc gia Đặc biệt Địa đạo Bến Dược & Đền Tưởng niệm Liệt sĩ Bến Dược (ấp Phú Hiệp): Trung tâm du lịch về nguồn, giáo dục truyền thống cấp quốc gia.
- Nghĩa trang Liệt sĩ huyện Củ Chi (mặt tiền Tỉnh lộ 15): Địa chỉ đỏ tưởng niệm gần 8.000 liệt sĩ.
- Khu du lịch sinh thái Nông Trang Xanh (Green Noen, thành lập từ 2010, quy mô >20 ha): Mô hình trang trại kết hợp nông nghiệp sạch theo phong cách Nhật – Hàn (trồng nấm linh chi/bào ngư/nấm mèo, vắt sữa bò, chăm sóc cừu/dê/ngựa, vườn lan Mokara, dưa lưới nhà màng, tát mương bắt cá, đi xe trâu/xe điện) và Nông trại Hoa Lúa.
- Làng du lịch Một Thoáng Việt Nam (109 Nguyễn Thị Sửa, ấp Phú Bình, thuộc xã An Phú cũ — nay nằm trong xã An Nhơn Tây mới): Diện tích >20 ha ven rạch Bò Cạp và sông Sài Gòn; do bà Trần Thị Tuyết Nga kiến thiết gần 20 năm từ vùng đất sình lầy hố bom (mở cửa Tết 2010, nâng cấp mở lại năm 2021). Là "bảo tàng sống" tái hiện Đồi trứng Lạc Long Quân – Âu Cơ, cột cờ đất 63 tỉnh thành, cổ vật từ thời Đông Sơn – Sa Huỳnh – Óc Eo và hàng chục làng nghề 3 miền (dệt lụa, giấy dó, gốm, đan lát).
- Tuyến sinh thái cộng đồng Rạch Bù Cạp & "Sắc màu làng quê" (kết hợp Làng nghề đan đát ấp Gót Chàng): Chèo xuồng ba lá dưới tán dừa nước, câu cá, trải nghiệm đổ bánh xèo bếp trấu và giao lưu đờn ca tài tử.

2. Phân tích tiềm năng phát triển du lịch An Nhơn Tây:
- Lợi thế kết hợp đa tầng: Khác với nhiều địa phương chỉ có du lịch thuần nghỉ dưỡng hoặc thuần di tích, An Nhơn Tây có khả năng liên kết chuỗi khép kín trong bán kính gần: Về nguồn (Địa đạo & Đền Bến Dược) → Sinh thái sông nước (Rạch Bù Cạp, du lịch đường sông Sài Gòn) → Nông trại giáo dục (Green Noen, Hoa Lúa) → Văn hóa di sản 3 miền & làng nghề (Một Thoáng Việt Nam, ấp Gót Chàng).
- Quỹ đất rộng (77,70 km²), cảnh quan xanh mát ven sông Sài Gòn và hạ tầng kết nối trực tiếp Tỉnh lộ 7, Tỉnh lộ 15 giúp xã giữ vai trò "lá phổi xanh" và cực tăng trưởng du lịch sinh thái – lịch sử cửa ngõ Tây Bắc TP.HCM.`,
    source: 'Sở Du lịch TP.HCM (visithcmc.vn), Báo Thanh Niên, Cổng TTĐT TP.HCM & Dữ liệu Website 12A5',
    verifiedDate: '2026',
  },
  {
    id: 'ant-economy-dev',
    category: 'economy',
    scope: 'an_nhon_tay_current',
    priorityWeight: 22,
    title: 'Kinh tế, nông nghiệp công nghệ cao và định hướng phát triển Xã An Nhơn Tây',
    keywords: [
      'kinh te',
      'phat trien',
      'dinh huong',
      'tuong lai',
      'quy hoach',
      'nong nghiep',
      'vietgap',
      'bo sua',
      'tang truong',
      'chuyen dich',
      'chuyen doi so',
      'cho so',
      'do thi hoa',
      'ben vung',
      '2025-2030',
      'vanh dai sinh thai',
    ],
    content: `Sau khi thành lập đơn vị hành chính mới với quy mô 77,70 km² và hơn 40.896 dân, kinh tế – xã hội xã An Nhơn Tây đang chuyển dịch rõ nét theo hướng nông nghiệp đô thị sinh thái kết hợp thương mại – dịch vụ – du lịch và chuyển đổi số:

1. Các chỉ tiêu kinh tế – xã hội đã được xác minh (UBND TP.HCM):
- Tốc độ tăng trưởng kinh tế duy trì ổn định ở mức trên 10%/năm; thu ngân sách đạt và vượt chỉ tiêu kế hoạch.
- Cơ cấu ngành chuyển dịch tích cực: Tỷ trọng Thương mại – Dịch vụ và Tiểu thủ công nghiệp chiếm trên 65%.
- Cơ cấu lao động: Tỷ lệ lao động phi nông nghiệp và lao động qua đào tạo đạt trên 70%.
- Đời sống: Thu nhập bình quân đầu người vượt mức 75 triệu đồng/người/năm theo chuẩn Nông thôn mới nâng cao.

2. Nông nghiệp sinh thái & sản xuất sạch:
- Tận dụng quỹ đất rộng và nguồn nước tưới tiêu ổn định từ hệ thống Kênh Đông cùng phù sa ven sông Sài Gòn, xã phát triển mạnh trồng rau an toàn chuẩn VietGAP, trồng nấm sạch (nấm linh chi, bào ngư, nấm mèo), hoa lan Mokara, cây kiểng, dưa lưới nhà màng và chăn nuôi bò sữa quy trình khép kín.

3. Định hướng phát triển bền vững & Chuyển đổi số (giai đoạn 2025 – 2030):
- Về không gian phát triển: Giữ vai trò vùng vành đai sinh thái xanh cửa ngõ Tây Bắc TP.HCM ("lá phổi xanh"), phát triển hạ tầng nông thôn mới hiện đại hài hòa với bảo tồn hệ sinh thái sông Sài Gòn – Rạch Bù Cạp và quần thể di tích Bến Dược.
- Về du lịch – dịch vụ: Phát triển kinh tế dịch vụ gắn với du lịch lịch sử về nguồn, du lịch nông nghiệp trải nghiệm và mô hình du lịch cộng đồng "Sắc màu làng quê" (nâng cao thu nhập trực tiếp cho người dân bản địa và Tổ hợp tác đan đát ấp Gót Chàng).
- Về quản trị số: Địa phương triển khai mô hình chính quyền điện tử cấp xã (Trung tâm điều hành số, Chợ số, Bản đồ số hành chính 14 ấp) nhằm hiện đại hóa dịch vụ công, quảng bá sản vật địa phương và thu hút đầu tư bền vững.`,
    source: 'Đề án ĐVHC UBND TP.HCM, Cổng TTĐT Xã An Nhơn Tây (annhontay.gov.vn) & Báo Dân Việt',
    verifiedDate: '2026',
  },
];
