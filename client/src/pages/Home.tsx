/* Design Philosophy: Warm Architectural Sketchbook
 * Warm cream bg, terracotta accent, Playfair Display headings
 * Category pills → room card grid → full-detail modal/panel
 */

import { useState, useMemo, useCallback } from "react";
import { rooms, categories, globalPrinciples, type Room, type Category } from "@/lib/roomData";
import RoomDetail from "@/components/RoomDetail";
import GlobalPrinciples from "@/components/GlobalPrinciples";
import {
  Search, BookOpen, Bed, Bath, ChefHat, Sofa, UtensilsCrossed,
  Wrench, DoorOpen, Car, Trees, Star, X, Menu, ExternalLink
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  BookOpen, Bed, Bath, ChefHat, Sofa, UtensilsCrossed,
  Wrench, DoorOpen, Car, Trees, Star,
};

function CategoryIcon({ name, className }: { name: string; className?: string }) {
  const Icon = iconMap[name] || BookOpen;
  return <Icon className={className} />;
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategoryId, setActiveCategoryId] = useState<string>("all");
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [showGlobal, setShowGlobal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredRooms = useMemo(() => {
    let result = rooms;

    if (activeCategoryId !== "all" && activeCategoryId !== "global") {
      result = result.filter((r) => r.categoryId === activeCategoryId);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter((r) => {
        return (
          r.name.toLowerCase().includes(q) ||
          r.category.toLowerCase().includes(q) ||
          r.furnitureInventory.some((f) => f.item.toLowerCase().includes(q)) ||
          r.placementRules.placement.toLowerCase().includes(q) ||
          r.electricalPlan.outlets.code.toLowerCase().includes(q) ||
          r.codeRequirements.some((c) => c.toLowerCase().includes(q))
        );
      });
    }

    return result;
  }, [searchQuery, activeCategoryId]);

  const handleCategoryClick = useCallback((id: string) => {
    if (id === "global") {
      setShowGlobal(true);
      setSelectedRoom(null);
      setActiveCategoryId("global");
    } else {
      setShowGlobal(false);
      setActiveCategoryId(id);
    }
    setMobileMenuOpen(false);
  }, []);

  const handleRoomClick = useCallback((room: Room) => {
    setSelectedRoom(room);
    setShowGlobal(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleBack = useCallback(() => {
    setSelectedRoom(null);
    setShowGlobal(false);
  }, []);

  const roomCountByCategory = useMemo(() => {
    const counts: Record<string, number> = {};
    rooms.forEach((r) => {
      counts[r.categoryId] = (counts[r.categoryId] || 0) + 1;
    });
    return counts;
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* ── HEADER ─────────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="container">
          <div className="flex items-center justify-between h-16 gap-4">
            {/* Logo */}
            <button
              onClick={handleBack}
              className="flex items-center gap-2.5 shrink-0 group"
            >
              <div className="w-8 h-8 rounded-sm bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>R</span>
              </div>
              <div className="hidden sm:block">
                <div className="text-sm font-semibold leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Residential Design Guide
                </div>
                <div className="text-xs text-muted-foreground leading-tight">
                  NEC 2023 · NKBA · Title 24
                </div>
              </div>
            </button>

            {/* Search */}
            <div className="flex-1 max-w-md relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search rooms, fixtures, code requirements…"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSelectedRoom(null);
                  setShowGlobal(false);
                  setActiveCategoryId("all");
                }}
                className="w-full pl-9 pr-4 py-2 text-sm border border-border rounded-sm bg-card focus:outline-none focus:ring-2 focus:ring-primary/30 placeholder:text-muted-foreground"
                style={{ fontFamily: "'Source Serif 4', serif" }}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-sm hover:bg-accent"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* ── SIDEBAR NAVIGATION ─────────────────────────────────────────────── */}
        <aside className={`
          fixed md:sticky top-16 z-40 md:z-auto
          w-64 shrink-0 h-[calc(100vh-4rem)] overflow-y-auto
          border-r border-border bg-sidebar
          transition-transform duration-200
          ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}>
          <nav className="p-4 space-y-1">
            {/* All Rooms */}
            <button
              onClick={() => { setActiveCategoryId("all"); setShowGlobal(false); setSelectedRoom(null); setMobileMenuOpen(false); }}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-sm text-sm transition-colors ${
                activeCategoryId === "all" && !showGlobal && !selectedRoom
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-accent text-foreground"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <BookOpen className="w-4 h-4 shrink-0" />
                <span style={{ fontFamily: "'Source Serif 4', serif" }}>All Rooms</span>
              </span>
              <span className="text-xs opacity-70 font-mono">{rooms.length}</span>
            </button>

            <div className="pt-2 pb-1">
              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest px-3 py-1" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                Categories
              </div>
            </div>

            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-sm text-sm transition-colors ${
                  activeCategoryId === cat.id
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-accent text-foreground"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <CategoryIcon name={cat.icon} className="w-4 h-4 shrink-0" />
                  <span style={{ fontFamily: "'Source Serif 4', serif" }}>{cat.name}</span>
                </span>
                {cat.id !== "global" && (
                  <span className="text-xs opacity-70 font-mono">{roomCountByCategory[cat.id] || 0}</span>
                )}
              </button>
            ))}

            {/* Reference links */}
            <div className="pt-4 border-t border-border mt-4">
              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest px-3 py-1 mb-1" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                Sources
              </div>
              {[
                { label: "NEC 2023", url: "https://www.nfpa.org/codes-and-standards/nfpa-70-standard-for-the-installation-of-electrical-wiring-and-equipment/70" },
                { label: "NKBA Guidelines", url: "https://nkba.org/research/guidelines/" },
                { label: "CA Title 24", url: "https://www.energy.ca.gov/programs-and-topics/programs/building-energy-efficiency-standards" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  <ExternalLink className="w-3 h-3" />
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        </aside>

        {/* Mobile overlay */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 z-30 bg-foreground/20 md:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* ── MAIN CONTENT ─────────────────────────────────────────────────────── */}
        <main className="flex-1 min-w-0">
          {selectedRoom ? (
            <RoomDetail room={selectedRoom} onBack={handleBack} searchQuery={searchQuery} />
          ) : showGlobal ? (
            <GlobalPrinciples onBack={handleBack} />
          ) : (
            <RoomGrid
              rooms={filteredRooms}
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

// ── ROOM GRID ──────────────────────────────────────────────────────────────────
function RoomGrid({
  rooms: displayRooms,
  searchQuery,
  activeCategoryId,
  onRoomClick,
}: {
  rooms: Room[];
  searchQuery: string;
  activeCategoryId: string;
  onRoomClick: (room: Room) => void;
}) {
  const isHero = !searchQuery && activeCategoryId === "all";

  return (
    <div>
      {/* Hero section */}
      {isHero && (
        <div className="relative overflow-hidden border-b border-border">
          <div className="absolute inset-0">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663461853702/HMQ8Czxv2dH88yDSSjH39A/hero-blueprint_b371b055.png"
              alt="Architectural cross-section illustration"
              className="w-full h-full object-cover object-center opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/40" />
          </div>
          <div className="relative container py-14 lg:py-20">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold text-primary uppercase tracking-widest mb-3" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                NEC 2023 · NKBA · California Title 24
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Residential Design &<br />
                <em>Electrical Reference Guide</em>
              </h1>
              <p className="text-base text-muted-foreground leading-relaxed max-w-lg" style={{ fontFamily: "'Source Serif 4', serif" }}>
                A comprehensive, searchable reference covering furniture placement best practices and
                electrical code requirements for all residential room types. Built for designers,
                architects, and contractors.
              </p>
              <div className="flex flex-wrap gap-4 mt-6">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>{rooms.length} room types</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>10 categories</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>37 cited sources</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Results header */}
      <div className="container pt-8 pb-4">
        {searchQuery ? (
          <div className="flex items-baseline gap-3">
            <h2 className="text-xl font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
              Search Results
            </h2>
            <span className="text-sm text-muted-foreground" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              {displayRooms.length} room{displayRooms.length !== 1 ? "s" : ""} for "{searchQuery}"
            </span>
          </div>
        ) : activeCategoryId !== "all" ? (
          <h2 className="text-xl font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
            {categories.find((c) => c.id === activeCategoryId)?.name}
          </h2>
        ) : (
          <h2 className="text-xl font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
            All Room Types
          </h2>
        )}
      </div>

      {/* Room cards grid */}
      <div className="container pb-16">
        {displayRooms.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <Search className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p style={{ fontFamily: "'Source Serif 4', serif" }}>No rooms match your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {displayRooms.map((room) => (
              <RoomCard
                key={room.id}
                room={room}
                searchQuery={searchQuery}
                onClick={() => onRoomClick(room)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ── ROOM CARD ──────────────────────────────────────────────────────────────────
function RoomCard({ room, searchQuery, onClick }: { room: Room; searchQuery: string; onClick: () => void }) {
  const cat = categories.find((c) => c.id === room.categoryId);

  function highlight(text: string) {
    if (!searchQuery.trim()) return text;
    const q = searchQuery.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const parts = text.split(new RegExp(`(${q})`, "gi"));
    return parts.map((part, i) =>
      part.toLowerCase() === searchQuery.toLowerCase()
        ? `<mark class="search-highlight">${part}</mark>`
        : part
    ).join("");
  }

  return (
    <button
      onClick={onClick}
      className="paper-card rounded-sm text-left w-full overflow-hidden group"
    >
      {/* Room image */}
      {room.image && (
        <div className="h-36 overflow-hidden bg-muted">
          <img
            src={room.image}
            alt={room.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}

      <div className={`p-4 ${!room.image ? "pt-5" : ""}`}>
        {/* Category label */}
        <div className="flex items-center gap-1.5 mb-2">
          {cat && <CategoryIcon name={cat.icon} className={`w-3.5 h-3.5 ${cat.color}`} />}
          <span className="text-xs text-muted-foreground" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            {room.category}
          </span>
        </div>

        {/* Room name */}
        <h3
          className="font-semibold text-base leading-snug mb-3"
          style={{ fontFamily: "'Playfair Display', serif" }}
          dangerouslySetInnerHTML={{ __html: highlight(room.name) }}
        />

        {/* Terracotta rule */}
        <div className="terracotta-rule mb-3" />

        {/* Quick stats */}
        <div className="space-y-1.5">
          <div className="flex items-start gap-2 text-xs text-muted-foreground">
            <span className="shrink-0 mt-0.5 w-1.5 h-1.5 rounded-full bg-primary/60" />
            <span style={{ fontFamily: "'Source Serif 4', serif" }}>
              {room.furnitureInventory.length > 0
                ? `${room.furnitureInventory.length} furniture items`
                : "No furniture"}
            </span>
          </div>
          <div className="flex items-start gap-2 text-xs text-muted-foreground">
            <span className="shrink-0 mt-0.5 w-1.5 h-1.5 rounded-full bg-primary/60" />
            <span style={{ fontFamily: "'Source Serif 4', serif" }}>
              {room.codeRequirements.length} code requirement{room.codeRequirements.length !== 1 ? "s" : ""}
            </span>
          </div>
          {room.placementRules.dependencies.length > 0 && (
            <div className="flex items-start gap-2 text-xs text-muted-foreground">
              <span className="shrink-0 mt-0.5 w-1.5 h-1.5 rounded-full bg-primary/60" />
              <span style={{ fontFamily: "'Source Serif 4', serif" }}>
                {room.placementRules.dependencies.length} IF/THEN rule{room.placementRules.dependencies.length !== 1 ? "s" : ""}
              </span>
            </div>
          )}
        </div>
      </div>
    </button>
  );
}
