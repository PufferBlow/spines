import { useId } from "react";
import type { Frame } from "../look";

/*
 * The parts of the puffer that can grow around an avatar. The shapes are the fish's own (`assets/patterns`), placed
 * around a circle of radius 50; the avatar covers everything inside it.
 */
const SPINE = "M-5.5 0Q-2 -8 0 -13Q2 -8 5.5 0Z";
const TOP_SPIKE = "M-13 6Q-9.5 -11 0 -23Q9.5 -11 13 6Z";
const SIDE_FIN = "M-14 6Q-15 -8 -5 -17Q3 -12 14 6Z";
const FOOT = "M-9 5Q-8 -6 1 -13Q8 -6 9 5Z";

const around = (count: number) => Array.from({ length: count }, (_, i) => (i * 360) / count);
const at = (angle: number, radius: number) => `rotate(${angle.toFixed(1)}) translate(0 ${-radius})`;

export interface AvatarFrameProps {
  frame: Frame;
  /** The frame's colour, and the second one for frames that use two. */
  colour: string;
  colour2: string;
}

/**
 * What a person chose to have around their avatar. Put it inside a positioned box of the avatar's size, before the
 * avatar. `ring` and `glow` are box shadows on the avatar itself (`Look.ring`), so they draw nothing here.
 */
export function AvatarFrame({ frame, colour, colour2 }: AvatarFrameProps) {
  const gradient = useId();
  if (frame === "none" || frame === "ring" || frame === "glow") return null;
  return (
    <svg data-frame={frame} aria-hidden="true" viewBox="-50 -50 100 100" className="pb-frame pointer-events-none absolute inset-0 size-full overflow-visible" fill={colour}>
      {frame === "duo" && (
        <>
          <defs>
            <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
              <stop offset="15%" stopColor={colour} />
              <stop offset="85%" stopColor={colour2} />
            </linearGradient>
          </defs>
          <circle r="58" fill={`url(#${gradient})`} />
        </>
      )}
      {frame === "spines" && around(16).map((angle) => <path key={angle} d={SPINE} transform={`${at(angle, 54)} scale(1.15)`} />)}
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
      {frame === "bubbles" && (
        <g fill="none" stroke={colour} strokeWidth="2.6">
          <circle cx="50" cy="-45" r="9" />
          <circle cx="66" cy="-28" r="4.5" stroke={colour2} />
          <circle cx="49" cy="-66" r="5.5" stroke={colour2} />
          <circle cx="-55" cy="38" r="6" />
          <circle cx="-66" cy="25" r="3.2" stroke={colour2} />
        </g>
      )}
    </svg>
  );
}
