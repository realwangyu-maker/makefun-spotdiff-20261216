// Procedural painters. paintScene(ctx, levelId, changed) draws the picture;
// `changed` is the set of difference ids the twin applies, empty for the
// original. Every shape is code — no images, no network, fully deterministic.
const TAU = Math.PI * 2;
function circ(c, x, y, r, fill) { c.fillStyle = fill; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
function ell(c, x, y, rx, ry, fill) { c.fillStyle = fill; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); c.fill(); }
function rect(c, x, y, w, h, fill) { c.fillStyle = fill; c.fillRect(x, y, w, h); }
function rrect(c, x, y, w, h, r, fill) { c.fillStyle = fill; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); }
function line(c, x1, y1, x2, y2, stroke, w = 2) { c.strokeStyle = stroke; c.lineWidth = w; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); }
function tri(c, pts, fill) { c.fillStyle = fill; c.beginPath(); c.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); c.fill(); }
function text(c, s, x, y, font, fill, align = "center") { c.font = font; c.fillStyle = fill; c.textAlign = align; c.textBaseline = "middle"; c.fillText(s, x, y); }
function grad(c, x0, y0, x1, y1, stops) { const g = c.createLinearGradient(x0, y0, x1, y1); for (const [o, col] of stops) g.addColorStop(o, col); return g; }
function stars(c, n, seed, ymax = 180) { let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < n; i++) circ(c, rnd() * 560, rnd() * ymax, 0.8 + rnd() * 1.4, "rgba(255,246,220,.85)"); }
function lantern(c, x, y, r, body, glow = true) {
  if (glow) { const g = c.createRadialGradient(x, y, 2, x, y, r * 2.6); g.addColorStop(0, "rgba(255,190,90,.5)"); g.addColorStop(1, "rgba(255,190,90,0)"); c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 2.6, 0, TAU); c.fill(); }
  ell(c, x, y, r * 0.82, r, body);
  c.strokeStyle = "rgba(90,20,10,.45)"; c.lineWidth = 1.4;
  for (const k of [-0.55, 0, 0.55]) { c.beginPath(); c.ellipse(x, y, Math.abs(r * 0.82 * (1 - Math.abs(k))) + 2, r, 0, 0, TAU); c.stroke(); }
  rect(c, x - r * 0.34, y - r - 4, r * 0.68, 6, "#7a3b12"); rect(c, x - r * 0.34, y + r - 2, r * 0.68, 6, "#7a3b12");
  line(c, x, y + r + 4, x, y + r + 16, "#e8b34b", 2.5);
}
function cat(c, x, y, s, fur, tailUp = true) {
  ell(c, x, y, 26 * s, 17 * s, fur); circ(c, x + 24 * s, y - 13 * s, 13 * s, fur);
  tri(c, [x + 15 * s, y - 22 * s, x + 19 * s, y - 34 * s, x + 25 * s, y - 23 * s], fur);
  tri(c, [x + 27 * s, y - 23 * s, x + 34 * s, y - 33 * s, x + 36 * s, y - 20 * s], fur);
  c.strokeStyle = fur; c.lineWidth = 6 * s; c.beginPath(); c.moveTo(x - 24 * s, y + 4 * s);
  c.quadraticCurveTo(x - 42 * s, y + (tailUp ? -16 : 12) * s, x - 36 * s, y + (tailUp ? -34 : 16) * s); c.stroke();
  circ(c, x + 20 * s, y - 14 * s, 2 * s, "#1c1430"); circ(c, x + 29 * s, y - 14 * s, 2 * s, "#1c1430");
  line(c, x + 33 * s, y - 8 * s, x + 44 * s, y - 10 * s, "rgba(255,255,255,.7)", 1.2);
  line(c, x + 33 * s, y - 6 * s, x + 44 * s, y - 3 * s, "rgba(255,255,255,.7)", 1.2);
}
function bird(c, x, y, s, col) {
  ell(c, x, y, 11 * s, 7 * s, col); circ(c, x + 10 * s, y - 5 * s, 5.5 * s, col);
  tri(c, [x + 15 * s, y - 5 * s, x + 23 * s, y - 3 * s, x + 15 * s, y - 1 * s], "#f2a541");
  tri(c, [x - 10 * s, y, x - 22 * s, y - 6 * s, x - 20 * s, y + 5 * s], col);
  circ(c, x + 11 * s, y - 6 * s, 1.4 * s, "#14102a");
}

