/* Design Philosophy: Warm Architectural Sketchbook
 * Room detail panel with tabbed sections: Furniture | Placement | Electrical | Code | Scaling
 */

import { useState } from "react";
import { type Room, categories } from "@/lib/roomData";
import { ArrowLeft, Zap, Sofa, MapPin, ShieldCheck, Scaling } from "lucide-react";

const tabs = [
  { id: "furniture", label: "Furniture", icon: Sofa },
  { id: "placement", label: "Placement", icon: MapPin },
  { id: "electrical", label: "Electrical", icon: Zap },
  { id: "code", label: "Code", icon: ShieldCheck },
  { id: "scaling", label: "Scaling", icon: Scaling },
] as const;

type TabId = typeof tabs[number]["id"];

function highlightText(text: string, query: string) {
  if (!query.trim()) return <span>{text}</span>;
  const q = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${q})`, "gi"));
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === query.toLowerCase() ? (
          <mark key={i} className="search-highlight">{part}</mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

export default function RoomDetail({ room, onBack, searchQuery }: { room: Room; onBack: () => void; searchQuery: string }) {
  const [activeTab, setActiveTab] = useState<TabId>("furniture");
  const cat = categories.find((c) => c.id === room.categoryId);

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* ── ROOM HEADER ─────────────────────────────────────────────────────── */}
      <div className="border-b border-border">
        {/* Back button */}
        <div className="container pt-6 pb-0">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-4"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            <ArrowLeft className="w-4 h-4" />
            Back to all rooms
          </button>
        </div>

        {/* Hero image + title */}
        <div className="relative">
          {room.image && (
            <div className="absolute inset-0 overflow-hidden">
              <img
                src={room.image}
                alt={room.name}
                className="w-full h-full object-cover object-center opacity-20"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-background/60 to-background" />
            </div>
          )}
          <div className="relative container pb-0">
            <div className="max-w-3xl">
              {/* Category breadcrumb */}
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                <span>{room.category}</span>
                <span>›</span>
                <span className="text-primary">{room.name}</span>
              </div>

              <h1 className="text-3xl lg:text-4xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                {highlightText(room.name, searchQuery)}
              </h1>

              {/* Quick badges */}
              <div className="flex flex-wrap gap-2 mb-5">
                <span className="badge-code">NEC 2023</span>
                {room.codeRequirements.some(r => r.includes("GFCI")) && (
                  <span className="badge-code">GFCI Required</span>
                )}
                {room.codeRequirements.some(r => r.includes("AFCI")) && (
                  <span className="badge-code">AFCI Required</span>
                )}
                {room.scalingNotes && room.scalingNotes.length > 0 && (
                  <span className="badge-practice">Scaling Notes</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="container">
          <div className="flex gap-0 border-b-0 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              const isDisabled = tab.id === "scaling" && (!room.scalingNotes || room.scalingNotes.length === 0);
              return (
                <button
                  key={tab.id}
                  onClick={() => !isDisabled && setActiveTab(tab.id)}
                  disabled={isDisabled}
                  className={`flex items-center gap-2 px-4 py-3 text-sm border-b-2 transition-colors whitespace-nowrap ${
                    isActive
                      ? "border-primary text-primary font-medium"
                      : isDisabled
                      ? "border-transparent text-muted-foreground/40 cursor-not-allowed"
                      : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
                  }`}
                  style={{ fontFamily: "'Source Serif 4', serif" }}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── TAB CONTENT ─────────────────────────────────────────────────────── */}
      <div className="container py-8 max-w-5xl">
        {/* FURNITURE TAB */}
        {activeTab === "furniture" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                Furniture Inventory
              </h2>
              <p className="text-sm text-muted-foreground" style={{ fontFamily: "'Source Serif 4', serif" }}>
                Standard items for this room type with dimensions and likelihood of inclusion.
              </p>
            </div>

            {room.furnitureInventory.length === 0 ? (
              <div className="text-muted-foreground text-sm italic" style={{ fontFamily: "'Source Serif 4', serif" }}>
                This space is typically unfurnished.
              </div>
            ) : (
              <div className="overflow-x-auto rounded-sm border border-border">
                <table className="w-full text-sm">
                  <thead className="sticky-thead">
                    <tr className="border-b border-border">
                      {["Item", "Category", "Dimensions (W×D×H)", "Likelihood", "Electrical Need", "Plumbing Need"].map((h) => (
                        <th
                          key={h}
                          className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider"
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {room.furnitureInventory.map((item, i) => (
                      <tr key={i} className={`border-b border-border last:border-0 ${i % 2 === 0 ? "bg-card" : "bg-background"}`}>
                        <td className="px-4 py-3 font-medium" style={{ fontFamily: "'Source Serif 4', serif" }}>
                          {highlightText(item.item, searchQuery)}
                        </td>
                        <td className="px-4 py-3 text-muted-foreground" style={{ fontFamily: "'Source Serif 4', serif" }}>
                          {item.category}
                        </td>
                        <td className="px-4 py-3">
                          <span className="dimension text-xs font-mono text-foreground">{item.dimensions}</span>
                        </td>
                        <td className="px-4 py-3">
                          <span className={
                            item.likelihood === "Expected" ? "badge-expected" :
                            item.likelihood === "Common" ? "badge-common" : "badge-optional"
                          }>
                            {item.likelihood}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.75rem" }}>
                          <span className={item.electricalNeed !== "No" ? "text-amber-700 font-medium" : "text-muted-foreground"}>
                            {item.electricalNeed}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.75rem" }}>
                          <span className={item.plumbingNeed !== "No" ? "text-sky-700 font-medium" : "text-muted-foreground"}>
                            {item.plumbingNeed}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Legend */}
            <div className="flex flex-wrap gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="badge-expected">Expected</span>
                <span style={{ fontFamily: "'Source Serif 4', serif" }}>Standard for this room type</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="badge-common">Common</span>
                <span style={{ fontFamily: "'Source Serif 4', serif" }}>Frequently included</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="badge-optional">Optional</span>
                <span style={{ fontFamily: "'Source Serif 4', serif" }}>Owner preference</span>
              </div>
            </div>
          </div>
        )}

        {/* PLACEMENT TAB */}
        {activeTab === "placement" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                Placement Rules
              </h2>
              <p className="text-sm text-muted-foreground" style={{ fontFamily: "'Source Serif 4', serif" }}>
                Furniture arrangement principles, clearances, and inter-item dependency logic.
              </p>
            </div>

            {/* Anchor item */}
            <div className="paper-card rounded-sm p-5">
              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                Anchor Item
              </div>
              <div className="text-lg font-semibold text-primary" style={{ fontFamily: "'Playfair Display', serif" }}>
                {room.placementRules.anchorItem}
              </div>
            </div>

            {/* Placement description */}
            <div className="paper-card rounded-sm p-5">
              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                Placement Guidelines
              </div>
              <p className="text-sm leading-relaxed" style={{ fontFamily: "'Source Serif 4', serif" }}>
                {room.placementRules.placement}
              </p>
            </div>

            {/* Dependencies */}
            {room.placementRules.dependencies.length > 0 && (
              <div>
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  IF / THEN Dependency Rules
                </div>
                <div className="space-y-2">
                  {room.placementRules.dependencies.map((dep, i) => (
                    <div key={i} className="dependency-rule">
                      {dep}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ELECTRICAL TAB */}
        {activeTab === "electrical" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                Electrical Plan
              </h2>
              <p className="text-sm text-muted-foreground" style={{ fontFamily: "'Source Serif 4', serif" }}>
                Outlet placement, switch logic, and fixture requirements per NEC 2023.
              </p>
            </div>

            {/* Outlets */}
            <div className="paper-card rounded-sm p-5 space-y-4">
              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                Receptacle Outlets
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="badge-code">Code Required</span>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ fontFamily: "'Source Serif 4', serif" }}>
                    {room.electricalPlan.outlets.code}
                  </p>
                </div>
                {room.electricalPlan.outlets.bestPractice && (
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="badge-practice">Best Practice</span>
                    </div>
                    <p className="text-sm leading-relaxed" style={{ fontFamily: "'Source Serif 4', serif" }}>
                      {room.electricalPlan.outlets.bestPractice}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Switches */}
            <div className="paper-card rounded-sm p-5">
              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                Switches & Controls
              </div>
              <p className="text-sm leading-relaxed" style={{ fontFamily: "'Source Serif 4', serif" }}>
                {room.electricalPlan.switches}
              </p>
            </div>

            {/* Fixtures */}
            <div className="paper-card rounded-sm p-5">
              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                Lighting Fixtures
              </div>
              <p className="text-sm leading-relaxed" style={{ fontFamily: "'Source Serif 4', serif" }}>
                {room.electricalPlan.fixtures}
              </p>
            </div>
          </div>
        )}

        {/* CODE TAB */}
        {activeTab === "code" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                Code Requirements
              </h2>
              <p className="text-sm text-muted-foreground" style={{ fontFamily: "'Source Serif 4', serif" }}>
                Mandatory requirements per NEC 2023, NKBA, and applicable local codes.
              </p>
            </div>

            <div className="space-y-3">
              {room.codeRequirements.map((req, i) => (
                <div key={i} className="paper-card rounded-sm p-4 flex items-start gap-3">
                  <div className="mt-0.5 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-3 h-3 text-primary" />
                  </div>
                  <p className="text-sm leading-relaxed" style={{ fontFamily: "'Source Serif 4', serif" }}>
                    {highlightText(req, searchQuery)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SCALING TAB */}
        {activeTab === "scaling" && room.scalingNotes && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                Scaling Notes
              </h2>
              <p className="text-sm text-muted-foreground" style={{ fontFamily: "'Source Serif 4', serif" }}>
                How the design adapts based on room size and home tier.
              </p>
            </div>

            <div className="space-y-3">
              {room.scalingNotes.map((note, i) => (
                <div key={i} className="paper-card rounded-sm p-4 flex items-start gap-3">
                  <div className="mt-0.5 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Scaling className="w-3 h-3 text-primary" />
                  </div>
                  <p className="text-sm leading-relaxed font-mono" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.8rem" }}>
                    {note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
