import type { CSSProperties } from "react";
import { bannerChoiceCss, bannerCss, EXPRESSIONS, identity, PROFILE_TONE_HEX, PROFILE_TONES, TONES, type BannerPattern, type BannerScene, type Expression, type ProfileTone, type Tone } from "./identity";

/**
 * How a person has chosen to look (the profile settings the instance stores) and what that turns
 * into on screen. Everything is a choice from a short list, and the colour is only ever mixed into
 * a dark card at a fixed, low strength, so white text stays readable whatever someone picks: they
 * choose the colour, never the text colour.
 */

export type Frame = "none" | "ring" | "duo" | "glow" | "spines" | "fins" | "scales" | "bubbles";
export type CardTheme = "mono" | "ink" | "tinted" | "fade" | "duo";
export type CardEffectName = "none" | "bubbles" | "school" | "ripple";
export type NameFont = "marcellus" | "barlow" | "condensed" | "mono";
export type NameEffect = "plain" | "colour" | "gradient" | "glow";
export type Nameplate = "none" | "tint" | "pattern";
export type BannerFocus = "top" | "center" | "bottom";
export type Motion = "puff" | "still";
export type BannerChoice = BannerPattern | BannerScene | "duo";
export type SectionName = "play" | "mains" | "accounts" | "badges";

/** A link on the card. The address is always http or https; anything else is dropped. */
export interface ProfileLink {
  label: string;
  url: string;
}

export interface ProfileSettings {
  /** Null: the face derived from the handle. */
  expression: Expression | null;
  frame: Frame;
  /** Null: the colour derived from the handle. */
  tone: ProfileTone | null;
  /** The second colour of a `duo` card or banner. Null: the next colour along. */
  tone2: ProfileTone | null;
  card_theme: CardTheme;
  /** Null: the pattern derived from the handle. */
  banner_pattern: BannerChoice | null;
  /** Which part of an uploaded banner stays in view when it is cropped. */
  banner_focus: BannerFocus;
  /** What moves over the card. */
  card_effect: CardEffectName;
  name_font: NameFont;
  name_effect: NameEffect;
  /** What sits behind the person's row in the member list. */
  nameplate: Nameplate;
  links: ProfileLink[];
  motion: Motion;
  sections: Record<SectionName, boolean>;
}

export const DEFAULT_SETTINGS: ProfileSettings = {
  expression: null,
  frame: "none",
  tone: null,
  tone2: null,
  card_theme: "mono",
  banner_pattern: null,
  banner_focus: "center",
  card_effect: "none",
  name_font: "barlow",
  name_effect: "plain",
  nameplate: "none",
  links: [],
  motion: "puff",
  sections: { play: true, mains: true, accounts: false, badges: true },
};

export const FRAMES: ReadonlyArray<{ id: Frame; label: string }> = [
  { id: "none", label: "None" },
  { id: "ring", label: "Ring" },
  { id: "duo", label: "Two-colour ring" },
  { id: "glow", label: "Glow" },
  { id: "spines", label: "Spines" },
  { id: "fins", label: "Fins" },
  { id: "scales", label: "Scales" },
  { id: "bubbles", label: "Bubbles" },
];
export const CARD_THEMES: ReadonlyArray<{ id: CardTheme; label: string }> = [
  { id: "mono", label: "Mono" },
  { id: "ink", label: "Ink" },
  { id: "tinted", label: "Tinted" },
  { id: "fade", label: "Fade" },
  { id: "duo", label: "Two-tone" },
];
export const CARD_EFFECTS: ReadonlyArray<{ id: CardEffectName; label: string }> = [
  { id: "none", label: "None" },
  { id: "bubbles", label: "Rising bubbles" },
  { id: "school", label: "Passing school" },
  { id: "ripple", label: "Ripples" },
];
export const NAME_EFFECTS: ReadonlyArray<{ id: NameEffect; label: string }> = [
  { id: "plain", label: "Plain" },
  { id: "colour", label: "Your colour" },
  { id: "gradient", label: "Gradient" },
  { id: "glow", label: "Glow" },
];
export const NAMEPLATES: ReadonlyArray<{ id: Nameplate; label: string }> = [
  { id: "none", label: "None" },
  { id: "tint", label: "Tint" },
  { id: "pattern", label: "Banner pattern" },
];
export const BANNER_FOCUSES: ReadonlyArray<{ id: BannerFocus; label: string }> = [
  { id: "top", label: "Top" },
  { id: "center", label: "Middle" },
  { id: "bottom", label: "Bottom" },
];
export const BANNER_CHOICES: ReadonlyArray<{ id: BannerChoice; label: string }> = [
  { id: "ripple", label: "Ripples" },
  { id: "burst", label: "Spike burst" },
  { id: "halftone", label: "Halftone" },
  { id: "crowd", label: "Fish crowd" },
  { id: "bubbles", label: "Bubbles" },
  { id: "school", label: "School" },
  { id: "peek", label: "Peeking fish" },
  { id: "fish", label: "Big fish" },
  { id: "rings", label: "Rings" },
  { id: "plain", label: "Plain" },
  { id: "duo", label: "Gradient" },
];
export const NAME_FONTS: ReadonlyArray<{ id: NameFont; label: string }> = [
  { id: "marcellus", label: "Marcellus" },
  { id: "barlow", label: "Barlow" },
  { id: "condensed", label: "Condensed" },
  { id: "mono", label: "Typewriter" },
];
export const MOTIONS: ReadonlyArray<{ id: Motion; label: string }> = [
  { id: "puff", label: "Puff on hover" },
  { id: "still", label: "Still" },
];