function paintMarket(c, ch) {
  rect(c, 0, 0, 560, 420, grad(c, 0, 0, 0, 420, [[0, "#241650"], [0.55, "#4a2560"], [1, "#2a1745"]]));
  stars(c, 70, 12345);
  // moon (difference: crescent vs full)
  circ(c, 492, 52, 27, "#ffe9b0"); circ(c, 492, 52, 34, "rgba(255,233,176,.16)");
  if (!ch.has("moon")) circ(c, 478, 44, 23, "#2c1a55");
  // rooftops
  tri(c, [0, 190, 90, 120, 180, 190], "#1d123e"); tri(c, [330, 185, 450, 105, 560, 185], "#1d123e");
  rect(c, 0, 185, 180, 150, "#33205c"); rect(c, 350, 180, 210, 155, "#2e1c54");
  // windows; one goes dark in the twin
  for (const [x, y, lit] of [[34, 150, 1], [96, 150, 1], [64, 210, 1], [120, 238, 1], [392, 228, 1], [500, 240, 1], [452, 150, 0]]) {
    const on = lit && !(x === 64 && y === 210 && ch.has("window"));
    rrect(c, x - 13, y - 17, 26, 34, 4, on ? "#ffd98a" : "#191036");
    line(c, x, y - 17, x, y + 17, "#5a3d16", 2); line(c, x - 13, y, x + 13, y, "#5a3d16", 2);
  }
  // lantern strings
  for (const [y0, sag] of [[58, 26], [104, 20]]) {
    c.strokeStyle = "rgba(20,12,40,.8)"; c.lineWidth = 2; c.beginPath(); c.moveTo(-6, y0);
    c.quadraticCurveTo(280, y0 + sag * 2, 566, y0 - 8); c.stroke();
  }
  const cols = ["#ff5d47", "#ffb347", "#ff7bac", "#ffd166", "#ff5d47", "#7bd3a8"];
  [42, 96, 150, 210, 330, 400, 468, 524].forEach((x, i) => {
    const y = 66 + Math.sin((x / 560) * Math.PI) * 22;
    let col = cols[i % cols.length];
    if (x === 96 && ch.has("lanternColor")) col = "#4cc9f0";
    line(c, x, y - 14, x, y, "#14102a", 2); lantern(c, x, y + 14, 17, col);
  });
  [180, 282, 386].forEach((x, i) => lantern(c, x, 138, 13, cols[(i + 2) % cols.length]));
  // wire birds; twin adds one
  line(c, 120, 40, 300, 34, "rgba(10,6,26,.75)", 2);
  bird(c, 158, 30, 0.9, "#120c2c"); bird(c, 232, 27, 0.8, "#120c2c");
  if (ch.has("bird")) bird(c, 196, 38, 0.85, "#120c2c");
  // balloon only in twin
  if (ch.has("balloon")) { ell(c, 356, 60, 17, 21, "#4cc9f0"); tri(c, [351, 80, 361, 80, 356, 88], "#2a7fa8"); c.strokeStyle = "#d9c8ff"; c.beginPath(); c.moveTo(356, 88); c.quadraticCurveTo(348, 104, 358, 118); c.stroke(); }
  // tea sign (text difference)
  rrect(c, 232, 96, 100, 44, 8, "#7a2d1d"); rrect(c, 238, 102, 88, 32, 6, "#ffe9c4");
  text(c, ch.has("signText") ? "SOUP ♨" : "TEA ♨", 282, 119, "bold 21px Georgia", "#7a2d1d");
  // stalls
  rect(c, 170, 300, 220, 14, "#8a5a2b"); rect(c, 182, 314, 12, 62, "#6b421e"); rect(c, 366, 314, 12, 62, "#6b421e");
  tri(c, [160, 300, 280, 252, 400, 300], "#c93b4a");
  for (let i = 0; i < 6; i++) tri(c, [160 + i * 40, 300, 200 + i * 40, 300, 280, 252], i % 2 ? "rgba(255,233,196,.55)" : "rgba(0,0,0,0)");
  // steamer baskets; twin loses one
  const baskets = ch.has("dumplings") ? [218, 282] : [218, 250, 282];
  for (const x of baskets) { ell(c, x, 292, 17, 8, "#e3b877"); ell(c, x, 282, 15, 7, "#f0cd96"); circ(c, x, 276, 4, "#c9964e"); }
  lantern(c, 196, 268, 11, "#ffd166"); lantern(c, 364, 268, 11, "#ff7bac");
  // right stall awning (stripes flip)
  for (let i = 0; i < 5; i++) rect(c, 386 + i * 34, 158, 34, 34, (i % 2 === 0) !== ch.has("awning") ? "#2a9d8f" : "#ffe9c4");
  rect(c, 386, 192, 170, 8, "#1d6b60");
  for (let i = 0; i < 7; i++) { const x = 404 + i * 23; circ(c, x, 252, 10, ["#ff9f45", "#e63946", "#ffd166"][i % 3]); circ(c, x, 232, 9, ["#e63946", "#ffd166", "#ff9f45"][i % 3]); }
  rect(c, 392, 264, 158, 10, "#8a5a2b");
  // left stall jars
  for (let i = 0; i < 4; i++) { rrect(c, 22 + i * 34, 286, 24, 34, 7, ["#4cc9f0", "#ff7bac", "#7bd3a8", "#ffd166"][i]); rect(c, 27 + i * 34, 278, 14, 9, "#5a3d16"); }
  rect(c, 14, 322, 150, 10, "#8a5a2b");
  // ground + puddle (reflection changes)
  rect(c, 0, 376, 560, 44, "#1c1138");
  for (let i = 0; i < 9; i++) line(c, i * 68, 376, i * 68 - 22, 420, "rgba(255,217,138,.14)", 2);
  ell(c, 420, 388, 74, 15, "rgba(120,160,255,.34)");
  lantern(c, 396, 388, 10, "#ffb347", false); c.save(); c.globalAlpha = 0.5;
  if (ch.has("puddle")) lantern(c, 448, 388, 10, "#4cc9f0", false); else lantern(c, 448, 388, 10, "#ff5d47", false);
  c.restore();
  ell(c, 130, 396, 56, 11, "rgba(120,160,255,.26)");
  // the cat (gone in the twin)
  if (!ch.has("cat")) { cat(c, 150, 340, 1, "#f5a65b"); c.strokeStyle = "#c96f2e"; c.lineWidth = 3; for (const dx of [-12, 0, 12]) line(c, 150 + dx, 326, 150 + dx - 3, 340, "#c96f2e", 3); }
  else { ell(c, 150, 352, 34, 7, "rgba(0,0,0,.35)"); text(c, "· · ·", 150, 338, "20px Georgia", "#cdbcf2"); }
}

