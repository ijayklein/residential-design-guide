/**
 * /placement — Interior Design Placement Guide
 *
 * Pure interior design: furniture arrangement, clearances, traffic flow,
 * natural light, proportions, ergonomics, and design principles.
 * Zero electrical content.
 *
 * Design: sage green / warm white, Fraunces headings, Nunito body.
 */

import { useState, useMemo, useCallback } from "react";
import {
  Bed, Bath, ChefHat, Sofa, UtensilsCrossed, Wrench,
  DoorOpen, Star, ArrowLeft, Search, X, Menu, Ruler,
  Move, Sun, Scale, ChevronRight, LayoutGrid, Info,
} from "lucide-react";
import {
  rooms,
  categories,
  type RoomData,
  type PlacementRule,
} from "@/lib/interiorPlacementData";
import InteriorDiagram, { floorPlanMap, placementDiagramMap } from "@/components/InteriorDiagram";

// ── Scoped CSS ────────────────────────────────────────────────────────────────

const css = `
  .pl-page {
    --pl-bg: #F7F5F0;
    --pl-surface: #FDFAF4;
    --pl-border: #DDD8CC;
    --pl-accent: #5C7A5A;
    --pl-accent-light: #EBF0EA;
    --pl-heading: #2A2520;
    --pl-text: #3C3830;
    --pl-muted: #7A7268;
    background: var(--pl-bg);
    min-height: 100vh;
    font-family: 'Nunito', 'Inter', sans-serif;
  }
  .pl-card {
    background: var(--pl-surface);
    border: 1px solid var(--pl-border);
    border-radius: 0.75rem;
    overflow: hidden;
    cursor: pointer;
    transition: box-shadow 0.2s, transform 0.15s;
  }
  .pl-card:hover {
    box-shadow: 0 8px 24px rgba(60,50,30,0.10);
    transform: translateY(-2px);
  }
  .pl-sidebar {
    background: var(--pl-surface);
    border-right: 1px solid var(--pl-border);
  }
  .pl-header {
    background: rgba(253,250,244,0.96);
    border-bottom: 1px solid var(--pl-border);
    backdrop-filter: blur(8px);
  }
  .pl-nav-btn {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.5rem 0.75rem;
    border-radius: 0.375rem;
    font-size: 0.875rem;
    transition: background 0.15s;
    color: var(--pl-text);
  }
  .pl-nav-btn:hover { background: rgba(92,122,90,0.08); }
  .pl-nav-btn.active {
    background: var(--pl-accent-light);
    color: var(--pl-accent);
    font-weight: 600;
  }
  .pl-tab-btn {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    padding: 0.375rem 0.75rem;
    border-radius: 0.375rem;
    font-size: 0.875rem;
    font-weight: 500;
    transition: all 0.15s;
    color: var(--pl-muted);
  }
  .pl-tab-btn.active {
    background: var(--pl-accent);
    color: white;
  }
  .pl-serif { font-family: 'Fraunces', Georgia, serif; }
  .pl-mono  { font-family: 'DM Mono', 'Courier New', monospace; }
  .pl-rule-anchor     { background: #FEF9EC; border-color: #F59E0B; color: #92400E; }
  .pl-rule-clearance  { background: #EFF6FF; border-color: #3B82F6; color: #1D4ED8; }
  .pl-rule-traffic    { background: #F0FDF4; border-color: #22C55E; color: #15803D; }
  .pl-rule-light      { background: #FFFBEB; border-color: #EAB308; color: #854D0E; }
  .pl-rule-proportion { background: #FAF5FF; border-color: #A855F7; color: #7E22CE; }
  .pl-rule-dependency { background: #F8FAFC; border-color: #94A3B8; color: #334155; }
`;

// ── Icon maps ─────────────────────────────────────────────────────────────────

const catIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Bed, Bath, ChefHat, Sofa, UtensilsCrossed, Wrench, DoorOpen, Star,
};

function CatIcon({ name, className }: { name: string; className?: string }) {
  const Icon = catIconMap[name] || LayoutGrid;
  return <Icon className={className} />;
}

