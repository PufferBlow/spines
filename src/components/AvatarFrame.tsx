import { useId } from "react";
import type { Frame } from "../look";

/*
 * The parts of the puffer that can grow around an avatar. The shapes are the fish's own (`assets/patterns`), placed
 * around a circle of radius 50; the avatar covers everything inside it.
 */
const SPINE = "M-5.5 0Q-2 -8 0 -13Q2 -8 5.5 0Z";
const TOP_SPIKE = "M-16 6Q-11 -13 0 -27Q11 -13 16 6Z";
const SIDE_FIN = "M-17 6Q-18 -9 -6 -20Q4 -14 17 6Z";
const FOOT = "M-12 5Q-10 -8 1 -17Q10 -8 12 5Z";

const BUBBLES = [
  { cx: 50, cy: -45, r: 9 },
  { cx: 66, cy: -28, r: 4.5, second: true },
  { cx: 49, cy: -66, r: 5.5, second: true },
  { cx: -55, cy: 38, r: 6 },
  { cx: -66, cy: 25, r: 3.2, second: true },
];

const around = (count: number) => Array.from({ length: count }, (_, i) => (i * 360) / count);
const at = (angle: number, radius: number) => `rotate(${angle.toFixed(1)}) translate(0 ${-radius})`;

export interface AvatarFrameProps {
  frame: Frame;
  /** The frame's colour, and the second one for frames that use two. */
  colour: string;
  colour2: string;
  /** The surface behind: a thin edge of it cuts the frame out of a banner in the same colour. */
  outline?: string;
}

/**
 * What a person chose to have around their avatar. Put it inside a positioned box of the avatar's size, before the
 * avatar. `ring` and `glow` are box shadows on the avatar itself (`Look.ring`), so they draw nothing here.
 */
export function AvatarFrame({ frame, colour, colour2, outline = "transparent" }: AvatarFrameProps) {
  const gradient = useId();
  if (frame === "none" || frame === "ring" || frame === "glow") return null;
  return (
    <svg data-frame={frame} aria-hidden="true" viewBox="-50 -50 100 100" className="pb-frame pointer-events-none absolute inset-0 size-full overflow-visible" fill={colour} stroke={outline} strokeWidth="6" paintOrder="stroke" strokeLinejoin="round">
      {frame === "duo" && (
        <>
          <defs>
            <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
              <stop offset="15%" stopColor={colour} />
              <stop offset="85%" stopColor={colour2} />
            </linearGradient>
          </defs>
          <circle r="62" fill={`url(#${gradient})`} />
        </>
      )}
      {frame === "spines" && around(16).map((angle) => <path key={angle} d={SPINE} transform={`${at(angle, 54)} scale(1.3)`} />)}
      {frame === "fins" && (
        <>
          <path d={TOP_SPIKE} transform={at(0, 53)} />
          <path d={TOP_SPIKE} transform={at(-42, 53)} />
          <path d={TOP_SPIKE} transform={at(42, 53)} />
          <path d={SIDE_FIN} transform={at(-100, 53)} fill={colour2} />
          <path d={SIDE_FIN} transform={`${at(100, 53)} scale(-1 1)`} fill={colour2} />
          <path d={FOOT} transform={at(-152, 53)} />
          <path d={FOOT} transform={`${at(152, 53)} scale(-1 1)`} />
        </>
      )}
      {frame === "scales" && around(18).map((angle, i) => <circle key={angle} r="10" transform={at(angle, 53)} fill={i % 2 ? colour2 : colour} />)}
      {frame === "bubbles" &&
        // Twice: the edge that cuts them out, then the bubbles.
        [outline, null].map((edge) => (
          <g key={edge ?? "bubbles"} fill="none" strokeWidth={edge ? 7 : 2.6}>
            {BUBBLES.map((b) => (
              <circle key={b.cx} cx={b.cx} cy={b.cy} r={b.r} stroke={edge ?? (b.second ? colour2 : colour)} />
            ))}
          </g>
        ))}
    </svg>
  );
}
