// Source of truth for the paper grain in src/styles/globals.css.
//
// The texture is a data URI, which makes it unreadable inside the stylesheet and
// its escaping easy to get wrong by hand — an unencoded `<`, `#` or `%` breaks
// the whole declaration silently. So the only values worth editing live here,
// and the declarations are rewritten in place.
//
// Run: node scripts/grain-texture.mjs
//
// How it works:
//
// The noise is opaque and greyscale, and it reaches the surface through
// `background-blend-mode` — deliberately not `mix-blend-mode`. The grain is a
// background layer on the same element that paints the page colour, so
// `mix-blend-mode` would blend that entire element (header, text, everything)
// against the backdrop and wreck the page. `background-blend-mode: multiply`
// instead blends the noise layer with the element's own `background-color`,
// which is the "dark speckles bite into the white" effect being aimed for. Dark
// mode uses `screen`, its counterpart that lifts a near-black surface.
//
// Because the blend is multiplicative the noise must be opaque: an alpha of
// 2-3% cannot drive a blend mode, it only fades the layer out. Strength is set
// by the band the raw noise is mapped onto instead. For light the band sits just
// below white so `multiply` darkens by at most `hi - lo`; for dark it sits just
// above black for `screen` to lift.
//
// `color-interpolation-filters='sRGB'` is required, not cosmetic. Filters run in
// linearRGB by default, where these numbers do not mean what they say and the
// result cannot be predicted — only measured.
//
// Raw turbulence RGB in sRGB filter space, octaves 3 (independent of bf):
//   mean 0.500, sigma 0.080, range 0.204 - 0.796
//
// baseFrequency sets how tight the grain is. Measured adjacent-pixel
// correlation, which is what "clumpy vs fine" actually means:
//   0.40 -> ac1  0.36, ~2px, visibly clumpy
//   0.50 -> ac1  0.30, ~2px
//   0.65 -> ac1  0.04
//   0.70 -> ac1  0.00, fully decorrelated
//   0.85 -> ac1 -0.09, starts to alias
//   1.00 -> degenerates (no variation at all)
import { readFileSync, writeFileSync } from "node:fs";

const BASE_FREQUENCY = 0.65;

const OCTAVES = 3;

/** Edge length of the repeating tile, in px. Also set as `background-size`. */
const TILE = 180;

const RAW_RGB = { lo: 0.204, hi: 0.796 };

/**
 * The band the noise is mapped into, per theme, and the blend mode that turns
 * that band into texture.
 *
 * `light` maps the noise into a band just under white so `multiply` darkens the
 * surface; `dark` maps it into a band just above black so `screen` lifts it.
 * The span is what sets strength, and the mean of the band is very nearly the
 * average tone shift: light averages 7% darkening, dark 6% brightening.
 *
 * Measured on the live page, composited over each layout background:
 *   light #F9FAFB -> surface reads #E8E8E8, tone moves -18.3/255, p2-p98 spread 22
 *   dark  #09090b -> surface reads #171717, tone moves +14.3/255, p2-p98 spread 18
 *
 * The tone move is the price of a grain this visible, and it is inherent to a
 * bell-shaped noise: the p2-p98 spread is only about half the mapped band, so a
 * band narrow enough to leave the surface tone untouched is also too narrow to
 * see. Light therefore lands around #E8E8E8 rather than #F9FAFB — the recycled
 * paper look this is going for. Raise `RAMP.light.lo` toward 1 to bring the
 * surface back toward white, at the cost of contrast: each +0.01 buys about
 * +1.3/255 of surface tone and costs about -1.4/255 of grain contrast.
 */
const RAMP = {
  light: { lo: 0.86, hi: 1, blend: "multiply" },
  dark: { lo: 0, hi: 0.12, blend: "screen" },
};

const svg = (theme) => {
  const { lo, hi } = RAMP[theme];
  const slope = (hi - lo) / (RAW_RGB.hi - RAW_RGB.lo);
  const intercept = lo - slope * RAW_RGB.lo;
  const num = (v) => v.toFixed(6).replace(/0+$/, "").replace(/\.$/, "");
  const band = ["R", "G", "B"]
    .map(
      (c) =>
        `<feFunc${c} type='linear' slope='${num(slope)}' intercept='${num(intercept)}'/>`
    )
    .join("");
  return [
    `<svg xmlns='http://www.w3.org/2000/svg' width='${TILE}' height='${TILE}'>`,
    // `stitchTiles` only produces a seamless tile when the filter region is
    // pinned to the tile; the default region overhangs the rect and would leave
    // seams once the background repeats.
    `<filter id='g' filterUnits='userSpaceOnUse' x='0' y='0' width='${TILE}' height='${TILE}' color-interpolation-filters='sRGB'>`,
    `<feTurbulence type='fractalNoise' baseFrequency='${BASE_FREQUENCY}' numOctaves='${OCTAVES}' stitchTiles='stitch'/>`,
    `<feColorMatrix type='saturate' values='0'/>`,
    // Alpha pinned opaque: a blend mode needs a full-strength layer to act on.
    `<feComponentTransfer>${band}<feFuncA type='linear' slope='0' intercept='1'/></feComponentTransfer>`,
    `</filter>`,
    `<rect width='${TILE}' height='${TILE}' filter='url(#g)'/>`,
    `</svg>`,
  ].join("");
};

const dataUri = (theme) =>
  `url("data:image/svg+xml,${encodeURIComponent(svg(theme))}")`;

const cssPath = new URL("../src/styles/globals.css", import.meta.url);
let css = readFileSync(cssPath, "utf8");

// The declarations appear in order: `:root` (light) then `.dark`.
const THEMES = ["light", "dark"];

const replaceInOrder = (prefix, render) => {
  let seen = 0;
  css = css
    .split("\n")
    .map((line) => {
      if (!line.trimStart().startsWith(prefix)) return line;
      const theme = THEMES[seen];
      if (!theme) throw new Error(`more ${prefix} declarations than expected`);
      seen += 1;
      return render(line, theme);
    })
    .join("\n");
  if (seen !== THEMES.length) {
    throw new Error(`expected ${THEMES.length} ${prefix} declarations, found ${seen}`);
  }
};

replaceInOrder("--grain-texture: url(", (line, theme) =>
  line.replace(
    /--grain-texture: url\("data:[^"]*"\);/,
    `--grain-texture: ${dataUri(theme)};`
  )
);

replaceInOrder("--grain-blend:", (line, theme) =>
  line.replace(/--grain-blend:.*;/, `--grain-blend: ${RAMP[theme].blend};`)
);

// `@utility grain` sets the repeat size, so it has to follow TILE as well.
const sizePattern = /(@utility grain \{[^}]*?background-size: )\d+px \d+px;/;
if (!sizePattern.test(css)) {
  throw new Error("could not find the `@utility grain` background-size to update");
}
css = css.replace(sizePattern, `$1${TILE}px ${TILE}px;`);

writeFileSync(cssPath, css);
console.log(
  `grain written: tile ${TILE}px, bf ${BASE_FREQUENCY}, octaves ${OCTAVES}, ` +
    `ramp ${JSON.stringify(RAMP)}`
);
