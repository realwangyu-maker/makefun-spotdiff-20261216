// Twin Lanterns — game state, input, timer, hints and scoring.
// Click either panel; the keyboard ring (arrows + Enter) plays the same way.
import { LEVELS, PANEL_W, PANEL_H, differenceAt } from "./scenes.js";
import { paintScene, paintMarkers } from "./paint.js";
import { sfx } from "./audio.js";
import { applyShot } from "./shots.js";

const $ = (id) => document.getElementById(id);
const left = $("left"), right = $("right");
const lctx = left.getContext("2d"), rctx = right.getContext("2d");

const state = {
  levelIndex: 0, found: new Set(), hintsLeft: 3, hintId: null, hintUntil: 0,
  score: 0, combo: 1, mistakes: 0, secondsLeft: LEVELS[0].seconds,
  playing: true, lens: false, mouse: null, ring: { x: 280, y: 210 },
  particles: [], startedAt: performance.now(),
};
const level = () => LEVELS[state.levelIndex];

function render(t = performance.now()) {
  const lv = level();
  paintScene(lctx, lv.id, []);
  paintScene(rctx, lv.id, lv.differences.map((d) => d.id));
  paintMarkers(lctx, lv, state.found, state.hintId, t);
  paintMarkers(rctx, lv, state.found, state.hintId, t);
  drawRing(lctx); drawRing(rctx);
  if (state.lens && state.mouse) drawLens(state.mouse);
  drawParticles(lctx); drawParticles(rctx);
}
function drawRing(c) {
  c.strokeStyle = "rgba(255,217,138,.95)"; c.lineWidth = 2.4; c.setLineDash([6, 5]);
  c.beginPath(); c.arc(state.ring.x, state.ring.y, 26, 0, Math.PI * 2); c.stroke(); c.setLineDash([]);
  c.fillStyle = "#ffd98a"; c.beginPath(); c.arc(state.ring.x, state.ring.y, 3, 0, Math.PI * 2); c.fill();
}
function drawLens(m) {
  // Magnifier: repaint the twin scene enlarged inside a circular lens.
  const c = m.panel === "left" ? lctx : rctx, R = 74, zoom = 1.9;
  const off = document.createElement("canvas"); off.width = PANEL_W; off.height = PANEL_H;
  paintScene(off.getContext("2d"), level().id, m.panel === "left" ? [] : level().differences.map((d) => d.id));
  c.save(); c.beginPath(); c.arc(m.x, m.y, R, 0, Math.PI * 2); c.clip();
  c.drawImage(off, m.x - R / zoom, m.y - R / zoom, (2 * R) / zoom, (2 * R) / zoom, m.x - R, m.y - R, 2 * R, 2 * R);
  c.restore();
  c.strokeStyle = "#ffd98a"; c.lineWidth = 4; c.beginPath(); c.arc(m.x, m.y, R, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = "#8a5a2b"; c.lineWidth = 9; c.beginPath();
  c.moveTo(m.x + R * 0.72, m.y + R * 0.72); c.lineTo(m.x + R * 1.12, m.y + R * 1.12); c.stroke();
}
function burst(x, y) {
  for (let i = 0; i < 26; i++) {
    const a = Math.random() * Math.PI * 2, v = 0.6 + Math.random() * 2.6;
    state.particles.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1.2, life: 46, col: ["#ffd166", "#7CFC9A", "#ff7bac", "#fff3d6"][i % 4] });
  }
}
function drawParticles(c) {
  for (const p of state.particles) { c.globalAlpha = Math.max(p.life / 46, 0); c.fillStyle = p.col; c.beginPath(); c.arc(p.x, p.y, 3.2, 0, Math.PI * 2); c.fill(); }
  c.globalAlpha = 1;
}
function stepParticles() {
  for (const p of state.particles) { p.x += p.vx; p.y += p.vy; p.vy += 0.07; p.life--; }
  state.particles = state.particles.filter((p) => p.life > 0);
}

function syncHud() {
  const lv = level(), total = lv.differences.length, got = state.found.size;
  $("remaining").textContent = String(total - got);
  $("found").textContent = `${got} / ${total}`;
  $("dots").textContent = lv.differences.map((d) => (state.found.has(d.id) ? "●" : "○")).join("");
  $("score").textContent = String(state.score);
  $("combo").textContent = `combo ×${state.combo}`;
  $("hints").textContent = "✦ ".repeat(state.hintsLeft).trim() || "—";
  const s = Math.max(0, Math.ceil(state.secondsLeft));
  $("timer").textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  $("timer").style.color = s <= 20 ? "#ff7b6b" : "";
  $("timebar").style.width = `${Math.max(0, (state.secondsLeft / lv.seconds) * 100)}%`;
}
function say(msg) { $("message").textContent = msg; }

function startLevel(i) {
  state.levelIndex = i; state.found = new Set(); state.hintsLeft = 3; state.hintId = null;
  state.combo = 1; state.mistakes = 0; state.secondsLeft = LEVELS[i].seconds;
  state.playing = true; state.particles = []; state.startedAt = performance.now();
  $("overlay").hidden = true;
  document.querySelectorAll("#levels [data-level]").forEach((b) => b.classList.toggle("active", +b.dataset.level === i));
  say(`${LEVELS[i].name} — ${LEVELS[i].blurb} Ten differences hide between the twins.`);
  syncHud(); render();
}