function paintHarbor(c, ch) {
  rect(c, 0, 0, 560, 300, grad(c, 0, 0, 0, 300, [[0, "#ffd9a0"], [0.6, "#ffb4a2"], [1, "#ff8fa3"]]));
  // sun; twin adds rays
  if (ch.has("sun")) { c.strokeStyle = "#fff3b0"; c.lineWidth = 5; for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; line(c, 84 + Math.cos(a) * 40, 74 + Math.sin(a) * 40, 84 + Math.cos(a) * 56, 74 + Math.sin(a) * 56, "#fff3b0", 5); } }
  circ(c, 84, 74, 34, "#fff3b0"); circ(c, 84, 74, 46, "rgba(255,243,176,.35)");
  for (const [x, y, s] of [[210, 62, 1], [420, 48, 1.3], [330, 96, 0.8]]) { ell(c, x, y, 44 * s, 13 * s, "rgba(255,240,230,.85)"); ell(c, x + 26 * s, y + 4 * s, 30 * s, 10 * s, "rgba(255,240,230,.8)"); }
  // gulls; twin adds one
  const gull = (x, y, s) => { c.strokeStyle = "#5a3d5e"; c.lineWidth = 2.4; c.beginPath(); c.arc(x - 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); c.beginPath(); c.arc(x + 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); };
  gull(300, 52, 1); gull(410, 84, 0.8); if (ch.has("gull")) gull(356, 64, 1.05);
  // sea
  rect(c, 0, 292, 560, 128, grad(c, 0, 292, 0, 420, [[0, "#2a7fa8"], [1, "#14506e"]]));
  let s = 777; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 46; i++) line(c, rnd() * 540, 302 + rnd() * 108, 14 + rnd() * 26, 0, "rgba(255,255,255,.0)", 1);
  for (let i = 0; i < 46; i++) { const x = rnd() * 530, y = 304 + rnd() * 106; line(c, x, y, x + 16 + rnd() * 22, y, "rgba(255,240,220,.4)", 2); }
  // lighthouse (lamp out in twin)
  tri(c, [452, 292, 560, 292, 560, 420, 470, 420], "#6b5a72");
  for (let i = 0; i < 4; i++) rect(c, 488 - i * 2, 236 - i * 26, 30 + i * 4, 26, i % 2 ? "#e63946" : "#fff6e8");
  rect(c, 484, 118, 38, 24, "#33304d");
  circ(c, 503, 130, 9, ch.has("lighthouse") ? "#4a4763" : "#ffe66d");
  if (!ch.has("lighthouse")) { c.fillStyle = "rgba(255,230,109,.28)"; tri(c, [494, 130, 380, 96, 380, 164], "rgba(255,230,109,.22)"); }
  tri(c, [480, 118, 526, 118, 503, 96], "#33304d");
  // harbour building + clock (time changes)
  rect(c, 356, 176, 96, 116, "#f4e3c8"); tri(c, [348, 176, 404, 140, 460, 176], "#b5524a");
  circ(c, 404, 196, 17, "#fffdf4"); c.strokeStyle = "#5a3d16"; c.lineWidth = 3; c.beginPath(); c.arc(404, 196, 17, 0, TAU); c.stroke();
  line(c, 404, 196, 404, 184, "#333", 3);
  if (ch.has("clock")) line(c, 404, 196, 394, 204, "#333", 3); else line(c, 404, 196, 415, 202, "#333", 3);
  rrect(c, 388, 244, 32, 48, 5, "#7a4a2b"); rrect(c, 366, 216, 20, 24, 3, "#ffd98a"); rrect(c, 424, 216, 20, 24, 3, "#ffd98a");
  // big boat: sail colour + pennant shape differ
  line(c, 238, 282, 238, 104, "#5a3d16", 5);
  tri(c, [244, 112, 244, 252, 322, 252], ch.has("sail") ? "#4cc9f0" : "#fff6e8");
  tri(c, [232, 126, 232, 252, 168, 252], "#ffe3b3");
  if (ch.has("flag")) tri(c, [238, 96, 272, 104, 238, 114], "#e63946");
  else { rect(c, 238, 96, 30, 16, "#2a9d8f"); }
  tri(c, [150, 268, 336, 268, 306, 300, 182, 300], "#8a4a2b"); rect(c, 150, 260, 186, 10, "#6b3517");
  circ(c, 210, 282, 7, "#ffd98a"); circ(c, 246, 282, 7, "#ffd98a"); circ(c, 282, 282, 7, "#ffd98a");
  // reflection (shorter in twin)
  c.save(); c.globalAlpha = 0.35;
  tri(c, [196, 312, 292, 312, 268, ch.has("reflection") ? 336 : 398, 222, ch.has("reflection") ? 336 : 398], "#fff6e8");
  c.restore();
  // small boat
  tri(c, [44, 262, 132, 262, 114, 284, 62, 284], "#2a9d8f"); line(c, 88, 262, 88, 196, "#5a3d16", 4);
  tri(c, [92, 202, 92, 256, 128, 256], "#ffd166");
  // dock, crates (one vanishes), buoy (stripe), cat tail
  rect(c, 0, 306, 170, 12, "#8a5a2b"); for (let i = 0; i < 5; i++) rect(c, 12 + i * 36, 318, 9, 34, "#6b421e");
  const crates = ch.has("crates") ? [[420, 318], [420, 348]] : [[420, 318], [452, 318], [420, 348]];
  for (const [x, y] of crates) { rrect(c, x, y, 34, 28, 3, "#c9964e"); line(c, x, y, x + 34, y + 28, "#8a5a2b", 2); line(c, x + 34, y, x, y + 28, "#8a5a2b", 2); }
  ell(c, 128, 348, 17, 20, "#e63946"); if (!ch.has("buoy")) rect(c, 112, 340, 32, 10, "#fff6e8");
  circ(c, 128, 326, 6, "#ffd166");
  cat(c, 58, 292, 0.72, "#3d3555", !ch.has("cat2"));
}