/** The lengths the instance enforces. */
export const LIMITS = { pronouns: 40, custom_status: 60, about: 190, links: 4, link_label: 30, link_url: 200 } as const;

const pick = <T extends string>(allowed: readonly T[], value: unknown, fallback: T): T =>
  typeof value === "string" && (allowed as readonly string[]).includes(value) ? (value as T) : fallback;
const pickOrNull = <T extends string>(allowed: readonly T[], value: unknown): T | null =>
  typeof value === "string" && (allowed as readonly string[]).includes(value) ? (value as T) : null;

/** The address as it may be linked to, or null when it is not a plain http(s) one. */
export function safeLinkUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value.trim());
    // Writing an address out in full can make it longer, and the instance measures the result.
    const usable = (url.protocol === "https:" || url.protocol === "http:") && url.hostname && !url.username && !url.password && url.href.length <= LIMITS.link_url;
    return usable ? url.href : null;
  } catch {
    return null;
  }
}

function linksOf(raw: unknown): ProfileLink[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .flatMap((link: Partial<ProfileLink> | null) => {
      const url = safeLinkUrl(link?.url);
      return url ? [{ label: typeof link?.label === "string" ? link.label.trim().slice(0, LIMITS.link_label) : "", url }] : [];
    })
    .slice(0, LIMITS.links);
}

/** What a profile has to give for its look to be worked out: the handle, and the settings the person chose. */
export interface ProfileLike {
  username: string;
  origin_server: string;
  profile_settings?: (Partial<Omit<ProfileSettings, "sections">> & { sections?: Partial<Record<SectionName, boolean>> }) | null;
}

/** The settings a profile carries, with defaults for anything missing and nothing unexpected let through. */
export function settingsOf(profile: Pick<ProfileLike, "profile_settings"> | null | undefined): ProfileSettings {
  const raw = profile?.profile_settings;
  if (!raw || typeof raw !== "object") return { ...DEFAULT_SETTINGS, links: [], sections: { ...DEFAULT_SETTINGS.sections } };
  const sections = { ...DEFAULT_SETTINGS.sections };
  for (const name of Object.keys(sections) as SectionName[]) if (typeof raw.sections?.[name] === "boolean") sections[name] = raw.sections[name];
  return {
    expression: pickOrNull(EXPRESSIONS, raw.expression),
    frame: pick(FRAMES.map((f) => f.id), raw.frame, "none"),
    tone: pickOrNull(PROFILE_TONES, raw.tone),
    tone2: pickOrNull(PROFILE_TONES, raw.tone2),
    card_theme: pick(CARD_THEMES.map((t) => t.id), raw.card_theme, "mono"),
    banner_pattern: pickOrNull(BANNER_CHOICES.map((b) => b.id), raw.banner_pattern),
    banner_focus: pick(BANNER_FOCUSES.map((f) => f.id), raw.banner_focus, "center"),
    card_effect: pick(CARD_EFFECTS.map((e) => e.id), raw.card_effect, "none"),
    name_effect: pick(NAME_EFFECTS.map((e) => e.id), raw.name_effect, "plain"),
    nameplate: pick(NAMEPLATES.map((n) => n.id), raw.nameplate, "none"),
    links: linksOf(raw.links),
    name_font: pick(NAME_FONTS.map((f) => f.id), raw.name_font, "barlow"),
    motion: pick(MOTIONS.map((m) => m.id), raw.motion, "puff"),
    sections,
  };
}

