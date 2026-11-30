/**
 * Cơ sở tri thức và bộ truy xuất RAG (Retrieval-Augmented Generation) cho Trợ lý AI.
 * Thứ tự ưu tiên:
 * 1. Xã An Nhơn Tây hiện nay (đơn vị hành chính, địa lý, lịch sử, văn hóa, kinh tế, di tích)
 * 2. Khu vực, ấp, di tích & đơn vị tiền thân (An Phú, Phú Mỹ Hưng, An Nhơn Tây cũ)
 * 3. Ngữ cảnh huyện Củ Chi cũ có liên quan trực tiếp & dự án Lớp 12A5
 */

import {
  AN_NHON_TAY_CORE_ANCHOR,
  AN_NHON_TAY_DOCS,
  KnowledgeDocument,
  KnowledgeScope,
} from './anNhonTayKnowledge';

export type { KnowledgeDocument, KnowledgeScope };
export { AN_NHON_TAY_CORE_ANCHOR };

export const CUCHI_CONTEXT_DOCS: KnowledgeDocument[] = [
  {
    id: 'hist-2',
    category: 'history',
    scope: 'cuchi_context',
    priorityWeight: 10,
    title: 'Danh hiệu Đất Thép Thành Đồng và Xếp hạng Di tích Quốc gia Đặc biệt (Bối cảnh Củ Chi)',
    keywords: [
      'dat thep thanh dong',
      'danh hieu',
      '17/9/1967',
      'huan chuong',
      'di tich quoc gia dac biet',
      '2015',
      'quyet dinh 2367',
    ],
    content: `Với tinh thần kiên cường bám trụ "Một tấc không đi, một ly không rời", ngày 17/9/1967, tại Đại hội Anh hùng, Chiến sĩ thi đua và Dũng sĩ các lực lượng vũ trang nhân dân giải phóng toàn miền Nam lần thứ II, quân và dân Củ Chi (trong đó vùng An Nhơn Tây – Phú Mỹ Hưng – An Phú là căn cứ trọng yếu phía Bắc) đã được trao tặng danh hiệu cao quý "ĐẤT THÉP THÀNH ĐỒNG".
Ngày 23/12/2015, Thủ tướng Chính phủ ban hành Quyết định số 2367/QĐ-TTg xếp hạng Di tích Lịch sử Địa đạo Củ Chi (bao gồm cụm Bến Dược tại xã An Nhơn Tây hiện nay và cụm Bến Đình tại xã Nhuận Đức lân cận) là Di tích Quốc gia Đặc biệt.`,
    source: 'Hồ sơ Di tích Quốc gia Đặc biệt (Quyết định số 2367/QĐ-TTg)',
    verifiedDate: '2015',
  },
  {
    id: 'geo-3',
    category: 'geography_admin',
    scope: 'cuchi_context',
    priorityWeight: 6,
    title: 'Bối cảnh hành chính Huyện Củ Chi cũ (trước khi sắp xếp lại đơn vị hành chính)',
    keywords: [
      'huyen cu chi cu',
      '21 don vi',
      '21 xa thi tran',
      'lich su cu chi',
      'phan biet cap hanh chinh',
      'trung an',
      'tan phu trung',
      'phuoc vinh an',
    ],
    content: `Trước khi sắp xếp đơn vị hành chính cấp xã năm 2025, Huyện Củ Chi là huyện ngoại thành cửa ngõ Tây Bắc TP.HCM với diện tích 434,77 km² và 21 đơn vị hành chính cấp xã (1 thị trấn Củ Chi và 20 xã, trong đó có 3 xã An Nhơn Tây cũ, Phú Mỹ Hưng, An Phú ở phía Bắc huyện).
Từ 01/07/2025 theo Nghị quyết số 1685/NQ-UBTVQH15, 3 xã An Nhơn Tây cũ, An Phú và Phú Mỹ Hưng hợp nhất thành Xã An Nhơn Tây mới (77,70 km²). Các xã khác thuộc huyện Củ Chi cũ như Nhuận Đức (có Địa đạo Bến Đình), Phú Hòa Đông (làng nghề bánh tráng), Thái Mỹ (đan lát), Trung An (vườn trái cây), Phạm Văn Cội (Khu Nông nghiệp Công nghệ cao), Tân Thông Hội (mành trúc)... là các địa bàn lân cận hoặc thuộc bối cảnh vùng Củ Chi cũ, không gộp vào xã An Nhơn Tây.`,
    source: 'UBND TP. Hồ Chí Minh & Niên giám Địa bạ TP.HCM',
    verifiedDate: '2025',
  },
  {
    id: 'tour-2',
    category: 'tourism',
    scope: 'cuchi_context',
    priorityWeight: 8,
    title: 'Thông tin tham quan, giờ mở cửa và giá vé tham khảo tại cụm Địa đạo Bến Dược & Bến Đình',
    keywords: ['gio mo cua', 'gia ve', 'quy dinh tham quan', 'huong dan di', 'lich trinh', 'ban sung'],
    content: `Thông tin tham quan cụm di tích Địa đạo Củ Chi (gồm Địa đạo Bến Dược tại xã An Nhơn Tây và Địa đạo Bến Đình tại xã Nhuận Đức):
- Giờ mở cửa đón khách: 07:00 – 17:00 tất cả các ngày trong tuần (kể cả lễ, Tết).
- Giá vé tham khảo:
  + Đền Tưởng niệm Liệt sĩ Bến Dược (ấp Phú Hiệp, xã An Nhơn Tây) và Nghĩa trang Liệt sĩ Củ Chi (Tỉnh lộ 15, xã An Nhơn Tây): Miễn phí vào viếng.
  + Khu tham quan Địa đạo: Khách Việt Nam khoảng 35.000 VNĐ/lượt (miễn/giảm theo quy định cho học sinh, sinh viên, người cao tuổi, cựu chiến binh); khách quốc tế khoảng 70.000 – 125.000 VNĐ/lượt; phí bắn súng thể thao quốc phòng tính riêng tại chỗ.
Lưu ý: Du khách nên kiểm tra cập nhật mới nhất trên cổng diadaocuchi.com.vn trước khi khởi hành.`,
    source: 'Ban Quản lý Di tích Lịch sử Địa đạo Củ Chi (diadaocuchi.com.vn)',
    verifiedDate: '2025',
  },
  {
    id: 'cult-1',
    category: 'culture',
    scope: 'cuchi_context',
    priorityWeight: 5,
    title: 'Các làng nghề và điểm lân cận vùng Củ Chi cũ (Phú Hòa Đông, Thái Mỹ, Trung An, Phạm Văn Cội)',
    keywords: [
      'banh trang',
      'phu hoa dong',
      'thai my',
      'manh truc',
      'tan thong hoi',
      'trung an',
      'pham van coi',
      'hoa lan mokara',
      'khu vuc lan can',
    ],
    content: `Để phân biệt với xã An Nhơn Tây hiện nay (nổi bật với làng nghề đan đát ấp Gót Chàng, Bến Dược, Rạch Bù Cạp, Nông Trang Xanh, Một Thoáng Việt Nam), các địa phương lân cận thuộc huyện Củ Chi cũ có các đặc trưng riêng:
- Xã Phú Hòa Đông (giáp phía Nam/Đông Nam): Làng nghề Bánh tráng Phú Hòa Đông hơn 100 năm tuổi (xuất khẩu hơn 30 quốc gia).
- Xã Thái Mỹ (giáp Tây Nam An Nhơn Tây): Làng nghề đan lát tre nứa Thái Mỹ.
- Xã Tân Thông Hội: Nghề làm mành trúc và thức uống nước mía sầu riêng Quốc lộ 22.
- Xã Trung An: Vùng vườn trái cây sinh thái bãi bồi sông Sài Gòn (chôm chôm, măng cụt, dâu da).
- Xã Phạm Văn Cội: Khu Nông nghiệp Công nghệ cao TP.HCM (gần 90ha).`,
    source: 'Sở Công thương & Sở Du lịch TP.HCM',
    verifiedDate: '2025',
  },
  {
    id: 'edu-1',
    category: 'education',
    scope: 'project_12a5',
    priorityWeight: 8,
    title: 'Dự án nghiên cứu liên môn của tập thể học sinh Lớp 12A5 về Xã An Nhơn Tây',
    keywords: ['12a5', 'lop 12a5', 'du an hoc tap', 'nhom thuc hien', 'tac gia', 'thuyet trinh'],
    content: `Website này là công trình nghiên cứu học tập liên môn (Lịch sử – Địa lý – Giáo dục Địa phương và Tin học) do nhóm 6 học sinh Lớp 12A5 xây dựng nhằm số hóa tư liệu chuẩn xác về xã An Nhơn Tây và vùng Đất Thép Củ Chi:
1. Trần Đức Lương: Trưởng nhóm, phụ trách nghiên cứu Lịch sử & Di tích.
2. Trần Hà Phụng Nhi: Biên tập viên Văn hóa & Ẩm thực truyền thống.
3. Phan Khánh Linh: Chuyên viên Bản đồ số tương tác & Tọa độ địa lý GPS.
4. Nguyễn Tường Lam: Thiết kế Giao diện Retro Vintage Editorial & Thư viện Media.
5. Nguyễn Thị Quỳnh Như: Kiểm định Tư liệu, hồ sơ kiểm chứng & Tích hợp Trợ lý AI.
6. Trần Anh: Lập trình và hoàn thiện hệ thống đa phương tiện.`,
    source: 'Hồ sơ Báo cáo Nghiên cứu Chuyên đề Lớp 12A5 (Niên khóa 2026 — 2027)',
    verifiedDate: '2026',
  },
];

