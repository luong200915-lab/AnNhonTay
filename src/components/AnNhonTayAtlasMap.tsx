import React, { useEffect, useMemo, useRef, useState } from "react";
import L from "leaflet";
import {
  Compass,
  ExternalLink,
  Layers,
  MapPin,
  Maximize2,
  Minus,
  Plus,
  Search,
  ShieldCheck,
  Clock,
  Ticket,
  BookOpen,
} from "lucide-react";
import { ContentCategory, LocationPoint } from "../types";
import { normalizeVietnamese } from "../utils/rules";

interface AnNhonTayAtlasMapProps {
  locations: LocationPoint[];
  onSelectArticle?: (slug: string) => void;
}

const AN_NHON_TAY_CENTER: [number, number] = [11.118, 106.485];

// Ranh giới hành chính tham chiếu khu vực xã An Nhơn Tây (giáp sông Sài Gòn phía Bắc/Đông, Tỉnh lộ 7 & Tỉnh lộ 15)
const AN_NHON_TAY_BOUNDARY: [number, number][] = [
  [11.158, 106.445],
  [11.156, 106.475],
  [11.148, 106.505],
  [11.132, 106.528],
  [11.105, 106.535],
  [11.082, 106.522],
  [11.074, 106.495],
  [11.085, 106.462],
  [11.112, 106.442],
  [11.138, 106.438],
];

const CATEGORY_META: Record<
  string,
  { label: string; color: string }
> = {
  history: { label: "Di tích", color: "#C76B45" },
  culture: { label: "Văn hóa", color: "#243D2B" },
};