/** The whole settings object as a minimal patch against another (for saving only what changed). */
export function settingsPatch(from: ProfileSettings, to: ProfileSettings): Partial<Omit<ProfileSettings, "sections">> & { sections?: Partial<Record<SectionName, boolean>> } {
  const patch: Record<string, unknown> = {};
  for (const key of ["expression", "frame", "tone", "tone2", "card_theme", "banner_pattern", "banner_focus", "card_effect", "name_font", "name_effect", "nameplate", "motion"] as const) {
    if (from[key] !== to[key]) patch[key] = to[key];
  }
  if (JSON.stringify(from.links) !== JSON.stringify(to.links)) patch.links = to.links;
  const sections: Partial<Record<SectionName, boolean>> = {};
  for (const name of Object.keys(to.sections) as SectionName[]) if (from.sections[name] !== to.sections[name]) sections[name] = to.sections[name];
  if (Object.keys(sections).length > 0) patch.sections = sections;
  return patch;
}

export interface NameStyle {
  /** For the card (large) and for lists and chat (small). */
  font: string;
  fontSmall: string;
  letterSpacing: string;
  textTransform: "none" | "uppercase";
}

const NAME_STYLES: Record<NameFont, NameStyle> = {
  marcellus: { font: "400 28px/1.1 var(--pb-font-display)", fontSmall: "400 16px/1.2 var(--pb-font-display)", letterSpacing: "0", textTransform: "none" },
  barlow: { font: "700 25px/1.1 var(--pb-font-body)", fontSmall: "600 16px/1.2 var(--pb-font-body)", letterSpacing: "0", textTransform: "none" },
  condensed: { font: "700 27px/1 var(--pb-font-label)", fontSmall: "700 16px/1.2 var(--pb-font-label)", letterSpacing: "0.06em", textTransform: "uppercase" },
  mono: { font: "700 22px/1.2 var(--pb-font-mono)", fontSmall: "600 14px/1.3 var(--pb-font-mono)", letterSpacing: "-0.02em", textTransform: "none" },
};

export interface Look {
  settings: ProfileSettings;
  handle: string;
  expression: Expression;
  tone: ProfileTone;
  tone2: ProfileTone;
  hex: string;
  hex2: string;
  /** The pattern in force: the one chosen, or the one the handle gives. */
  bannerPattern: BannerChoice;
  banner: string;
  /** Top of the card: the colour mixed into the dark card, never more than 24%. */
  cardTop: string;
  cardBackground: string;
  nameStyle: NameStyle;
  /** How the name is painted: nothing for plain, else a colour, a gradient clipped to the letters, or a glow. */
  namePaint: CSSProperties;
  /** The background of the person's row in the member list, or null. Drawn under the text and faded towards it. */
  nameplate: string | null;
  /** The cut-out ring around the large avatar, and the thin one used in lists and chat. */
  ring: string;
  ringSmall: string;
  /** The colour of the card's button. */
  buttonColour: string;
  puffsOnHover: boolean;
}

/** The second colour when none was chosen: three along among the six, or the next neutral. */
function defaultSecond(tone: ProfileTone): ProfileTone {
  const at = TONES.indexOf(tone as Tone);
  if (at !== -1) return TONES[(at + 3) % TONES.length]!;
  return tone === "ash" ? "paper" : "ash";
}

function paintOf(effect: NameEffect, hex: string, hex2: string): CSSProperties {
  switch (effect) {
    case "plain":
      return {};
    case "colour":
      return { color: hex };
    case "gradient":
      return { backgroundImage: `linear-gradient(90deg, ${hex}, ${hex2})`, backgroundClip: "text", WebkitBackgroundClip: "text", color: "transparent", textDecorationColor: hex };
    case "glow":
      return { color: `color-mix(in srgb, ${hex} 45%, #ffffff)`, textShadow: `0 0 12px ${hex}` };
  }
}

const mix = (colour: string, percent: number) => `color-mix(in srgb, ${colour} ${percent}%, #161616)`;

