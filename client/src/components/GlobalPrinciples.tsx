/* Design Philosophy: Warm Architectural Sketchbook
 * Global principles panel: NEC height standards, lighting rules, CA Title 24
 */

import { ArrowLeft, Ruler, Zap, Sun, MapPin } from "lucide-react";
import { globalPrinciples } from "@/lib/roomData";

export default function GlobalPrinciples({ onBack }: { onBack: () => void }) {
  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Header */}
      <div className="border-b border-border">
        <div className="container pt-6 pb-6">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-4"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            <ArrowLeft className="w-4 h-4" />
            Back to all rooms
          </button>
          <h1 className="text-3xl lg:text-4xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            Global Design Principles
          </h1>
          <p className="text-sm text-muted-foreground max-w-xl" style={{ fontFamily: "'Source Serif 4', serif" }}>
            Universal rules that apply across all residential room types, including NEC 2023 electrical
            height standards, furniture placement principles, and California Title 24 requirements.
          </p>
        </div>
      </div>

      <div className="container py-8 max-w-5xl space-y-12">
        {/* ── FURNITURE PLACEMENT RULES ─────────────────────────────────────── */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-8 rounded-sm bg-primary/10 flex items-center justify-center">
              <MapPin className="w-4 h-4 text-primary" />
            </div>
            <h2 className="text-xl font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
              Furniture Placement Principles
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {globalPrinciples.furniturePlacement.map((item, i) => (
              <div key={i} className="paper-card rounded-sm p-5">
                <div className="text-sm font-semibold text-primary mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {item.rule}
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground" style={{ fontFamily: "'Source Serif 4', serif" }}>
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── OUTLET & SWITCH HEIGHT STANDARDS ─────────────────────────────── */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-8 rounded-sm bg-primary/10 flex items-center justify-center">
              <Zap className="w-4 h-4 text-primary" />
            </div>
            <h2 className="text-xl font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
              Outlet & Switch Height Standards
            </h2>
          </div>
          <p className="text-sm text-muted-foreground mb-4" style={{ fontFamily: "'Source Serif 4', serif" }}>
            All heights measured Above Finished Floor (AFF) to center of device.
          </p>
          <div className="overflow-x-auto rounded-sm border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  {["Use Case", "Height (AFF)", "Notes"].map((h) => (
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
                {globalPrinciples.electricalHeights.map((row, i) => (
                  <tr key={i} className={`border-b border-border last:border-0 ${i % 2 === 0 ? "bg-card" : "bg-background"}`}>
                    <td className="px-4 py-3" style={{ fontFamily: "'Source Serif 4', serif" }}>{row.useCase}</td>
                    <td className="px-4 py-3">
                      <span className="dimension text-xs font-mono font-semibold text-primary">{row.height}</span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground text-xs" style={{ fontFamily: "'Source Serif 4', serif" }}>{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ── LIGHTING PLACEMENT RULES ──────────────────────────────────────── */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-8 rounded-sm bg-primary/10 flex items-center justify-center">
              <Sun className="w-4 h-4 text-primary" />
            </div>
            <h2 className="text-xl font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
              Lighting Placement Rules
            </h2>
          </div>
          <div className="space-y-3">
            {globalPrinciples.lightingRules.map((item, i) => (
              <div key={i} className="paper-card rounded-sm p-5 flex items-start gap-4">
                <div className="shrink-0 w-8 h-8 rounded-sm bg-primary/10 flex items-center justify-center mt-0.5">
                  <span className="text-primary font-bold text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>{i + 1}</span>
                </div>
                <div>
                  <div className="text-sm font-semibold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{item.rule}</div>
                  <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "'Source Serif 4', serif" }}>{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── CALIFORNIA TITLE 24 ───────────────────────────────────────────── */}
        <section>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-sm bg-primary/10 flex items-center justify-center">
              <Ruler className="w-4 h-4 text-primary" />
            </div>
            <h2 className="text-xl font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
              California Title 24 Additions
            </h2>
          </div>
          <p className="text-sm text-muted-foreground mb-5 ml-11" style={{ fontFamily: "'Source Serif 4', serif" }}>
            California's energy code imposes stricter lighting control requirements beyond NEC 2023.
          </p>
          <div className="space-y-3">
            {globalPrinciples.californiaTitle24.map((item, i) => (
              <div key={i} className="paper-card rounded-sm p-5 border-l-4 border-l-primary">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="badge-warning">CA Title 24</span>
                  <span className="text-sm font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>{item.rule}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "'Source Serif 4', serif" }}>{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── DEPENDENCY PIPELINE ───────────────────────────────────────────── */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-8 rounded-sm bg-primary/10 flex items-center justify-center">
              <Zap className="w-4 h-4 text-primary" />
            </div>
            <h2 className="text-xl font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
              The Overall Design Pipeline
            </h2>
          </div>
          <div className="paper-card rounded-sm p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              {[
                { label: "Room Geometry", sub: "walls, doors, windows, closets" },
                { label: "Interior Furnishing", sub: "furniture, appliances, fixtures" },
                { label: "Electrical Plan", sub: "outlets, switches, lights" },
              ].map((step, i) => (
                <div key={i} className="flex items-center gap-3 flex-1">
                  <div className="flex-1">
                    <div className="text-sm font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>{step.label}</div>
                    <div className="text-xs text-muted-foreground mt-0.5" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{step.sub}</div>
                  </div>
                  {i < 2 && (
                    <div className="text-primary text-lg font-bold hidden sm:block">→</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
