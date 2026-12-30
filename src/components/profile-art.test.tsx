import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { CARD_EFFECTS, FRAMES } from "../look";
import { AvatarFrame } from "./AvatarFrame";
import { CardEffect } from "./CardEffect";

describe("AvatarFrame", () => {
  it("draws every frame that is not a plain ring, hidden from assistive technology", () => {
    for (const { id } of FRAMES) {
      const { container, unmount } = render(<AvatarFrame frame={id} colour="#fff" colour2="#000" />);
      const svg = container.querySelector("svg");
      if (["none", "ring", "glow"].includes(id)) expect(svg, id).toBeNull();
      else {
        expect(svg, id).toHaveAttribute("aria-hidden", "true");
        expect(svg!.querySelectorAll("path, circle").length, id).toBeGreaterThan(0);
      }
      unmount();
    }
  });
});

describe("CardEffect", () => {
  it("draws every effect but none, and can be held still", () => {
    for (const { id } of CARD_EFFECTS) {
      const { container, unmount } = render(<CardEffect effect={id} colour="#fff" colour2="#000" still />);
      if (id === "none") expect(container).toBeEmptyDOMElement();
      else {
        expect(container.firstElementChild, id).toHaveAttribute("data-still", "true");
        expect(container.firstElementChild!.childElementCount, id).toBeGreaterThan(2);
      }
      unmount();
    }
  });
});
