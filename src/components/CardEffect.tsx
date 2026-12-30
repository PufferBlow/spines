import type { CSSProperties } from "react";
import { patternUrl } from "../identity";
import type { CardEffectName } from "../look";

/** Fixed places rather than random ones, so a card looks the same every time it opens. x in %, size in px, times in s. */
const BUBBLES = [
  { x: 6, size: 14, time: 9, at: 0.1 },
  { x: 17, size: 8, time: 7, at: 0.55 },
  { x: 29, size: 18, time: 11, at: 0.8 },
  { x: 41, size: 7, time: 6.5, at: 0.3 },
  { x: 54, size: 12, time: 8.5, at: 0.68 },
  { x: 66, size: 22, time: 12, at: 0.42 },
  { x: 77, size: 9, time: 7.5, at: 0.9 },
  { x: 86, size: 15, time: 10, at: 0.22 },
  { x: 94, size: 7, time: 6, at: 0.6 },
];
const SCHOOL = [
  { y: 16, size: 26, time: 17, at: 0.15 },
  { y: 30, size: 18, time: 14, at: 0.5 },
  { y: 47, size: 34, time: 21, at: 0.78 },
  { y: 63, size: 16, time: 13, at: 0.33 },
  { y: 78, size: 24, time: 18, at: 0.62 },
  { y: 90, size: 18, time: 15, at: 0.05 },
];

/** Where something on a loop is at a moment: a negative delay, so the card opens with everything already under way. */
const from = (time: number, at: number): CSSProperties => ({ animationDuration: `${time}s`, animationDelay: `${(-time * at).toFixed(2)}s`, ["--at" as string]: at });

export interface CardEffectProps {
  effect: CardEffectName;
  colour: string;
  colour2: string;
  /** Hold everything where it is: the person chose no motion. `prefers-reduced-motion` does the same in the CSS. */
  still?: boolean;
  /** Where the ripples start, from the top left of the card. */
  centre?: { x: number; y: number };
}

/** What drifts over a card, behind its text. Put it first in a positioned, clipped box, under the content. */
export function CardEffect({ effect, colour, colour2, still = false, centre = { x: 60, y: 110 } }: CardEffectProps) {
  if (effect === "none") return null;
  const fish = `url(${patternUrl("fish")}) center / contain no-repeat`;
  return (
    <div data-effect={effect} data-still={still || undefined} aria-hidden="true" className="pb-effect pointer-events-none absolute inset-0 overflow-hidden">
      {effect === "bubbles" &&
        BUBBLES.map((b, i) => (
          <span
            key={b.x}
            className="pb-anim-bubble absolute rounded-full"
            style={{ left: `${b.x}%`, width: b.size, height: b.size, boxShadow: `inset 0 0 0 ${b.size > 12 ? 2 : 1.5}px ${i % 3 === 1 ? colour2 : colour}`, ...from(b.time, b.at) }}
          />
        ))}
      {effect === "school" &&
        SCHOOL.map((f, i) => (
          <span
            key={f.y}
            className="pb-anim-swim absolute"
            style={{ top: `${f.y}%`, width: f.size, height: f.size, background: i % 2 ? colour2 : colour, mask: fish, WebkitMask: fish, ...from(f.time, f.at) }}
          />
        ))}
      {effect === "ripple" &&
        [0, 0.25, 0.5, 0.75].map((start, i) => (
          <span
            key={start}
            className="pb-anim-ripple absolute rounded-full"
            style={{ left: centre.x, top: centre.y, width: 640, height: 640, marginLeft: -320, marginTop: -320, boxShadow: `inset 0 0 0 2px ${i % 2 ? colour2 : colour}`, ...from(9, start) }}
          />
        ))}
    </div>
  );
}
