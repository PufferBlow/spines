/**
 * Identity: the colour, the fish and the banner pattern a person or a space gets before they choose
 * their own. Derived from the full handle, so every instance and every client computes the same
 * result and people are recognisable across the fediverse. Spaces use `space-id@instance`.
 *
 * The hash is the design language's (`identity.js`); do not change it, or people change colour.
 */

export const TONES = ["brass", "coral", "rose", "violet", "sky", "sage"] as const;
export const EXPRESSIONS = ["default", "happy", "wink", "sleepy", "surprised", "grumpy"] as const;
export const BANNER_PATTERNS = ["ripple", "burst", "halftone", "crowd"] as const;

/**
 * Banners made of the fish and bubble art. They are only ever chosen, never derived: `identity()` picks from the
 * four above, and adding to that list would change everyone's banner.
 */
export const BANNER_SCENES = ["plain", "bubbles", "school", "peek", "fish", "rings"] as const;

export type Tone = (typeof TONES)[number];
export type Expression = (typeof EXPRESSIONS)[number];
export type BannerPattern = (typeof BANNER_PATTERNS)[number];
export type BannerScene = (typeof BANNER_SCENES)[number];

export const TONE_HEX: Record<Tone, string> = {
  brass: "#e3ae4f",
  coral: "#ec8a6f",
  rose: "#e59ac0",
  violet: "#a99cf2",
  sky: "#7fc0e3",
  sage: "#9fcf8a",
};

/**
 * The colours a person may choose: the six above, and three neutrals the fish also comes in. Only the
 * six are ever derived from a handle, so this list can grow without changing anyone's colour. Darker
 * neutrals are left out: a name written in them could not be read on the dark surfaces.
 */
export const PROFILE_TONES = [...TONES, "paper", "silver", "ash"] as const;
export type ProfileTone = (typeof PROFILE_TONES)[number];
export const PROFILE_TONE_HEX: Record<ProfileTone, string> = { ...TONE_HEX, paper: "#f2f2f2", silver: "#c4c4c4", ash: "#8c8c8c" };

export interface Identity {
  expression: Expression;
  tone: Tone;
  pattern: BannerPattern;
  hex: string;
}

/** `handle` is `name@instance` (or any stable string); it is trimmed and lower-cased first. */
export function identity(handle: string): Identity {
  let h = 7;
  for (const c of handle.trim().toLowerCase()) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  // `>>>`, not the reference's `>>`: the hash is unsigned, and a signed shift of a value over 2^31
  // goes negative and picks no tone at all. The two agree wherever the reference works.
  const tone = TONES[(h >>> 4) % 6]!;
  return { expression: EXPRESSIONS[h % 6]!, tone, pattern: BANNER_PATTERNS[(h >>> 8) % 4]!, hex: TONE_HEX[tone] };
}

// The fish and the patterns are files in `assets/`. Vite bundles them from here, so they resolve the same
// in the browser and in the desktop build; every file is a small SVG.
const avatarFiles = import.meta.glob("../assets/avatars/*.svg", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const patternFiles = import.meta.glob("../assets/patterns/*.svg", { eager: true, query: "?url", import: "default" }) as Record<string, string>;

const byName = (files: Record<string, string>): Map<string, string> =>
  new Map(Object.entries(files).map(([path, url]) => [path.slice(path.lastIndexOf("/") + 1).replace(/\.svg$/, ""), url]));
const AVATARS = byName(avatarFiles);
const PATTERNS = byName(patternFiles);

/** The fish for an expression and a colour; any of the twelve tones the art comes in. */
export function fishUrl(expression: Expression, tone: string): string {
  return AVATARS.get(`pb-avatar-${expression}-${tone}`) ?? AVATARS.get("pb-avatar-default-ash") ?? "";
}

export function patternUrl(name: "bubbles" | "crop" | "fish" | "fishfull" | "ring" | "school" | "tile"): string {
  return PATTERNS.get(`${name}-ink`) ?? "";
}

/** The default avatar for a handle, when its owner has not chosen one and the server did not assign one. */
export function defaultAvatarUrl(handle: string): string {
  const { expression, tone } = identity(handle);
  return fishUrl(expression, tone);
}

const INK = "rgba(10,10,10,.12)";

/** Two colours running into each other, the same way on every banner. */
const blend = (from: string, to: string) => `linear-gradient(120deg, ${from} 0%, ${to} 100%)`;

/**
 * A banner background: the colour with a pattern or a scene over it, centred (`at`) where the avatar overlaps it.
 * With `hex2` the colour under the pattern runs into the second one. A name this version does not know, from a
 * newer server, is drawn as the plain colour.
 */
export function bannerCss(hex: string, pattern: BannerPattern | BannerScene, at = "14% 130%", hex2?: string): string {
  const base = hex2 ? blend(hex, hex2) : hex;
  // The solid black art is softened by a wash of the banner's own colour over it, so a name on top stays readable.
  const wash = (percent: number) => blend(`color-mix(in srgb, ${hex} ${percent}%, transparent)`, `color-mix(in srgb, ${hex2 ?? hex} ${percent}%, transparent)`);
  switch (pattern) {
    case "ripple":
      return `repeating-radial-gradient(circle at ${at}, transparent 0 11px, ${INK} 11px 14px), ${base}`;
    case "burst":
      return `radial-gradient(circle at ${at}, ${hex} 0 18%, transparent 46%), repeating-conic-gradient(from 0deg at ${at}, ${INK} 0 4deg, transparent 4deg 13deg), ${base}`;
    case "halftone":
      return `radial-gradient(circle at ${at}, ${hex} 0 20%, transparent 60%), radial-gradient(circle, rgba(10,10,10,.2) 36%, transparent 40%) 0 0/9px 9px, ${base}`;
    case "crowd":
      return `url(${patternUrl("tile")}) 0 0/36px 36px repeat, ${base}`;
    case "bubbles":
      return `url(${patternUrl("bubbles")}) center/cover no-repeat, ${base}`;
    case "school":
      return `${wash(78)}, url(${patternUrl("school")}) 0 0/84px 84px repeat, ${base}`;
    case "peek":
      return `url(${patternUrl("crop")}) right bottom/auto 150% no-repeat, ${base}`;
    case "fish":
      return `url(${patternUrl("fishfull")}) 92% 40%/auto 190% no-repeat, ${base}`;
    case "rings":
      return `${wash(80)}, url(${patternUrl("ring")}) 0 0/72px 72px repeat, ${base}`;
    default:
      return base;
  }
}

/** The banner for a choice, `duo` included: that one is the two colours with nothing over them. */
export function bannerChoiceCss(pattern: BannerPattern | BannerScene | "duo", hex: string, hex2: string, at?: string): string {
  return pattern === "duo" ? blend(hex, hex2) : bannerCss(hex, pattern, at);
}

/** The banner a handle gets by default. */
export function defaultBannerCss(handle: string, at?: string): string {
  const { hex, pattern } = identity(handle);
  return bannerCss(hex, pattern, at);
}
