// Screenshot poses (?shot=cover|harbor|greenhouse|win): freeze the clock and
// pre-find a few differences so the cover shows markers, several still
// unfound, and the remaining counter — exactly the game's real state.
import { LEVELS } from "./scenes.js";

const POSES = {
  cover: { level: 0, found: ["lanternColor", "cat", "signText", "awning"], score: 1150, combo: 5, secondsLeft: 107, hintsLeft: 2, ring: { x: 356, y: 66 } },
  harbor: { level: 1, found: ["sail", "lighthouse", "buoy"], score: 640, combo: 4, secondsLeft: 96, hintsLeft: 3, ring: { x: 238, y: 108 } },
  greenhouse: { level: 2, found: ["orchid", "butterfly", "frog", "pots", "sunflower"], score: 1520, combo: 6, secondsLeft: 74, hintsLeft: 1, hint: "bee", ring: { x: 300, y: 344 } },
  win: { level: 0, found: "all", score: 2380, combo: 6, secondsLeft: 63, hintsLeft: 2, ring: { x: 280, y: 210 } },
};

export function applyShot(state, api) {
  const name = new URLSearchParams(location.search).get("shot");
  const pose = POSES[name];
  if (!pose) return;
  api.startLevel(pose.level);
  const lv = LEVELS[pose.level];
  state.found = new Set(pose.found === "all" ? lv.differences.map((d) => d.id) : pose.found);
  state.score = pose.score; state.combo = pose.combo;
  state.secondsLeft = pose.secondsLeft; state.hintsLeft = pose.hintsLeft;
  state.ring = pose.ring; state.frozen = true;
  if (pose.hint) { state.hintId = pose.hint; state.hintUntil = Infinity; }
  if (name === "win") { state.playing = true; api.finish(true); }
  else api.say(`${lv.name}: ${state.found.size} found, ${lv.differences.length - state.found.size} still hiding between the twins.`);
  api.syncHud(); api.render();
}
