import React, { useState } from "react";
import {
  BookOpen,
  Calendar,
  ExternalLink,
  GraduationCap,
  HeartHandshake,
  Landmark,
  MapPin,
  Quote,
  Sparkles,
  Users,
} from "lucide-react";

interface LocalSpaceItem {
  id: string;
  name: string;
  category: string;
  location: string;
  launchedAt: string;
  description: string;
  activities: string[];
  role: string;
  sourceLabel: string;
  sourceUrl: string;
}

const LOCAL_SPACES: LocalSpaceItem[] = [
  {
    id: "chua-hoang-linh",
    name: "Chùa Hoằng Linh",
    category: "Cơ sở tôn giáo tiên phong",
    location: "Xã An Nhơn Tây, TP. Hồ Chí Minh (huyện Củ Chi cũ)",
    launchedAt: "11/11/2022",
    description:
      "Là một trong những cơ sở Phật giáo tiên phong trên địa bàn triển khai Không gian văn hóa Hồ Chí Minh. Công trình do Ủy ban MTTQ Việt Nam huyện Củ Chi phối hợp cùng chính quyền xã An Nhơn Tây và Ban Trị sự GHPGVN huyện tổ chức khánh thành trang nghiêm ngay trong khuôn viên chùa.",
    activities: [
      "Trưng bày tư liệu, hình ảnh, sách báo và thước phim quý về cuộc đời, sự nghiệp cách mạng của Chủ tịch Hồ Chí Minh.",
      "Giới thiệu những lời dạy của Bác gắn với công tác dân tộc, tôn giáo và khối đại đoàn kết toàn dân tộc.",
      "Phục vụ đồng bào Phật tử và người dân địa phương tham quan, tìm hiểu vào các dịp lễ, ngày rằm, mùng Một hàng tháng.",
    ],
    role: "Góp phần lan tỏa tinh thần “hộ quốc an dân”, sống “tốt đời đẹp đạo”, thắt chặt tình đoàn kết giữa đạo pháp và dân tộc tại địa phương.",
    sourceLabel: "Báo Giác Ngộ & Cổng TTĐT TP.HCM",
    sourceUrl: "https://giacngo.vn",
  },
  {
    id: "thpt-an-nhon-tay",
    name: "Trường THPT An Nhơn Tây",
    category: "Giáo dục trung học phổ thông",
    location: "Xã An Nhơn Tây, TP. Hồ Chí Minh",
    launchedAt: "31/03/2023",
    description:
      "Nhà trường đã khánh thành Không gian văn hóa Hồ Chí Minh và duy trì kế hoạch triển khai thường xuyên trong các năm học (giai đoạn 2024–2025), biến không gian trưng bày thành điểm sinh hoạt chính trị – văn hóa trực quan ngay trong học đường.",
    activities: [
      "Tổ chức tham quan, tìm hiểu tư liệu lịch sử phục vụ công tác giảng dạy và học tập bộ môn.",
      "Gắn kết với các buổi sinh hoạt Chi bộ, sinh hoạt Đoàn – Đội và hoạt động giáo dục ngoại khóa.",
      "Bồi dưỡng lý tưởng cách mạng, lòng yêu nước cho thế hệ học sinh vùng Đất Thép.",
    ],
    role: "Giúp học sinh và đội ngũ giáo viên tiếp cận tư tưởng, đạo đức, phong cách Hồ Chí Minh một cách sinh động, gần gũi với đời sống học đường.",
    sourceLabel: "Cổng thông tin Trường THPT An Nhơn Tây (Sở GD&ĐT TP.HCM)",
    sourceUrl: "https://thptannhontay.hcm.edu.vn",
  },
  {
    id: "mam-non-an-nhon-tay",
    name: "Trường Mầm non An Nhơn Tây",
    category: "Giáo dục mầm non",
    location: "Xã An Nhơn Tây, TP. Hồ Chí Minh",
    launchedAt: "Triển khai thường xuyên (2024–2025)",
    description:
      "Đơn vị tích cực xây dựng Không gian văn hóa Hồ Chí Minh phù hợp với lứa tuổi mầm non, kết hợp hài hòa giữa góc trưng bày trực quan và ứng dụng chuyển đổi số trong đội ngũ sư phạm.",
    activities: [
      "Thiết kế góc học tập, trưng bày tranh ảnh, câu chuyện về Bác Hồ gần gũi với nhận thức trẻ thơ.",
      "Chi bộ nhà trường tổ chức hội nghị quán triệt, phát huy hiệu quả Không gian văn hóa Hồ Chí Minh trong giai đoạn mới.",
      "Ứng dụng chuyển đổi số, giới thiệu các đầu sách điện tử ý nghĩa như “Những tấm gương bình dị tỏa sáng giữa đời thường”.",
    ],
    role: "Gieo mầm tình yêu kính Bác Hồ cho trẻ nhỏ từ những năm đầu đời và nâng cao ý thức nêu gương của cán bộ, giáo viên, nhân viên.",
    sourceLabel: "Cổng thông tin Trường Mầm non An Nhơn Tây (Sở GD&ĐT TP.HCM)",
    sourceUrl: "https://mnannhontay.hcm.edu.vn",
  },
];