function paintGreenhouse(c, ch) {
  rect(c, 0, 0, 560, 420, grad(c, 0, 0, 0, 420, [[0, "#dff3e4"], [0.6, "#bfe6c8"], [1, "#8fce9e"]]));
  // glass roof panes; one cracks in the twin
  c.strokeStyle = "rgba(70,130,95,.55)"; c.lineWidth = 3;
  for (let i = 0; i <= 7; i++) line(c, i * 80, 0, i * 80 - 60, 150, "rgba(70,130,95,.5)", 3);
  for (const y of [0, 50, 100, 150]) line(c, 0, y, 560, y, "rgba(70,130,95,.5)", 3);
  circ(c, 506, 44, 26, "rgba(255,236,160,.9)");
  if (ch.has("pane")) { c.strokeStyle = "rgba(60,90,80,.85)"; c.lineWidth = 1.8; for (const [dx, dy] of [[-26, -18], [22, -24], [28, 16], [-20, 22], [2, 30]]) line(c, 210, 74, 210 + dx, 74 + dy, "rgba(60,90,80,.85)", 1.8); }
  // sunflower (turns away)
  line(c, 66, 300, 66, 132, "#2f7d46", 6);
  for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU; ell(c, 66 + Math.cos(a) * 26, 104 + Math.sin(a) * 26, 13, 7, "#ffb703"); }
  circ(c, 66, 104, 19, ch.has("sunflower") ? "#7a9a4e" : "#7a4a21");
  if (!ch.has("sunflower")) { circ(c, 60, 100, 2.4, "#3d2712"); circ(c, 72, 100, 2.4, "#3d2712"); }
  ell(c, 44, 210, 20, 9, "#3d9d5c"); ell(c, 90, 238, 20, 9, "#3d9d5c");
  // orchid (blooms pink)
  line(c, 118, 300, 104, 210, "#2f7d46", 4); line(c, 118, 300, 136, 216, "#2f7d46", 4);
  for (const [x, y] of [[100, 196], [124, 182], [142, 204], [112, 220]]) {
    for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU; ell(c, x + Math.cos(a) * 10, y + Math.sin(a) * 10, 9, 6, ch.has("orchid") ? "#ff7bac" : "#cdb4f6"); }
    circ(c, x, y, 4.5, "#ffd166");
  }
  // big leaves + droplet (lost in twin)
  for (const [x, y, r] of [[170, 270, 46], [226, 252, 54], [286, 276, 42], [420, 282, 50], [492, 258, 44]]) {
    ell(c, x, y, r, r * 0.42, "#2f9e5f"); line(c, x - r, y, x + r, y - 6, "#1f6b3d", 2.5);
  }
  if (!ch.has("droplet")) { ell(c, 150, 288, 6, 9, "#7fd4ff"); circ(c, 148, 284, 2, "#e8fbff"); }
  // pots (one gone)
  const pots = ch.has("pots") ? [160, 232] : [160, 196, 232];
  for (const x of pots) { tri(c, [x - 17, 318, x + 17, 318, x + 12, 352, x - 12, 352], "#c96f4a"); rect(c, x - 19, 308, 38, 12, "#a8552f"); circ(c, x, 296, 13, "#3d9d5c"); circ(c, x - 12, 304, 9, "#2f9e5f"); circ(c, x + 12, 304, 9, "#2f9e5f"); }
  // watering can (moves in twin)
  const cx = ch.has("can") ? 338 : 292;
  rrect(c, cx - 26, 322, 52, 40, 9, "#4cc9f0"); tri(c, [cx + 24, 330, cx + 52, 312, cx + 54, 324, cx + 26, 344], "#2a7fa8");
  c.strokeStyle = "#2a7fa8"; c.lineWidth = 6; c.beginPath(); c.arc(cx - 28, 338, 15, Math.PI * 0.6, Math.PI * 1.7); c.stroke();
  circ(c, cx, 322, 9, "#2a7fa8");
  // plant label (rewritten)
  line(c, 392, 292, 392, 256, "#8a5a2b", 4); rrect(c, 356, 222, 72, 36, 6, "#fff8e6");
  text(c, ch.has("sign2") ? "MINT" : "FERN", 392, 241, "bold 17px Georgia", "#2f6b3d");
  // butterfly (wing colour), bee (arrives in twin)
  const wing = ch.has("butterfly") ? "#ff9f45" : "#7b6fd6";
  ell(c, 436, 84, 17, 11, wing); ell(c, 468, 84, 17, 11, wing); ell(c, 438, 104, 13, 9, wing); ell(c, 466, 104, 13, 9, wing);
  ell(c, 452, 96, 5, 15, "#33304d"); line(c, 450, 82, 438, 68, "#33304d", 2); line(c, 454, 82, 466, 68, "#33304d", 2);
  if (ch.has("bee")) { ell(c, 344, 150, 13, 10, "#ffd166"); rect(c, 338, 141, 5, 18, "#33304d"); rect(c, 347, 141, 5, 18, "#33304d"); ell(c, 340, 136, 10, 6, "rgba(255,255,255,.75)"); }
  // frog (crown lost) + pond
  ell(c, 470, 382, 86, 26, "#7fd4c9"); ell(c, 470, 378, 60, 17, "#a8e6de");
  ell(c, 446, 368, 26, 9, "#2f9e5f");
  ell(c, 470, 352, 24, 17, "#4cc96f"); circ(c, 458, 338, 8, "#4cc96f"); circ(c, 482, 338, 8, "#4cc96f");
  circ(c, 458, 338, 3.4, "#14301e"); circ(c, 482, 338, 3.4, "#14301e");
  c.strokeStyle = "#1f6b3d"; c.lineWidth = 2.4; c.beginPath(); c.arc(470, 352, 11, 0.25, Math.PI - 0.25); c.stroke();
  if (!ch.has("frog")) { tri(c, [458, 330, 464, 316, 470, 328, 476, 316, 482, 330], "#ffd166"); }
  // floor + shelf plants
  rect(c, 0, 396, 560, 24, "#6b8f5e");
  rect(c, 330, 196, 200, 8, "#8a5a2b");
  for (let i = 0; i < 4; i++) { const x = 356 + i * 48; tri(c, [x - 12, 172, x + 12, 172, x + 8, 196, x - 8, 196], "#c96f4a"); circ(c, x, 158, 14, ["#ff7bac", "#ffd166", "#cdb4f6", "#ff9f45"][i]); }
}