export const CUCHI_KNOWLEDGE_BASE: KnowledgeDocument[] = [
  ...AN_NHON_TAY_DOCS,
  ...CUCHI_CONTEXT_DOCS,
];

const STOPWORDS = new Set([
  'la', 'gi', 'nhu', 'the', 'nao', 'nhung', 'cac', 'cua', 'tai', 'o', 'voi',
  'cho', 'co', 'duoc', 'trong', 've', 'nay', 'kia', 'do', 'hay', 'phan', 'tich',
  'noi', 'sau', 'hon', 'chi', 'tiet', 'ky', 'giai', 'thich', 'ro', 'va', 'hoac',
  'nhung', 'ma', 'thi', 'ra', 'sao', 'vi', 'boi', 'de', 'mot', 'nhieu', 'it',
  'toi', 'minh', 'ban', 'giup', 'soan', 'bai', 'hien', 'truoc', 'day', 'sau',
  'khong', 'nhung', 'tu', 'den', 'thanh', 'vung', 'khu', 'vuc',
]);

const FOLLOW_UP_PATTERN =
  /^(noi sau hon|sau hon|chi tiet hon|phan tich ky hon|giai thich ro hon|cu the hon|ke them|tiep tuc|con gi nua|o do|tai sao|y nghia|vai tro)/;

