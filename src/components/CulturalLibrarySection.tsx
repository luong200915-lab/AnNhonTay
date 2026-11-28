import React, { useState } from "react";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { Article, ContentCategory } from "../types";

interface CulturalLibrarySectionProps {
  articles: Article[];
  onSelectArticle: (article: Article) => void;
}

const FILTER_TABS: { id: ContentCategory | "all"; label: string }[] = [
  { id: "all", label: "Tất cả chuyên đề" },
  { id: "history", label: "Lịch sử & Di tích" },
  { id: "culture", label: "Văn hóa & Làng nghề" },
  { id: "cuisine", label: "Ẩm thực & Đời sống" },
];

export const CulturalLibrarySection: React.FC<CulturalLibrarySectionProps> = ({
  articles,
  onSelectArticle,
}) => {
  const [activeFilter, setActiveFilter] = useState<ContentCategory | "all">("all");

  const filtered = articles.filter(
    (a) =>
      a.status === "verified" &&
      (activeFilter === "all" || a.category === activeFilter)
  );

  const featured = filtered[0];
  const rest = filtered.slice(1, 4);

  return (
    <div className="bg-[#FAF6ED] border-2 border-[#243D2B]/20 rounded-2xl p-5 sm:p-8 shadow-sm space-y-6">
      {/* Filter Pills (Editorial Library Style) */}
      <nav
        aria-label="Chuyên mục bản đồ văn hóa"
        className="flex flex-wrap items-center gap-2 border-b border-[#243D2B]/15 pb-4"
      >
        {FILTER_TABS.map((tab) => {
          const isActive = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveFilter(tab.id)}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                isActive
                  ? "bg-[#352C24] text-[#FAF6ED] shadow-sm"
                  : "bg-[#F2E8D5] text-[#352C24] border border-[#243D2B]/15 hover:border-[#243D2B]/40"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>

      {/* Editorial Split Header */}
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end border-b border-[#243D2B]/15 pb-6">
        <div className="lg:col-span-7 space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#C76B45] font-bold">
            BẢN ĐỒ VĂN HÓA · XÃ AN NHƠN TÂY
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#352C24] leading-[1.1] tracking-tight">
            Bản đồ{" "}
            <em className="italic text-[#9A6B2F] font-normal">
              văn hóa An Nhơn Tây.
            </em>
          </h2>
        </div>
        <div className="lg:col-span-5">
          <p className="text-sm sm:text-base text-[#352C24]/80 leading-relaxed">
            Những giá trị lịch sử, nếp sống cộng đồng và bản sắc vùng Đất Thép hôm nay — từ dấu ấn hào hùng đến những câu chuyện đời thường.
          </p>
        </div>
      </header>

      {/* Featured Horizontal Split Card */}
      {featured && (
        <article
          onClick={() => onSelectArticle(featured)}
          className="group grid grid-cols-1 lg:grid-cols-12 bg-[#F2E8D5]/70 border border-[#243D2B]/20 rounded-xl overflow-hidden cursor-pointer hover:border-[#356B4B]/60 transition-all shadow-sm"
        >
          <div className="lg:col-span-6 h-56 sm:h-72 lg:h-80 overflow-hidden bg-[#243D2B]/10">
            <img
              src={featured.coverImage}
              alt={featured.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="lg:col-span-6 p-5 sm:p-7 flex flex-col justify-between space-y-4">
            <div className="space-y-2.5">
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#C76B45] font-bold">
                CHUYÊN ĐỀ NỔI BẬT · AN NHƠN TÂY
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#243D2B] leading-snug group-hover:text-[#356B4B] transition-colors">
                {featured.title}
              </h3>
              <p className="text-sm text-[#352C24]/80 leading-relaxed line-clamp-3">
                {featured.summary}
              </p>
            </div>
            <div className="pt-3 border-t border-[#243D2B]/15 flex items-center justify-between text-xs sm:text-sm font-medium text-[#243D2B]">
              <span>Khám phá chuyên đề</span>
              <ArrowUpRight className="w-4 h-4 text-[#C76B45] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>
        </article>
      )}

      {/* Secondary 3-Column Editorial Grid */}
      {rest.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {rest.map((item, idx) => (
            <article
              key={item.id}
              onClick={() => onSelectArticle(item)}
              className="group bg-[#F2E8D5]/45 border border-[#243D2B]/15 rounded-xl p-4 flex flex-col justify-between space-y-3 cursor-pointer hover:bg-[#F2E8D5] hover:border-[#356B4B]/40 transition-all"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#C76B45] font-bold">
                  <span>0{idx + 1} / CHUYÊN ĐỀ</span>
                  <BookOpen className="w-3.5 h-3.5 text-[#356B4B]" />
                </div>
                <h4 className="font-serif text-lg text-[#243D2B] leading-snug group-hover:text-[#356B4B] transition-colors line-clamp-2">
                  {item.title}
                </h4>
                <p className="text-xs text-[#352C24]/75 leading-relaxed line-clamp-2">
                  {item.summary}
                </p>
              </div>
              <div className="pt-2 border-t border-[#243D2B]/10 flex items-center justify-between text-xs font-medium text-[#243D2B]">
                <span>Đọc bài viết</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C76B45]" />
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