export const AnNhonTayAtlasMap: React.FC<AnNhonTayAtlasMapProps> = ({
  locations,
  onSelectArticle,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersRef = useRef<{ [key: string]: L.Marker }>({});
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [scope, setScope] = useState<"local" | "region">("local");
  const [selectedCategory, setSelectedCategory] = useState<
    ContentCategory | "all"
  >("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] =
    useState<LocationPoint | null>(locations[0] || null);
  const [activeTab, setActiveTab] = useState<"overview" | "sources" | "explore">(
    "overview"
  );
  const [is3D, setIs3D] = useState(false);
  const [mapStyle, setMapStyle] = useState<"street" | "satellite">("street");
  const [tileError, setTileError] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [selectedLocation?.id]);

  const filteredLocations = useMemo(() => {
    return locations.filter((loc) => {
      const matchCategory =
        selectedCategory === "all" || loc.category === selectedCategory;
      const q = normalizeVietnamese(searchQuery.trim());
      const matchQuery =
        !q ||
        normalizeVietnamese(loc.name).includes(q) ||
        normalizeVietnamese(loc.address).includes(q) ||
        normalizeVietnamese(loc.shortDescription).includes(q);
      return matchCategory && matchQuery;
    });
  }, [locations, selectedCategory, searchQuery]);

  // Keyboard shortcut "/" to focus search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Initialize Leaflet Map
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: AN_NHON_TAY_CENTER,
      zoom: 13,
      zoomControl: false,
      attributionControl: false,
    });

    const tile = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
      { maxZoom: 18 }
    );
    tile.on("tileerror", () => setTileError(true));
    tile.addTo(map);
    tileLayerRef.current = tile;

    // Draw An Nhon Tay administrative boundary polygon
    L.polygon(AN_NHON_TAY_BOUNDARY, {
      color: "#243D2B",
      weight: 2.5,
      dashArray: "6, 4",
      fillColor: "#617A50",
      fillOpacity: 0.14,
    })
      .addTo(map)
      .bindTooltip("Ranh giới xã An Nhơn Tây (tham chiếu)", {
        sticky: true,
      });

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Switch tile layer (Street vs Satellite)
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;
    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }
    setTileError(false);
    const url =
      mapStyle === "satellite"
        ? "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
        : "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}";

    const nextTile = L.tileLayer(url, { maxZoom: 18 });
    nextTile.on("tileerror", () => setTileError(true));
    nextTile.addTo(map);
    tileLayerRef.current = nextTile;
  }, [mapStyle]);

  // Render Markers
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    Object.values(markersRef.current).forEach((m) => map.removeLayer(m));
    markersRef.current = {};

    filteredLocations.forEach((loc) => {
      const meta = CATEGORY_META[loc.category] || {
        label: loc.categoryName,
        color: "#243D2B",
      };
      const isSelected = selectedLocation?.id === loc.id;

      const icon = L.divIcon({
        className: "ag-custom-marker",
        html: `<div style="
          width:${isSelected ? 22 : 16}px;
          height:${isSelected ? 22 : 16}px;
          border-radius:9999px;
          background:${meta.color};
          border:3px solid ${isSelected ? "#FAF6ED" : "#F2E8D5"};
          box-shadow:0 2px 8px rgba(0,0,0,0.4);
          transition:all 0.2s ease;
        "></div>`,
        iconSize: [isSelected ? 22 : 16, isSelected ? 22 : 16],
        iconAnchor: [isSelected ? 11 : 8, isSelected ? 11 : 8],
      });

      const marker = L.marker([loc.lat, loc.lng], { icon })
        .addTo(map)
        .bindTooltip(loc.name, { direction: "top", offset: [0, -8] });

      marker.on("click", () => {
        setSelectedLocation(loc);
        setActiveTab("overview");
        map.flyTo([loc.lat, loc.lng], 15, { duration: 0.7 });
      });

      markersRef.current[loc.id] = marker;
    });
  }, [filteredLocations, selectedLocation]);

  const handleResetHome = () => {
    setScope("local");
    setSelectedCategory("all");
    setSearchQuery("");
    mapInstanceRef.current?.flyTo(AN_NHON_TAY_CENTER, 13, { duration: 0.7 });
  };

  const handleScopeChange = (nextScope: "local" | "region") => {
    setScope(nextScope);
    if (nextScope === "local") {
      mapInstanceRef.current?.flyTo(AN_NHON_TAY_CENTER, 13, { duration: 0.7 });
    } else {
      mapInstanceRef.current?.flyTo([11.06, 106.49], 11, { duration: 0.7 });
    }
  };

  const handleSelectFromSearch = (loc: LocationPoint) => {
    setSelectedLocation(loc);
    setActiveTab("overview");
    mapInstanceRef.current?.flyTo([loc.lat, loc.lng], 15, { duration: 0.7 });
  };

  const nearbyLocations = useMemo(() => {
    if (!selectedLocation) return [];
    return locations
      .filter((l) => l.id !== selectedLocation.id)
      .slice(0, 3);
  }, [locations, selectedLocation]);

  return (
    <div className="space-y-6">
      {/* 1. Editorial Atlas Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-[#243D2B]/20 pb-4">
        <div className="space-y-1.5">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C76B45] font-bold">
            BẢN ĐỒ SỐ · THÀNH PHỐ HỒ CHÍ MINH
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#352C24] tracking-tight leading-tight">
            Chạm vào một{" "}
            <em className="italic text-[#C76B45] font-normal">vùng đất.</em>
          </h2>
          <p className="text-sm sm:text-base text-[#352C24]/80">
            Từ An Nhơn Tây, mở những góc nhìn về di tích, văn hóa và đời sống vùng Đất Thép.
          </p>
        </div>

        <div className="bg-[#FAF6ED] border border-[#243D2B]/20 rounded-xl px-4 py-2.5 text-right shrink-0">
          <div className="font-heading text-xl text-[#243D2B] tracking-wide">
            {filteredLocations.length} ĐỊA ĐIỂM
          </div>
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#C76B45]">
            XÃ AN NHƠN TÂY · ĐẤT THÉP
          </div>
        </div>
      </div>

      {/* 2. Top Atlas Toolbar */}
      <div className="bg-[#FAF6ED] border border-[#243D2B]/20 rounded-xl p-3 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 shadow-sm">
        {/* Scope Toggle */}
        <div
          role="group"
          aria-label="Phạm vi bản đồ"
          className="inline-flex rounded-lg bg-[#F2E8D5] p-1 border border-[#243D2B]/15 self-start"
        >
          <button
            type="button"
            onClick={() => handleScopeChange("local")}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all cursor-pointer ${
              scope === "local"
                ? "bg-[#243D2B] text-[#FAF6ED] shadow-sm"
                : "text-[#352C24] hover:bg-[#FAF6ED]/60"
            }`}
          >
            Xã An Nhơn Tây
          </button>
          <button
            type="button"
            onClick={() => handleScopeChange("region")}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all cursor-pointer ${
              scope === "region"
                ? "bg-[#243D2B] text-[#FAF6ED] shadow-sm"
                : "text-[#352C24] hover:bg-[#FAF6ED]/60"
            }`}
          >
            Toàn khu vực Củ Chi
          </button>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: "all", label: "Tất cả" },
            { id: "history", label: "Di tích" },
            { id: "culture", label: "Văn hóa" },
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() =>
                setSelectedCategory(cat.id as ContentCategory | "all")
              }
              className={`px-2.5 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? "bg-[#C76B45] text-[#FAF6ED]"
                  : "bg-[#F2E8D5] text-[#352C24] hover:bg-[#243D2B]/10"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search & Reset */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1 lg:w-60">
            <Search className="w-3.5 h-3.5 text-[#352C24]/60 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm địa điểm... (/)"
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#F2E8D5]/70 border border-[#243D2B]/20 rounded-lg text-[#352C24] placeholder:text-[#352C24]/50 focus:outline-none focus:border-[#243D2B]"
            />
          </div>
          <button
            type="button"
            onClick={handleResetHome}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#243D2B] text-[#FAF6ED] text-xs font-medium hover:bg-[#356B4B] transition-colors cursor-pointer shrink-0"
          >
            <Compass className="w-3.5 h-3.5 text-[#C76B45]" />
            <span>Về An Nhơn Tây</span>
          </button>
        </div>
      </div>

      {/* 3. 2-Column Map + Profile Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Digital Map Card */}
        <div className="lg:col-span-8 bg-[#FAF6ED] border-2 border-[#243D2B]/20 rounded-2xl overflow-hidden shadow-sm flex flex-col">
          {/* Status bar */}
          <div className="bg-[#243D2B] text-[#FAF6ED] px-4 py-2 flex items-center justify-between text-[11px] font-mono">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>
                {scope === "local"
                  ? "KHÁM PHÁ XÃ AN NHƠN TÂY"
                  : "TOÀN KHU VỰC CỦ CHI"}
              </span>
            </div>
            <span className="text-[#FAF6ED]/75">DANH MỤC 2025</span>
          </div>

          {/* Map Viewport */}
          <div className="relative flex-1 min-h-[460px] sm:min-h-[540px] overflow-hidden bg-[#F2E8D5]">
            <div
              ref={mapContainerRef}
              className="w-full h-full transition-transform duration-500"
              style={{
                minHeight: "520px",
                transform: is3D
                  ? "perspective(900px) rotateX(24deg) scale(1.06)"
                  : "none",
              }}
            />

            {tileError && (
              <div className="absolute top-3 left-1/2 -translate-x-1/2 z-[500] bg-[#FAF6ED] border border-[#C76B45] text-[#352C24] text-xs px-3 py-1.5 rounded-lg shadow">
                Không thể tải lớp bản đồ nền. Các điểm đánh dấu vẫn hoạt động bình thường.
              </div>
            )}

            {/* Vertical Control Stack */}
            <div className="absolute right-3 top-3 z-[400] flex flex-col gap-1.5">
              <button
                type="button"
                title="Phóng to"
                onClick={() => mapInstanceRef.current?.zoomIn()}
                className="w-8 h-8 rounded-lg bg-[#FAF6ED] border border-[#243D2B]/25 text-[#243D2B] flex items-center justify-center shadow hover:bg-[#243D2B] hover:text-[#FAF6ED] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
              <button
                type="button"
                title="Thu nhỏ"
                onClick={() => mapInstanceRef.current?.zoomOut()}
                className="w-8 h-8 rounded-lg bg-[#FAF6ED] border border-[#243D2B]/25 text-[#243D2B] flex items-center justify-center shadow hover:bg-[#243D2B] hover:text-[#FAF6ED] transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <button
                type="button"
                title="Đưa về trung tâm"
                onClick={handleResetHome}
                className="w-8 h-8 rounded-lg bg-[#FAF6ED] border border-[#243D2B]/25 text-[#243D2B] flex items-center justify-center shadow hover:bg-[#243D2B] hover:text-[#FAF6ED] transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                title="Chuyển góc nhìn 3D"
                onClick={() => setIs3D(!is3D)}
                className={`w-8 h-8 rounded-lg border text-[11px] font-mono font-bold flex items-center justify-center shadow transition-colors cursor-pointer ${
                  is3D
                    ? "bg-[#C76B45] text-[#FAF6ED] border-[#C76B45]"
                    : "bg-[#FAF6ED] text-[#243D2B] border-[#243D2B]/25 hover:bg-[#243D2B] hover:text-[#FAF6ED]"
                }`}
              >
                3D
              </button>
              <button
                type="button"
                title="Đổi lớp bản đồ (Đường phố / Vệ tinh)"
                onClick={() =>
                  setMapStyle(mapStyle === "street" ? "satellite" : "street")
                }
                className={`w-8 h-8 rounded-lg border flex items-center justify-center shadow transition-colors cursor-pointer ${
                  mapStyle === "satellite"
                    ? "bg-[#243D2B] text-[#FAF6ED] border-[#243D2B]"
                    : "bg-[#FAF6ED] text-[#243D2B] border-[#243D2B]/25 hover:bg-[#243D2B] hover:text-[#FAF6ED]"
                }`}
              >
                <Layers className="w-4 h-4" />
              </button>
            </div>

            {/* Compact Legend */}
            <div className="absolute left-3 bottom-3 z-[400] bg-[#FAF6ED]/95 backdrop-blur-sm border border-[#243D2B]/20 rounded-lg px-3 py-2 text-[11px] flex flex-wrap gap-x-3 gap-y-1 shadow-sm">
              {Object.entries(CATEGORY_META).map(([key, meta]) => (
                <span key={key} className="inline-flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: meta.color }}
                  />
                  <span className="text-[#352C24]">{meta.label}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Selected Location Profile Card */}
        <aside
          aria-label="Hồ sơ địa điểm đang chọn"
          className="lg:col-span-4 bg-[#FAF6ED] border-2 border-[#243D2B]/20 rounded-2xl overflow-hidden shadow-sm flex flex-col"
        >
          {selectedLocation ? (
            <>
              <div className="relative h-44 bg-[#243D2B]/10 overflow-hidden">
                {!imgError ? (
                  <img
                    src={selectedLocation.coverImage}
                    alt={selectedLocation.name}
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#F2E8D5] text-xs font-mono text-[#352C24]/70 px-4 text-center">
                    Không thể tải hình ảnh cho {selectedLocation.name}
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#243D2B]/85 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 text-[#FAF6ED]">
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[#C76B45] text-[#FAF6ED]">
                    {selectedLocation.categoryName}
                  </span>
                  <h3 className="font-heading text-2xl mt-1 leading-tight">
                    {selectedLocation.name}
                  </h3>
                </div>
              </div>

              {/* 3 Interactive Tabs */}
              <div className="grid grid-cols-3 border-b border-[#243D2B]/15 bg-[#F2E8D5]/60 text-xs font-medium">
                {[
                  { id: "overview", label: "Tổng quan" },
                  { id: "sources", label: "Tư liệu" },
                  { id: "explore", label: "Khám phá tiếp" },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() =>
                      setActiveTab(t.id as "overview" | "sources" | "explore")
                    }
                    className={`py-2.5 text-center transition-colors cursor-pointer ${
                      activeTab === t.id
                        ? "bg-[#FAF6ED] text-[#243D2B] font-bold border-b-2 border-[#C76B45]"
                        : "text-[#352C24]/70 hover:text-[#243D2B]"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4 overflow-y-auto max-h-[360px]">
                {activeTab === "overview" && (
                  <div className="space-y-3 text-xs sm:text-sm text-[#352C24]">
                    <div className="flex items-start gap-2 text-[#352C24]/85">
                      <MapPin className="w-4 h-4 text-[#C76B45] shrink-0 mt-0.5" />
                      <span>{selectedLocation.address}</span>
                    </div>
                    <div className="text-[11px] font-mono text-[#617A50]">
                      Tọa độ: {selectedLocation.lat.toFixed(4)}° B,{" "}
                      {selectedLocation.lng.toFixed(4)}° Đ
                    </div>
                    <p className="leading-relaxed text-[#352C24]/90">
                      {selectedLocation.fullDescription ||
                        selectedLocation.shortDescription}
                    </p>
                    {(selectedLocation.openingHours ||
                      selectedLocation.ticketPrice) && (
                      <div className="bg-[#F2E8D5]/70 rounded-lg p-3 space-y-1.5 text-xs">
                        {selectedLocation.openingHours && (
                          <div className="flex items-center gap-2">
                            <Clock className="w-3.5 h-3.5 text-[#243D2B]" />
                            <span>{selectedLocation.openingHours}</span>
                          </div>
                        )}
                        {selectedLocation.ticketPrice && (
                          <div className="flex items-center gap-2">
                            <Ticket className="w-3.5 h-3.5 text-[#C76B45]" />
                            <span>{selectedLocation.ticketPrice}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {activeTab === "sources" && (
                  <div className="space-y-2.5 text-xs">
                    <div className="flex items-center gap-1.5 text-[#243D2B] font-bold">
                      <ShieldCheck className="w-4 h-4 text-[#617A50]" />
                      <span>
                        Nguồn xác minh ({selectedLocation.verifiedDate})
                      </span>
                    </div>
                    {selectedLocation.sources.map((src) => (
                      <a
                        key={src.id}
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block p-2.5 rounded-lg bg-[#F2E8D5]/70 border border-[#243D2B]/15 hover:border-[#243D2B] transition-colors"
                      >
                        <div className="font-bold text-[#243D2B] flex items-center justify-between">
                          <span>{src.name}</span>
                          <ExternalLink className="w-3 h-3 text-[#C76B45]" />
                        </div>
                        <div className="text-[#352C24]/70 mt-0.5">
                          {src.organization}
                        </div>
                      </a>
                    ))}
                  </div>
                )}

                {activeTab === "explore" && (
                  <div className="space-y-2">
                    <div className="text-xs font-mono uppercase tracking-wider text-[#C76B45] font-bold">
                      Địa điểm lân cận tại An Nhơn Tây
                    </div>
                    {nearbyLocations.map((loc) => (
                      <button
                        key={loc.id}
                        type="button"
                        onClick={() => handleSelectFromSearch(loc)}
                        className="w-full text-left p-2.5 rounded-lg bg-[#F2E8D5]/60 border border-[#243D2B]/15 hover:bg-[#F2E8D5] transition-colors cursor-pointer"
                      >
                        <div className="font-bold text-xs text-[#243D2B]">
                          {loc.name}
                        </div>
                        <div className="text-[11px] text-[#352C24]/75 line-clamp-1">
                          {loc.shortDescription}
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {selectedLocation.articleSlug && onSelectArticle && (
                  <button
                    type="button"
                    onClick={() =>
                      onSelectArticle(selectedLocation.articleSlug!)
                    }
                    className="w-full py-2.5 px-4 rounded-xl bg-[#243D2B] text-[#FAF6ED] text-xs font-medium flex items-center justify-center gap-2 hover:bg-[#356B4B] transition-colors cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-[#C76B45]" />
                    <span>Đọc bài viết chi tiết</span>
                  </button>
                )}
              </div>
            </>
          ) : (
            <div className="p-6 text-center text-sm text-[#352C24]/70">
              Chọn một địa điểm trên bản đồ để xem hồ sơ chi tiết.
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};