const ruleIcons: Record<PlacementRule["type"], React.ComponentType<{ className?: string }>> = {
  anchor:     Star,
  clearance:  Ruler,
  traffic:    Move,
  light:      Sun,
  proportion: Scale,
  dependency: ChevronRight,
};

const ruleTypeLabels: Record<PlacementRule["type"], string> = {
  anchor:     "Anchor Piece",
  clearance:  "Clearance",
  traffic:    "Traffic Flow",
  light:      "Natural Light",
  proportion: "Proportion & Scale",
  dependency: "Conditional Rule",
};

// ── Main page ─────────────────────────────────────────────────────────────────

export default function Placement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategoryId, setActiveCategoryId] = useState("all");
  const [selectedRoom, setSelectedRoom] = useState<RoomData | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredRooms = useMemo(() => {
    let result = rooms;
    if (activeCategoryId !== "all") {
      result = result.filter((r) => r.categoryId === activeCategoryId);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter((r) =>
        r.name.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.tagline.toLowerCase().includes(q) ||
        r.anchorItem.toLowerCase().includes(q) ||
        r.furniture.some((f) => f.name.toLowerCase().includes(q))
      );
    }
    return result;
  }, [searchQuery, activeCategoryId]);

  const handleCategoryClick = useCallback((id: string) => {
    setActiveCategoryId(id);
    setSelectedRoom(null);
    setMobileMenuOpen(false);
  }, []);

  const handleRoomClick = useCallback((room: RoomData) => {
    setSelectedRoom(room);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleBack = useCallback(() => {
    setSelectedRoom(null);
  }, []);

  const roomCountByCategory = useMemo(() => {
    const counts: Record<string, number> = {};
    rooms.forEach((r) => {
      counts[r.categoryId] = (counts[r.categoryId] || 0) + 1;
    });
    return counts;
  }, []);

  return (
    <div className="pl-page">
      <style>{css}</style>

      {/* ── HEADER ──────────────────────────────────────────────────────────── */}
      <header className="pl-header sticky top-0 z-50">
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 1.5rem" }}>
          <div className="flex items-center justify-between gap-4" style={{ height: "4rem" }}>
            {/* Logo */}
            <div className="flex items-center gap-3 shrink-0">

              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: "var(--pl-accent)" }}
                >
                  <Sofa className="w-4 h-4 text-white" />
                </div>
                <div className="hidden sm:block">
                  <div
                    className="pl-serif text-sm font-semibold leading-tight"
                    style={{ color: "var(--pl-heading)" }}
                  >
                    Interior Placement Guide
                  </div>
                  <div
                    className="pl-mono text-xs leading-tight"
                    style={{ color: "var(--pl-muted)" }}
                  >
                    Furniture · Clearances · Flow · Light
                  </div>
                </div>
              </div>
            </div>

            {/* Search */}
            <div className="flex-1 relative" style={{ maxWidth: "28rem" }}>
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
                style={{ color: "var(--pl-muted)" }}
              />
              <input
                type="text"
                placeholder="Search rooms, furniture, principles…"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSelectedRoom(null);
                  setActiveCategoryId("all");
                }}
                className="pl-mono w-full"
                style={{
                  paddingLeft: "2.25rem",
                  paddingRight: "2.25rem",
                  paddingTop: "0.5rem",
                  paddingBottom: "0.5rem",
                  fontSize: "0.875rem",
                  border: "1px solid var(--pl-border)",
                  borderRadius: "0.375rem",
                  background: "var(--pl-bg)",
                  outline: "none",
                  color: "var(--pl-text)",
                }}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: "var(--pl-muted)" }}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Mobile menu */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-md"
              style={{ color: "var(--pl-text)" }}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <div className="flex" style={{ maxWidth: 1400, margin: "0 auto" }}>
        {/* ── SIDEBAR ───────────────────────────────────────────────────────── */}
        <aside
          className={`pl-sidebar fixed md:sticky top-16 z-40 md:z-auto w-56 shrink-0 overflow-y-auto transition-transform duration-200 ${
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
          }`}
          style={{ height: "calc(100vh - 4rem)" }}
        >
          <nav className="p-3 space-y-0.5">
            {/* All Rooms */}
            <button
              onClick={() => handleCategoryClick("all")}
              className={`pl-nav-btn ${activeCategoryId === "all" ? "active" : ""}`}
            >
              <span className="flex items-center gap-2">
                <LayoutGrid className="w-4 h-4 shrink-0" />
                All Rooms
              </span>
              <span className="pl-mono text-xs" style={{ color: "var(--pl-muted)" }}>
                {rooms.length}
              </span>
            </button>

            <div
              className="pl-mono text-xs font-semibold uppercase tracking-widest px-3 pt-3 pb-1"
              style={{ color: "var(--pl-muted)" }}
            >
              Categories
            </div>

            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.id)}
                className={`pl-nav-btn ${activeCategoryId === cat.id ? "active" : ""}`}
              >
                <span className="flex items-center gap-2">
                  <CatIcon name={cat.icon} className="w-4 h-4 shrink-0" />
                  {cat.name}
                </span>
                <span className="pl-mono text-xs" style={{ color: "var(--pl-muted)" }}>
                  {roomCountByCategory[cat.id] || 0}
                </span>
              </button>
            ))}

            {/* Rule type legend */}
            <div
              className="pl-mono text-xs font-semibold uppercase tracking-widest px-3 pt-4 pb-1"
              style={{ color: "var(--pl-muted)" }}
            >
              Rule Types
            </div>
            {(
              [
                ["anchor",     "Anchor piece"],
                ["clearance",  "Clearance"],
                ["traffic",    "Traffic flow"],
                ["light",      "Natural light"],
                ["proportion", "Proportion"],
                ["dependency", "If/Then rule"],
              ] as [PlacementRule["type"], string][]
            ).map(([type, label]) => {
              const Icon = ruleIcons[type];
              return (
                <div key={type} className="flex items-center gap-2 px-3 py-1">
                  <span
                    className={`inline-flex items-center justify-center w-5 h-5 rounded border text-xs pl-rule-${type}`}
                  >
                    <Icon className="w-3 h-3" />
                  </span>
                  <span className="text-xs" style={{ color: "var(--pl-muted)" }}>
                    {label}
                  </span>
                </div>
              );
            })}
          </nav>
        </aside>

        {/* Mobile overlay */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 z-30 md:hidden"
            style={{ background: "rgba(0,0,0,0.2)" }}
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* ── MAIN CONTENT ──────────────────────────────────────────────────── */}
        <main className="flex-1 min-w-0" style={{ padding: "1.5rem" }}>
          {selectedRoom ? (
            <RoomDetail room={selectedRoom} onBack={handleBack} />
          ) : (
            <RoomGrid
              displayRooms={filteredRooms}
              searchQuery={searchQuery}
              activeCategoryId={activeCategoryId}
              onRoomClick={handleRoomClick}
            />
          )}
        </main>
      </div>
    </div>
  );
}

