# Project TODO

## Restructure: Pure Interior Design Placement Guide (no electrical content)

- [x] Create interiorPlacementData.ts with 17 rooms, 78 furniture items, 76 placement rules (zero electrical)
- [x] Create InteriorDiagram.tsx with SVG floor plan diagrams for all rooms
- [x] Create /placement page (Placement.tsx) as the clean interior-only guide
- [x] Make /placement the root route (/) in App.tsx
- [x] Remove the "Electrical Guide" back-link from the header
- [x] Remove unused Link import from Placement.tsx
- [x] Update page title to "Interior Design Placement Guide"
- [x] Update meta description to remove electrical references
- [x] Remove old electrical-heavy pages: Home.tsx, Interior.tsx, ComponentShowcase.tsx
- [x] Remove electrical data files: roomData.ts, placementData.ts, interiorData.ts
- [x] Remove electrical-specific components: RoomDetail.tsx, GlobalPrinciples.tsx, FloorPlanDrawing.tsx, PlacementDiagram.tsx, RoomDetailPanel.tsx, InteriorDetail.tsx
- [x] TypeScript clean — zero errors
