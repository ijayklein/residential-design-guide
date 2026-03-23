/**
 * Interior Design Placement Data
 * Pure interior design: furniture arrangement, clearances, traffic flow,
 * natural light, proportions, ergonomics, and design principles.
 * Zero electrical content.
 */

export interface FurnitureItem {
  name: string;
  typicalSize: string;       // e.g. "84–96″ W × 36–38″ D"
  placement: string;         // where and how to place it
  clearance: string;         // required clearance around it
  notes?: string;
}

export interface PlacementRule {
  type: "anchor" | "clearance" | "traffic" | "light" | "proportion" | "dependency";
  label: string;
  description: string;
}

export interface ScalingTier {
  label: string;             // e.g. "Small (under 120 sq ft)"
  description: string;
}

export interface RoomData {
  id: string;
  name: string;
  category: string;
  categoryId: string;
  tagline: string;           // one-line description of the layout concept
  anchorItem: string;        // the item that governs all other placement
  furniture: FurnitureItem[];
  placementRules: PlacementRule[];
  scalingTiers: ScalingTier[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

// ─── CATEGORIES ────────────────────────────────────────────────────────────────

export const categories: Category[] = [
  { id: "bedrooms",   name: "Bedrooms",          icon: "Bed" },
  { id: "bathrooms",  name: "Bathrooms",          icon: "Bath" },
  { id: "kitchens",   name: "Kitchens",           icon: "ChefHat" },
  { id: "living",     name: "Living Spaces",      icon: "Sofa" },
  { id: "dining",     name: "Dining Spaces",      icon: "UtensilsCrossed" },
  { id: "utility",    name: "Utility & Service",  icon: "Wrench" },
  { id: "entry",      name: "Entry & Circulation",icon: "DoorOpen" },
  { id: "specialty",  name: "Specialty Rooms",    icon: "Star" },
];

// ─── ROOMS ─────────────────────────────────────────────────────────────────────

export const rooms: RoomData[] = [

  // ── BEDROOMS ─────────────────────────────────────────────────────────────────

  {
    id: "master-bedroom",
    name: "Master Bedroom",
    category: "Bedrooms",
    categoryId: "bedrooms",
    tagline: "Bed on the focal wall, symmetrical nightstands, clear egress path.",
    anchorItem: "Bed",
    furniture: [
      {
        name: "King Bed",
        typicalSize: "76″ W × 80″ D",
        placement: "Centre on the wall opposite the door or the longest uninterrupted wall. Leave equal space on both sides for nightstands.",
        clearance: "36″ on each side for circulation; 24″ minimum at foot of bed to dresser or wall.",
        notes: "The headboard wall is the visual anchor of the room — avoid placing the bed under a window unless there is no alternative.",
      },
      {
        name: "Queen Bed",
        typicalSize: "60″ W × 80″ D",
        placement: "Same as king — centred on the focal wall. In smaller rooms, can be offset to allow a wider circulation path on one side.",
        clearance: "30″ on each side preferred; 18″ absolute minimum on the non-primary side.",
      },
      {
        name: "Nightstands (pair)",
        typicalSize: "18–24″ W × 16–20″ D",
        placement: "Flanking the bed symmetrically. Top surface should be within 2–4″ of mattress height.",
        clearance: "No additional clearance needed — they sit within the bed's side clearance zone.",
      },
      {
        name: "Dresser / Chest of Drawers",
        typicalSize: "48–72″ W × 18–20″ D",
        placement: "On the wall opposite or adjacent to the bed. Centred on its wall for visual balance.",
        clearance: "36″ in front for drawer pull-out and standing access.",
        notes: "Avoid placing directly across from the bed if it has a large mirror — reflected light can disturb sleep.",
      },
      {
        name: "Wardrobe / Armoire",
        typicalSize: "48–72″ W × 22–24″ D",
        placement: "Against a full wall, away from the bed's sightline from the door. Pair with dresser on the same wall if space allows.",
        clearance: "24″ for door swing (hinged); 0″ for sliding doors.",
      },
      {
        name: "Upholstered Bench",
        typicalSize: "48–60″ W × 18–20″ D",
        placement: "At the foot of the bed, centred. Provides a dressing surface and visual terminus for the bed.",
        clearance: "18″ between bench and foot of bed for comfortable use.",
      },
      {
        name: "Accent Chair",
        typicalSize: "28–32″ W × 30–34″ D",
        placement: "In a corner near a window to create a reading nook. Pair with a small side table.",
        clearance: "30″ in front for leg room; 18″ to side table.",
        notes: "Only add if room is 180 sq ft or larger — in smaller rooms it creates clutter.",
      },
    ],
    placementRules: [
      { type: "anchor",     label: "Bed First",           description: "Place the bed before any other piece. Every other item responds to the bed's position." },
      { type: "light",      label: "Avoid Window Headboard", description: "Placing the headboard against a window causes glare, cold drafts, and loss of window treatment function. Use a solid wall." },
      { type: "traffic",    label: "Egress Path",         description: "Maintain a clear 36″ path from the door to the bed and to any secondary exit. Never block the door swing." },
      { type: "proportion", label: "Symmetry",            description: "Symmetrical nightstands and lamps on either side of the bed create visual calm — a core principle of bedroom design." },
      { type: "clearance",  label: "Dresser Clearance",   description: "36″ in front of the dresser is required for comfortable drawer access while standing." },
      { type: "dependency", label: "IF walk-in closet THEN no wardrobe", description: "A walk-in closet eliminates the need for a wardrobe or armoire — removing it opens the room significantly." },
      { type: "dependency", label: "IF room < 150 sq ft THEN omit accent chair", description: "In rooms under 150 sq ft, an accent chair creates a cramped feel. Use a wall-mounted shelf instead of a side table." },
    ],
    scalingTiers: [
      { label: "Small (under 150 sq ft)", description: "Queen bed only, one nightstand, compact dresser on the opposite wall. No bench or accent chair. Keep the floor as clear as possible." },
      { label: "Medium (150–250 sq ft)",  description: "Queen or king bed with matching nightstands, dresser, and bench at foot. One accent chair if a window corner is available." },
      { label: "Large (250+ sq ft)",      description: "King bed, full nightstand pair, dresser, wardrobe, bench, and a seating area (chair + side table). Consider a separate vanity zone." },
    ],
  },

  {
    id: "secondary-bedroom",
    name: "Secondary Bedroom",
    category: "Bedrooms",
    categoryId: "bedrooms",
    tagline: "Full or queen bed centred on focal wall; maximise floor space.",
    anchorItem: "Bed",
    furniture: [
      {
        name: "Full or Queen Bed",
        typicalSize: "54–60″ W × 75–80″ D",
        placement: "Centred on the longest uninterrupted wall, headboard against it.",
        clearance: "24–30″ on each side; 24″ at foot.",
      },
      {
        name: "Nightstand (1–2)",
        typicalSize: "18–22″ W × 16–18″ D",
        placement: "One on each side if space allows; otherwise one on the accessible side.",
        clearance: "Within the bed's side clearance zone.",
      },
      {
        name: "Dresser",
        typicalSize: "42–60″ W × 18–20″ D",
        placement: "On the wall opposite the bed or on an adjacent wall.",
        clearance: "36″ in front.",
      },
      {
        name: "Desk",
        typicalSize: "48–60″ W × 24–30″ D",
        placement: "Near a window for natural light; perpendicular or parallel to the window wall.",
        clearance: "48″ in front for chair pull-out and movement.",
        notes: "Position the desk so the user faces the window or has it to the side — never with the window directly behind (glare on screen).",
      },
    ],
    placementRules: [
      { type: "anchor",     label: "Bed First",           description: "Anchor the bed on the focal wall before placing any other furniture." },
      { type: "light",      label: "Desk Near Window",    description: "Place the desk within 5 ft of a window. Natural light from the side (left for right-handed users) is ideal." },
      { type: "traffic",    label: "Door Clearance",      description: "Keep 36″ clear from the door into the room. Never place furniture that blocks the door swing." },
      { type: "dependency", label: "IF desk present THEN no accent chair", description: "In a secondary bedroom, a desk and accent chair compete for the same floor area. Choose one." },
    ],
    scalingTiers: [
      { label: "Small (under 120 sq ft)", description: "Full bed, one nightstand, small dresser. No desk — use a wall-mounted fold-down shelf instead." },
      { label: "Medium (120–180 sq ft)",  description: "Queen bed, two nightstands, dresser, and desk near window." },
      { label: "Large (180+ sq ft)",      description: "Queen bed, full nightstand pair, dresser, desk, and a small bookcase or wardrobe." },
    ],
  },

  {
    id: "childrens-bedroom",
    name: "Child's Bedroom",
    category: "Bedrooms",
    categoryId: "bedrooms",
    tagline: "Safe clearances, play zone on the floor, study zone near window.",
    anchorItem: "Bed",
    furniture: [
      {
        name: "Twin or Full Bed",
        typicalSize: "38–54″ W × 75″ D",
        placement: "Against a wall (not under a window). For bunk beds, place against the longest wall away from the door.",
        clearance: "24″ on the accessible side; 36″ at foot for play access.",
      },
      {
        name: "Desk",
        typicalSize: "42–48″ W × 24″ D",
        placement: "Near the window, perpendicular to the wall so natural light comes from the side.",
        clearance: "36–48″ in front for chair and movement.",
      },
      {
        name: "Bookcase / Shelving",
        typicalSize: "24–36″ W × 12″ D",
        placement: "Adjacent to the desk or along a short wall. Keep lower shelves accessible to the child.",
        clearance: "18″ in front for reaching.",
      },
      {
        name: "Toy Storage / Chest",
        typicalSize: "36–48″ W × 18″ D",
        placement: "In the play zone — typically the centre of the room or against the wall opposite the bed.",
        clearance: "36″ in front for opening and play access.",
      },
    ],
    placementRules: [
      { type: "anchor",     label: "Bed Against Wall",    description: "Children's beds should be against a wall (not floating) for safety and to maximise the central play floor area." },
      { type: "traffic",    label: "Central Play Zone",   description: "Keep the centre of the room clear — at least 4 × 4 ft of open floor for play." },
      { type: "light",      label: "Study Near Window",   description: "Place the desk within 4 ft of a window. Side-lighting is preferred over front or back lighting." },
      { type: "proportion", label: "Scale to Child",      description: "Furniture height should match the child's age. Desk height 22–26″ for ages 5–10; 26–30″ for ages 10+." },
    ],
    scalingTiers: [
      { label: "Small (under 100 sq ft)", description: "Twin bed against wall, small desk, wall-mounted shelves. No dresser — use under-bed storage." },
      { label: "Medium (100–160 sq ft)",  description: "Full bed, desk near window, bookcase, toy chest. Small dresser if closet is inadequate." },
      { label: "Large (160+ sq ft)",      description: "Full or bunk beds, full desk zone, bookcase, toy storage, and a small reading corner." },
    ],
  },

  {
    id: "nursery",
    name: "Nursery",
    category: "Bedrooms",
    categoryId: "bedrooms",
    tagline: "Crib away from windows and vents; rocker near crib for feeding.",
    anchorItem: "Crib",
    furniture: [
      {
        name: "Crib",
        typicalSize: "54″ W × 30″ D",
        placement: "Against an interior wall, away from windows (drafts, cords, direct sun) and away from heating/cooling vents.",
        clearance: "24″ on all accessible sides for caregiver reach.",
        notes: "Never place a crib near window blind cords — strangulation hazard.",
      },
      {
        name: "Glider / Rocker",
        typicalSize: "28–32″ W × 34–38″ D (with ottoman)",
        placement: "Within arm's reach of the crib — typically in the corner nearest the crib, angled toward it.",
        clearance: "12″ behind for full rocking motion; 24″ in front for ottoman and caregiver movement.",
      },
      {
        name: "Dresser / Changing Table",
        typicalSize: "42–54″ W × 20–22″ D",
        placement: "On the wall adjacent to the crib or opposite the door. Changing surface at 36–38″ height.",
        clearance: "36″ in front for caregiver standing access.",
      },
      {
        name: "Bookcase (low)",
        typicalSize: "24–36″ W × 12″ D × 30″ H",
        placement: "Against a short wall, away from the crib. Height should not exceed 36″ to prevent tipping hazard.",
        clearance: "18″ in front.",
      },
    ],
    placementRules: [
      { type: "anchor",     label: "Crib on Interior Wall", description: "The crib is the anchor. Place it on an interior wall away from all windows, exterior walls, and HVAC vents." },
      { type: "light",      label: "Blackout Window Treatment", description: "Position the crib so that no direct sunlight falls on it at any time of day. Use blackout curtains on all windows." },
      { type: "traffic",    label: "Night-Access Path",    description: "Maintain a clear, unobstructed path from the door to the crib for nighttime access without turning on lights." },
      { type: "dependency", label: "IF rocker present THEN within 36″ of crib", description: "The rocker/glider must be within arm's reach of the crib for safe, convenient feeding." },
    ],
    scalingTiers: [
      { label: "Small (under 100 sq ft)", description: "Crib, dresser/changer combo, and rocker only. No bookcase." },
      { label: "Medium (100–150 sq ft)",  description: "Crib, separate dresser, changing table, rocker with ottoman, and low bookcase." },
      { label: "Large (150+ sq ft)",      description: "Full nursery set plus a small play mat area on the floor and a storage unit for toys." },
    ],
  },

  // ── BATHROOMS ────────────────────────────────────────────────────────────────

  {
    id: "master-bath",
    name: "Master Bathroom",
    category: "Bathrooms",
    categoryId: "bathrooms",
    tagline: "Double vanity on the longest wall; freestanding tub as focal point if space allows.",
    anchorItem: "Vanity",
    furniture: [
      {
        name: "Double Vanity",
        typicalSize: "60–72″ W × 21–22″ D",
        placement: "On the longest wall, centred if possible. Counter height 34–36″.",
        clearance: "30″ in front for standing use; 15″ from centre of each sink to side wall or obstruction.",
      },
      {
        name: "Freestanding Soaking Tub",
        typicalSize: "55–72″ L × 28–32″ W",
        placement: "Centred under a window or on the wall opposite the vanity as a visual focal point.",
        clearance: "12″ on all sides for cleaning access; 24″ on the entry side for stepping in.",
        notes: "If placed under a window, ensure the window sill is at least 18″ above the tub rim.",
      },
      {
        name: "Walk-in Shower",
        typicalSize: "36×36″ minimum; 36×48″ preferred",
        placement: "In a corner or alcove. Door should swing outward or use a sliding/frameless panel.",
        clearance: "24″ in front of door for entry; 36×36″ interior minimum.",
      },
      {
        name: "Toilet",
        typicalSize: "28–30″ D × 14–18″ W",
        placement: "In a separate water closet if space allows; otherwise in the least visible corner from the door.",
        clearance: "15″ from centre to any side wall or obstruction; 24″ in front.",
      },
      {
        name: "Linen Tower / Storage Cabinet",
        typicalSize: "18–24″ W × 14–16″ D",
        placement: "Adjacent to the vanity or in a recessed niche. Avoid blocking natural light.",
        clearance: "18″ in front for door swing or drawer access.",
      },
    ],
    placementRules: [
      { type: "anchor",     label: "Vanity on Longest Wall", description: "The vanity anchors the bathroom. Place it on the longest uninterrupted wall to maximise counter and storage space." },
      { type: "light",      label: "Vanity Faces Light",    description: "Position the vanity so the user faces a window or has a window to the side — never with the window directly behind (silhouette effect)." },
      { type: "proportion", label: "Tub as Focal Point",    description: "A freestanding tub should be visible from the doorway. Centre it under a window or on the far wall for maximum visual impact." },
      { type: "traffic",    label: "Wet Zone Separation",   description: "Keep the toilet and shower in a separate zone from the vanity. Wet zone should be furthest from the door." },
      { type: "clearance",  label: "Toilet Clearance",      description: "15″ from toilet centre to any wall or fixture; 24″ clear in front. These are minimum ergonomic requirements." },
    ],
    scalingTiers: [
      { label: "Small (under 80 sq ft)",  description: "Single vanity, tub/shower combo, toilet. No freestanding tub." },
      { label: "Medium (80–120 sq ft)",   description: "Double vanity, walk-in shower, soaking tub, toilet. Separate wet zone." },
      { label: "Large (120+ sq ft)",      description: "Double vanity, walk-in shower, freestanding soaking tub, separate water closet, linen tower." },
    ],
  },

  {
    id: "full-bath",
    name: "Full Bathroom",
    category: "Bathrooms",
    categoryId: "bathrooms",
    tagline: "Tub/shower on the far wall; vanity near the door for quick access.",
    anchorItem: "Tub/Shower",
    furniture: [
      {
        name: "Tub / Shower Combo",
        typicalSize: "60″ L × 32″ W",
        placement: "At the far end of the room, against the wall opposite the door.",
        clearance: "24″ in front of the tub for entry and drying.",
      },
      {
        name: "Vanity",
        typicalSize: "24–36″ W × 21″ D",
        placement: "Adjacent to the door on the entry wall, or on the wall perpendicular to the tub.",
        clearance: "21–30″ in front for standing use.",
      },
      {
        name: "Toilet",
        typicalSize: "28–30″ D × 14–18″ W",
        placement: "Between the vanity and tub, or on the wall opposite the vanity.",
        clearance: "15″ from centre to side wall; 24″ in front.",
      },
    ],
    placementRules: [
      { type: "anchor",     label: "Tub at Far End",       description: "Place the tub/shower at the far end of the room — it is the largest fixture and sets the layout." },
      { type: "traffic",    label: "Linear Flow",          description: "In a standard 5×8 ft bathroom, the layout flows linearly: vanity → toilet → tub. Maintain 24″ between fixtures." },
      { type: "light",      label: "Vanity Near Window",   description: "If there is a window, place the vanity adjacent to it for natural task lighting." },
    ],
    scalingTiers: [
      { label: "Compact (5×8 ft)",   description: "Linear layout: door → vanity → toilet → tub. No modifications possible." },
      { label: "Standard (5×9 ft)",  description: "Same linear layout with slightly more clearance in front of each fixture." },
      { label: "Generous (6×10 ft+)", description: "Can offset the vanity to a perpendicular wall, creating a more open entry. Larger vanity (36–48″) possible." },
    ],
  },

  {
    id: "powder-room",
    name: "Powder Room / Half Bath",
    category: "Bathrooms",
    categoryId: "bathrooms",
    tagline: "Statement vanity and mirror; make the most of a small footprint.",
    anchorItem: "Vanity",
    furniture: [
      {
        name: "Pedestal Sink or Console Vanity",
        typicalSize: "18–24″ W × 16–18″ D",
        placement: "On the wall opposite or perpendicular to the toilet. Centred if possible.",
        clearance: "21″ in front; 15″ from centre to side wall.",
        notes: "A pedestal sink opens the floor visually — ideal for very small powder rooms (under 20 sq ft).",
      },
      {
        name: "Toilet",
        typicalSize: "28–30″ D × 14–18″ W",
        placement: "On the wall opposite the door or in the corner furthest from the door.",
        clearance: "15″ from centre to side wall; 24″ in front.",
      },
      {
        name: "Mirror",
        typicalSize: "Match vanity width or slightly wider",
        placement: "Centred above the vanity. Bottom edge at 40–42″ from floor; top at 72–78″.",
        clearance: "N/A — wall-mounted.",
        notes: "An oversized mirror (floor-to-ceiling) makes a small powder room feel dramatically larger.",
      },
    ],
    placementRules: [
      { type: "anchor",     label: "Toilet First",         description: "In a powder room, the toilet placement is fixed by the drain location. Place the vanity in response to the toilet." },
      { type: "proportion", label: "Statement Piece",      description: "A powder room is a design opportunity. Use a bold vanity, oversized mirror, or dramatic wallpaper — scale is forgiving in a small space." },
      { type: "light",      label: "Mirror Lighting",      description: "If there is no window, the mirror is the primary light reflector. A large mirror with side sconces provides the best task lighting." },
    ],
    scalingTiers: [
      { label: "Minimal (under 20 sq ft)", description: "Pedestal sink and toilet only. Wall-mounted mirror. No storage cabinet." },
      { label: "Standard (20–35 sq ft)",   description: "Small vanity with storage, toilet, mirror. Can add a small shelf or towel bar." },
    ],
  },

  // ── KITCHENS ─────────────────────────────────────────────────────────────────

  {
    id: "kitchen-galley",
    name: "Galley Kitchen",
    category: "Kitchens",
    categoryId: "kitchens",
    tagline: "Two parallel counter runs; work triangle compressed into a straight line.",
    anchorItem: "Sink",
    furniture: [
      {
        name: "Sink",
        typicalSize: "30–33″ W",
        placement: "On the window wall (if available) or centred on one counter run. Ideally between the refrigerator and cooktop.",
        clearance: "24″ counter on each side of the sink.",
      },
      {
        name: "Cooktop / Range",
        typicalSize: "30–36″ W",
        placement: "On the counter run opposite the sink, or on the same run with 24″ of counter on each side.",
        clearance: "24″ of counter on each side; 48″ between parallel counter runs (minimum).",
      },
      {
        name: "Refrigerator",
        typicalSize: "30–36″ W × 29–35″ D",
        placement: "At one end of a counter run, near the kitchen entry — allows groceries to be unloaded without crossing the work zone.",
        clearance: "Door swing clearance (typically 24–30″); 15″ of counter adjacent to handle side.",
      },
      {
        name: "Dishwasher",
        typicalSize: "24″ W",
        placement: "Within 24″ of the sink on either side.",
        clearance: "21″ in front when door is open.",
      },
    ],
    placementRules: [
      { type: "anchor",     label: "Sink on Window Wall",  description: "Place the sink on the wall with the window — natural light for food prep and a pleasant view while washing up." },
      { type: "clearance",  label: "48″ Aisle Minimum",    description: "The aisle between two parallel counter runs must be at least 48″ for one cook; 60″ for two cooks working simultaneously." },
      { type: "traffic",    label: "One-End Entry",        description: "In a galley kitchen, one end should be the entry and the other a dead end (or secondary exit). This prevents cross-traffic through the work zone." },
      { type: "proportion", label: "Work Triangle",        description: "Sink–cooktop–refrigerator should form a triangle with each leg 4–9 ft and total perimeter 13–26 ft." },
    ],
    scalingTiers: [
      { label: "Narrow (under 7 ft wide)", description: "48″ aisle is tight — consider removing upper cabinets on one side and replacing with open shelving to reduce visual weight." },
      { label: "Standard (7–9 ft wide)",   description: "Full upper and lower cabinets on both sides. 60″ aisle allows two cooks." },
    ],
  },

  {
    id: "kitchen-l-shaped",
    name: "L-Shaped Kitchen",
    category: "Kitchens",
    categoryId: "kitchens",
    tagline: "Two adjacent walls form an L; corner cabinet maximises storage.",
    anchorItem: "Sink",
    furniture: [
      {
        name: "Sink",
        typicalSize: "30–33″ W",
        placement: "On the longer arm of the L, ideally at the corner or near the window.",
        clearance: "24″ of counter on each side.",
      },
      {
        name: "Cooktop / Range",
        typicalSize: "30–36″ W",
        placement: "On the shorter arm of the L, with 24″ of counter on each side.",
        clearance: "24″ counter on each side; 42–48″ to any island or opposite wall.",
      },
      {
        name: "Refrigerator",
        typicalSize: "30–36″ W × 29–35″ D",
        placement: "At the end of one arm of the L, near the kitchen entry.",
        clearance: "15″ of counter adjacent to handle side.",
      },
      {
        name: "Corner Cabinet (Lazy Susan or Pull-out)",
        typicalSize: "36×36″ corner",
        placement: "At the inside corner of the L. A lazy susan or pull-out maximises otherwise dead corner space.",
        clearance: "N/A — built-in.",
      },
      {
        name: "Kitchen Island (optional)",
        typicalSize: "36–48″ W × 24–36″ D",
        placement: "Centred in the open floor area, parallel to the longer arm. Only if 42″ clearance on all sides is achievable.",
        clearance: "42″ on all sides (48″ preferred for two cooks).",
      },
    ],
    placementRules: [
      { type: "anchor",     label: "Sink at Corner",       description: "Placing the sink near the corner of the L maximises counter space on both sides and creates the most efficient work triangle." },
      { type: "proportion", label: "Work Triangle",        description: "Each leg of the sink–cooktop–refrigerator triangle should be 4–9 ft. The L-shape naturally creates an efficient triangle." },
      { type: "clearance",  label: "Island Clearance",     description: "Only add an island if 42″ clearance is achievable on all sides. A tight island is worse than no island." },
      { type: "traffic",    label: "Open Corner",          description: "Keep the open corner of the L free of obstructions — this is the natural traffic path through the kitchen." },
    ],
    scalingTiers: [
      { label: "Small (under 150 sq ft)", description: "L-shape only, no island. Compact appliances (24″ range, 30″ refrigerator)." },
      { label: "Medium (150–250 sq ft)",  description: "Full L-shape with standard appliances. Island possible if clearances allow." },
      { label: "Large (250+ sq ft)",      description: "Full L-shape with island, bar seating on island, and a dedicated pantry zone." },
    ],
  },

  {
    id: "kitchen-u-shaped",
    name: "U-Shaped Kitchen",
    category: "Kitchens",
    categoryId: "kitchens",
    tagline: "Three-wall layout; maximum storage and counter space; 60″ minimum opening.",
    anchorItem: "Sink",
    furniture: [
      {
        name: "Sink",
        typicalSize: "30–33″ W",
        placement: "On the base wall of the U (the wall opposite the opening), centred or near a window.",
        clearance: "24″ of counter on each side.",
      },
      {
        name: "Cooktop / Range",
        typicalSize: "30–36″ W",
        placement: "On one arm of the U, with 24″ of counter on each side.",
        clearance: "24″ counter on each side; 60″ between parallel counter runs.",
      },
      {
        name: "Refrigerator",
        typicalSize: "30–36″ W × 29–35″ D",
        placement: "At the end of one arm of the U, near the opening — allows easy access from outside the kitchen.",
        clearance: "15″ of counter adjacent to handle side; door swing must not block the aisle.",
      },
      {
        name: "Dishwasher",
        typicalSize: "24″ W",
        placement: "Within 24″ of the sink on either side.",
        clearance: "21″ in front when door is open.",
      },
    ],
    placementRules: [
      { type: "anchor",     label: "Sink on Base Wall",    description: "The sink goes on the base wall (opposite the opening) — this is the primary work surface and benefits from the most counter space on both sides." },
      { type: "clearance",  label: "60″ Opening Minimum",  description: "The opening of the U must be at least 60″ wide for comfortable movement. Narrower than 60″ creates a claustrophobic work zone." },
      { type: "proportion", label: "Work Triangle",        description: "The U-shape naturally creates the most efficient work triangle. Keep each leg 4–9 ft." },
      { type: "dependency", label: "IF opening < 60″ THEN use L-shape instead", description: "A U-shaped kitchen in a space narrower than 60″ is worse than an L-shape. Switch layouts." },
      { type: "traffic",    label: "No Through-Traffic",   description: "The U-shape is a closed work zone — no traffic should pass through it. Place the opening away from the main circulation path." },
    ],
    scalingTiers: [
      { label: "Compact (60–84″ opening)", description: "Minimum viable U-shape. Compact appliances. No island possible." },
      { label: "Standard (84–120″ opening)", description: "Full-size appliances, generous counter space. Island not recommended — it reduces the aisle below 42″." },
      { label: "Large (120″+ opening)",   description: "Full U-shape with island in the centre. 42–48″ clearance on all sides of island." },
    ],
  },

  {
    id: "kitchen-island",
    name: "Kitchen with Island",
    category: "Kitchens",
    categoryId: "kitchens",
    tagline: "Island as secondary prep zone and social hub; 42″ clearance on all sides.",
    anchorItem: "Island",
    furniture: [
      {
        name: "Kitchen Island",
        typicalSize: "36–96″ W × 24–48″ D",
        placement: "Centred in the open floor area, parallel to the dominant counter run. Minimum 42″ clearance on all sides; 48″ preferred.",
        clearance: "42″ minimum on all sides; 48″ if island has seating.",
        notes: "An island under 24″ deep is a prep surface only. 36–48″ depth allows seating on one side.",
      },
      {
        name: "Bar Stools",
        typicalSize: "17–19″ W × 17–19″ D",
        placement: "On the side of the island facing away from the cooktop. Allow 24″ per stool, 12″ overhang on the counter.",
        clearance: "12–15″ counter overhang; 24″ per stool width.",
      },
      {
        name: "Sink (island)",
        typicalSize: "24–30″ W",
        placement: "On the island if plumbing allows — ideally on the side facing the living/dining area for social interaction.",
        clearance: "18″ of counter on each side.",
      },
      {
        name: "Cooktop (island)",
        typicalSize: "30–36″ W",
        placement: "On the island if ventilation allows. Face the cooktop toward the living area for social cooking.",
        clearance: "24″ of counter on each side; no seating within 12″ of cooktop.",
      },
    ],
    placementRules: [
      { type: "anchor",     label: "Island Clearance First", description: "Before placing the island, verify 42″ clearance on all sides. If not achievable, do not add an island." },
      { type: "proportion", label: "Island Scale",          description: "Island length should not exceed 2/3 of the room's longest dimension. An oversized island dominates the space." },
      { type: "traffic",    label: "Traffic Flow",          description: "The island should not interrupt the main traffic path through the kitchen. Orient it parallel to the primary counter run." },
      { type: "dependency", label: "IF seating THEN 42–48″ clearance on seating side", description: "Seating requires 48″ clearance on the seating side for comfortable chair pull-out." },
    ],
    scalingTiers: [
      { label: "Small island (36–48″ L)", description: "Prep surface only. No seating, no appliances. 42″ clearance all sides." },
      { label: "Medium island (48–72″ L)", description: "Prep surface plus 2–3 bar stools on one side. 48″ clearance on seating side." },
      { label: "Large island (72–96″ L)", description: "Full prep zone, seating for 4, and optionally a sink or cooktop." },
    ],
  },

  // ── LIVING SPACES ────────────────────────────────────────────────────────────

  {
    id: "living-room",
    name: "Living Room",
    category: "Living Spaces",
    categoryId: "living",
    tagline: "Sofa faces the focal point; conversation group within 8 ft; traffic paths clear.",
    anchorItem: "Sofa",
    furniture: [
      {
        name: "Sofa",
        typicalSize: "84–96″ W × 36–38″ D",
        placement: "Facing the room's focal point (fireplace, TV, or view window). Float it 12–18″ from the wall rather than pushing it against the wall.",
        clearance: "18″ to coffee table; 36″ behind for traffic path.",
        notes: "Floating the sofa creates a more intimate conversation group and makes the room feel larger.",
      },
      {
        name: "Coffee Table",
        typicalSize: "48–60″ W × 24–30″ D",
        placement: "Centred in front of the sofa, parallel to it.",
        clearance: "14–18″ from sofa front edge for comfortable reach; 30–36″ on traffic sides.",
      },
      {
        name: "Accent Chairs (pair)",
        typicalSize: "28–32″ W × 30–34″ D each",
        placement: "Flanking the coffee table at 90° to the sofa, completing the conversation group.",
        clearance: "18″ to coffee table; 36″ behind for traffic.",
      },
      {
        name: "TV Console / Media Unit",
        typicalSize: "60–72″ W × 16–18″ D",
        placement: "On the wall opposite the sofa, centred on the focal wall. TV screen centre at 42–48″ from floor.",
        clearance: "36″ in front for access; no obstruction of traffic path.",
      },
      {
        name: "Side Tables",
        typicalSize: "18–24″ W × 18–24″ D",
        placement: "At the ends of the sofa and beside accent chairs. Top surface within 2–4″ of arm height.",
        clearance: "Within the furniture group — no additional clearance.",
      },
      {
        name: "Area Rug",
        typicalSize: "8×10 ft or 9×12 ft",
        placement: "Front legs of all seating on the rug; back legs off. The rug defines and anchors the conversation group.",
        clearance: "N/A — defines the zone.",
        notes: "A rug that is too small (all legs off) makes the room feel disconnected. All front legs on is the minimum.",
      },
      {
        name: "Bookcase / Display Shelving",
        typicalSize: "36–72″ W × 12–14″ D",
        placement: "On a secondary wall, flanking the TV or fireplace, or on the wall perpendicular to the sofa.",
        clearance: "18″ in front for access.",
      },
    ],
    placementRules: [
      { type: "anchor",     label: "Identify the Focal Point First", description: "Every living room has a focal point — fireplace, TV wall, or a view. Orient the sofa toward it before placing anything else." },
      { type: "proportion", label: "Float the Sofa",        description: "Pull the sofa 12–18″ from the wall. Furniture pushed against all walls creates a 'waiting room' effect and makes the room feel smaller." },
      { type: "clearance",  label: "Conversation Distance", description: "All seating in the conversation group should be within 8 ft of each other for comfortable conversation without raising voices." },
      { type: "traffic",    label: "36″ Traffic Paths",     description: "Maintain 36″ clear paths around the furniture group — from the entry to the seating, and from the seating to other rooms." },
      { type: "proportion", label: "Rug Sizing",            description: "The area rug should be large enough for all front legs of the seating to rest on it. An 8×10 ft rug is the minimum for a standard living room." },
      { type: "light",      label: "Natural Light",         description: "Orient seating to benefit from natural light — side lighting is ideal. Avoid placing the TV where it will receive direct sunlight (glare)." },
      { type: "dependency", label: "IF fireplace THEN sofa faces fireplace", description: "A fireplace is always the primary focal point. The sofa must face it, even if a TV is also present." },
    ],
    scalingTiers: [
      { label: "Small (under 200 sq ft)", description: "Sofa + 1 accent chair + coffee table. No room for a second chair. Float sofa 12″ from wall. 7×9 ft rug." },
      { label: "Medium (200–350 sq ft)",  description: "Sofa + 2 accent chairs + coffee table + side tables + media console. 8×10 ft rug." },
      { label: "Large (350+ sq ft)",      description: "Full conversation group + secondary seating area or reading corner. 9×12 ft rug. Can add bookcase and console table." },
    ],
  },

  // ── DINING SPACES ────────────────────────────────────────────────────────────

  {
    id: "dining-room",
    name: "Dining Room",
    category: "Dining Spaces",
    categoryId: "dining",
    tagline: "Table centred in the room; 36″ clearance to walls for chair pull-out.",
    anchorItem: "Dining Table",
    furniture: [
      {
        name: "Rectangular Dining Table",
        typicalSize: "36–42″ W × 60–84″ L",
        placement: "Centred in the room. Allow 36″ from table edge to wall on all sides for chair pull-out and circulation.",
        clearance: "36″ to wall or obstruction on all sides; 24″ per person at the table.",
        notes: "Allow 24″ of table length per seated person. A 72″ table seats 6; a 84″ table seats 8.",
      },
      {
        name: "Round Dining Table",
        typicalSize: "42–60″ diameter",
        placement: "Centred in the room. A round table encourages conversation and works well in square rooms.",
        clearance: "36″ to wall on all sides.",
        notes: "A 48″ round table seats 4–5; a 60″ round seats 6–8.",
      },
      {
        name: "Sideboard / Buffet",
        typicalSize: "48–72″ W × 16–18″ D",
        placement: "On the wall behind the head of the table or on a perpendicular wall. Centred on its wall.",
        clearance: "36″ in front for serving access.",
      },
      {
        name: "China Cabinet / Display Cabinet",
        typicalSize: "36–48″ W × 14–16″ D",
        placement: "On the wall perpendicular to the sideboard, or flanking the sideboard.",
        clearance: "18–24″ in front for door swing.",
      },
      {
        name: "Dining Chairs",
        typicalSize: "17–20″ W × 18–22″ D",
        placement: "Evenly spaced around the table. Allow 24″ per person along the table edge.",
        clearance: "18″ behind when pushed in; 36″ when pulled out for seating.",
      },
    ],
    placementRules: [
      { type: "anchor",     label: "Table Centred",        description: "The dining table is always centred in the room — both visually and physically. Never push it against a wall." },
      { type: "clearance",  label: "36″ Chair Clearance",  description: "36″ from table edge to wall or sideboard is the minimum for comfortable chair pull-out and server circulation." },
      { type: "proportion", label: "Table Scale",          description: "The table should occupy no more than 1/3 of the room's floor area. A table that fills the room is uncomfortable to navigate." },
      { type: "light",      label: "Pendant Light",        description: "A pendant or chandelier should hang centred over the table, 30–36″ above the table surface." },
      { type: "dependency", label: "IF sideboard THEN 36″ clearance in front", description: "A sideboard requires 36″ of clear space in front for serving. Do not place it where this clearance is not achievable." },
    ],
    scalingTiers: [
      { label: "Small (under 120 sq ft)", description: "Round 48″ table with 4 chairs only. No sideboard — use a wall-mounted shelf instead." },
      { label: "Medium (120–200 sq ft)",  description: "Rectangular 60–72″ table with 6 chairs and a sideboard." },
      { label: "Large (200+ sq ft)",      description: "Rectangular 72–84″ table with 8 chairs, sideboard, and china cabinet." },
    ],
  },

  // ── UTILITY & SERVICE ────────────────────────────────────────────────────────

  {
    id: "laundry-room",
    name: "Laundry Room",
    category: "Utility & Service",
    categoryId: "utility",
    tagline: "Washer and dryer side-by-side or stacked; folding surface adjacent.",
    anchorItem: "Washer/Dryer",
    furniture: [
      {
        name: "Washer",
        typicalSize: "27–28″ W × 28–34″ D",
        placement: "Side-by-side with dryer, or stacked (dryer on top). Near plumbing connections.",
        clearance: "6″ behind for hoses; 18″ in front for door swing and loading.",
      },
      {
        name: "Dryer",
        typicalSize: "27–28″ W × 28–34″ D",
        placement: "Adjacent to washer. Vent path to exterior should be as short and straight as possible.",
        clearance: "6″ behind for vent; 18″ in front for door swing.",
      },
      {
        name: "Folding Counter",
        typicalSize: "24–36″ W × 24″ D",
        placement: "Adjacent to or above the washer/dryer. Counter height 34–36″.",
        clearance: "24″ in front for standing use.",
      },
      {
        name: "Upper Cabinets / Shelving",
        typicalSize: "24–36″ W × 12–14″ D",
        placement: "Above the washer/dryer or above the folding counter. Bottom shelf at 72–78″.",
        clearance: "N/A — wall-mounted.",
      },
      {
        name: "Utility Sink",
        typicalSize: "22–24″ W × 22″ D",
        placement: "Adjacent to the washer, on the same wall or perpendicular wall.",
        clearance: "18–24″ in front for use.",
      },
    ],
    placementRules: [
      { type: "anchor",     label: "Plumbing Wall First",  description: "The washer must be near the plumbing supply and drain. Place it first, then arrange everything else." },
      { type: "traffic",    label: "36″ Working Aisle",    description: "Maintain 36″ in front of the washer/dryer for loading and unloading. This is the minimum ergonomic clearance." },
      { type: "proportion", label: "Folding Surface",      description: "Every laundry room should have a folding surface — even a 24″ wide counter above a stacked unit is sufficient." },
      { type: "dependency", label: "IF stacked THEN folding surface beside, not above", description: "A stacked washer/dryer is too tall to fold on top. Place the folding surface on an adjacent counter." },
    ],
    scalingTiers: [
      { label: "Closet (under 30 sq ft)", description: "Stacked washer/dryer only. Wall-mounted shelf above. No sink." },
      { label: "Small room (30–60 sq ft)", description: "Side-by-side washer/dryer, folding counter, upper cabinets. No sink." },
      { label: "Full room (60+ sq ft)",   description: "Side-by-side units, folding counter, upper cabinets, utility sink, and hanging rod." },
    ],
  },

  // ── ENTRY & CIRCULATION ──────────────────────────────────────────────────────

  {
    id: "foyer",
    name: "Foyer / Entry",
    category: "Entry & Circulation",
    categoryId: "entry",
    tagline: "Console table on the dominant wall; clear 36″ path to all destinations.",
    anchorItem: "Console Table",
    furniture: [
      {
        name: "Console Table",
        typicalSize: "36–60″ W × 12–16″ D",
        placement: "On the wall opposite or perpendicular to the front door. Height 28–32″.",
        clearance: "36″ in front for standing and setting down items.",
        notes: "A console table is the anchor of the foyer — it provides a surface for keys, mail, and display.",
      },
      {
        name: "Mirror",
        typicalSize: "Match console width or slightly wider",
        placement: "Centred above the console table. Bottom edge at 48–54″ from floor.",
        clearance: "N/A — wall-mounted.",
        notes: "A mirror in the foyer serves a practical function (last-look before leaving) and reflects light to brighten the space.",
      },
      {
        name: "Bench",
        typicalSize: "36–48″ W × 16–18″ D",
        placement: "Adjacent to the console table or on the wall beside the door. Height 17–18″ for comfortable sitting.",
        clearance: "24″ in front for sitting and putting on shoes.",
      },
      {
        name: "Coat Hooks / Rack",
        typicalSize: "24–36″ W",
        placement: "On the wall beside the door, at 60–66″ height for coats.",
        clearance: "N/A — wall-mounted.",
      },
    ],
    placementRules: [
      { type: "anchor",     label: "Clear Path First",     description: "The foyer must have a clear 36″ path from the front door to the main living area. Place furniture only after this path is established." },
      { type: "proportion", label: "Console Table Scale",  description: "The console table should be no wider than 2/3 of the wall it sits on. An oversized console in a small foyer blocks movement." },
      { type: "light",      label: "Mirror for Light",     description: "A mirror on the wall opposite a window doubles the natural light in the foyer. Always include a mirror if the foyer is dark." },
      { type: "traffic",    label: "Door Swing Clearance", description: "The front door must swing fully open without hitting any furniture. Maintain 36″ clearance from the door arc." },
    ],
    scalingTiers: [
      { label: "Small (under 40 sq ft)", description: "Mirror and coat hooks only. No console table or bench — they block the path." },
      { label: "Medium (40–80 sq ft)",   description: "Console table, mirror, and bench. Coat hooks on adjacent wall." },
      { label: "Large (80+ sq ft)",      description: "Full console table, mirror, bench, coat storage, and possibly a small chair or plant stand." },
    ],
  },

  // ── SPECIALTY ROOMS ──────────────────────────────────────────────────────────

  {
    id: "home-office",
    name: "Home Office",
    category: "Specialty Rooms",
    categoryId: "specialty",
    tagline: "Desk faces the door or a window; back to a solid wall for video calls.",
    anchorItem: "Desk",
    furniture: [
      {
        name: "Desk",
        typicalSize: "48–72″ W × 24–30″ D",
        placement: "Facing the door (command position) or perpendicular to a window. Never with back to the door.",
        clearance: "48–60″ behind for chair pull-out and movement.",
        notes: "The 'command position' — facing the door with a solid wall behind — is the most psychologically comfortable desk placement.",
      },
      {
        name: "Ergonomic Chair",
        typicalSize: "24–27″ W × 24–27″ D",
        placement: "At the desk. Allow 48″ behind the desk for full chair recline and movement.",
        clearance: "48″ behind desk; 24″ to side walls.",
      },
      {
        name: "Bookcase / Shelving",
        typicalSize: "30–36″ W × 12–14″ D",
        placement: "On the wall behind the desk (visible in video calls) or on a side wall. Avoid placing behind the monitor — creates visual clutter on calls.",
        clearance: "18″ in front for access.",
      },
      {
        name: "Filing Cabinet",
        typicalSize: "15–18″ W × 24–28″ D",
        placement: "Under the desk or adjacent to it. Lateral files (30–36″ W) on a side wall.",
        clearance: "18–24″ in front for drawer pull-out.",
      },
      {
        name: "Guest Chair",
        typicalSize: "24–28″ W × 24–28″ D",
        placement: "Across from the desk, on the visitor side. Only if room is 120 sq ft or larger.",
        clearance: "36″ in front of desk for visitor seating.",
      },
    ],
    placementRules: [
      { type: "anchor",     label: "Command Position",     description: "Place the desk so the occupant faces the door. This is the most comfortable and productive desk position — you can see who enters without being startled." },
      { type: "light",      label: "Window to the Side",   description: "Natural light from the side (left for right-handed users) is ideal. Never place the monitor in front of a window (glare) or with a window behind (silhouette on video calls)." },
      { type: "proportion", label: "Desk Scale",           description: "The desk should be proportional to the room. A 72″ desk in a 100 sq ft office dominates the space. A 48″ desk is sufficient for most single-monitor setups." },
      { type: "traffic",    label: "48″ Behind Desk",      description: "48″ behind the desk is the minimum for comfortable chair movement. 60″ is preferred if the room allows." },
      { type: "dependency", label: "IF video calls THEN solid wall behind desk", description: "For video calls, the wall behind the desk should be clean and uncluttered. A bookcase with organised books is acceptable." },
    ],
    scalingTiers: [
      { label: "Small (under 100 sq ft)", description: "Desk + chair only. Wall-mounted shelves instead of bookcase. No guest chair." },
      { label: "Medium (100–150 sq ft)",  description: "Desk, chair, bookcase, and filing cabinet. No guest chair." },
      { label: "Large (150+ sq ft)",      description: "Full desk zone, bookcase, filing, guest chair, and possibly a small meeting table." },
    ],
  },

  {
    id: "walk-in-closet",
    name: "Walk-in Closet",
    category: "Specialty Rooms",
    categoryId: "specialty",
    tagline: "Double-hang for shirts/folded; single-hang for dresses/suits; centre island if 7 ft+ wide.",
    anchorItem: "Hanging Rods",
    furniture: [
      {
        name: "Double-Hang Rod Section",
        typicalSize: "36–48″ W section",
        placement: "For shirts, folded trousers, and jackets. Upper rod at 80–84″; lower rod at 40–42″.",
        clearance: "24″ depth for hanging; 36–42″ aisle in front.",
        notes: "Double-hang maximises vertical space — use it for the majority of the closet.",
      },
      {
        name: "Single-Hang Rod Section",
        typicalSize: "36–48″ W section",
        placement: "For dresses, suits, and long coats. Rod at 66–68″ from floor.",
        clearance: "24″ depth; 36–42″ aisle.",
      },
      {
        name: "Shoe Shelving",
        typicalSize: "12–14″ D shelves, 5–7″ between shelves",
        placement: "On the lower portion of a wall or on a dedicated shoe wall. Angled shelves (15°) display shoes better.",
        clearance: "36–42″ aisle in front.",
      },
      {
        name: "Drawer Unit / Dresser",
        typicalSize: "24–36″ W × 18–20″ D",
        placement: "Below a double-hang section or as a freestanding unit on a short wall.",
        clearance: "36″ in front for drawer pull-out.",
      },
      {
        name: "Centre Island",
        typicalSize: "24–36″ W × 36–60″ L",
        placement: "Centred in the closet aisle if width is 7 ft or more. Height 34–36″ for folding surface.",
        clearance: "24–30″ on each side for aisle.",
        notes: "Only add an island if 24″ clearance is achievable on both sides. Less than 24″ makes the closet unusable.",
      },
    ],
    placementRules: [
      { type: "anchor",     label: "Hanging First",        description: "Hanging rods are the primary storage element. Maximise hanging space before allocating space to shelves or drawers." },
      { type: "proportion", label: "Double-Hang Ratio",    description: "70% of a typical wardrobe benefits from double-hang. Allocate at least 2/3 of the rod space to double-hang sections." },
      { type: "clearance",  label: "36–42″ Aisle",         description: "The aisle between facing storage sections must be 36–42″ for comfortable use. 42″ is preferred for two people using the closet simultaneously." },
      { type: "dependency", label: "IF width < 7 ft THEN no island", description: "A centre island requires at least 7 ft of closet width to maintain 24″ aisles on both sides. Do not add an island in a narrower closet." },
    ],
    scalingTiers: [
      { label: "Small (under 30 sq ft)", description: "One wall of double-hang, one wall of single-hang and shelves. No island." },
      { label: "Medium (30–60 sq ft)",   description: "Three-wall layout: double-hang, single-hang, and shoe/shelf wall. No island." },
      { label: "Large (60+ sq ft)",      description: "Three-wall layout plus centre island with drawers and folding surface." },
    ],
  },

];