const CULTURAL_ACTIVITIES = [
  {
    title: "Trưng bày tư liệu, sách báo & phim ảnh",
    detail:
      "Các điểm Không gian văn hóa Hồ Chí Minh tại An Nhơn Tây đều chú trọng lưu giữ và giới thiệu hình ảnh, sách báo, tư liệu quý về thân thế, sự nghiệp của Bác để người dân và học sinh dễ dàng tiếp cận.",
    icon: BookOpen,
  },
  {
    title: "Sinh hoạt chuyên đề Chi bộ & Đoàn – Đội",
    detail:
      "Tại các trường học và đơn vị trên địa bàn xã, không gian này trở thành địa điểm tổ chức sinh hoạt Chi bộ, sinh hoạt Đoàn – Đội và các hoạt động giáo dục truyền thống cách mạng.",
    icon: Users,
  },
  {
    title: "Chuyển đổi số & lan tỏa sách điện tử",
    detail:
      "Ứng dụng công nghệ thông tin để giới thiệu sách điện tử và tài liệu số về những tấm gương bình dị, giúp việc học tập và làm theo Bác trở nên linh hoạt, hiện đại.",
    icon: Sparkles,
  },
  {
    title: "Gắn kết sinh hoạt cộng đồng & tôn giáo",
    detail:
      "Mô hình tại Chùa Hoằng Linh tạo cầu nối tự nhiên giữa sinh hoạt tín ngưỡng của người dân với việc tìm hiểu giá trị văn hóa, đạo đức và tinh thần đại đoàn kết dân tộc.",
    icon: HeartHandshake,
  },
];

const COMMUNITY_VALUES = [
  {
    label: "Môi trường văn hóa lành mạnh",
    text: "Đưa giá trị tư tưởng, đạo đức, phong cách Hồ Chí Minh hiện diện tự nhiên trong cơ quan, trường học và cơ sở tôn giáo.",
  },
  {
    label: "Giáo dục truyền thống Đất Thép",
    text: "Tiếp nối mạch nguồn lịch sử kiên cường của An Nhơn Tây thông qua các hoạt động học tập, ngoại khóa cho thế hệ trẻ.",
  },
  {
    label: "Đoàn kết & nghĩa tình",
    text: "Thắt chặt sự gắn bó giữa chính quyền, đoàn thể, nhà trường, cơ sở tôn giáo và nhân dân địa phương.",
  },
  {
    label: "Phát triển cộng đồng bền vững",
    text: "Tạo nền tảng tinh thần vững chắc trong giai đoạn xã An Nhơn Tây bước vào nhiệm kỳ mới (2025–2030).",
  },
];