const OTHER_COMMUNE_EXCLUSIVES = [
  'phu hoa dong',
  'thai my',
  'trung an',
  'pham van coi',
  'tan phu trung',
  'phuoc vinh an',
  'tan thong hoi',
  'binh my',
  'hoa phu',
];

export function normalizeVietnameseForSearch(input: string): string {
  return input
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s/.,-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Truy xuất tài liệu chuyên sâu theo cơ chế RAG có ưu tiên trọng số Xã An Nhơn Tây
 * và giữ ngữ cảnh khi người dùng hỏi tiếp ("nói sâu hơn", "chi tiết hơn"...).
 */
export function searchKnowledgeBase(
  query: string,
  maxResults: number = 5,
  recentContext: string = ''
): KnowledgeDocument[] {
  if (!query || typeof query !== 'string') return [];

  const qNorm = normalizeVietnameseForSearch(query);
  const ctxNorm = normalizeVietnameseForSearch(recentContext);

  const isFollowUp =
    FOLLOW_UP_PATTERN.test(qNorm) ||
    qNorm.split(' ').filter((w) => !STOPWORDS.has(w)).length <= 2;

  const combinedNorm =
    isFollowUp && ctxNorm ? `${qNorm} ${ctxNorm}`.trim() : qNorm;

  const rawTokens = combinedNorm.split(/\s+/).filter((w) => w.length > 1);
  const meaningfulTokens = Array.from(
    new Set(rawTokens.filter((w) => !STOPWORDS.has(w)))
  );

  // Tạo bigram từ các từ có nghĩa để khớp cụm từ chính xác (vd: "ben duoc", "khong gian", "tinh lo")
  const bigrams: string[] = [];
  for (let i = 0; i < rawTokens.length - 1; i++) {
    const pair = `${rawTokens[i]} ${rawTokens[i + 1]}`;
    if (!STOPWORDS.has(rawTokens[i]) || !STOPWORDS.has(rawTokens[i + 1])) {
      bigrams.push(pair);
    }
  }

  const targetsOtherCommuneExclusively =
    OTHER_COMMUNE_EXCLUSIVES.some((c) => qNorm.includes(c)) &&
    !qNorm.includes('an nhon tay');

  const scored = CUCHI_KNOWLEDGE_BASE.map((doc) => {
    let score = 0;
    const docTitleNorm = normalizeVietnameseForSearch(doc.title);
    const docContentNorm = normalizeVietnameseForSearch(doc.content);

    // 1. Khớp từ khóa định nghĩa sẵn (trọng số cao cho cụm dài)
    for (const kw of doc.keywords) {
      const kwNorm = normalizeVietnameseForSearch(kw);
      if (kwNorm && combinedNorm.includes(kwNorm)) {
        const wordCount = kwNorm.split(' ').length;
        score += 14 + wordCount * 6;
      }
    }

    // 2. Khớp bigram trong tiêu đề và nội dung
    for (const bg of bigrams) {
      if (docTitleNorm.includes(bg)) score += 12;
      else if (docContentNorm.includes(bg)) score += 5;
    }

    // 3. Khớp từng từ có nghĩa trong tiêu đề và nội dung
    for (const token of meaningfulTokens) {
      if (docTitleNorm.includes(token)) score += 7;
      if (docContentNorm.includes(token)) score += 2;
    }

    // 4. Ưu tiên tri thức về Xã An Nhơn Tây khi có độ liên quan tối thiểu
    if (score > 0 && !targetsOtherCommuneExclusively) {
      score += doc.priorityWeight;
    }

    return { doc, score };
  });

  const ranked = scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score);

  const selected = ranked.slice(0, maxResults).map((s) => s.doc);

  // Nếu câu hỏi liên quan An Nhơn Tây hoặc quá chung chung mà chưa có doc tổng quan xã, bổ sung doc cốt lõi
  if (
    !targetsOtherCommuneExclusively &&
    selected.length > 0 &&
    !selected.some((d) => d.id === 'ant-admin-1') &&
    (qNorm.includes('an nhon tay') || isFollowUp)
  ) {
    const coreDoc = CUCHI_KNOWLEDGE_BASE.find((d) => d.id === 'ant-admin-1');
    if (coreDoc) {
      if (selected.length >= maxResults) selected.pop();
      selected.unshift(coreDoc);
    }
  }

  return selected;
}