function guess(x, y) {
  if (!state.playing) return;
  const d = differenceAt(level(), x, y);
  if (d && !state.found.has(d.id)) {
    state.found.add(d.id);
    const gained = 100 * state.combo;
    state.score += gained; state.combo = Math.min(state.combo + 1, 6);
    if (state.hintId === d.id) state.hintId = null;
    burst(d.x, d.y); sfx.found(state.combo);
    const leftCount = level().differences.length - state.found.size;
    say(leftCount ? `Found it — ${d.label}. +${gained} points (combo ×${state.combo - 1}), ${leftCount} still hiding.` : `Last one — ${d.label}!`);
    if (leftCount === 0) finish(true);
  } else if (d) {
    say("That one is already circled — keep hunting.");
  } else {
    state.mistakes++; state.combo = 1; state.secondsLeft = Math.max(0, state.secondsLeft - 5);
    sfx.wrong();
    $("stage").classList.remove("shake"); void $("stage").offsetWidth; $("stage").classList.add("shake");
    say("Nothing there — the twins are identical at that spot. −5 seconds.");
    if (state.secondsLeft <= 0) finish(false);
  }
  syncHud(); render();
}

function useHint() {
  if (!state.playing) return;
  const missing = level().differences.filter((d) => !state.found.has(d.id));
  if (!missing.length) return;
  if (state.hintsLeft <= 0) { say("No hints left — trust your eyes."); return; }
  state.hintsLeft--; state.score = Math.max(0, state.score - 40);
  const d = missing[Math.floor(Math.random() * missing.length)];
  state.hintId = d.id; state.hintUntil = performance.now() + 4200;
  sfx.hint(); say("A hint sparkles around one hiding place… (−40 points)");
  syncHud(); render();
}

function finish(won) {
  state.playing = false;
  const lv = level(), got = state.found.size, total = lv.differences.length;
  if (won) {
    const bonus = Math.ceil(state.secondsLeft) * 4;
    state.score += bonus; sfx.win();
    $("stars").textContent = state.mistakes === 0 && state.hintsLeft === 3 ? "★★★" : state.mistakes <= 3 ? "★★☆" : "★☆☆";
    $("overlayTitle").textContent = `${lv.name} — every difference found!`;
    $("overlayText").textContent = `Score ${state.score} (time bonus +${bonus}) · ${state.mistakes} wrong guesses · ${3 - state.hintsLeft} hints used.`;
    $("nextBtn").textContent = state.levelIndex < LEVELS.length - 1 ? "Next scene →" : "Play again from the market ↻";
  } else {
    sfx.lose(); $("stars").textContent = "☆☆☆";
    $("overlayTitle").textContent = "The lanterns went out…";
    $("overlayText").textContent = `You found ${got} of ${total} in ${lv.name}. The ${total - got} that hid are circled for you — try again?`;
    for (const d of lv.differences) state.found.add(d.id);
    $("nextBtn").textContent = "Retry this scene ↻";
  }
  $("overlay").hidden = false; syncHud(); render();
}

function panelPos(canvas, ev) {
  const r = canvas.getBoundingClientRect();
  return { x: ((ev.clientX - r.left) / r.width) * PANEL_W, y: ((ev.clientY - r.top) / r.height) * PANEL_H };
}
for (const [canvas, panel] of [[left, "left"], [right, "right"]]) {
  canvas.addEventListener("click", (ev) => { const p = panelPos(canvas, ev); state.ring = p; guess(p.x, p.y); });
  canvas.addEventListener("mousemove", (ev) => { const p = panelPos(canvas, ev); state.mouse = { ...p, panel }; if (state.lens) render(); });
  canvas.addEventListener("mouseleave", () => { state.mouse = null; render(); });
}
$("hintBtn").addEventListener("click", useHint);
$("restartBtn").addEventListener("click", () => startLevel(state.levelIndex));
$("zoomBtn").addEventListener("click", toggleLens);
$("nextBtn").addEventListener("click", () => startLevel(state.playing === false && state.found.size === level().differences.length && state.secondsLeft > 0 ? (state.levelIndex + 1) % LEVELS.length : state.levelIndex));
document.querySelectorAll("#levels [data-level]").forEach((b) => b.addEventListener("click", () => startLevel(+b.dataset.level)));
function toggleLens() { state.lens = !state.lens; $("zoomBtn").textContent = `🔍 Lens: ${state.lens ? "on" : "off"}`; render(); }

window.addEventListener("keydown", (ev) => {
  const step = ev.shiftKey ? 28 : 12;
  if (ev.key === "ArrowLeft") state.ring.x = Math.max(0, state.ring.x - step);
  else if (ev.key === "ArrowRight") state.ring.x = Math.min(PANEL_W, state.ring.x + step);
  else if (ev.key === "ArrowUp") state.ring.y = Math.max(0, state.ring.y - step);
  else if (ev.key === "ArrowDown") state.ring.y = Math.min(PANEL_H, state.ring.y + step);
  else if (ev.key === "Enter" || ev.key === " ") guess(state.ring.x, state.ring.y);
  else if (ev.key.toLowerCase() === "h") useHint();
  else if (ev.key.toLowerCase() === "l") toggleLens();
  else return;
  ev.preventDefault(); render();
});

// Clock + gentle marker pulse. Screenshot mode freezes the clock (shots.js).
let last = performance.now(), lastWhole = -1;
function frame(now) {
  const dt = (now - last) / 1000; last = now;
  if (state.playing && !state.frozen) {
    state.secondsLeft -= dt;
    const whole = Math.ceil(state.secondsLeft);
    if (whole !== lastWhole) { lastWhole = whole; if (whole <= 10 && whole > 0) sfx.tick(); syncHud(); }
    if (state.secondsLeft <= 0) { state.secondsLeft = 0; finish(false); }
  }
  if (state.hintId && now > state.hintUntil && !state.frozen) state.hintId = null;
  stepParticles(); render(now);
  requestAnimationFrame(frame);
}

startLevel(0);
applyShot(state, { startLevel, syncHud, render, say, finish });
requestAnimationFrame(frame);
