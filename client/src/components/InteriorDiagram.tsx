/**
 * Interior Design Placement Diagrams
 * Pure SVG floor plan illustrations — no electrical content.
 * Style: warm sage/cream architectural sketch, thin lines, dimension annotations.
 */

import React from "react";

// ── Shared drawing primitives ──────────────────────────────────────────────────

const WALL = "#4a5568";
const ITEM = "#718096";
const ITEM_FILL = "#f0ebe3";
const ACCENT = "#6b7c5c";       // sage green for anchor items
const ACCENT_FILL = "#e8eed8";
const DIM = "#9b7653";          // terracotta for dimension lines
const ARROW = "#9b7653";
const TEXT = "#2d3748";
const LIGHT_FILL = "#faf7f2";
const WINDOW = "#a8c4d4";
const DOOR_ARC = "#cbd5e0";
const NOTE_BG = "#f7f3ec";

interface DiagramProps {
  width?: number;
  height?: number;
  className?: string;
}

// Dimension annotation helper
function DimLine({ x1, y1, x2, y2, label, offset = 10 }: {
  x1: number; y1: number; x2: number; y2: number; label: string; offset?: number;
}) {
  const isHorizontal = Math.abs(y2 - y1) < Math.abs(x2 - x1);
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={DIM} strokeWidth="0.8" strokeDasharray="3,2" />
      <line x1={x1} y1={isHorizontal ? y1 - 4 : y1} x2={x1} y2={isHorizontal ? y1 + 4 : y1} stroke={ARROW} strokeWidth="0.8" />
      <line x1={x2} y1={isHorizontal ? y2 - 4 : y2} x2={x2} y2={isHorizontal ? y2 + 4 : y2} stroke={ARROW} strokeWidth="0.8" />
      <rect x={mx - label.length * 2.8} y={my - (isHorizontal ? offset + 5 : 0) - 5} width={label.length * 5.6} height={10} fill={NOTE_BG} rx="1" />
      <text x={mx} y={my - (isHorizontal ? offset : 0) + 3} textAnchor="middle" fontSize="7" fill={DIM} fontFamily="'DM Mono', monospace">{label}</text>
    </g>
  );
}

// Room wall outline
function RoomOutline({ x, y, w, h, hasWindow = false, windowWall = "top", hasDoor = true, doorSide = "left" }: {
  x: number; y: number; w: number; h: number;
  hasWindow?: boolean; windowWall?: "top" | "bottom" | "left" | "right";
  hasDoor?: boolean; doorSide?: "left" | "right" | "top" | "bottom";
}) {
  const wt = 3; // wall thickness
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={LIGHT_FILL} stroke={WALL} strokeWidth={wt} />
      {/* Window */}
      {hasWindow && windowWall === "top" && (
        <g>
          <rect x={x + w * 0.3} y={y - 1} width={w * 0.4} height={wt + 2} fill={WINDOW} />
          <line x1={x + w * 0.3} y1={y + 1} x2={x + w * 0.7} y2={y + 1} stroke={WINDOW} strokeWidth="1.5" />
        </g>
      )}
      {hasWindow && windowWall === "bottom" && (
        <g>
          <rect x={x + w * 0.3} y={y + h - 2} width={w * 0.4} height={wt + 2} fill={WINDOW} />
          <line x1={x + w * 0.3} y1={y + h} x2={x + w * 0.7} y2={y + h} stroke={WINDOW} strokeWidth="1.5" />
        </g>
      )}
      {/* Door arc */}
      {hasDoor && doorSide === "left" && (
        <g>
          <rect x={x} y={y + h * 0.3} width={wt} height={h * 0.25} fill={LIGHT_FILL} />
          <path d={`M ${x + wt} ${y + h * 0.3} A ${h * 0.25} ${h * 0.25} 0 0 1 ${x + wt + h * 0.25} ${y + h * 0.3 + h * 0.25}`} fill="none" stroke={DOOR_ARC} strokeWidth="0.8" strokeDasharray="2,2" />
          <line x1={x + wt} y1={y + h * 0.3} x2={x + wt + h * 0.25} y2={y + h * 0.3 + h * 0.25} stroke={DOOR_ARC} strokeWidth="0.8" />
        </g>
      )}
      {hasDoor && doorSide === "bottom" && (
        <g>
          <rect x={x + w * 0.3} y={y + h - wt} width={w * 0.25} height={wt} fill={LIGHT_FILL} />
          <path d={`M ${x + w * 0.3} ${y + h - wt} A ${w * 0.25} ${w * 0.25} 0 0 0 ${x + w * 0.3 + w * 0.25} ${y + h - wt - w * 0.25}`} fill="none" stroke={DOOR_ARC} strokeWidth="0.8" strokeDasharray="2,2" />
          <line x1={x + w * 0.3} y1={y + h - wt} x2={x + w * 0.3 + w * 0.25} y2={y + h - wt - w * 0.25} stroke={DOOR_ARC} strokeWidth="0.8" />
        </g>
      )}
    </g>
  );
}

// Furniture rectangle with label
function FurnitureRect({ x, y, w, h, label, isAnchor = false, sublabel }: {
  x: number; y: number; w: number; h: number; label: string; isAnchor?: boolean; sublabel?: string;
}) {
  const fill = isAnchor ? ACCENT_FILL : ITEM_FILL;
  const stroke = isAnchor ? ACCENT : ITEM;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={fill} stroke={stroke} strokeWidth="1.2" rx="1" />
      <text x={x + w / 2} y={y + h / 2 + (sublabel ? -3 : 3)} textAnchor="middle" fontSize="7" fill={TEXT} fontFamily="'DM Mono', monospace" fontWeight={isAnchor ? "600" : "400"}>{label}</text>
      {sublabel && <text x={x + w / 2} y={y + h / 2 + 8} textAnchor="middle" fontSize="6" fill={ITEM} fontFamily="'DM Mono', monospace">{sublabel}</text>}
    </g>
  );
}

// Clearance zone (dashed)
function ClearanceZone({ x, y, w, h, label }: { x: number; y: number; w: number; h: number; label?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="rgba(155,118,83,0.06)" stroke={DIM} strokeWidth="0.7" strokeDasharray="3,2" rx="1" />
      {label && <text x={x + w / 2} y={y + h / 2 + 3} textAnchor="middle" fontSize="6" fill={DIM} fontFamily="'DM Mono', monospace">{label}</text>}
    </g>
  );
}