export const HoChiMinhSpaceSection: React.FC = () => {
  const [selectedSpaceId, setSelectedSpaceId] = useState<string>(LOCAL_SPACES[0].id);
  const activeSpace =
    LOCAL_SPACES.find((s) => s.id === selectedSpaceId) || LOCAL_SPACES[0];

  return (
    <section
      id="ho-chi-minh-space"
      className="scroll-mt-24 bg-[#FAF6ED] border-2 border-[#243D2B]/20 rounded-2xl p-4 sm:p-6 shadow-sm space-y-6"
    >
      {/* Phần A — Mở đầu chuyên mục */}
      <div className="space-y-2.5 border-b border-[#243D2B]/15 pb-4">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#243D2B]/10 text-[#243D2B] text-[11px] font-mono uppercase tracking-widest font-bold">
          <Landmark className="w-3 h-3 text-[#C76B45]" />
          <span>Chuyên đề văn hóa · Tư tưởng tại địa phương</span>
        </div>

        <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl text-[#243D2B] tracking-wide leading-tight">
          KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH Ở XÃ AN NHƠN TÂY
        </h2>

        <p className="text-[#352C24]/90 text-sm sm:text-base leading-relaxed">
          Tại xã An Nhơn Tây — vùng “Đất Thép thành đồng” giàu truyền thống cách mạng của TP. Hồ Chí Minh,{" "}
          <strong className="text-[#243D2B]">Không gian văn hóa Hồ Chí Minh</strong>{" "}
          không chỉ là nơi trưng bày tư liệu mà đã trở thành mô hình sinh hoạt văn hóa, giáo dục thiết thực. Từ cơ sở tôn giáo đến từng mái trường, các không gian này gắn kết giá trị lịch sử với đời sống cộng đồng, bồi đắp tinh thần đoàn kết và nếp sống nghĩa tình của người dân địa phương.
        </p>
      </div>

      {/* Phần B — Những không gian thực tế tại địa phương */}
      <div className="space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-1">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#C76B45] font-bold">
              Địa điểm thực tế đã xác minh
            </span>
            <h3 className="font-heading text-xl sm:text-2xl text-[#243D2B]">
              NHỮNG KHÔNG GIAN TIÊU BIỂU TẠI AN NHƠN TÂY
            </h3>
          </div>
          <span className="text-[11px] font-mono text-[#352C24]/65">
            Chọn từng địa điểm để xem chi tiết
          </span>
        </div>

        {/* Selector tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {LOCAL_SPACES.map((space) => {
            const isActive = space.id === activeSpace.id;
            return (
              <button
                key={space.id}
                type="button"
                onClick={() => setSelectedSpaceId(space.id)}
                className={`text-left px-3.5 py-2.5 rounded-xl border transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#243D2B] text-[#FAF6ED] border-[#243D2B] shadow-sm"
                    : "bg-[#F2E8D5]/60 text-[#352C24] border-[#243D2B]/15 hover:border-[#356B4B]/50 hover:bg-[#F2E8D5]"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-0.5">
                  <span
                    className={`text-[10px] font-mono uppercase tracking-wider font-bold ${
                      isActive ? "text-[#C76B45]" : "text-[#356B4B]"
                    }`}
                  >
                    {space.category}
                  </span>
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                      isActive
                        ? "bg-[#FAF6ED]/15 text-[#FAF6ED]"
                        : "bg-[#243D2B]/10 text-[#243D2B]"
                    }`}
                  >
                    {space.launchedAt}
                  </span>
                </div>
                <div className="font-heading text-lg tracking-wide">
                  {space.name}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Space Detail Card */}
        <div className="bg-[#F2E8D5]/70 border border-[#243D2B]/20 rounded-xl p-4 sm:p-5 space-y-3.5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-[#243D2B]/15 pb-3">
            <div>
              <h4 className="font-heading text-xl sm:text-2xl text-[#243D2B]">
                {activeSpace.name}
              </h4>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-xs text-[#352C24]/80">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#C76B45]" />
                  {activeSpace.location}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#356B4B]" />
                  Triển khai: <strong>{activeSpace.launchedAt}</strong>
                </span>
              </div>
            </div>

            <a
              href={activeSpace.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded-lg bg-[#FAF6ED] border border-[#243D2B]/20 text-[#243D2B] hover:bg-[#243D2B] hover:text-[#FAF6ED] transition-colors self-start"
            >
              <span>Nguồn: {activeSpace.sourceLabel}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <p className="text-[#352C24] text-sm leading-relaxed">
            {activeSpace.description}
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5">
            <div className="lg:col-span-2 bg-[#FAF6ED] rounded-xl p-3.5 border border-[#243D2B]/15 space-y-1.5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#356B4B] font-bold">
                Nội dung trưng bày & hoạt động thực tế
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[#352C24]/90">
                {activeSpace.activities.map((act, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C76B45] mt-1.5 shrink-0" />
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#243D2B] text-[#FAF6ED] rounded-xl p-3.5 flex flex-col justify-between space-y-2">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#C76B45] font-bold">
                Vai trò với cộng đồng
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-[#FAF6ED]/90">
                {activeSpace.role}
              </p>
              <div className="pt-1.5 border-t border-[#FAF6ED]/15 text-[10px] font-mono text-[#FAF6ED]/70 flex items-center gap-1.5">
                <GraduationCap className="w-3 h-3 text-[#C76B45]" />
                <span>Gắn với đời sống An Nhơn Tây</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Phần C — Hoạt động văn hóa và đời sống */}
      <div className="space-y-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#C76B45] font-bold">
            Thực tiễn triển khai
          </span>
          <h3 className="font-heading text-xl sm:text-2xl text-[#243D2B]">
            HOẠT ĐỘNG VĂN HÓA & ĐỜI SỐNG TẠI ĐỊA PHƯƠNG
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {CULTURAL_ACTIVITIES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-[#F2E8D5]/50 border border-[#243D2B]/15 rounded-xl p-3.5 space-y-1.5"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-md bg-[#243D2B] text-[#FAF6ED] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-[#C76B45]" />
                  </div>
                  <h4 className="font-bold text-[#243D2B] text-xs sm:text-sm leading-snug">
                    {item.title}
                  </h4>
                </div>
                <p className="text-xs text-[#352C24]/85 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Phần D & E — Văn hóa, con người & Giá trị đối với cộng đồng */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-5 bg-[#243D2B] text-[#FAF6ED] rounded-xl p-4 sm:p-5 flex flex-col justify-between space-y-3">
          <div className="space-y-2">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#C76B45] font-bold">
              Văn hóa & Con người An Nhơn Tây
            </span>
            <h3 className="font-heading text-xl sm:text-2xl tracking-wide">
              TỪ TRUYỀN THỐNG ĐẤT THÉP ĐẾN NẾP SỐNG HIỆN ĐẠI
            </h3>
            <p className="text-xs sm:text-sm text-[#FAF6ED]/90 leading-relaxed">
              Trong tiến trình sắp xếp đơn vị hành chính mới và bước vào nhiệm kỳ 2025–2030, Đảng bộ và nhân dân xã An Nhơn Tây tiếp tục duy trì, nhân rộng các Không gian văn hóa Hồ Chí Minh như một điểm tựa tinh thần. Truyền thống kiên cường, nghĩa tình của người dân Củ Chi được tiếp nối qua từng buổi sinh hoạt cộng đồng, từng trang sách và hoạt động giáo dục thế hệ trẻ.
            </p>
          </div>
          <div className="pt-2 border-t border-[#FAF6ED]/15 flex items-start gap-2 text-[11px] text-[#FAF6ED]/80 italic">
            <Quote className="w-3.5 h-3.5 text-[#C76B45] shrink-0 mt-0.5" />
            <span>
              Không gian văn hóa Hồ Chí Minh tại An Nhơn Tây là sự kết nối tự nhiên giữa di sản tinh thần với đời sống thường nhật của người dân.
            </span>
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#F2E8D5]/60 border border-[#243D2B]/15 rounded-xl p-4 sm:p-5 space-y-3">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#356B4B] font-bold">
              Ý nghĩa thực tiễn
            </span>
            <h3 className="font-heading text-xl text-[#243D2B]">
              GIÁ TRỊ ĐỐI VỚI CỘNG ĐỒNG ĐỊA PHƯƠNG
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {COMMUNITY_VALUES.map((val, idx) => (
              <div
                key={idx}
                className="bg-[#FAF6ED] p-3 rounded-lg border border-[#243D2B]/10 space-y-0.5"
              >
                <div className="font-bold text-xs sm:text-sm text-[#243D2B]">
                  {val.label}
                </div>
                <p className="text-xs text-[#352C24]/85 leading-relaxed">
                  {val.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Phần F — Kết thúc & Nguồn tham khảo */}
      <div className="border-t border-[#243D2B]/15 pt-4 space-y-3">
        <p className="text-[#352C24] text-xs sm:text-sm leading-relaxed italic">
          Việc xây dựng và phát huy Không gian văn hóa Hồ Chí Minh ở xã An Nhơn Tây không dừng lại ở những góc trưng bày trang trọng, mà đang từng ngày lan tỏa thành nếp sống đẹp trong nhà trường, cơ sở tôn giáo và khu dân cư — góp phần nuôi dưỡng bản sắc văn hóa bền vững cho vùng đất anh hùng hôm nay và mai sau.
        </p>

        <div className="bg-[#F2E8D5]/80 border border-[#243D2B]/15 rounded-lg px-3.5 py-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-[#356B4B]">
          <span className="font-mono uppercase tracking-wider text-[#243D2B] font-bold">
            Nguồn xác minh:
          </span>
          <a
            href="https://giacngo.vn"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:underline font-medium"
          >
            <span>Báo Giác Ngộ (Chùa Hoằng Linh, 11/2022)</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href="https://hochiminhcity.gov.vn"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:underline font-medium"
          >
            <span>Cổng TTĐT TP. Hồ Chí Minh</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href="https://thptannhontay.hcm.edu.vn"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:underline font-medium"
          >
            <span>Trường THPT An Nhơn Tây (03/2023 – 2025)</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href="https://mnannhontay.hcm.edu.vn"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:underline font-medium"
          >
            <span>Trường Mầm non An Nhơn Tây (2024–2025)</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </section>
  );
};
