// Design Philosophy: Warm Architectural Sketchbook
// All room data sourced from residential_design_electrical_reference.md
// NEC 2023, NKBA, California Title 24

export type Likelihood = "Expected" | "Common" | "Optional";
export type ElectricalNeed = "Yes (Dedicated)" | "Yes (Standard)" | "Optional" | "No" | "Optional (Bidet)" | "Optional (Jets)" | "Optional (Gas)" | "Yes (Dedicated 240V)";
export type PlumbingNeed = "Yes" | "No" | "Optional" | "Yes (Ice)" | "Optional (Gas)";

export interface FurnitureItem {
  item: string;
  category: string;
  dimensions: string;
  likelihood: Likelihood;
  electricalNeed: string;
  plumbingNeed: string;
}

export interface PlacementRule {
  anchorItem: string;
  placement: string;
  dependencies: string[];
}

export interface ElectricalPlan {
  outlets: { code: string; bestPractice?: string };
  switches: string;
  fixtures: string;
}

export interface Room {
  id: string;
  name: string;
  category: string;
  categoryId: string;
  image?: string;
  furnitureInventory: FurnitureItem[];
  placementRules: PlacementRule;
  electricalPlan: ElectricalPlan;
  codeRequirements: string[];
  scalingNotes?: string[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export const categories: Category[] = [
  { id: "global", name: "Global Principles", icon: "BookOpen", color: "text-stone-600" },
  { id: "bedrooms", name: "Bedrooms", icon: "Bed", color: "text-amber-700" },
  { id: "bathrooms", name: "Bathrooms", icon: "Bath", color: "text-sky-700" },
  { id: "kitchens", name: "Kitchens", icon: "ChefHat", color: "text-orange-700" },
  { id: "living", name: "Living Spaces", icon: "Sofa", color: "text-emerald-700" },
  { id: "dining", name: "Dining Spaces", icon: "UtensilsCrossed", color: "text-rose-700" },
  { id: "utility", name: "Utility & Service", icon: "Wrench", color: "text-slate-600" },
  { id: "entry", name: "Entry & Circulation", icon: "DoorOpen", color: "text-violet-700" },
  { id: "garage", name: "Garage", icon: "Car", color: "text-zinc-600" },
  { id: "outdoor", name: "Outdoor / Transitional", icon: "Trees", color: "text-green-700" },
  { id: "specialty", name: "Specialty Rooms", icon: "Star", color: "text-indigo-700" },
];

export const rooms: Room[] = [
  // ─── BEDROOMS ───────────────────────────────────────────────────────────────
  {
    id: "master-bedroom",
    name: "Master / Primary Bedroom",
    category: "Bedrooms",
    categoryId: "bedrooms",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663461853702/HMQ8Czxv2dH88yDSSjH39A/room-bedroom_ed087ab8.png",
    furnitureInventory: [
      { item: "King Bed", category: "Furniture", dimensions: '76"×80"×24"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
      { item: "Nightstands (2)", category: "Furniture", dimensions: '24"×18"×24"', likelihood: "Expected", electricalNeed: "Yes (Standard)", plumbingNeed: "No" },
      { item: "Dresser", category: "Furniture", dimensions: '60"×20"×36"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
      { item: "TV / Media Unit", category: "Furniture", dimensions: '48"×16"×24"', likelihood: "Common", electricalNeed: "Yes (Standard)", plumbingNeed: "No" },
      { item: "Accent Chair", category: "Furniture", dimensions: '30"×30"×36"', likelihood: "Optional", electricalNeed: "No", plumbingNeed: "No" },
    ],
    placementRules: {
      anchorItem: "Bed",
      placement: 'Center bed on the longest unbroken wall, preferably opposite the entry door. Minimum 36" clearance on sides and foot.',
      dependencies: [
        "IF Bed is present THEN Nightstands flank the bed, one on each side, aligned with headboard.",
        "IF Dresser is present THEN place on opposite or adjacent wall to bed.",
        "IF TV is present THEN mount above dresser or media unit opposite the bed.",
      ],
    },
    electricalPlan: {
      outlets: {
        code: "Follow 6/12 rule.",
        bestPractice: 'Place duplex or quad outlets behind each nightstand (24" AFF). Place outlet behind TV (48" AFF).',
      },
      switches: 'Main switch at entry (48" AFF). Consider 3-way switch near bed for main lighting.',
      fixtures: 'Ceiling fan/light centered in room. Optional reading sconces above nightstands (60" AFF).',
    },
    codeRequirements: ["AFCI protection required for all 120V, 15A/20A circuits."],
    scalingNotes: [
      'Small (<150 sq ft): Queen bed (60"×80"), 1 nightstand, omit chair.',
      "Large (250+ sq ft): Add seating area, larger dresser, king bed.",
    ],
  },
  {
    id: "secondary-bedroom",
    name: "Secondary Bedroom",
    category: "Bedrooms",
    categoryId: "bedrooms",
    furnitureInventory: [
      { item: "Queen Bed", category: "Furniture", dimensions: '60"×80"×24"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
      { item: "Nightstand (1–2)", category: "Furniture", dimensions: '20"×18"×24"', likelihood: "Expected", electricalNeed: "Yes (Standard)", plumbingNeed: "No" },
      { item: "Dresser", category: "Furniture", dimensions: '48"×20"×36"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
      { item: "Desk", category: "Furniture", dimensions: '48"×24"×30"', likelihood: "Common", electricalNeed: "Yes (Standard)", plumbingNeed: "No" },
    ],
    placementRules: {
      anchorItem: "Bed",
      placement: 'Center on longest wall. Minimum 30" clearance.',
      dependencies: ["IF Desk is present THEN place near window if possible."],
    },
    electricalPlan: {
      outlets: {
        code: "Follow 6/12 rule.",
        bestPractice: 'Outlet behind nightstand (24" AFF). Outlet cluster at desk location (15" AFF).',
      },
      switches: 'Main switch at entry (48" AFF).',
      fixtures: "Centered ceiling light.",
    },
    codeRequirements: ["AFCI protection required."],
    scalingNotes: ['Small (<100 sq ft): Full bed (54"×75"), 1 nightstand, omit desk.'],
  },
  {
    id: "childs-bedroom",
    name: "Child's Bedroom",
    category: "Bedrooms",
    categoryId: "bedrooms",
    furnitureInventory: [
      { item: "Twin Bed", category: "Furniture", dimensions: '38"×75"×24"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
      { item: "Nightstand (1)", category: "Furniture", dimensions: '20"×18"×24"', likelihood: "Expected", electricalNeed: "Yes (Standard)", plumbingNeed: "No" },
      { item: "Dresser", category: "Furniture", dimensions: '48"×20"×36"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
      { item: "Desk", category: "Furniture", dimensions: '48"×24"×30"', likelihood: "Common", electricalNeed: "Yes (Standard)", plumbingNeed: "No" },
      { item: "Toy Storage", category: "Furniture", dimensions: '36"×15"×30"', likelihood: "Common", electricalNeed: "No", plumbingNeed: "No" },
    ],
    placementRules: {
      anchorItem: "Bed",
      placement: "Twin bed often placed in corner to maximize floor play space.",
      dependencies: ["IF Desk is present THEN place near window if possible."],
    },
    electricalPlan: {
      outlets: {
        code: "Follow 6/12 rule. Tamper-resistant receptacles required.",
        bestPractice: 'Outlet behind nightstand (24" AFF). Outlet cluster at desk location (15" AFF).',
      },
      switches: 'Main switch at entry (48" AFF).',
      fixtures: "Centered ceiling light.",
    },
    codeRequirements: ["AFCI protection required.", "Tamper-resistant receptacles required."],
  },
  {
    id: "guest-bedroom",
    name: "Guest Bedroom",
    category: "Bedrooms",
    categoryId: "bedrooms",
    furnitureInventory: [
      { item: "Queen Bed", category: "Furniture", dimensions: '60"×80"×24"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
      { item: "Nightstands (2)", category: "Furniture", dimensions: '20"×18"×24"', likelihood: "Expected", electricalNeed: "Yes (Standard)", plumbingNeed: "No" },
      { item: "Dresser", category: "Furniture", dimensions: '48"×20"×36"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
      { item: "Luggage Rack / Bench", category: "Furniture", dimensions: '30"×16"×20"', likelihood: "Common", electricalNeed: "No", plumbingNeed: "No" },
    ],
    placementRules: {
      anchorItem: "Bed",
      placement: 'Center on longest wall. Minimum 30" clearance.',
      dependencies: ["IF Luggage Rack is present THEN place near closet or foot of bed."],
    },
    electricalPlan: {
      outlets: { code: "Follow 6/12 rule.", bestPractice: 'Outlet behind nightstands (24" AFF).' },
      switches: 'Main switch at entry (48" AFF).',
      fixtures: "Centered ceiling light.",
    },
    codeRequirements: ["AFCI protection required."],
  },
  {
    id: "nursery",
    name: "Nursery",
    category: "Bedrooms",
    categoryId: "bedrooms",
    furnitureInventory: [
      { item: "Crib", category: "Furniture", dimensions: '30"×54"×40"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
      { item: "Changing Table / Dresser", category: "Furniture", dimensions: '48"×20"×36"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
      { item: "Glider / Rocker", category: "Furniture", dimensions: '30"×34"×38"', likelihood: "Expected", electricalNeed: "Optional", plumbingNeed: "No" },
    ],
    placementRules: {
      anchorItem: "Crib",
      placement: "Place crib away from windows, drafts, and cords.",
      dependencies: [
        "IF Glider is present THEN place near crib.",
        "IF Changing Table is present THEN place accessible to crib.",
      ],
    },
    electricalPlan: {
      outlets: { code: "Follow 6/12 rule. Use tamper-resistant receptacles (required by NEC)." },
      switches: 'Main switch at entry (48" AFF). Dimmer highly recommended.',
      fixtures: "Centered ceiling light.",
    },
    codeRequirements: ["AFCI protection required.", "Tamper-resistant receptacles required."],
  },

  // ─── BATHROOMS ──────────────────────────────────────────────────────────────
  {
    id: "master-bathroom",
    name: "Master / Ensuite Bathroom",
    category: "Bathrooms",
    categoryId: "bathrooms",
    furnitureInventory: [
      { item: "Double Vanity", category: "Plumbing", dimensions: '72"×21"×34"', likelihood: "Expected", electricalNeed: "Yes (Standard)", plumbingNeed: "Yes" },
      { item: "Toilet", category: "Plumbing", dimensions: '20"×28"×30"', likelihood: "Expected", electricalNeed: "Optional", plumbingNeed: "Yes" },
      { item: "Walk-in Shower", category: "Plumbing", dimensions: '48"×36"×80"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "Yes" },
      { item: "Freestanding Tub", category: "Plumbing", dimensions: '60"×32"×24"', likelihood: "Common", electricalNeed: "Optional", plumbingNeed: "Yes" },
    ],
    placementRules: {
      anchorItem: "Vanity and Shower",
      placement: 'Minimum 30" clear floor space in front of all fixtures. Toilet requires 30" minimum width (15" from center to wall).',
      dependencies: ["IF Vanity is present THEN Vanity mirror above sink."],
    },
    electricalPlan: {
      outlets: {
        code: 'Minimum one 20A dedicated circuit. Receptacle within 36" of each sink edge, max 12" below counter. No receptacles within 36" horizontally and 96" vertically of tub/shower rim.',
        bestPractice: "Outlet inside vanity for hair tools.",
      },
      switches: 'Switch at entry (48" AFF). Separate switches for light, fan, and shower light.',
      fixtures: 'Vanity lights above (80" AFF) or beside (60" AFF) mirrors. Wet-rated recessed light in shower.',
    },
    codeRequirements: ["GFCI protection required for all receptacles.", "Exhaust fan required (min 50 CFM)."],
    scalingNotes: ['Small (<60 sq ft): Combine tub/shower, single vanity (36"×21").'],
  },
  {
    id: "full-bathroom",
    name: "Full Bathroom",
    category: "Bathrooms",
    categoryId: "bathrooms",
    furnitureInventory: [
      { item: "Single Vanity", category: "Plumbing", dimensions: '36"×21"×34"', likelihood: "Expected", electricalNeed: "Yes (Standard)", plumbingNeed: "Yes" },
      { item: "Toilet", category: "Plumbing", dimensions: '20"×28"×30"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "Yes" },
      { item: "Tub / Shower Combo", category: "Plumbing", dimensions: '60"×32"×80"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "Yes" },
    ],
    placementRules: {
      anchorItem: "Plumbing wall (wet wall)",
      placement: "Align fixtures on a single wet wall to reduce plumbing costs.",
      dependencies: [],
    },
    electricalPlan: {
      outlets: { code: 'One GFCI receptacle within 36" of sink.' },
      switches: 'Switch at entry (48" AFF).',
      fixtures: "Vanity light, centered ceiling light/fan combo.",
    },
    codeRequirements: ["GFCI required.", "Exhaust fan required."],
  },
  {
    id: "three-quarter-bathroom",
    name: "Three-Quarter Bathroom",
    category: "Bathrooms",
    categoryId: "bathrooms",
    furnitureInventory: [
      { item: "Single Vanity", category: "Plumbing", dimensions: '36"×21"×34"', likelihood: "Expected", electricalNeed: "Yes (Standard)", plumbingNeed: "Yes" },
      { item: "Toilet", category: "Plumbing", dimensions: '20"×28"×30"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "Yes" },
      { item: "Walk-in Shower", category: "Plumbing", dimensions: '36"×36"×80"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "Yes" },
    ],
    placementRules: {
      anchorItem: "Plumbing wall (wet wall)",
      placement: "Align fixtures on a single wet wall to reduce plumbing costs.",
      dependencies: [],
    },
    electricalPlan: {
      outlets: { code: 'One GFCI receptacle within 36" of sink.' },
      switches: 'Switch at entry (48" AFF).',
      fixtures: "Vanity light, centered ceiling light/fan combo.",
    },
    codeRequirements: ["GFCI required.", "Exhaust fan required."],
  },
  {
    id: "powder-room",
    name: "Half Bathroom (Powder Room)",
    category: "Bathrooms",
    categoryId: "bathrooms",
    furnitureInventory: [
      { item: "Pedestal Sink", category: "Plumbing", dimensions: '24"×18"×34"', likelihood: "Expected", electricalNeed: "Yes (Standard)", plumbingNeed: "Yes" },
      { item: "Toilet", category: "Plumbing", dimensions: '20"×28"×30"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "Yes" },
    ],
    placementRules: {
      anchorItem: "Toilet and Sink",
      placement: "Often face each other or side-by-side depending on door swing.",
      dependencies: [],
    },
    electricalPlan: {
      outlets: { code: 'One GFCI receptacle within 36" of sink.' },
      switches: 'Switch at entry (48" AFF).',
      fixtures: "Vanity light, exhaust fan.",
    },
    codeRequirements: ["GFCI required.", "Exhaust fan required if no operable window."],
  },

  // ─── KITCHENS ────────────────────────────────────────────────────────────────
  {
    id: "standard-kitchen",
    name: "Standard Kitchen",
    category: "Kitchens",
    categoryId: "kitchens",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663461853702/HMQ8Czxv2dH88yDSSjH39A/room-kitchen_82f3a232.png",
    furnitureInventory: [
      { item: "Refrigerator", category: "Major Appliance", dimensions: '36"×30"×70"', likelihood: "Expected", electricalNeed: "Yes (Dedicated)", plumbingNeed: "Yes (Ice)" },
      { item: "Range / Oven", category: "Major Appliance", dimensions: '30"×25"×36"', likelihood: "Expected", electricalNeed: "Yes (Dedicated)", plumbingNeed: "Optional (Gas)" },
      { item: "Sink", category: "Plumbing", dimensions: '30"×22"×9"', likelihood: "Expected", electricalNeed: "Optional", plumbingNeed: "Yes" },
      { item: "Dishwasher", category: "Major Appliance", dimensions: '24"×24"×34"', likelihood: "Expected", electricalNeed: "Yes (Dedicated)", plumbingNeed: "Yes" },
      { item: "Base Cabinets", category: "Built-in", dimensions: '24"D×36"H', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
      { item: "Wall Cabinets", category: "Built-in", dimensions: '12"D×30"H', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
    ],
    placementRules: {
      anchorItem: "Sink (often centered under a window)",
      placement: 'Work triangle (sink, range, fridge) total distance 156"–312" (13–26 ft). No leg <48" or >108". Minimum 42" work aisle.',
      dependencies: [
        "IF Sink is present THEN Dishwasher adjacent to sink.",
        'IF Fridge is present THEN Minimum 15" landing space beside fridge.',
        'IF Range is present THEN Minimum 15" landing space beside range.',
      ],
    },
    electricalPlan: {
      outlets: {
        code: 'Countertop receptacles max 48" apart (no point >24" from outlet). Max 20" above counter. Dedicated circuits for fridge, range, dishwasher, disposal, microwave.',
        bestPractice: "Under-cabinet outlets for small appliances.",
      },
      switches: 'Main switch at entry (48" AFF). Switches for under-cabinet lighting.',
      fixtures: "General recessed lighting. Task lighting under cabinets.",
    },
    codeRequirements: [
      "GFCI required for ALL kitchen receptacles (125V–250V).",
      "AFCI required for 15A/20A 120V circuits.",
      "Minimum two 20A small appliance branch circuits.",
    ],
  },
  {
    id: "galley-kitchen",
    name: "Galley Kitchen",
    category: "Kitchens",
    categoryId: "kitchens",
    furnitureInventory: [
      { item: "Refrigerator", category: "Major Appliance", dimensions: '36"×30"×70"', likelihood: "Expected", electricalNeed: "Yes (Dedicated)", plumbingNeed: "Yes (Ice)" },
      { item: "Range / Oven", category: "Major Appliance", dimensions: '30"×25"×36"', likelihood: "Expected", electricalNeed: "Yes (Dedicated)", plumbingNeed: "Optional (Gas)" },
      { item: "Sink", category: "Plumbing", dimensions: '30"×22"×9"', likelihood: "Expected", electricalNeed: "Optional", plumbingNeed: "Yes" },
      { item: "Dishwasher", category: "Major Appliance", dimensions: '24"×24"×34"', likelihood: "Expected", electricalNeed: "Yes (Dedicated)", plumbingNeed: "Yes" },
    ],
    placementRules: {
      anchorItem: "Sink",
      placement: 'Two parallel runs of cabinets. Minimum 48" aisle between runs.',
      dependencies: ["IF Sink is present THEN Sink and range often on opposite walls to avoid congestion."],
    },
    electricalPlan: {
      outlets: { code: 'Countertop receptacles max 48" apart.' },
      switches: 'Main switch at entry (48" AFF).',
      fixtures: "General recessed lighting.",
    },
    codeRequirements: ["GFCI required for ALL kitchen receptacles.", "Minimum two 20A small appliance branch circuits."],
  },
  {
    id: "l-shaped-kitchen",
    name: "L-Shaped Kitchen",
    category: "Kitchens",
    categoryId: "kitchens",
    furnitureInventory: [
      { item: "Refrigerator", category: "Major Appliance", dimensions: '36"×30"×70"', likelihood: "Expected", electricalNeed: "Yes (Dedicated)", plumbingNeed: "Yes (Ice)" },
      { item: "Range / Oven", category: "Major Appliance", dimensions: '30"×25"×36"', likelihood: "Expected", electricalNeed: "Yes (Dedicated)", plumbingNeed: "Optional (Gas)" },
      { item: "Sink", category: "Plumbing", dimensions: '30"×22"×9"', likelihood: "Expected", electricalNeed: "Optional", plumbingNeed: "Yes" },
      { item: "Dishwasher", category: "Major Appliance", dimensions: '24"×24"×34"', likelihood: "Expected", electricalNeed: "Yes (Dedicated)", plumbingNeed: "Yes" },
    ],
    placementRules: {
      anchorItem: "Sink",
      placement: "Cabinets along two perpendicular walls. Work triangle naturally forms.",
      dependencies: ["IF Sink is present THEN Dishwasher adjacent to sink."],
    },
    electricalPlan: {
      outlets: { code: 'Countertop receptacles max 48" apart.' },
      switches: 'Main switch at entry (48" AFF).',
      fixtures: "General recessed lighting.",
    },
    codeRequirements: ["GFCI required for ALL kitchen receptacles.", "Minimum two 20A small appliance branch circuits."],
  },
  {
    id: "u-shaped-kitchen",
    name: "U-Shaped Kitchen",
    category: "Kitchens",
    categoryId: "kitchens",
    furnitureInventory: [
      { item: "Refrigerator", category: "Major Appliance", dimensions: '36"×30"×70"', likelihood: "Expected", electricalNeed: "Yes (Dedicated)", plumbingNeed: "Yes (Ice)" },
      { item: "Range / Oven", category: "Major Appliance", dimensions: '30"×25"×36"', likelihood: "Expected", electricalNeed: "Yes (Dedicated)", plumbingNeed: "Optional (Gas)" },
      { item: "Sink", category: "Plumbing", dimensions: '30"×22"×9"', likelihood: "Expected", electricalNeed: "Optional", plumbingNeed: "Yes" },
      { item: "Dishwasher", category: "Major Appliance", dimensions: '24"×24"×34"', likelihood: "Expected", electricalNeed: "Yes (Dedicated)", plumbingNeed: "Yes" },
    ],
    placementRules: {
      anchorItem: "Sink",
      placement: 'Cabinets along three walls. Minimum 60" between opposite runs.',
      dependencies: ["IF Sink is present THEN Dishwasher adjacent to sink."],
    },
    electricalPlan: {
      outlets: { code: 'Countertop receptacles max 48" apart.' },
      switches: 'Main switch at entry (48" AFF).',
      fixtures: "General recessed lighting.",
    },
    codeRequirements: ["GFCI required for ALL kitchen receptacles.", "Minimum two 20A small appliance branch circuits."],
  },
  {
    id: "kitchen-with-island",
    name: "Kitchen with Island",
    category: "Kitchens",
    categoryId: "kitchens",
    furnitureInventory: [
      { item: "Island", category: "Built-in", dimensions: '48"×24"×36"', likelihood: "Expected", electricalNeed: "Yes (Standard)", plumbingNeed: "Optional" },
      { item: "Bar Stools", category: "Furniture", dimensions: '18"×18"×30"', likelihood: "Common", electricalNeed: "No", plumbingNeed: "No" },
    ],
    placementRules: {
      anchorItem: "Island",
      placement: 'Minimum 42" clearance around island (48" if multiple cooks).',
      dependencies: ['IF Bar Stools are present THEN Seating overhang requires 15" depth.'],
    },
    electricalPlan: {
      outlets: {
        code: '2023 NEC: Island receptacles optional. If installed, max 20" above counter, NOT below counter. Must provide future wiring provision if not installed.',
        bestPractice: "Pop-up outlets in island surface for small appliances.",
      },
      switches: 'Main switch at entry (48" AFF).',
      fixtures: 'Pendant lights centered over island (typically 36" above counter).',
    },
    codeRequirements: ["GFCI/AFCI required.", "Future wiring provision required if outlets not installed."],
  },

  // ─── LIVING SPACES ───────────────────────────────────────────────────────────
  {
    id: "living-room",
    name: "Living Room",
    category: "Living Spaces",
    categoryId: "living",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663461853702/HMQ8Czxv2dH88yDSSjH39A/room-living_9e887945.png",
    furnitureInventory: [
      { item: "Sofa", category: "Furniture", dimensions: '84"×38"×34"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
      { item: "Coffee Table", category: "Furniture", dimensions: '48"×24"×18"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
      { item: "TV / Media Console", category: "Furniture", dimensions: '60"×16"×24"', likelihood: "Expected", electricalNeed: "Yes (Standard)", plumbingNeed: "No" },
      { item: "Accent Chairs (2)", category: "Furniture", dimensions: '30"×30"×36"', likelihood: "Common", electricalNeed: "No", plumbingNeed: "No" },
      { item: "Area Rug", category: "Furniture", dimensions: '96"×120"', likelihood: "Common", electricalNeed: "No", plumbingNeed: "No" },
    ],
    placementRules: {
      anchorItem: "Sofa and TV / Fireplace",
      placement: 'Orient sofa toward focal point (TV/Fireplace). Maintain 36" primary traffic paths.',
      dependencies: [
        'IF Coffee Table is present THEN place 18" from sofa.',
        "IF TV is present THEN viewing distance approx. 1.5× screen size.",
        "IF Area Rug is present THEN extends under front legs of seating.",
      ],
    },
    electricalPlan: {
      outlets: {
        code: "Follow 6/12 rule.",
        bestPractice: 'Outlet behind TV (48" AFF). Floor outlets if sofa is floating in a large room.',
      },
      switches: 'Main switch at entry (48" AFF). Dimmer preferred.',
      fixtures: "Recessed lighting grid. Optional ceiling fan.",
    },
    codeRequirements: ["AFCI protection required."],
  },
  {
    id: "family-room",
    name: "Family Room",
    category: "Living Spaces",
    categoryId: "living",
    furnitureInventory: [
      { item: "Sectional Sofa", category: "Furniture", dimensions: '108"×108"×34"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
      { item: "Coffee Table / Ottoman", category: "Furniture", dimensions: '48"×36"×18"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
      { item: "TV / Media Console", category: "Furniture", dimensions: '72"×16"×24"', likelihood: "Expected", electricalNeed: "Yes (Standard)", plumbingNeed: "No" },
      { item: "Area Rug", category: "Furniture", dimensions: '108"×144"', likelihood: "Common", electricalNeed: "No", plumbingNeed: "No" },
    ],
    placementRules: {
      anchorItem: "Sectional and TV",
      placement: 'Orient sectional toward TV. Maintain 36" primary traffic paths.',
      dependencies: ['IF Coffee Table is present THEN place 18" from sofa.'],
    },
    electricalPlan: {
      outlets: {
        code: "Follow 6/12 rule.",
        bestPractice: 'Outlet behind TV (48" AFF). Floor outlets if sectional is floating.',
      },
      switches: 'Main switch at entry (48" AFF). Dimmer preferred.',
      fixtures: "Recessed lighting grid. Optional ceiling fan.",
    },
    codeRequirements: ["AFCI protection required."],
  },
  {
    id: "great-room",
    name: "Great Room",
    category: "Living Spaces",
    categoryId: "living",
    furnitureInventory: [
      { item: "Large Sectional", category: "Furniture", dimensions: '120"×120"×34"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
      { item: "Coffee Table", category: "Furniture", dimensions: '60"×36"×18"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
      { item: "TV / Media Console", category: "Furniture", dimensions: '84"×16"×24"', likelihood: "Expected", electricalNeed: "Yes (Standard)", plumbingNeed: "No" },
      { item: "Accent Chairs (2)", category: "Furniture", dimensions: '30"×30"×36"', likelihood: "Common", electricalNeed: "No", plumbingNeed: "No" },
      { item: "Area Rug", category: "Furniture", dimensions: '120"×168"', likelihood: "Common", electricalNeed: "No", plumbingNeed: "No" },
    ],
    placementRules: {
      anchorItem: "Sectional and TV / Fireplace",
      placement: "Open concept requires careful floor outlet planning for floating furniture.",
      dependencies: ['IF Coffee Table is present THEN place 18" from sofa.'],
    },
    electricalPlan: {
      outlets: {
        code: "Follow 6/12 rule.",
        bestPractice: 'Outlet behind TV (48" AFF). Floor outlets essential for floating furniture.',
      },
      switches: 'Main switch at entry (48" AFF). Dimmer preferred.',
      fixtures: "Recessed lighting grid. Ceiling fan.",
    },
    codeRequirements: ["AFCI protection required."],
  },
  {
    id: "den-study",
    name: "Den / Study",
    category: "Living Spaces",
    categoryId: "living",
    furnitureInventory: [
      { item: "Loveseat / Sofa", category: "Furniture", dimensions: '60"×38"×34"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
      { item: "Bookshelves", category: "Furniture", dimensions: '36"×12"×72"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
      { item: "Desk", category: "Furniture", dimensions: '48"×24"×30"', likelihood: "Optional", electricalNeed: "Yes (Standard)", plumbingNeed: "No" },
    ],
    placementRules: {
      anchorItem: "Bookshelves or Desk",
      placement: "Desk facing door or window.",
      dependencies: [],
    },
    electricalPlan: {
      outlets: { code: "Follow 6/12 rule.", bestPractice: 'Outlet near desk (15" AFF).' },
      switches: 'Switch at entry (48" AFF).',
      fixtures: "Centered ceiling light.",
    },
    codeRequirements: ["AFCI protection required."],
  },

  // ─── DINING SPACES ───────────────────────────────────────────────────────────
  {
    id: "formal-dining",
    name: "Formal Dining Room",
    category: "Dining Spaces",
    categoryId: "dining",
    furnitureInventory: [
      { item: "Dining Table", category: "Furniture", dimensions: '72"×40"×30"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
      { item: "Dining Chairs (6–8)", category: "Furniture", dimensions: '20"×20"×36"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
      { item: "Buffet / Sideboard", category: "Furniture", dimensions: '60"×20"×34"', likelihood: "Common", electricalNeed: "Optional", plumbingNeed: "No" },
    ],
    placementRules: {
      anchorItem: "Dining Table",
      placement: 'Centered in room. Minimum 36" clearance from table edge to wall/furniture; 48" ideal.',
      dependencies: ["IF Buffet is present THEN place on longest unbroken wall."],
    },
    electricalPlan: {
      outlets: {
        code: "Follow 6/12 rule.",
        bestPractice: 'Outlet behind buffet for warming trays/lamps (15" AFF).',
      },
      switches: 'Switch at entry (48" AFF). Dimmer highly recommended.',
      fixtures: 'Chandelier centered over table, bottom 36" above table surface.',
    },
    codeRequirements: ["AFCI protection required."],
  },
  {
    id: "breakfast-nook",
    name: "Breakfast Nook",
    category: "Dining Spaces",
    categoryId: "dining",
    furnitureInventory: [
      { item: "Small Table", category: "Furniture", dimensions: '42"×42"×30"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
      { item: "Chairs (2–4)", category: "Furniture", dimensions: '20"×20"×36"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
    ],
    placementRules: {
      anchorItem: "Table",
      placement: "Near window or in corner.",
      dependencies: [],
    },
    electricalPlan: {
      outlets: { code: "Follow 6/12 rule." },
      switches: 'Switch at entry (48" AFF).',
      fixtures: "Pendant or small chandelier centered over table.",
    },
    codeRequirements: ["AFCI protection required."],
  },
  {
    id: "eat-in-kitchen",
    name: "Eat-in Kitchen Area",
    category: "Dining Spaces",
    categoryId: "dining",
    furnitureInventory: [
      { item: "Small Table", category: "Furniture", dimensions: '42"×42"×30"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
      { item: "Chairs (2–4)", category: "Furniture", dimensions: '20"×20"×36"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
    ],
    placementRules: {
      anchorItem: "Table",
      placement: "Near window or in corner.",
      dependencies: [],
    },
    electricalPlan: {
      outlets: { code: "Follow 6/12 rule." },
      switches: 'Switch at entry (48" AFF).',
      fixtures: "Pendant or small chandelier centered over table.",
    },
    codeRequirements: ["AFCI protection required."],
  },

  // ─── UTILITY & SERVICE ───────────────────────────────────────────────────────
  {
    id: "laundry-room",
    name: "Laundry Room",
    category: "Utility & Service",
    categoryId: "utility",
    furnitureInventory: [
      { item: "Washer", category: "Major Appliance", dimensions: '27"×32"×39"', likelihood: "Expected", electricalNeed: "Yes (Dedicated)", plumbingNeed: "Yes" },
      { item: "Dryer", category: "Major Appliance", dimensions: '27"×32"×39"', likelihood: "Expected", electricalNeed: "Yes (Dedicated 240V)", plumbingNeed: "Optional (Gas)" },
      { item: "Utility Sink", category: "Plumbing", dimensions: '24"×22"×36"', likelihood: "Common", electricalNeed: "No", plumbingNeed: "Yes" },
      { item: "Cabinets / Shelves", category: "Built-in", dimensions: '24"D×36"H', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
    ],
    placementRules: {
      anchorItem: "Washer and Dryer",
      placement: 'Side-by-side requires 60" width. Leave 6" behind for venting/hoses.',
      dependencies: ["IF Sink is present THEN Sink adjacent to washer for easy plumbing."],
    },
    electricalPlan: {
      outlets: {
        code: 'Dedicated 20A 120V circuit for washer. Dedicated 30A 240V circuit for electric dryer. Outlets typically 36" AFF.',
      },
      switches: 'Switch at entry (48" AFF).',
      fixtures: "Centered ceiling light.",
    },
    codeRequirements: ["GFCI and AFCI (Dual Function) required for laundry areas.", "Rigid exhaust vent required for dryer."],
  },
  {
    id: "mudroom",
    name: "Mudroom",
    category: "Utility & Service",
    categoryId: "utility",
    furnitureInventory: [
      { item: "Bench", category: "Furniture", dimensions: '48"×18"×18"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
      { item: "Cubbies / Hooks", category: "Built-in", dimensions: '48"×18"×72"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
    ],
    placementRules: {
      anchorItem: "Bench / Cubbies",
      placement: 'Along longest wall near entry. Minimum 36" walkway.',
      dependencies: [],
    },
    electricalPlan: {
      outlets: {
        code: "Follow 6/12 rule.",
        bestPractice: "Consider outlets inside cubbies for charging devices.",
      },
      switches: 'Switch at entry (48" AFF).',
      fixtures: "Centered ceiling light.",
    },
    codeRequirements: ["AFCI protection required."],
  },
  {
    id: "pantry",
    name: "Pantry",
    category: "Utility & Service",
    categoryId: "utility",
    furnitureInventory: [
      { item: "Shelving", category: "Built-in", dimensions: '16"D×84"H', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
    ],
    placementRules: {
      anchorItem: "Shelving",
      placement: 'U-shape or L-shape depending on room size. Minimum 36" walkway.',
      dependencies: [],
    },
    electricalPlan: {
      outlets: { code: "Optional.", bestPractice: "Useful for small appliances (microwave, coffee maker)." },
      switches: 'Occupancy sensor switch recommended (48" AFF).',
      fixtures: "Centered ceiling light.",
    },
    codeRequirements: ["Fully enclosed fixtures required (fire safety)."],
  },
  {
    id: "mechanical-room",
    name: "Mechanical / Utility Room",
    category: "Utility & Service",
    categoryId: "utility",
    furnitureInventory: [
      { item: "HVAC Unit", category: "Equipment", dimensions: '36"×36"×72"', likelihood: "Expected", electricalNeed: "Yes (Dedicated)", plumbingNeed: "No" },
      { item: "Water Heater", category: "Equipment", dimensions: '24"×24"×60"', likelihood: "Expected", electricalNeed: "Yes (Dedicated)", plumbingNeed: "Yes" },
      { item: "Electrical Panel", category: "Equipment", dimensions: '14"×4"×30"', likelihood: "Expected", electricalNeed: "Yes", plumbingNeed: "No" },
    ],
    placementRules: {
      anchorItem: "HVAC and Water Heater",
      placement: 'Maintain 36" clearance in front of electrical panel.',
      dependencies: [],
    },
    electricalPlan: {
      outlets: { code: "Dedicated circuits for HVAC and Water Heater. At least one general receptacle." },
      switches: 'Switch at entry (48" AFF).',
      fixtures: "Centered ceiling light.",
    },
    codeRequirements: ["GFCI required for general receptacles."],
  },

  // ─── ENTRY & CIRCULATION ─────────────────────────────────────────────────────
  {
    id: "foyer",
    name: "Foyer / Entry Hall",
    category: "Entry & Circulation",
    categoryId: "entry",
    furnitureInventory: [
      { item: "Console Table", category: "Furniture", dimensions: '48"×15"×30"', likelihood: "Common", electricalNeed: "Optional", plumbingNeed: "No" },
      { item: "Bench", category: "Furniture", dimensions: '36"×18"×18"', likelihood: "Optional", electricalNeed: "No", plumbingNeed: "No" },
    ],
    placementRules: {
      anchorItem: "Console Table",
      placement: "On wall adjacent to door. Do not block door swing.",
      dependencies: [],
    },
    electricalPlan: {
      outlets: {
        code: "Follow 6/12 rule.",
        bestPractice: 'Outlet near console table for lamp (15" AFF).',
      },
      switches: 'Main switches for exterior and interior entry lights. 3-way if hall continues.',
      fixtures: 'Chandelier or flush mount centered in foyer. Bottom of fixture min 84" AFF.',
    },
    codeRequirements: ["AFCI protection required."],
  },
  {
    id: "hallways",
    name: "Hallways",
    category: "Entry & Circulation",
    categoryId: "entry",
    furnitureInventory: [],
    placementRules: {
      anchorItem: "N/A",
      placement: 'Typically unfurnished to maintain 36" minimum clear width.',
      dependencies: [],
    },
    electricalPlan: {
      outlets: { code: 'Hallways >120" require at least one receptacle.' },
      switches: '3-way switches required at each end of hallway.',
      fixtures: 'Ceiling lights spaced evenly (every 96"–120").',
    },
    codeRequirements: ["3-way switching required at each end."],
  },
  {
    id: "stairways",
    name: "Stairways",
    category: "Entry & Circulation",
    categoryId: "entry",
    furnitureInventory: [],
    placementRules: {
      anchorItem: "N/A",
      placement: "Unfurnished.",
      dependencies: [],
    },
    electricalPlan: {
      outlets: { code: "Not required." },
      switches: '3-way switches required at top/bottom of stairs (if 6+ risers).',
      fixtures: "Ceiling lights to illuminate stairs.",
    },
    codeRequirements: ["3-way switches required at top and bottom of stairs (6+ risers)."],
  },

  // ─── GARAGE ──────────────────────────────────────────────────────────────────
  {
    id: "single-car-garage",
    name: "Single-Car Garage",
    category: "Garage",
    categoryId: "garage",
    furnitureInventory: [
      { item: "Vehicle", category: "N/A", dimensions: '180"×72"×60"', likelihood: "Expected", electricalNeed: "Optional", plumbingNeed: "No" },
      { item: "Storage Racks", category: "Built-in", dimensions: '48"×24"×72"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
    ],
    placementRules: {
      anchorItem: "Vehicle",
      placement: 'Leave minimum 36" clearance around vehicle.',
      dependencies: [],
    },
    electricalPlan: {
      outlets: { code: "At least one receptacle per vehicle bay. Ceiling receptacle for garage door opener." },
      switches: 'Switch at entry to house and exterior door (48" AFF).',
      fixtures: "Minimum one lighting outlet per bay.",
    },
    codeRequirements: ["GFCI required for all 125V–250V receptacles.", "Receptacles must be supplied by a 20A branch circuit."],
  },
  {
    id: "two-car-garage",
    name: "Two-Car Garage",
    category: "Garage",
    categoryId: "garage",
    furnitureInventory: [
      { item: "Vehicles (2)", category: "N/A", dimensions: '180"×72"×60"', likelihood: "Expected", electricalNeed: "Optional", plumbingNeed: "No" },
      { item: "Workbench", category: "Furniture", dimensions: '72"×24"×36"', likelihood: "Common", electricalNeed: "Yes (Standard)", plumbingNeed: "No" },
      { item: "Storage Racks", category: "Built-in", dimensions: '48"×24"×72"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
    ],
    placementRules: {
      anchorItem: "Vehicles",
      placement: 'Leave minimum 36" clearance around vehicles. Workbench on back or side wall.',
      dependencies: [],
    },
    electricalPlan: {
      outlets: {
        code: "At least one receptacle per vehicle bay. Ceiling receptacle for each garage door opener. Dedicated circuit for EV charger (240V) if applicable.",
      },
      switches: 'Switch at entry to house and exterior door (48" AFF).',
      fixtures: "Minimum one lighting outlet per bay.",
    },
    codeRequirements: ["GFCI required for all 125V–250V receptacles.", "Receptacles must be supplied by a 20A branch circuit."],
  },
  {
    id: "three-car-garage",
    name: "Three-Car Garage",
    category: "Garage",
    categoryId: "garage",
    furnitureInventory: [
      { item: "Vehicles (3)", category: "N/A", dimensions: '180"×72"×60"', likelihood: "Expected", electricalNeed: "Optional", plumbingNeed: "No" },
      { item: "Workbench", category: "Furniture", dimensions: '72"×24"×36"', likelihood: "Common", electricalNeed: "Yes (Standard)", plumbingNeed: "No" },
      { item: "Storage Racks", category: "Built-in", dimensions: '48"×24"×72"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
    ],
    placementRules: {
      anchorItem: "Vehicles",
      placement: 'Leave minimum 36" clearance around vehicles. Workbench on back or side wall.',
      dependencies: [],
    },
    electricalPlan: {
      outlets: {
        code: "At least one receptacle per vehicle bay. Ceiling receptacle for each garage door opener. Dedicated circuit for EV charger (240V) if applicable.",
      },
      switches: 'Switch at entry to house and exterior door (48" AFF).',
      fixtures: "Minimum one lighting outlet per bay.",
    },
    codeRequirements: ["GFCI required for all 125V–250V receptacles.", "Receptacles must be supplied by a 20A branch circuit."],
  },

  // ─── OUTDOOR / TRANSITIONAL ──────────────────────────────────────────────────
  {
    id: "covered-patio",
    name: "Covered Patio",
    category: "Outdoor / Transitional",
    categoryId: "outdoor",
    furnitureInventory: [
      { item: "Outdoor Sofa", category: "Furniture", dimensions: '72"×36"×30"', likelihood: "Common", electricalNeed: "No", plumbingNeed: "No" },
      { item: "Dining Table", category: "Furniture", dimensions: '72"×40"×30"', likelihood: "Common", electricalNeed: "No", plumbingNeed: "No" },
    ],
    placementRules: {
      anchorItem: "Seating or Dining group",
      placement: "Maintain traffic flow from house doors to yard.",
      dependencies: [],
    },
    electricalPlan: {
      outlets: { code: 'At least one receptacle required at front and back of house (max 78" above grade).' },
      switches: "Switch inside house for exterior lights.",
      fixtures: "Wet/damp rated ceiling fan or lights.",
    },
    codeRequirements: ["GFCI required.", "Weather-resistant (WR) receptacles with in-use covers required."],
  },
  {
    id: "deck",
    name: "Deck",
    category: "Outdoor / Transitional",
    categoryId: "outdoor",
    furnitureInventory: [
      { item: "Outdoor Sofa", category: "Furniture", dimensions: '72"×36"×30"', likelihood: "Common", electricalNeed: "No", plumbingNeed: "No" },
      { item: "Dining Table", category: "Furniture", dimensions: '72"×40"×30"', likelihood: "Common", electricalNeed: "No", plumbingNeed: "No" },
      { item: "Grill / BBQ", category: "Equipment", dimensions: '48"×24"×48"', likelihood: "Common", electricalNeed: "Optional", plumbingNeed: "Optional (Gas)" },
    ],
    placementRules: {
      anchorItem: "Seating or Dining group",
      placement: "Maintain traffic flow from house doors to yard.",
      dependencies: [],
    },
    electricalPlan: {
      outlets: { code: "Balconies/decks require at least one receptacle." },
      switches: "Switch inside house for exterior lights.",
      fixtures: "Wet/damp rated lights.",
    },
    codeRequirements: ["GFCI required.", "Weather-resistant (WR) receptacles with in-use covers required."],
  },
  {
    id: "screened-porch",
    name: "Screened Porch",
    category: "Outdoor / Transitional",
    categoryId: "outdoor",
    furnitureInventory: [
      { item: "Outdoor Sofa", category: "Furniture", dimensions: '72"×36"×30"', likelihood: "Common", electricalNeed: "No", plumbingNeed: "No" },
      { item: "Dining Table", category: "Furniture", dimensions: '72"×40"×30"', likelihood: "Common", electricalNeed: "No", plumbingNeed: "No" },
    ],
    placementRules: {
      anchorItem: "Seating or Dining group",
      placement: "Maintain traffic flow from house doors to yard.",
      dependencies: [],
    },
    electricalPlan: {
      outlets: { code: "At least one receptacle required." },
      switches: "Switch inside house for exterior lights.",
      fixtures: "Wet/damp rated ceiling fan or lights.",
    },
    codeRequirements: ["GFCI required.", "Weather-resistant (WR) receptacles with in-use covers required."],
  },

  // ─── SPECIALTY ROOMS ─────────────────────────────────────────────────────────
  {
    id: "home-office",
    name: "Home Office",
    category: "Specialty Rooms",
    categoryId: "specialty",
    furnitureInventory: [
      { item: "Desk", category: "Furniture", dimensions: '60"×30"×30"', likelihood: "Expected", electricalNeed: "Yes (Standard)", plumbingNeed: "No" },
      { item: "Office Chair", category: "Furniture", dimensions: '26"×26"×36"', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
      { item: "Bookshelf", category: "Furniture", dimensions: '36"×12"×72"', likelihood: "Common", electricalNeed: "No", plumbingNeed: "No" },
    ],
    placementRules: {
      anchorItem: "Desk",
      placement: 'Desk facing door or window. Minimum 36" clearance behind desk for chair.',
      dependencies: [],
    },
    electricalPlan: {
      outlets: {
        code: "Follow 6/12 rule.",
        bestPractice: 'Dedicated outlet cluster at desk location (30" AFF).',
      },
      switches: 'Switch at entry (48" AFF).',
      fixtures: "General ceiling light.",
    },
    codeRequirements: ["AFCI protection required."],
  },
  {
    id: "walk-in-closet",
    name: "Walk-in Closet",
    category: "Specialty Rooms",
    categoryId: "specialty",
    furnitureInventory: [
      { item: "Shelving / Rods", category: "Built-in", dimensions: '24"D×84"H', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
      { item: "Island", category: "Built-in", dimensions: '36"×24"×36"', likelihood: "Optional", electricalNeed: "Optional", plumbingNeed: "No" },
    ],
    placementRules: {
      anchorItem: "Shelving",
      placement: 'Minimum 24" depth for hanging clothes. Minimum 36" walkway.',
      dependencies: [],
    },
    electricalPlan: {
      outlets: { code: "Optional." },
      switches: 'Occupancy sensor highly recommended (48" AFF).',
      fixtures: "Fully enclosed surface-mounted or recessed lights. NO exposed incandescent bulbs (fire hazard).",
    },
    codeRequirements: ["Fully enclosed fixtures required (fire safety)."],
  },
  {
    id: "linen-closet",
    name: "Linen Closet",
    category: "Specialty Rooms",
    categoryId: "specialty",
    furnitureInventory: [
      { item: "Shelving", category: "Built-in", dimensions: '16"D×84"H', likelihood: "Expected", electricalNeed: "No", plumbingNeed: "No" },
    ],
    placementRules: {
      anchorItem: "Shelving",
      placement: 'Minimum 16" depth for folded linens.',
      dependencies: [],
    },
    electricalPlan: {
      outlets: { code: "Not required." },
      switches: 'Occupancy sensor highly recommended (48" AFF).',
      fixtures: "Fully enclosed surface-mounted or recessed lights. NO exposed incandescent bulbs (fire hazard).",
    },
    codeRequirements: ["Fully enclosed fixtures required (fire safety)."],
  },
  {
    id: "home-theater",
    name: "Home Theater / Media Room",
    category: "Specialty Rooms",
    categoryId: "specialty",
    furnitureInventory: [
      { item: "Theater Seating", category: "Furniture", dimensions: '120"×40"×40"', likelihood: "Expected", electricalNeed: "Optional", plumbingNeed: "No" },
      { item: "Screen / Projector", category: "Equipment", dimensions: '120"×2"×68"', likelihood: "Expected", electricalNeed: "Yes (Standard)", plumbingNeed: "No" },
      { item: "AV Rack", category: "Equipment", dimensions: '24"×24"×72"', likelihood: "Expected", electricalNeed: "Yes (Dedicated)", plumbingNeed: "No" },
    ],
    placementRules: {
      anchorItem: "Screen and Seating",
      placement: "Front row seating distance approx. 2× screen height.",
      dependencies: [],
    },
    electricalPlan: {
      outlets: {
        code: "Follow 6/12 rule.",
        bestPractice: "Dedicated 20A circuits for AV equipment. Floor outlets for power seating.",
      },
      switches: 'Dimmer switches essential (48" AFF).',
      fixtures: "Sconces, cove lighting, step lighting.",
    },
    codeRequirements: ["AFCI protection required.", "Dedicated 20A circuits for AV equipment recommended."],
  },
];

export const globalPrinciples = {
  furniturePlacement: [
    { rule: "The 6/12 Rule", detail: "No point along any wall is more than 6 ft from a receptacle outlet. Maximum 12 ft between receptacles on the same wall." },
    { rule: "The 60/40 Rule", detail: "Furniture should occupy approximately 60% of the floor space, leaving 40% as negative space for movement and visual balance." },
    { rule: "The 2/3 Rule", detail: "Secondary elements should measure approximately two-thirds the size of the primary piece they relate to." },
    { rule: "Primary Clearance", detail: 'Minimum 36" for primary walkways. Minimum 24" for secondary paths between furniture pieces.' },
  ],
  electricalHeights: [
    { useCase: "Standard wall outlet", height: '15" AFF', notes: "Residential standard" },
    { useCase: "Countertop outlet (kitchen/bath)", height: '44" AFF', notes: "Above backsplash" },
    { useCase: "TV outlet (wall-mounted)", height: '48" AFF', notes: "Behind TV" },
    { useCase: "Outlet behind nightstand", height: '24" AFF', notes: "Above nightstand surface" },
    { useCase: "Standard switch", height: '48" AFF', notes: "ADA preferred range" },
    { useCase: "Thermostat", height: '48" AFF', notes: "Eye level" },
    { useCase: "Outdoor outlet", height: '15" AFF', notes: "Per NEC" },
  ],
  lightingRules: [
    { rule: "Recessed Spacing", detail: "Divide ceiling height by 2 for spacing between lights (e.g., 8 ft ceiling = 4 ft spacing)." },
    { rule: "Wall Offset", detail: 'Keep recessed lights 36" away from walls to avoid harsh shadows.' },
    { rule: "Chandelier Height", detail: 'Bottom of chandelier min 84" AFF in foyer. 36" above dining table surface.' },
  ],
  californiaTitle24: [
    { rule: "High Efficacy", detail: "All installed lighting must be high-efficacy (JA8 compliant)." },
    { rule: "Vacancy Sensors", detail: "Required in bathrooms, garages, laundry rooms, and utility rooms (manual-on/auto-off)." },
    { rule: "Dimmers/Sensors", detail: "Required in living rooms, bedrooms, and family rooms for all JA8 lights." },
  ],
};
