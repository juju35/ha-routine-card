// ---------------------------------------------------------------------------
// The picture of the header: the steps of the routine
// ---------------------------------------------------------------------------
import { rcEsc } from "./helpers.js";
import { markAt } from "./scene-banner.js";
import { decorSvg } from "./scene-furniture.js";
import { dotSvg, glowSvg, mixHex, pathSvg, rectSvg } from "./scene-kit.js";

const RT_GREEN = "#2e9e44";
const RT_LATE = "#e53935";
const RT_NOW = { morning: "#7c4dff", evening: "#5b6fe0" };

// The steps of the picture: `most` of them, around the one in progress, with their place. `edge`: the x where the last ends.
// Three at most after the one in progress (one on the mini card), so that it stays clear of the header's text.
export const headSteps = (steps, edge, most = 6) => {
  const at = steps.findIndex((s) => s.current);
  const end = at < 0 ? steps.length : Math.min(steps.length, at + 1 + Math.floor(most / 2));
  const shown = steps.slice(Math.max(0, end - most), end);
  const gap = shown.length > 5 ? 35 : 40;
  return shown.map((s, i) => ({ x: edge - 19 - (shown.length - 1 - i) * gap, r: s.current ? 18 : 15, look: s.done ? "done" : s.current ? "now" : s.unavailable ? "off" : "next", icon: s.icon, n: s.index + 1 }));
};

// Four-branched stars, twinkling when `loop` (s) is set.
const starsSvg = (list, color, loop) =>
  list
    .map(([x, y, z], i) => {
      const twinkle = loop ? `<animate attributeName="opacity" values="1;.2;1" dur="${loop}s" begin="${((-i * loop) / list.length).toFixed(2)}s" repeatCount="indefinite"/>` : "";
      return `<path transform="translate(${x} ${y}) scale(${z})" d="M0 -5q.8 4.2 5 5q-4.2 .8 -5 5q-.8 -4.2 -5 -5q4.2 -.8 5 -5" fill="${color}">${twinkle}</path>`;
    })
    .join("");

// The header: the steps of the routine in a row, those done ticked, the one in progress larger in its ring, over a quiet
// bedroom. The icons are laid over it.
export const routineScene = (k, { steps, period, done, late, loop }) => {
  const now = late ? RT_LATE : RT_NOW[period] || RT_NOW.morning;
  const room = decorSvg(k, "bedroom", 0, k(0.72, 0.74), null) + rectSvg(200, 66, 226, 4, k.t2, 2) + rectSvg(200, 66, 226, 1.2, k.hi) +
    [214, 412].map((x) => rectSvg(x, 70, 3, 6, k.t2, 1)).join("");
  const disc = ({ x, r, look }) => {
    const shadow = dotSvg(x, 37.6, r, "#000", 'opacity=".16"');
    if (look === "done") return shadow + dotSvg(x, 36, r, RT_GREEN) + dotSvg(x + 11, 24.5, 6.2, "#ffffff") + pathSvg(`M${x + 8.2} 24.7l2 2l3.6 -4`, "none", "#1b7a30", 1.7);
    if (look === "now") {
      const pulse = loop ? `<animate attributeName="opacity" values="1;.45;1" dur="${loop}s" repeatCount="indefinite"/>` : "";
      const ring = `<circle class="sring" cx="${x}" cy="36" r="${r + 4.5}" fill="none" stroke="${now}" stroke-width="4" pathLength="100" stroke-dasharray="var(--step, 0) 100" transform="rotate(-90 ${x} 36)"/>`;
      return `<g>${glowSvg(x, 36, 46, now, 0.55)}${pulse}</g>${dotSvg(x, 36, r + 4.5, "none", `stroke="${mixHex(now, k("#ffffff", "#20263c"), 0.68)}" stroke-width="4"`)}${ring}${shadow}${dotSvg(x, 36, r, now)}`;
    }
    return shadow + dotSvg(x, 36, r, k("#ffffff", "#39415a"), `stroke="${k("#b9c5d1", "#66718c")}" stroke-width="1.6"${look === "off" ? ' stroke-dasharray="4 4"' : ""}`);
  };
  const stars = done ? starsSvg([[222, 16, 0.9], [276, 10, 0.7], [340, 60, 0.9], [402, 60, 0.8], [250, 58, 0.7]], k("#e0a100", "#ffd257"), loop) : "";
  return room + (done ? glowSvg(318, 38, 150, RT_GREEN, 0.25, 70) : "") + steps.map((s) => `<g data-from="${s.x - s.r - 6}">${disc(s)}</g>`).join("") + stars;
};

// The icon of each step (its number without one).
export const routineMarks = (steps) =>
  steps
    .map(({ x, r, look, icon, n }) => (icon ? `<ha-icon class="${look}" data-from="${x - r - 6}" icon="${rcEsc(icon)}" style="${markAt(x, 36)};--mdc-icon-size:${Math.round(r * 1.24)}px"></ha-icon>` : `<span class="${look}" data-from="${x - r - 6}" style="${markAt(x, 36)}">${n}</span>`))
    .join("");