export function paintScene(ctx, levelId, changedIds) {
  const ch = new Set(changedIds);
  ctx.clearRect(0, 0, 560, 420);
  if (levelId === "market") paintMarket(ctx, ch);
  else if (levelId === "harbor") paintHarbor(ctx, ch);
  else paintGreenhouse(ctx, ch);
}

// Found markers, hint ring, keyboard ring and the magnifier lens are drawn
// over the picture so both panels always agree about what has been found.
export function paintMarkers(ctx, level, foundIds, hintId, t) {
  for (const d of level.differences) {
    if (!foundIds.has(d.id)) continue;
    const pulse = 1 + Math.sin(t / 280) * 0.05;
    ctx.strokeStyle = "#7CFC9A"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(d.x, d.y, 30 * pulse, 0, TAU); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(d.x, d.y, 35 * pulse, 0, TAU); ctx.stroke();
    circ(ctx, d.x + 24, d.y - 24, 11, "#2fbf71");
    text(ctx, "✓", d.x + 24, d.y - 23, "bold 13px system-ui", "#ffffff");
  }
  if (hintId) {
    const d = level.differences.find((x) => x.id === hintId);
    if (d) {
      const r = 46 + Math.sin(t / 160) * 9;
      ctx.strokeStyle = "#ffd166"; ctx.lineWidth = 4; ctx.setLineDash([10, 8]);
      ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
      text(ctx, "✦", d.x, d.y - r - 12, "22px system-ui", "#ffd166");
    }
  }
}
