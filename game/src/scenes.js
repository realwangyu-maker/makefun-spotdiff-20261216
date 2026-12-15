// Scene catalogue: each level paints one picture twice. The right-hand twin
// applies the ten `change` ids below, so a difference is data, not a second
// drawing — the painter reads the same list the click checker does.
export const PANEL_W = 560;
export const PANEL_H = 420;

export const LEVELS = [
  {
    id: "market", name: "Lantern Market", seconds: 150,
    blurb: "A festival lane after rain — lanterns, stalls and one very smug cat.",
    differences: [
      { id: "moon", x: 492, y: 52, r: 38, label: "the moon lost its bite" },
      { id: "lanternColor", x: 96, y: 92, r: 34, label: "a lantern changed colour" },
      { id: "signText", x: 282, y: 118, r: 42, label: "the tea sign says something else" },
      { id: "cat", x: 150, y: 330, r: 40, label: "the cat slipped away" },
      { id: "awning", x: 428, y: 176, r: 44, label: "the awning stripes flipped" },
      { id: "window", x: 64, y: 210, r: 34, label: "a window went dark" },
      { id: "balloon", x: 356, y: 66, r: 34, label: "an extra balloon drifted in" },
      { id: "dumplings", x: 238, y: 292, r: 38, label: "one steamer basket is missing" },
      { id: "puddle", x: 420, y: 372, r: 44, label: "the puddle reflection changed" },
      { id: "bird", x: 196, y: 52, r: 34, label: "a bird joined the wire" },
    ],
  },
  {
    id: "harbor", name: "Harbor at Dawn", seconds: 140,
    blurb: "Fishing boats, gulls and the first ferry of the morning.",
    differences: [
      { id: "sun", x: 84, y: 74, r: 40, label: "the sun grew rays" },
      { id: "sail", x: 238, y: 196, r: 46, label: "the big sail changed colour" },
      { id: "lighthouse", x: 500, y: 150, r: 40, label: "the lighthouse lamp went out" },
      { id: "gull", x: 356, y: 64, r: 34, label: "one gull too many" },
      { id: "flag", x: 238, y: 108, r: 32, label: "the pennant changed shape" },
      { id: "buoy", x: 128, y: 336, r: 36, label: "the buoy lost its stripe" },
      { id: "crates", x: 452, y: 330, r: 42, label: "a fish crate vanished" },
      { id: "clock", x: 404, y: 196, r: 34, label: "the harbour clock tells another time" },
      { id: "reflection", x: 292, y: 368, r: 46, label: "the boat's reflection shortened" },
      { id: "cat2", x: 60, y: 300, r: 34, label: "the dock cat changed its tail" },
    ],
  },
  {
    id: "greenhouse", name: "Glass Greenhouse", seconds: 130,
    blurb: "Orchids, a watering can and a butterfly with opinions.",
    differences: [
      { id: "butterfly", x: 452, y: 96, r: 36, label: "the butterfly changed wings" },
      { id: "orchid", x: 118, y: 196, r: 40, label: "an orchid bloomed pink" },
      { id: "can", x: 300, y: 344, r: 40, label: "the watering can moved" },
      { id: "pane", x: 210, y: 74, r: 38, label: "a glass pane cracked" },
      { id: "frog", x: 470, y: 344, r: 36, label: "the frog lost its crown" },
      { id: "sunflower", x: 66, y: 104, r: 38, label: "the sunflower turned away" },
      { id: "pots", x: 196, y: 330, r: 40, label: "one terracotta pot is gone" },
      { id: "bee", x: 344, y: 150, r: 32, label: "a bee arrived" },
      { id: "sign2", x: 392, y: 240, r: 40, label: "the plant label was rewritten" },
      { id: "droplet", x: 150, y: 286, r: 34, label: "a leaf lost its droplet" },
    ],
  },
];

export function differenceAt(level, x, y) {
  return level.differences.find((d) => Math.hypot(d.x - x, d.y - y) <= d.r) || null;
}
