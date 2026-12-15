// Tiny WebAudio chimes — no audio files, everything synthesised on the fly.
let ctx = null;
function ensure() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}
function tone(freq, at, dur, type = "sine", gain = 0.16) {
  const ac = ensure(); if (!ac) return;
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(gain, ac.currentTime + at);
  g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + at + dur);
  o.connect(g).connect(ac.destination); o.start(ac.currentTime + at); o.stop(ac.currentTime + at + dur + 0.02);
}
export const sfx = {
  found(combo = 1) { const base = 660 + Math.min(combo, 6) * 60; tone(base, 0, 0.18); tone(base * 1.5, 0.09, 0.26); },
  wrong() { tone(180, 0, 0.22, "triangle", 0.2); tone(140, 0.08, 0.26, "triangle", 0.18); },
  hint() { tone(1180, 0, 0.3, "sine", 0.1); tone(1560, 0.12, 0.34, "sine", 0.09); },
  win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.42)); },
  lose() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.4, "triangle")); },
  tick() { tone(980, 0, 0.06, "square", 0.045); },
};
