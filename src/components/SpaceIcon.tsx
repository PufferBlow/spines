import type { CSSProperties } from "react";
import { fishUrl, identity, patternUrl, TONE_HEX, type Expression, type Tone } from "../identity";
import { spaceIconStyle, spaceInitials, type SpaceIconStyle } from "../spaceIcon";

const LAYOUT: Record<SpaceIconStyle, { place: string; /** Shares of the icon's size (top, right, bottom, left): a CSS percentage would follow the parent's width instead. */ pad: readonly number[]; fs: number; deco: string | null; letters: 1 | 2 | 0 }> = {
  initials: { place: "center", pad: [0, 0, 0, 0], fs: 38, deco: null, letters: 2 },
  crop: { place: "start start", pad: [0.12, 0, 0, 0.16], fs: 40, deco: "crop", letters: 1 },
  bubble: { place: "center", pad: [0.06, 0.06, 0, 0], fs: 32, deco: "ring", letters: 1 },
  school: { place: "center", pad: [0, 0, 0, 0], fs: 30, deco: "school", letters: 0 },
};

export interface SpaceIconProps {
  /** Stable id (host, space id): picks the colour and the style. */
  id: string;
  name: string;
  /** A picture, if the space has one; it replaces the default icon. */
  src?: string | null;
  /** What its owner chose for the default icon; whatever is left out comes from the id. */
  look?: { iconStyle?: SpaceIconStyle | null; tone?: Tone | null; /** A face, drawn in place of the style. */ face?: Expression | null };
  size?: number;
  /** Corner radius; spaces are rounded squares (30% of the size) unless it is told otherwise. */
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
}

/** A space: a rounded square in its identity colour, with one of four default styles, or its own picture. */
export function SpaceIcon({ id, name, src, look: chosen, size = 48, radius, className, style }: SpaceIconProps) {
  const box: CSSProperties = { width: size, height: size, borderRadius: radius ?? "30%", ...style };
  if (src) {
    return <img src={src} alt="" draggable={false} className={`shrink-0 object-cover ${className ?? ""}`} style={box} />;
  }
  const tone = chosen?.tone ?? identity(id).tone;
  if (chosen?.face) {
    // The fish sits on a disc of its own colour, so on a square of that colour only the face shows.
    return (
      <span aria-hidden="true" className={`relative block shrink-0 overflow-hidden ${className ?? ""}`} style={{ ...box, background: TONE_HEX[tone] }}>
        <img src={fishUrl(chosen.face, tone)} alt="" draggable={false} className="absolute max-w-none" style={{ inset: "-12%", width: "124%", height: "124%" }} />
      </span>
    );
  }
  // A style from a newer server is drawn as the one the id gives.
  const look = LAYOUT[chosen?.iconStyle ?? spaceIconStyle(id)] ?? LAYOUT[spaceIconStyle(id)];
  const text = spaceInitials(name);
  const label = look.letters === 2 ? text : look.letters === 1 ? text.slice(0, 1) : "";
  const deco = look.deco ? `url(${patternUrl(look.deco as "crop" | "ring" | "school")}) center/100% ${look.deco === "crop" ? "100%" : "auto"} no-repeat` : "none";
  return (
    <span
      aria-hidden="true"
      className={`relative grid shrink-0 overflow-hidden font-display leading-none text-on-primary ${className ?? ""}`}
      style={{
        ...box,
        background: TONE_HEX[tone],
        containerType: "size",
        placeItems: look.place,
        padding: look.pad.map((share) => `${share * size}px`).join(" "),
        boxSizing: "border-box",
      }}
    >
      <span className="pointer-events-none absolute inset-0" style={{ background: deco }} />
      <span className="relative" style={{ fontSize: `${look.fs}cqw` }}>
        {label}
      </span>
    </span>
  );
}