// ── ROOM GRID ─────────────────────────────────────────────────────────────────

function RoomGrid({
  displayRooms,
  searchQuery,
  activeCategoryId,
  onRoomClick,
}: {
  displayRooms: RoomData[];
  searchQuery: string;
  activeCategoryId: string;
  onRoomClick: (room: RoomData) => void;
}) {
  const isHero = !searchQuery && activeCategoryId === "all";

  return (
    <div>
      {/* Hero */}
      {isHero && (
        <div
          className="rounded-xl p-8 mb-8 relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #F0EDE6 0%, #E8F0E6 100%)",
            border: "1px solid var(--pl-border)",
          }}
        >
          {/* Decorative grid */}
          <div
            className="absolute right-0 top-0 w-64 h-full pointer-events-none"
            style={{ opacity: 0.07 }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 200 300" className="w-full h-full">
              {[0, 40, 80, 120, 160, 200].map((x) => (
                <line key={`v${x}`} x1={x} y1={0} x2={x} y2={300} stroke="#5C7A5A" strokeWidth={0.5} />
              ))}
              {[0, 40, 80, 120, 160, 200, 240, 280].map((y) => (
                <line key={`h${y}`} x1={0} y1={y} x2={200} y2={y} stroke="#5C7A5A" strokeWidth={0.5} />
              ))}
            </svg>
          </div>

          <div style={{ maxWidth: "42rem", position: "relative" }}>
            <div
              className="pl-mono text-xs font-semibold uppercase tracking-widest mb-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full"
              style={{
                background: "var(--pl-accent-light)",
                color: "var(--pl-accent)",
                border: "1px solid var(--pl-accent)",
              }}
            >
              <Sofa className="w-3.5 h-3.5" />
              Ergonomics · Traffic Flow · Natural Light · Proportions
            </div>
            <h1
              className="pl-serif"
              style={{
                fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
                fontWeight: 400,
                lineHeight: 1.2,
                marginBottom: "0.875rem",
                color: "var(--pl-heading)",
              }}
            >
              Interior Design<br />
              <em style={{ fontWeight: 300 }}>Placement Guide</em>
            </h1>
            <p
              style={{
                fontSize: "1rem",
                color: "var(--pl-muted)",
                lineHeight: 1.7,
                maxWidth: "38rem",
                marginBottom: "1.5rem",
              }}
            >
              Where to place every piece of furniture, every fixture, and every
              object in your home — based on ergonomics, traffic flow, natural
              light, visual proportion, and design best practices.
            </p>
            <div className="flex flex-wrap gap-6">
              {[
                { label: "Room types",       value: String(rooms.length) },
                { label: "Furniture items",  value: String(rooms.reduce((s, r) => s + r.furniture.length, 0)) },
                { label: "Placement rules",  value: String(rooms.reduce((s, r) => s + r.placementRules.length, 0)) },
              ].map((stat) => (
                <div key={stat.label}>
                  <div
                    className="pl-serif"
                    style={{ fontSize: "1.75rem", fontWeight: 500, color: "var(--pl-accent)" }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="pl-mono"
                    style={{ fontSize: "0.7rem", color: "var(--pl-muted)" }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Results header */}
      {(searchQuery || activeCategoryId !== "all") && (
        <div className="mb-5">
          {searchQuery ? (
            <div className="flex items-baseline gap-3">
              <h2
                className="pl-serif"
                style={{ fontSize: "1.25rem", fontWeight: 500, color: "var(--pl-heading)" }}
              >
                Search Results
              </h2>
              <span
                className="pl-mono text-sm"
                style={{ color: "var(--pl-muted)" }}
              >
                {displayRooms.length} room{displayRooms.length !== 1 ? "s" : ""} for &ldquo;{searchQuery}&rdquo;
              </span>
            </div>
          ) : (
            <h2
              className="pl-serif"
              style={{ fontSize: "1.25rem", fontWeight: 500, color: "var(--pl-heading)" }}
            >
              {categories.find((c) => c.id === activeCategoryId)?.name}
            </h2>
          )}
        </div>
      )}

      {/* Room cards */}
      {displayRooms.length === 0 ? (
        <div className="text-center py-20" style={{ color: "var(--pl-muted)" }}>
          <Search className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="text-sm">No rooms match your search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {displayRooms.map((room) => (
            <RoomCard key={room.id} room={room} onClick={() => onRoomClick(room)} />
          ))}
        </div>
      )}
    </div>
  );
}

// ── ROOM CARD ─────────────────────────────────────────────────────────────────

function RoomCard({ room, onClick }: { room: RoomData; onClick: () => void }) {
  const hasDiagram = !!floorPlanMap[room.id];
  return (
    <button onClick={onClick} className="pl-card text-left w-full">
      {/* Diagram thumbnail */}
      <div
        className="h-44 overflow-hidden flex items-center justify-center"
        style={{ background: "#faf7f2" }}
      >
        {hasDiagram ? (
          <InteriorDiagram roomId={room.id} type="floorplan" className="w-full h-full" />
        ) : (
          <div className="flex flex-col items-center gap-2 opacity-25">
            <LayoutGrid className="w-8 h-8" style={{ color: "var(--pl-accent)" }} />
            <span className="pl-mono text-xs">floor plan</span>
          </div>
        )}
      </div>

      <div className="p-4">
        {/* Category */}
        <div
          className="pl-mono text-xs mb-1.5"
          style={{ color: "var(--pl-muted)" }}
        >
          {room.category}
        </div>

        {/* Room name */}
        <h3
          className="pl-serif font-medium text-base leading-snug mb-2"
          style={{ color: "var(--pl-heading)" }}
        >
          {room.name}
        </h3>

        {/* Tagline */}
        <p
          className="text-xs leading-relaxed mb-3"
          style={{ color: "var(--pl-muted)", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" } as React.CSSProperties}
        >
          {room.tagline}
        </p>

        {/* Divider */}
        <div
          style={{
            height: 1,
            background: "linear-gradient(to right, rgba(92,122,90,0.35), transparent)",
            marginBottom: "0.625rem",
          }}
        />

        {/* Stats */}
        <div className="flex items-center justify-between">
          <span className="pl-mono text-xs" style={{ color: "var(--pl-muted)" }}>
            <span style={{ color: "var(--pl-heading)", fontWeight: 600 }}>
              {room.furniture.length}
            </span>{" "}
            items
          </span>
          <span className="pl-mono text-xs" style={{ color: "var(--pl-muted)" }}>
            <span style={{ color: "var(--pl-accent)", fontWeight: 600 }}>
              {room.placementRules.length}
            </span>{" "}
            rules
          </span>
        </div>
      </div>
    </button>
  );
}

// ── ROOM DETAIL ───────────────────────────────────────────────────────────────

type DetailTab = "floorplan" | "furniture" | "rules" | "scaling";

function RoomDetail({ room, onBack }: { room: RoomData; onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<DetailTab>("floorplan");
  const hasPlacementDiagram = !!placementDiagramMap[room.id];

  const tabs: { id: DetailTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "floorplan", label: "Floor Plan", icon: LayoutGrid },
    { id: "furniture", label: "Furniture",  icon: Sofa },
    { id: "rules",     label: "Rules",      icon: Ruler },
    { id: "scaling",   label: "Scaling",    icon: Scale },
  ];

  return (
    <div>
      {/* Back */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-sm mb-6 pl-mono"
        style={{ color: "var(--pl-accent)" }}
      >
        <ArrowLeft className="w-4 h-4" />
        All rooms
      </button>

      {/* Room header */}
      <div className="mb-6">
        <div
          className="pl-mono text-xs mb-1"
          style={{ color: "var(--pl-muted)" }}
        >
          {room.category}
        </div>
        <h1
          className="pl-serif"
          style={{
            fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
            fontWeight: 400,
            lineHeight: 1.2,
            color: "var(--pl-heading)",
            marginBottom: "0.5rem",
          }}
        >
          {room.name}
        </h1>
        <p style={{ color: "var(--pl-muted)", fontSize: "1rem" }}>{room.tagline}</p>
        <div
          className="inline-flex items-center gap-2 mt-3 px-3 py-1.5 rounded-full text-sm font-medium"
          style={{
            background: "var(--pl-accent-light)",
            color: "var(--pl-accent)",
            border: "1px solid var(--pl-accent)",
          }}
        >
          <Star className="w-3.5 h-3.5" />
          Anchor piece: {room.anchorItem}
        </div>
      </div>

      {/* Tabs */}
      <div
        className="flex gap-1 mb-6 p-1 rounded-lg w-fit"
        style={{
          background: "var(--pl-surface)",
          border: "1px solid var(--pl-border)",
        }}
      >
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`pl-tab-btn ${activeTab === id ? "active" : ""}`}
          >
            <Icon className="w-3.5 h-3.5" />
            {label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === "floorplan" && (
        <FloorPlanTab room={room} hasPlacementDiagram={hasPlacementDiagram} />
      )}
      {activeTab === "furniture" && <FurnitureTab room={room} />}
      {activeTab === "rules"     && <RulesTab room={room} />}
      {activeTab === "scaling"   && <ScalingTab room={room} />}
    </div>
  );
}

// ── FLOOR PLAN TAB ────────────────────────────────────────────────────────────

function FloorPlanTab({
  room,
  hasPlacementDiagram,
}: {
  room: RoomData;
  hasPlacementDiagram: boolean;
}) {
  return (
    <div className="space-y-6">
      {/* Floor plan */}
      <div
        className="rounded-xl overflow-hidden"
        style={{ border: "1px solid var(--pl-border)" }}
      >
        <div
          className="px-4 py-3 border-b pl-serif text-sm font-semibold"
          style={{
            background: "var(--pl-surface)",
            borderColor: "var(--pl-border)",
            color: "var(--pl-heading)",
          }}
        >
          Floor Plan — {room.name}
        </div>
        <div
          className="flex items-center justify-center p-4 min-h-72"
          style={{ background: "#faf7f2" }}
        >
          {floorPlanMap[room.id] ? (
            <InteriorDiagram roomId={room.id} type="floorplan" className="max-w-full" />
          ) : (
            <div className="text-center py-12 opacity-30" style={{ color: "var(--pl-muted)" }}>
              <LayoutGrid className="w-12 h-12 mx-auto mb-3" />
              <p className="text-sm">Floor plan diagram coming soon</p>
            </div>
          )}
        </div>
      </div>

      {/* Placement detail */}
      {hasPlacementDiagram && (
        <div
          className="rounded-xl overflow-hidden"
          style={{ border: "1px solid var(--pl-border)" }}
        >
          <div
            className="px-4 py-3 border-b pl-serif text-sm font-semibold"
            style={{
              background: "var(--pl-surface)",
              borderColor: "var(--pl-border)",
              color: "var(--pl-heading)",
            }}
          >
            Placement Detail
          </div>
          <div
            className="flex items-center justify-center p-4 min-h-56"
            style={{ background: "#faf7f2" }}
          >
            <InteriorDiagram roomId={room.id} type="placement" className="max-w-full" />
          </div>
        </div>
      )}

      {/* Key principles */}
      <div
        className="rounded-xl p-5"
        style={{
          background: "var(--pl-accent-light)",
          border: "1px solid var(--pl-accent)",
        }}
      >
        <h3
          className="pl-serif font-semibold text-base mb-3"
          style={{ color: "var(--pl-heading)" }}
        >
          Key Placement Principles
        </h3>
        <ul className="space-y-2.5">
          {room.placementRules.slice(0, 4).map((rule, i) => {
            const Icon = ruleIcons[rule.type];
            return (
              <li key={i} className="flex items-start gap-2.5 text-sm" style={{ color: "var(--pl-text)" }}>
                <span
                  className={`shrink-0 mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded border pl-rule-${rule.type}`}
                >
                  <Icon className="w-3 h-3" />
                </span>
                <span>
                  <strong>{rule.label}:</strong> {rule.description}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

// ── FURNITURE TAB ─────────────────────────────────────────────────────────────

function FurnitureTab({ room }: { room: RoomData }) {
  return (
    <div className="space-y-4">
      {room.furniture.map((item, i) => (
        <div
          key={i}
          className="rounded-xl overflow-hidden"
          style={{ border: "1px solid var(--pl-border)" }}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between px-4 py-3 border-b"
            style={{
              background: "var(--pl-surface)",
              borderColor: "var(--pl-border)",
            }}
          >
            <h3
              className="pl-serif font-semibold text-sm"
              style={{ color: "var(--pl-heading)" }}
            >
              {item.name}
            </h3>
            <span
              className="pl-mono text-xs px-2 py-0.5 rounded-full"
              style={{
                background: "var(--pl-bg)",
                color: "var(--pl-muted)",
                border: "1px solid var(--pl-border)",
              }}
            >
              {item.typicalSize}
            </span>
          </div>

          {/* Body */}
          <div className="p-4 space-y-3" style={{ background: "var(--pl-bg)" }}>
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <div
                  className="pl-mono text-xs font-semibold uppercase tracking-wide mb-1"
                  style={{ color: "var(--pl-accent)" }}
                >
                  Placement
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "var(--pl-text)" }}>
                  {item.placement}
                </p>
              </div>
              <div>
                <div
                  className="pl-mono text-xs font-semibold uppercase tracking-wide mb-1"
                  style={{ color: "#2563EB" }}
                >
                  Clearance Required
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "var(--pl-text)" }}>
                  {item.clearance}
                </p>
              </div>
            </div>
            {item.notes && (
              <div
                className="flex items-start gap-2 text-sm p-3 rounded-lg"
                style={{
                  background: "var(--pl-accent-light)",
                  color: "var(--pl-text)",
                }}
              >
                <Info
                  className="w-3.5 h-3.5 shrink-0 mt-0.5"
                  style={{ color: "var(--pl-accent)" }}
                />
                {item.notes}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

// ── RULES TAB ─────────────────────────────────────────────────────────────────

function RulesTab({ room }: { room: RoomData }) {
  const grouped = useMemo(() => {
    const order: PlacementRule["type"][] = [
      "anchor", "clearance", "traffic", "light", "proportion", "dependency",
    ];
    const g: Record<string, PlacementRule[]> = {};
    order.forEach((t) => { g[t] = []; });
    room.placementRules.forEach((r) => { g[r.type].push(r); });
    return order
      .filter((t) => g[t].length > 0)
      .map((t) => ({ type: t, rules: g[t] }));
  }, [room]);

  return (
    <div className="space-y-6">
      {grouped.map(({ type, rules }) => {
        const Icon = ruleIcons[type];
        return (
          <div key={type}>
            <div className="flex items-center gap-2 mb-3">
              <span
                className={`inline-flex items-center justify-center w-6 h-6 rounded border pl-rule-${type}`}
              >
                <Icon className="w-3.5 h-3.5" />
              </span>
              <h3
                className="pl-serif font-semibold text-sm"
                style={{ color: "var(--pl-heading)" }}
              >
                {ruleTypeLabels[type]}
              </h3>
            </div>
            <div className="space-y-3 pl-8">
              {rules.map((rule, i) => (
                <div
                  key={i}
                  className="rounded-lg p-4"
                  style={{
                    background: "var(--pl-surface)",
                    border: "1px solid var(--pl-border)",
                  }}
                >
                  <div
                    className="font-semibold text-sm mb-1"
                    style={{ color: "var(--pl-heading)" }}
                  >
                    {rule.label}
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--pl-text)" }}>
                    {rule.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── SCALING TAB ───────────────────────────────────────────────────────────────

function ScalingTab({ room }: { room: RoomData }) {
  return (
    <div className="space-y-4">
      <p className="text-sm leading-relaxed mb-2" style={{ color: "var(--pl-muted)" }}>
        Placement recommendations adapt to room size. Choose the tier that matches
        your space to understand which furniture pieces to include or omit.
      </p>
      {room.scalingTiers.map((tier, i) => (
        <div
          key={i}
          className="rounded-xl overflow-hidden"
          style={{ border: "1px solid var(--pl-border)" }}
        >
          <div
            className="px-4 py-3 border-b flex items-center gap-3"
            style={{
              background: "var(--pl-surface)",
              borderColor: "var(--pl-border)",
            }}
          >
            <div
              className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
              style={{ background: "var(--pl-accent)" }}
            >
              {i + 1}
            </div>
            <h3
              className="pl-serif font-semibold text-sm"
              style={{ color: "var(--pl-heading)" }}
            >
              {tier.label}
            </h3>
          </div>
          <div className="px-4 py-4" style={{ background: "var(--pl-bg)" }}>
            <p className="text-sm leading-relaxed" style={{ color: "var(--pl-text)" }}>
              {tier.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
