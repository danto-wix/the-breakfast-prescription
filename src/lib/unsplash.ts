/**
 * Responsive Unsplash helpers. Takes any Unsplash photo URL, strips its
 * existing width/quality, and returns a `srcset` ladder + a sensible default.
 *
 * Usage:
 *   const { src, srcset, sizes } = responsiveUnsplash(dish.image, "card");
 */

const PRESETS = {
  // Small dish/dietitian cards (~280–320px wide on mobile/desktop)
  card: { widths: [280, 360, 480, 640], quality: 60, defaultW: 480, sizes: "(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 24vw" },
  // Larger secondary images (~480-640px wide)
  feature: { widths: [480, 640, 900, 1200], quality: 65, defaultW: 720, sizes: "(max-width: 768px) 100vw, 50vw" },
  // Portrait images sized larger (team page)
  portrait: { widths: [360, 480, 640, 800], quality: 65, defaultW: 640, sizes: "(max-width: 768px) 90vw, 40vw" },
  // Small auxiliary tiles (book page sidebar)
  thumb: { widths: [320, 480], quality: 60, defaultW: 480, sizes: "(max-width: 1024px) 100vw, 320px" },
} as const;

export type UnsplashPreset = keyof typeof PRESETS;

function cleanUrl(input: string): { base: string; sep: "?" | "&" } {
  // Strip every query param we're about to re-set, so we don't get duplicates.
  const url = input
    .replace(/[?&](w|h|q|dpr|auto|fit|fm)=[^&]*/g, "")
    .replace(/\?&/, "?")
    .replace(/\?$/, "");
  return { base: url, sep: url.includes("?") ? "&" : "?" };
}

export function responsiveUnsplash(image: string, preset: UnsplashPreset = "card") {
  if (!image || !image.includes("images.unsplash.com")) {
    // Not an Unsplash URL — pass through, no srcset
    return { src: image, srcset: undefined, sizes: undefined };
  }
  const { widths, quality, defaultW, sizes } = PRESETS[preset];
  const { base, sep } = cleanUrl(image);
  const buildUrl = (w: number) => `${base}${sep}auto=format&fit=crop&w=${w}&q=${quality}`;
  const srcset = widths.map((w) => `${buildUrl(w)} ${w}w`).join(", ");
  return { src: buildUrl(defaultW), srcset, sizes };
}