/** What someone's settings turn into, falling back to what their handle gives them. */
export function lookOf(
  profile: Pick<ProfileLike, "username" | "origin_server" | "profile_settings">,
  draft?: ProfileSettings,
): Look {
  const settings = draft ?? settingsOf(profile);
  const handle = `${profile.username}@${profile.origin_server}`;
  const derived = identity(handle);
  const tone = settings.tone ?? derived.tone;
  const tone2 = settings.tone2 ?? defaultSecond(tone);
  const hex = PROFILE_TONE_HEX[tone];
  const hex2 = PROFILE_TONE_HEX[tone2];

  const cardTop = { mono: "#1f1f1f", ink: "#0d0d0d", tinted: mix(hex, 18), fade: mix(hex, 24), duo: mix(hex, 24) }[settings.card_theme];
  const cardBackground =
    settings.card_theme === "duo"
      ? `linear-gradient(180deg, ${cardTop} 0%, ${mix(hex2, 22)} 100%)`
      : settings.card_theme === "fade"
        ? `linear-gradient(180deg, ${cardTop} 0%, #1a1a1a 85%)`
        : cardTop;
  const pattern = settings.banner_pattern ?? derived.pattern;
  // A second colour someone picked shows under any pattern; one that was only derived shows where two colours are asked for.
  const banner = pattern !== "duo" && pattern !== "plain" && settings.tone2 ? bannerCss(hex, pattern, "16% 130%", hex2) : bannerChoiceCss(pattern, hex, hex2, "16% 130%");

  const gap = `0 0 0 6px ${cardTop}`;
  const ring = settings.frame === "ring" ? `0 0 0 4px ${cardTop}, 0 0 0 8px ${hex}` : settings.frame === "bubbles" ? `0 0 0 4px ${cardTop}, 0 0 0 6px ${hex}` : settings.frame === "glow" ? `0 0 0 3px ${hex}, 0 0 22px 4px ${hex}` : gap;
  // In lists the gap takes the colour of whatever the avatar sits on (Avatar sets --pb-ring-gap).
  const thin = `0 0 0 2px var(--pb-ring-gap, #161616), 0 0 0 3.5px ${hex}`;
  const ringSmall = settings.frame === "none" ? "none" : settings.frame === "duo" ? `${thin}, 0 0 0 5px ${hex2}` : settings.frame === "glow" ? `0 0 0 1.5px ${hex}, 0 0 8px 1px ${hex}` : thin;

  return {
    settings,
    handle,
    expression: settings.expression ?? derived.expression,
    tone,
    tone2,
    hex,
    hex2,
    bannerPattern: pattern,
    banner,
    cardTop,
    cardBackground,
    nameStyle: NAME_STYLES[settings.name_font],
    namePaint: paintOf(settings.name_effect, hex, hex2),
    nameplate: settings.nameplate === "none" ? null : settings.nameplate === "tint" ? `linear-gradient(90deg, ${hex}, ${hex2})` : banner,
    ring,
    ringSmall,
    buttonColour: settings.card_theme === "mono" || settings.card_theme === "ink" ? "#f2f2f2" : hex,
    puffsOnHover: settings.motion === "puff",
  };
}

/** A random look, for "Surprise me". What it says (links, sections) is left as it is. */
export function randomSettings(current: ProfileSettings, random: () => number = Math.random): ProfileSettings {
  const choose = <T,>(list: readonly T[]): T => list[Math.floor(random() * list.length)]!;
  return {
    ...current,
    expression: choose(EXPRESSIONS),
    frame: choose(FRAMES).id,
    tone: choose(PROFILE_TONES),
    tone2: choose(PROFILE_TONES),
    card_theme: choose(CARD_THEMES).id,
    banner_pattern: choose(BANNER_CHOICES).id,
    card_effect: choose(CARD_EFFECTS).id,
    name_font: choose(NAME_FONTS).id,
    name_effect: choose(NAME_EFFECTS).id,
    nameplate: choose(NAMEPLATES).id,
  };
}

export interface LookPreset {
  id: string;
  label: string;
  settings: Partial<Omit<ProfileSettings, "links" | "sections">>;
}

/** Whole looks to start from. Each sets every choice that shows, so going from one to another leaves nothing behind. */
export const LOOK_PRESETS: readonly LookPreset[] = [
  preset("lagoon", "Lagoon", { expression: "happy", tone: "sky", tone2: "sage", card_theme: "duo", banner_pattern: "ripple", frame: "bubbles", card_effect: "bubbles", name_effect: "gradient", nameplate: "tint" }),
  preset("spiked", "Spiked", { expression: "grumpy", tone: "coral", tone2: "brass", card_theme: "tinted", banner_pattern: "burst", frame: "spines", name_font: "condensed", name_effect: "colour", nameplate: "pattern" }),
  preset("reef", "Reef", { expression: "wink", tone: "rose", tone2: "coral", card_theme: "duo", banner_pattern: "crowd", frame: "scales", card_effect: "school", name_effect: "gradient", nameplate: "pattern" }),
  preset("deep", "Deep water", { expression: "sleepy", tone: "violet", tone2: "sky", card_theme: "fade", banner_pattern: "duo", frame: "glow", card_effect: "ripple", name_font: "marcellus", name_effect: "glow", nameplate: "tint" }),
  preset("kelp", "Kelp", { expression: "surprised", tone: "sage", tone2: "brass", card_theme: "tinted", banner_pattern: "halftone", frame: "fins", card_effect: "bubbles", name_effect: "colour", nameplate: "tint" }),
  preset("print", "Newsprint", { expression: "default", tone: "paper", tone2: "ash", card_theme: "ink", banner_pattern: "halftone", frame: "duo", name_font: "mono" }),
];

function preset(id: string, label: string, chosen: LookPreset["settings"]): LookPreset {
  const { links: _links, sections: _sections, motion: _motion, banner_focus: _focus, ...base } = DEFAULT_SETTINGS;
  return { id, label, settings: { ...base, ...chosen } };
}