// Traffic path arrow
function TrafficArrow({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  const dx = x2 - x1; const dy = y2 - y1;
  const len = Math.sqrt(dx * dx + dy * dy);
  const ux = dx / len; const uy = dy / len;
  const ax = x2 - ux * 8; const ay = y2 - uy * 8;
  return (
    <g opacity="0.5">
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={ACCENT} strokeWidth="1" strokeDasharray="4,2" />
      <polygon points={`${x2},${y2} ${ax - uy * 3},${ay + ux * 3} ${ax + uy * 3},${ay - ux * 3}`} fill={ACCENT} />
    </g>
  );
}

// ── ROOM DIAGRAMS ─────────────────────────────────────────────────────────────

function MasterBedroomDiagram({ width = 340, height = 280 }: DiagramProps) {
  const rx = 20, ry = 20, rw = 300, rh = 240;
  return (
    <svg width={width} height={height} viewBox="0 0 340 280" xmlns="http://www.w3.org/2000/svg">
      <RoomOutline x={rx} y={ry} w={rw} h={rh} hasWindow windowWall="top" hasDoor doorSide="bottom" />
      {/* Bed (anchor) */}
      <FurnitureRect x={105} y={35} w={130} h={90} label="King Bed" isAnchor sublabel='76" W × 80" D' />
      {/* Headboard line */}
      <rect x={105} y={35} width={130} height={8} fill={ACCENT} rx="1" />
      {/* Nightstands */}
      <FurnitureRect x={72} y={45} w={30} h={28} label="NS" />
      <FurnitureRect x={238} y={45} w={30} h={28} label="NS" />
      {/* Bench at foot */}
      <FurnitureRect x={125} y={130} w={90} h={20} label="Bench" />
      {/* Dresser */}
      <FurnitureRect x={25} y={165} w={80} h={22} label="Dresser" sublabel='60" W' />
      {/* Wardrobe */}
      <FurnitureRect x={235} y={165} w={80} h={22} label="Wardrobe" />
      {/* Accent chair */}
      <FurnitureRect x={255} y={195} w={35} h={35} label="Chair" />
      {/* Clearance zones */}
      <ClearanceZone x={72} y={35} w={33} h={90} label='36"' />
      <ClearanceZone x={235} y={35} w={33} h={90} label='36"' />
      <ClearanceZone x={105} y={125} w={130} h={25} label='24" foot' />
      {/* Traffic path */}
      <TrafficArrow x1={100} y1={245} x2={100} y2={200} />
      {/* Dimension */}
      <DimLine x1={105} y1={270} x2={235} y2={270} label='76" bed' />
      {/* Labels */}
      <text x={170} y={275} textAnchor="middle" fontSize="8" fill={ACCENT} fontFamily="'DM Mono', monospace">Headboard on focal wall · Symmetrical nightstands</text>
    </svg>
  );
}

function SecondaryBedroomDiagram({ width = 300, height = 260 }: DiagramProps) {
  const rx = 20, ry = 20, rw = 260, rh = 220;
  return (
    <svg width={width} height={height} viewBox="0 0 300 260" xmlns="http://www.w3.org/2000/svg">
      <RoomOutline x={rx} y={ry} w={rw} h={rh} hasWindow windowWall="top" hasDoor doorSide="bottom" />
      <FurnitureRect x={90} y={35} w={100} h={80} label="Queen Bed" isAnchor sublabel='60" × 80"' />
      <rect x={90} y={35} width={100} height={7} fill={ACCENT} rx="1" />
      <FurnitureRect x={60} y={45} w={26} h={24} label="NS" />
      <FurnitureRect x={194} y={45} w={26} h={24} label="NS" />
      <FurnitureRect x={25} y={155} w={70} h={20} label="Dresser" />
      <FurnitureRect x={165} y={155} w={80} h={55} label="Desk" sublabel="near window" />
      <ClearanceZone x={60} y={35} w={30} h={80} label='30"' />
      <ClearanceZone x={190} y={35} w={30} h={80} label='30"' />
      <DimLine x1={90} y1={250} x2={190} y2={250} label='60" bed' />
      <text x={150} y={255} textAnchor="middle" fontSize="8" fill={ACCENT} fontFamily="'DM Mono', monospace">Desk near window · 30" side clearance</text>
    </svg>
  );
}

function ChildsBedroomDiagram({ width = 300, height = 260 }: DiagramProps) {
  const rx = 20, ry = 20, rw = 260, rh = 220;
  return (
    <svg width={width} height={height} viewBox="0 0 300 260" xmlns="http://www.w3.org/2000/svg">
      <RoomOutline x={rx} y={ry} w={rw} h={rh} hasWindow windowWall="top" hasDoor doorSide="bottom" />
      <FurnitureRect x={25} y={35} w={80} h={65} label="Twin Bed" isAnchor sublabel='38" × 75"' />
      <rect x={25} y={35} width={80} height={7} fill={ACCENT} rx="1" />
      <FurnitureRect x={170} y={35} w={90} h={50} label="Desk" sublabel="near window" />
      <FurnitureRect x={170} y={90} w={50} h={40} label="Bookcase" />
      <FurnitureRect x={25} y={170} w={80} h={30} label="Toy Storage" />
      {/* Play zone */}
      <rect x={110} y={130} width={90} height={80} fill="rgba(107,124,92,0.06)" stroke={ACCENT} strokeWidth="0.8" strokeDasharray="3,2" rx="2" />
      <text x={155} y={175} textAnchor="middle" fontSize="7" fill={ACCENT} fontFamily="'DM Mono', monospace">Play Zone</text>
      <text x={155} y={184} textAnchor="middle" fontSize="6" fill={ACCENT} fontFamily="'DM Mono', monospace">4×4 ft clear</text>
      <TrafficArrow x1={155} y1={240} x2={155} y2={215} />
      <text x={150} y={255} textAnchor="middle" fontSize="8" fill={ACCENT} fontFamily="'DM Mono', monospace">Bed against wall · Central play zone</text>
    </svg>
  );
}

function NurseryDiagram({ width = 300, height = 260 }: DiagramProps) {
  const rx = 20, ry = 20, rw = 260, rh = 220;
  return (
    <svg width={width} height={height} viewBox="0 0 300 260" xmlns="http://www.w3.org/2000/svg">
      <RoomOutline x={rx} y={ry} w={rw} h={rh} hasDoor doorSide="bottom" />
      {/* Interior wall — no window near crib */}
      <FurnitureRect x={90} y={35} w={80} h={55} label="Crib" isAnchor sublabel='54" × 30"' />
      <ClearanceZone x={60} y={35} w={30} h={55} label='24"' />
      <ClearanceZone x={170} y={35} w={30} h={55} label='24"' />
      <FurnitureRect x={195} y={100} w={55} h={60} label="Glider" sublabel="+ ottoman" />
      <FurnitureRect x={25} y={155} w={80} h={22} label="Dresser/Changer" />
      <FurnitureRect x={25} y={100} w={50} h={50} label="Low Bookcase" />
      {/* Night path */}
      <TrafficArrow x1={155} y1={240} x2={155} y2={100} />
      <text x={150} y={255} textAnchor="middle" fontSize="8" fill={ACCENT} fontFamily="'DM Mono', monospace">Crib on interior wall · Glider within reach</text>
    </svg>
  );
}

function MasterBathDiagram({ width = 300, height = 300 }: DiagramProps) {
  const rx = 20, ry = 20, rw = 260, rh = 260;
  return (
    <svg width={width} height={height} viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
      <RoomOutline x={rx} y={ry} w={rw} h={rh} hasWindow windowWall="top" hasDoor doorSide="bottom" />
      {/* Double vanity */}
      <FurnitureRect x={55} y={30} w={170} h={28} label="Double Vanity  60–72" isAnchor />
      <rect x={55} y={30} width={85} height={8} fill={ACCENT} opacity="0.5" />
      <rect x={140} y={30} width={85} height={8} fill={ACCENT} opacity="0.5" />
      {/* Freestanding tub */}
      <FurnitureRect x={165} y={100} w={90} h={55} label="Soaking Tub" sublabel='60" × 30"' />
      {/* Walk-in shower */}
      <FurnitureRect x={25} y={100} w={70} h={70} label="Walk-in Shower" sublabel='36×48"' />
      {/* Toilet */}
      <FurnitureRect x={165} y={175} w={40} h={55} label="WC" />
      {/* Clearances */}
      <ClearanceZone x={55} y={58} w={170} h={30} label='30" vanity clearance' />
      <ClearanceZone x={145} y={100} w={20} h={55} label='12"' />
      <DimLine x1={55} y1={290} x2={225} y2={290} label='60–72" vanity' />
      <text x={150} y={296} textAnchor="middle" fontSize="8" fill={ACCENT} fontFamily="'DM Mono', monospace">Vanity on longest wall · Wet zone separate</text>
    </svg>
  );
}

function FullBathDiagram({ width = 200, height = 300 }: DiagramProps) {
  const rx = 20, ry = 20, rw = 160, rh = 260;
  return (
    <svg width={width} height={height} viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg">
      <RoomOutline x={rx} y={ry} w={rw} h={rh} hasWindow windowWall="top" hasDoor doorSide="bottom" />
      {/* Tub at far end */}
      <FurnitureRect x={25} y={30} w={150} h={65} label="Tub / Shower" isAnchor sublabel='60" × 32"' />
      {/* Toilet */}
      <FurnitureRect x={25} y={120} w={40} h={55} label="WC" />
      {/* Vanity */}
      <FurnitureRect x={95} y={120} w={80} h={28} label="Vanity" sublabel='30" W' />
      <ClearanceZone x={25} y={95} w={150} h={25} label='24" clearance' />
      <ClearanceZone x={95} y={148} w={80} h={30} label='21" use' />
      <DimLine x1={10} y1={30} x2={10} y2={95} label='65"' />
      <text x={100} y={295} textAnchor="middle" fontSize="8" fill={ACCENT} fontFamily="'DM Mono', monospace">Linear flow: vanity → WC → tub</text>
    </svg>
  );
}

function PowderRoomDiagram({ width = 200, height = 240 }: DiagramProps) {
  const rx = 20, ry = 20, rw = 160, rh = 200;
  return (
    <svg width={width} height={height} viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg">
      <RoomOutline x={rx} y={ry} w={rw} h={rh} hasDoor doorSide="bottom" />
      <FurnitureRect x={55} y={30} w={90} h={28} label="Pedestal Sink" isAnchor />
      <FurnitureRect x={25} y={110} w={40} h={55} label="WC" />
      {/* Mirror */}
      <rect x={60} y={22} width={80} height={5} fill={WINDOW} rx="1" />
      <text x={100} y={21} textAnchor="middle" fontSize="6" fill={WINDOW} fontFamily="'DM Mono', monospace">Mirror</text>
      <ClearanceZone x={55} y={58} w={90} h={28} label='21" use' />
      <ClearanceZone x={25} y={165} w={40} h={30} label='24"' />
      <text x={100} y={232} textAnchor="middle" fontSize="8" fill={ACCENT} fontFamily="'DM Mono', monospace">Statement mirror · 21" vanity clearance</text>
    </svg>
  );
}

function GalleyKitchenDiagram({ width = 340, height = 220 }: DiagramProps) {
  const rx = 20, ry = 20, rw = 300, rh = 180;
  return (
    <svg width={width} height={height} viewBox="0 0 340 220" xmlns="http://www.w3.org/2000/svg">
      <RoomOutline x={rx} y={ry} w={rw} h={rh} hasWindow windowWall="top" hasDoor doorSide="left" />
      {/* Top counter run */}
      <rect x={25} y={23} width={295} height={30} fill={ACCENT_FILL} stroke={ACCENT} strokeWidth="1.2" />
      {/* Bottom counter run */}
      <rect x={25} y={167} width={295} height={30} fill={ITEM_FILL} stroke={ITEM} strokeWidth="1.2" />
      {/* Sink */}
      <FurnitureRect x={100} y={23} w={50} h={30} label="Sink" isAnchor />
      {/* Cooktop */}
      <FurnitureRect x={100} y={167} w={50} h={30} label="Range" />
      {/* Fridge */}
      <FurnitureRect x={270} y={167} w={50} h={30} label="Fridge" />
      {/* Dishwasher */}
      <FurnitureRect x={155} y={23} w={35} h={30} label="DW" />
      {/* Aisle clearance */}
      <ClearanceZone x={25} y={53} w={295} h={114} label='48–60" aisle (min 48")' />
      {/* Dimension */}
      <DimLine x1={10} y1={53} x2={10} y2={167} label='48"' />
      <text x={170} y={215} textAnchor="middle" fontSize="8" fill={ACCENT} fontFamily="'DM Mono', monospace">Two parallel runs · 48" minimum aisle · Sink on window wall</text>
    </svg>
  );
}

function LShapedKitchenDiagram({ width = 320, height = 300 }: DiagramProps) {
  const rx = 20, ry = 20, rw = 280, rh = 260;
  return (
    <svg width={width} height={height} viewBox="0 0 320 300" xmlns="http://www.w3.org/2000/svg">
      <RoomOutline x={rx} y={ry} w={rw} h={rh} hasWindow windowWall="top" hasDoor doorSide="bottom" />
      {/* Long arm (top) */}
      <rect x={25} y={23} width={275} height={30} fill={ACCENT_FILL} stroke={ACCENT} strokeWidth="1.2" />
      {/* Short arm (left) */}
      <rect x={25} y={23} width={30} height={200} fill={ITEM_FILL} stroke={ITEM} strokeWidth="1.2" />
      {/* Sink at corner */}
      <FurnitureRect x={25} y={23} w={50} h={30} label="Sink" isAnchor />
      {/* Range on long arm */}
      <FurnitureRect x={140} y={23} w={50} h={30} label="Range" />
      {/* Fridge at end */}
      <FurnitureRect x={270} y={23} w={30} h={30} label="Fridge" />
      {/* Corner cabinet */}
      <rect x={25} y={53} width={30} height={30} fill="#e8d5b7" stroke={DIM} strokeWidth="0.8" strokeDasharray="2,2" />
      <text x={40} y={72} textAnchor="middle" fontSize="6" fill={DIM} fontFamily="'DM Mono', monospace">Corner</text>
      {/* Optional island */}
      <FurnitureRect x={120} y={140} w={100} h={50} label="Island (optional)" sublabel='42" clearance all sides' />
      <ClearanceZone x={60} y={140} w={60} h={50} label='42"' />
      <ClearanceZone x={220} y={140} w={60} h={50} label='42"' />
      {/* Work triangle */}
      <line x1={50} y1={38} x2={165} y2={38} stroke={DIM} strokeWidth="0.8" strokeDasharray="2,2" opacity="0.6" />
      <line x1={165} y1={38} x2={285} y2={38} stroke={DIM} strokeWidth="0.8" strokeDasharray="2,2" opacity="0.6" />
      <line x1={50} y1={38} x2={285} y2={38} stroke={DIM} strokeWidth="0.8" strokeDasharray="2,2" opacity="0.6" />
      <text x={160} y={290} textAnchor="middle" fontSize="8" fill={ACCENT} fontFamily="'DM Mono', monospace">L-shape · Sink at corner · Island if 42" clearance achievable</text>
    </svg>
  );
}

function UShapedKitchenDiagram({ width = 320, height = 300 }: DiagramProps) {
  const rx = 20, ry = 20, rw = 280, rh = 260;
  return (
    <svg width={width} height={height} viewBox="0 0 320 300" xmlns="http://www.w3.org/2000/svg">
      <RoomOutline x={rx} y={ry} w={rw} h={rh} hasWindow windowWall="top" hasDoor doorSide="bottom" />
      {/* Base wall (top) */}
      <rect x={25} y={23} width={275} height={30} fill={ACCENT_FILL} stroke={ACCENT} strokeWidth="1.5" />
      {/* Left arm */}
      <rect x={25} y={23} width={30} height={200} fill={ITEM_FILL} stroke={ITEM} strokeWidth="1.2" />
      {/* Right arm */}
      <rect x={245} y={23} width={30} height={200} fill={ITEM_FILL} stroke={ITEM} strokeWidth="1.2" />
      {/* Sink on base wall */}
      <FurnitureRect x={120} y={23} w={55} h={30} label="Sink" isAnchor />
      {/* Range on one arm */}
      <FurnitureRect x={25} y={100} w={30} h={50} label="Range" />
      {/* Fridge at opening end */}
      <FurnitureRect x={245} y={190} w={30} h={30} label="Fridge" />
      {/* Opening dimension */}
      <DimLine x1={55} y1={240} x2={245} y2={240} label='60" min opening' />
      {/* Work zone */}
      <ClearanceZone x={55} y={53} w={190} h={170} label="Work zone — no through-traffic" />
      {/* Work triangle */}
      <line x1={147} y1={53} x2={40} y2={125} stroke={DIM} strokeWidth="0.8" strokeDasharray="2,2" opacity="0.7" />
      <line x1={40} y1={125} x2={260} y2={205} stroke={DIM} strokeWidth="0.8" strokeDasharray="2,2" opacity="0.7" />
      <line x1={260} y1={205} x2={147} y2={53} stroke={DIM} strokeWidth="0.8" strokeDasharray="2,2" opacity="0.7" />
      <text x={160} y={290} textAnchor="middle" fontSize="8" fill={ACCENT} fontFamily="'DM Mono', monospace">Three-wall layout · 60" min opening · Sink on base wall</text>
    </svg>
  );
}

function IslandKitchenDiagram({ width = 340, height = 300 }: DiagramProps) {
  const rx = 20, ry = 20, rw = 300, rh = 260;
  return (
    <svg width={width} height={height} viewBox="0 0 340 300" xmlns="http://www.w3.org/2000/svg">
      <RoomOutline x={rx} y={ry} w={rw} h={rh} hasWindow windowWall="top" hasDoor doorSide="bottom" />
      {/* Back counter */}
      <rect x={25} y={23} width={295} height={28} fill={ITEM_FILL} stroke={ITEM} strokeWidth="1.2" />
      {/* Left counter */}
      <rect x={25} y={23} width={28} height={180} fill={ITEM_FILL} stroke={ITEM} strokeWidth="1.2" />
      {/* Sink */}
      <FurnitureRect x={120} y={23} w={50} h={28} label="Sink" />
      {/* Range */}
      <FurnitureRect x={25} y={80} w={28} h={50} label="Range" />
      {/* Fridge */}
      <FurnitureRect x={270} y={23} w={50} h={28} label="Fridge" />
      {/* Island (anchor) */}
      <FurnitureRect x={90} y={100} w={160} h={70} label="Island" isAnchor sublabel='42" clearance all sides' />
      {/* Bar stools */}
      <rect x={100} y={175} width={20} height={15} fill={ITEM_FILL} stroke={ITEM} strokeWidth="0.8" rx="2" />
      <rect x={130} y={175} width={20} height={15} fill={ITEM_FILL} stroke={ITEM} strokeWidth="0.8" rx="2" />
      <rect x={160} y={175} width={20} height={15} fill={ITEM_FILL} stroke={ITEM} strokeWidth="0.8" rx="2" />
      <text x={155} y={200} textAnchor="middle" fontSize="6" fill={ITEM} fontFamily="'DM Mono', monospace">Bar stools</text>
      {/* Clearances */}
      <ClearanceZone x={53} y={100} w={37} h={70} label='42"' />
      <ClearanceZone x={250} y={100} w={45} h={70} label='42"' />
      <DimLine x1={90} y1={285} x2={250} y2={285} label='Island 36–96"' />
      <text x={170} y={295} textAnchor="middle" fontSize="8" fill={ACCENT} fontFamily="'DM Mono', monospace">42" clearance all sides · Stools on social side</text>
    </svg>
  );
}

function LivingRoomDiagram({ width = 380, height = 300 }: DiagramProps) {
  const rx = 20, ry = 20, rw = 340, rh = 260;
  return (
    <svg width={width} height={height} viewBox="0 0 380 300" xmlns="http://www.w3.org/2000/svg">
      <RoomOutline x={rx} y={ry} w={rw} h={rh} hasWindow windowWall="top" hasDoor doorSide="left" />
      {/* TV wall */}
      <FurnitureRect x={100} y={23} w={160} h={20} label="TV Console / Focal Wall" />
      {/* Sofa (anchor) — floated from wall */}
      <FurnitureRect x={80} y={145} w={200} h={55} label="Sofa  84–96" isAnchor sublabel="floated 12–18 from wall" />
      {/* Coffee table */}
      <FurnitureRect x={120} y={110} w={120} h={35} label="Coffee Table" sublabel='14–18" from sofa' />
      {/* Accent chairs */}
      <FurnitureRect x={25} y={130} w={50} h={50} label="Chair" />
      <FurnitureRect x={285} y={130} w={50} h={50} label="Chair" />
      {/* Area rug */}
      <rect x={65} y={100} width={230} height={120} fill="rgba(107,124,92,0.06)" stroke={ACCENT} strokeWidth="0.8" strokeDasharray="3,2" rx="2" />
      <text x={180} y={235} textAnchor="middle" fontSize="6" fill={ACCENT} fontFamily="'DM Mono', monospace">Area rug — front legs on</text>
      {/* Traffic paths */}
      <TrafficArrow x1={25} y1={200} x2={65} y2={200} />
      <TrafficArrow x1={335} y1={200} x2={295} y2={200} />
      {/* Clearances */}
      <DimLine x1={80} y1={290} x2={280} y2={290} label='84–96" sofa' />
      <text x={190} y={296} textAnchor="middle" fontSize="8" fill={ACCENT} fontFamily="'DM Mono', monospace">Float sofa 12–18" · All seating within 8 ft · 36" traffic paths</text>
    </svg>
  );
}

function DiningRoomDiagram({ width = 340, height = 300 }: DiagramProps) {
  const rx = 20, ry = 20, rw = 300, rh = 260;
  return (
    <svg width={width} height={height} viewBox="0 0 340 300" xmlns="http://www.w3.org/2000/svg">
      <RoomOutline x={rx} y={ry} w={rw} h={rh} hasWindow windowWall="top" hasDoor doorSide="left" />
      {/* Dining table (anchor) */}
      <FurnitureRect x={80} y={90} w={180} h={80} label="Dining Table" isAnchor sublabel='72" × 38" (seats 6)' />
      {/* Chairs */}
      {[95, 145, 195].map((x, i) => (
        <rect key={`top-${i}`} x={x} y={72} width={30} height={18} fill={ITEM_FILL} stroke={ITEM} strokeWidth="0.8" rx="1" />
      ))}
      {[95, 145, 195].map((x, i) => (
        <rect key={`bot-${i}`} x={x} y={170} width={30} height={18} fill={ITEM_FILL} stroke={ITEM} strokeWidth="0.8" rx="1" />
      ))}
      <rect x={60} y={105} width={20} height={50} fill={ITEM_FILL} stroke={ITEM} strokeWidth="0.8" rx="1" />
      <rect x={260} y={105} width={20} height={50} fill={ITEM_FILL} stroke={ITEM} strokeWidth="0.8" rx="1" />
      {/* Sideboard */}
      <FurnitureRect x={25} y={190} w={100} h={22} label="Sideboard" />
      {/* Clearances */}
      <ClearanceZone x={80} y={52} w={180} h={20} label='36" chair pull-out' />
      <ClearanceZone x={80} y={188} w={180} h={20} label='36" chair pull-out' />
      <ClearanceZone x={25} y={212} w={100} h={30} label='36" serving' />
      {/* Pendant light */}
      <circle cx={170} cy={130} r={5} fill="none" stroke={DIM} strokeWidth="0.8" strokeDasharray="2,2" />
      <text x={170} y={128} textAnchor="middle" fontSize="5" fill={DIM} fontFamily="'DM Mono', monospace">⊙</text>
      <text x={195} y={128} fontSize="6" fill={DIM} fontFamily="'DM Mono', monospace">Pendant 30–36" above</text>
      <DimLine x1={80} y1={290} x2={260} y2={290} label='72" table' />
      <text x={170} y={296} textAnchor="middle" fontSize="8" fill={ACCENT} fontFamily="'DM Mono', monospace">Table centred · 36" to walls · 24" per person</text>
    </svg>
  );
}

function LaundryRoomDiagram({ width = 300, height = 240 }: DiagramProps) {
  const rx = 20, ry = 20, rw = 260, rh = 200;
  return (
    <svg width={width} height={height} viewBox="0 0 300 240" xmlns="http://www.w3.org/2000/svg">
      <RoomOutline x={rx} y={ry} w={rw} h={rh} hasDoor doorSide="bottom" />
      {/* Washer + Dryer side by side */}
      <FurnitureRect x={25} y={30} w={60} h={60} label="Washer" isAnchor />
      <FurnitureRect x={90} y={30} w={60} h={60} label="Dryer" />
      {/* Folding counter */}
      <FurnitureRect x={155} y={30} w={120} h={28} label="Folding Counter" sublabel='34–36" height' />
      {/* Upper cabinets */}
      <rect x={25} y={23} width={250} height={7} fill={ITEM_FILL} stroke={ITEM} strokeWidth="0.8" />
      <text x={150} y={29} textAnchor="middle" fontSize="6" fill={ITEM} fontFamily="'DM Mono', monospace">Upper cabinets</text>
      {/* Utility sink */}
      <FurnitureRect x={200} y={130} w={55} h={50} label="Utility Sink" />
      {/* Clearance */}
      <ClearanceZone x={25} y={90} w={150} h={40} label='36" working aisle' />
      <DimLine x1={25} y1={230} x2={150} y2={230} label='W+D = 54–56"' />
      <text x={150} y={236} textAnchor="middle" fontSize="8" fill={ACCENT} fontFamily="'DM Mono', monospace">Plumbing wall · 36" aisle · Folding surface adjacent</text>
    </svg>
  );
}

function FoyerDiagram({ width = 280, height = 260 }: DiagramProps) {
  const rx = 20, ry = 20, rw = 240, rh = 220;
  return (
    <svg width={width} height={height} viewBox="0 0 280 260" xmlns="http://www.w3.org/2000/svg">
      <RoomOutline x={rx} y={ry} w={rw} h={rh} hasDoor doorSide="bottom" />
      {/* Console table */}
      <FurnitureRect x={70} y={30} w={140} h={22} label="Console Table" isAnchor sublabel='36–60" W' />
      {/* Mirror above */}
      <rect x={85} y={22} width={110} height={5} fill={WINDOW} rx="1" />
      <text x={140} y={21} textAnchor="middle" fontSize="6" fill={WINDOW} fontFamily="'DM Mono', monospace">Mirror</text>
      {/* Bench */}
      <FurnitureRect x={90} y={160} w={100} h={22} label="Bench" sublabel='17–18" H' />
      {/* Coat hooks */}
      <rect x={25} y={50} width={8} height={60} fill={ITEM_FILL} stroke={ITEM} strokeWidth="0.8" />
      <text x={29} y={115} textAnchor="middle" fontSize="6" fill={ITEM} fontFamily="'DM Mono', monospace" transform="rotate(-90 29 90)">Coat hooks</text>
      {/* Traffic path */}
      <ClearanceZone x={60} y={52} w={160} h={100} label='36" clear path' />
      <TrafficArrow x1={140} y1={240} x2={140} y2={190} />
      <text x={140} y={255} textAnchor="middle" fontSize="8" fill={ACCENT} fontFamily="'DM Mono', monospace">36" clear path · Mirror reflects light</text>
    </svg>
  );
}

function HomeOfficeDiagram({ width = 320, height = 280 }: DiagramProps) {
  const rx = 20, ry = 20, rw = 280, rh = 240;
  return (
    <svg width={width} height={height} viewBox="0 0 320 280" xmlns="http://www.w3.org/2000/svg">
      <RoomOutline x={rx} y={ry} w={rw} h={rh} hasWindow windowWall="top" hasDoor doorSide="bottom" />
      {/* Desk (anchor) — command position, facing door */}
      <FurnitureRect x={80} y={100} w={140} h={50} label="Desk  48–72" isAnchor sublabel="faces door — command position" />
      {/* Chair */}
      <FurnitureRect x={120} y={155} w={60} h={40} label="Chair" />
      {/* Bookcase on side wall */}
      <FurnitureRect x={25} y={30} w={20} h={180} label="Bookcase" />
      {/* Filing cabinet under desk */}
      <FurnitureRect x={225} y={115} w={30} h={35} label="Files" />
      {/* Guest chair */}
      <FurnitureRect x={255} y={155} w={40} h={40} label="Guest Chair" />
      {/* Clearances */}
      <ClearanceZone x={80} y={150} w={140} h={60} label='48" behind desk' />
      {/* Window light direction */}
      <line x1={120} y1={23} x2={120} y2={100} stroke={WINDOW} strokeWidth="0.8" strokeDasharray="2,2" opacity="0.7" />
      <text x={115} y={65} fontSize="6" fill={WINDOW} fontFamily="'DM Mono', monospace" transform="rotate(-90 115 65)">Natural light from side</text>
      <DimLine x1={80} y1={270} x2={220} y2={270} label='48–72" desk' />
      <text x={160} y={276} textAnchor="middle" fontSize="8" fill={ACCENT} fontFamily="'DM Mono', monospace">Command position · Window to side · 48" behind desk</text>
    </svg>
  );
}

function WalkInClosetDiagram({ width = 320, height = 280 }: DiagramProps) {
  const rx = 20, ry = 20, rw = 280, rh = 240;
  return (
    <svg width={width} height={height} viewBox="0 0 320 280" xmlns="http://www.w3.org/2000/svg">
      <RoomOutline x={rx} y={ry} w={rw} h={rh} hasDoor doorSide="bottom" />
      {/* Left wall — double hang */}
      <rect x={25} y={30} width={20} height={180} fill={ACCENT_FILL} stroke={ACCENT} strokeWidth="1.2" />
      <line x1={25} y1={90} x2={45} y2={90} stroke={ACCENT} strokeWidth="0.8" strokeDasharray="2,2" />
      <text x={35} y={65} textAnchor="middle" fontSize="6" fill={ACCENT} fontFamily="'DM Mono', monospace" transform="rotate(-90 35 65)">Double hang</text>
      <text x={35} y={140} textAnchor="middle" fontSize="6" fill={ACCENT} fontFamily="'DM Mono', monospace" transform="rotate(-90 35 140)">Double hang</text>
      {/* Right wall — single hang + shelves */}
      <rect x={255} y={30} width={20} height={100} fill={ITEM_FILL} stroke={ITEM} strokeWidth="1.2" />
      <text x={265} y={80} textAnchor="middle" fontSize="6" fill={ITEM} fontFamily="'DM Mono', monospace" transform="rotate(-90 265 80)">Single hang</text>
      <rect x={255} y={135} width={20} height={75} fill={ITEM_FILL} stroke={ITEM} strokeWidth="1.2" />
      <text x={265} y={175} textAnchor="middle" fontSize="6" fill={ITEM} fontFamily="'DM Mono', monospace" transform="rotate(-90 265 175)">Shoe shelves</text>
      {/* Top wall — shelves + drawers */}
      <rect x={25} y={23} width={250} height={20} fill={ITEM_FILL} stroke={ITEM} strokeWidth="1.2" />
      <text x={150} y={35} textAnchor="middle" fontSize="6" fill={ITEM} fontFamily="'DM Mono', monospace">Shelves + Drawers</text>
      {/* Centre island */}
      <FurnitureRect x={90} y={100} w={120} h={60} label="Centre Island" isAnchor sublabel="only if 7 ft+ wide" />
      {/* Aisle clearances */}
      <ClearanceZone x={45} y={100} w={45} h={60} label='24–30"' />
      <ClearanceZone x={210} y={100} w={45} h={60} label='24–30"' />
      <DimLine x1={25} y1={270} x2={295} y2={270} label='7 ft+ for island' />
      <text x={160} y={276} textAnchor="middle" fontSize="8" fill={ACCENT} fontFamily="'DM Mono', monospace">Double-hang majority · 36–42" aisle · Island if 7 ft+ wide</text>
    </svg>
  );
}

// ── PLACEMENT DETAIL DIAGRAMS ─────────────────────────────────────────────────

function WorkTriangleDiagram({ width = 280, height = 220 }: DiagramProps) {
  return (
    <svg width={width} height={height} viewBox="0 0 280 220" xmlns="http://www.w3.org/2000/svg">
      <rect x={10} y={10} width={260} height={200} fill={LIGHT_FILL} stroke={WALL} strokeWidth="1.5" rx="3" />
      {/* Three vertices */}
      <circle cx={80} cy={60} r={22} fill={ACCENT_FILL} stroke={ACCENT} strokeWidth="1.5" />
      <text x={80} y={57} textAnchor="middle" fontSize="8" fill={TEXT} fontFamily="'DM Mono', monospace" fontWeight="600">Sink</text>
      <text x={80} y={68} textAnchor="middle" fontSize="6" fill={ITEM} fontFamily="'DM Mono', monospace">prep</text>
      <circle cx={200} cy={60} r={22} fill={ITEM_FILL} stroke={ITEM} strokeWidth="1.5" />
      <text x={200} y={57} textAnchor="middle" fontSize="8" fill={TEXT} fontFamily="'DM Mono', monospace" fontWeight="600">Range</text>
      <text x={200} y={68} textAnchor="middle" fontSize="6" fill={ITEM} fontFamily="'DM Mono', monospace">cook</text>
      <circle cx={140} cy={160} r={22} fill={ITEM_FILL} stroke={ITEM} strokeWidth="1.5" />
      <text x={140} y={157} textAnchor="middle" fontSize="8" fill={TEXT} fontFamily="'DM Mono', monospace" fontWeight="600">Fridge</text>
      <text x={140} y={168} textAnchor="middle" fontSize="6" fill={ITEM} fontFamily="'DM Mono', monospace">store</text>
      {/* Triangle lines */}
      <line x1={102} y1={60} x2={178} y2={60} stroke={DIM} strokeWidth="1.2" />
      <line x1={80} y1={82} x2={120} y2={138} stroke={DIM} strokeWidth="1.2" />
      <line x1={200} y1={82} x2={160} y2={138} stroke={DIM} strokeWidth="1.2" />
      {/* Labels */}
      <text x={140} y={54} textAnchor="middle" fontSize="7" fill={DIM} fontFamily="'DM Mono', monospace">4–9 ft</text>
      <text x={92} y={115} textAnchor="middle" fontSize="7" fill={DIM} fontFamily="'DM Mono', monospace" transform="rotate(-50 92 115)">4–9 ft</text>
      <text x={188} y={115} textAnchor="middle" fontSize="7" fill={DIM} fontFamily="'DM Mono', monospace" transform="rotate(50 188 115)">4–9 ft</text>
      <text x={140} y={205} textAnchor="middle" fontSize="8" fill={ACCENT} fontFamily="'DM Mono', monospace">Total perimeter 13–26 ft</text>
    </svg>
  );
}

function SofaConversationDiagram({ width = 320, height = 240 }: DiagramProps) {
  return (
    <svg width={width} height={height} viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg">
      <rect x={10} y={10} width={300} height={220} fill={LIGHT_FILL} stroke={WALL} strokeWidth="1.5" rx="3" />
      {/* Focal wall / TV */}
      <rect x={80} y={15} width={160} height={12} fill={ITEM_FILL} stroke={ITEM} strokeWidth="1" />
      <text x={160} y={24} textAnchor="middle" fontSize="7" fill={ITEM} fontFamily="'DM Mono', monospace">Focal Wall (TV / Fireplace)</text>
      {/* Sofa floated */}
      <FurnitureRect x={60} y={140} w={200} h={50} label="Sofa" isAnchor sublabel="floated 12–18 from wall" />
      {/* Coffee table */}
      <FurnitureRect x={100} y={100} w={120} h={38} label="Coffee Table" sublabel="14–18 from sofa" />
      {/* Chairs */}
      <FurnitureRect x={15} y={120} w={42} h={42} label="Chair" />
      <FurnitureRect x={263} y={120} w={42} h={42} label="Chair" />
      {/* 8 ft conversation radius */}
      <circle cx={160} cy={140} r={80} fill="none" stroke={ACCENT} strokeWidth="0.7" strokeDasharray="3,2" opacity="0.5" />
      <text x={160} y={62} textAnchor="middle" fontSize="7" fill={ACCENT} fontFamily="'DM Mono', monospace">8 ft conversation radius</text>
      {/* Rug outline */}
      <rect x={50} y={95} width={220} height={110} fill="none" stroke={DIM} strokeWidth="0.8" strokeDasharray="4,2" rx="2" />
      <text x={160} y={220} textAnchor="middle" fontSize="7" fill={DIM} fontFamily="'DM Mono', monospace">Area rug — front legs on</text>
    </svg>
  );
}

function BedClearanceDiagram({ width = 280, height = 220 }: DiagramProps) {
  return (
    <svg width={width} height={height} viewBox="0 0 280 220" xmlns="http://www.w3.org/2000/svg">
      <rect x={10} y={10} width={260} height={200} fill={LIGHT_FILL} stroke={WALL} strokeWidth="1.5" rx="3" />
      {/* Headboard wall */}
      <rect x={10} y={10} width={260} height={8} fill={ACCENT} />
      <text x={140} y={17} textAnchor="middle" fontSize="6" fill="white" fontFamily="'DM Mono', monospace">Headboard Wall (solid — no window)</text>
      {/* Bed */}
      <FurnitureRect x={80} y={30} w={120} h={90} label="Bed" isAnchor />
      {/* Nightstands */}
      <FurnitureRect x={45} y={42} w={32} h={28} label="NS" />
      <FurnitureRect x={203} y={42} w={32} h={28} label="NS" />
      {/* Clearance zones */}
      <ClearanceZone x={45} y={30} w={35} h={90} label='36"' />
      <ClearanceZone x={200} y={30} w={35} h={90} label='36"' />
      <ClearanceZone x={80} y={120} w={120} h={30} label='24" foot clearance' />
      {/* Dresser */}
      <FurnitureRect x={50} y={160} w={80} h={20} label="Dresser" />
      <ClearanceZone x={50} y={150} w={80} h={10} label='36"' />
      {/* Dimension */}
      <DimLine x1={45} y1={210} x2={80} y2={210} label='36"' />
      <DimLine x1={200} y1={210} x2={235} y2={210} label='36"' />
    </svg>
  );
}

function DiningClearanceDiagram({ width = 280, height = 240 }: DiagramProps) {
  return (
    <svg width={width} height={height} viewBox="0 0 280 240" xmlns="http://www.w3.org/2000/svg">
      <rect x={10} y={10} width={260} height={220} fill={LIGHT_FILL} stroke={WALL} strokeWidth="1.5" rx="3" />
      {/* Table */}
      <FurnitureRect x={70} y={80} w={140} h={80} label="Dining Table" isAnchor sublabel="centred in room" />
      {/* Chairs */}
      {[80, 120, 160].map((x, i) => (
        <rect key={`t${i}`} x={x} y={62} width={28} height={18} fill={ITEM_FILL} stroke={ITEM} strokeWidth="0.8" rx="1" />
      ))}
      {[80, 120, 160].map((x, i) => (
        <rect key={`b${i}`} x={x} y={160} width={28} height={18} fill={ITEM_FILL} stroke={ITEM} strokeWidth="0.8" rx="1" />
      ))}
      <rect x={50} y={95} width={20} height={50} fill={ITEM_FILL} stroke={ITEM} strokeWidth="0.8" rx="1" />
      <rect x={210} y={95} width={20} height={50} fill={ITEM_FILL} stroke={ITEM} strokeWidth="0.8" rx="1" />
      {/* 36" clearance zones */}
      <ClearanceZone x={70} y={44} w={140} h={18} label='36" pull-out' />
      <ClearanceZone x={70} y={178} w={140} h={18} label='36" pull-out' />
      <ClearanceZone x={14} y={80} w={36} h={80} label='36"' />
      <ClearanceZone x={230} y={80} w={36} h={80} label='36"' />
      <DimLine x1={70} y1={228} x2={210} y2={228} label='Table width' />
    </svg>
  );
}

// ── MAIN EXPORT ───────────────────────────────────────────────────────────────

const floorPlanMap: Record<string, React.FC<DiagramProps>> = {
  "master-bedroom":    MasterBedroomDiagram,
  "secondary-bedroom": SecondaryBedroomDiagram,
  "childrens-bedroom": ChildsBedroomDiagram,
  "nursery":           NurseryDiagram,
  "master-bath":       MasterBathDiagram,
  "full-bath":         FullBathDiagram,
  "powder-room":       PowderRoomDiagram,
  "kitchen-galley":    GalleyKitchenDiagram,
  "kitchen-l-shaped":  LShapedKitchenDiagram,
  "kitchen-u-shaped":  UShapedKitchenDiagram,
  "kitchen-island":    IslandKitchenDiagram,
  "living-room":       LivingRoomDiagram,
  "dining-room":       DiningRoomDiagram,
  "laundry-room":      LaundryRoomDiagram,
  "foyer":             FoyerDiagram,
  "home-office":       HomeOfficeDiagram,
  "walk-in-closet":    WalkInClosetDiagram,
};

const placementDiagramMap: Record<string, React.FC<DiagramProps>> = {
  "kitchen-galley":    WorkTriangleDiagram,
  "kitchen-l-shaped":  WorkTriangleDiagram,
  "kitchen-u-shaped":  WorkTriangleDiagram,
  "kitchen-island":    WorkTriangleDiagram,
  "living-room":       SofaConversationDiagram,
  "master-bedroom":    BedClearanceDiagram,
  "secondary-bedroom": BedClearanceDiagram,
  "dining-room":       DiningClearanceDiagram,
};

interface InteriorDiagramProps {
  roomId: string;
  type: "floorplan" | "placement";
  className?: string;
}

export default function InteriorDiagram({ roomId, type, className }: InteriorDiagramProps) {
  const map = type === "floorplan" ? floorPlanMap : placementDiagramMap;
  const Diagram = map[roomId];
  if (!Diagram) return null;
  return (
    <div className={`w-full flex items-center justify-center bg-[#faf7f2] rounded-sm overflow-hidden ${className ?? ""}`}>
      <Diagram width={undefined} height={undefined} className="w-full h-full" />
    </div>
  );
}

export { floorPlanMap, placementDiagramMap };
