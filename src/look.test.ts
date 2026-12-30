import { describe, expect, it } from "vitest";
import { identity } from "./identity";
import { DEFAULT_SETTINGS, LIMITS, LOOK_PRESETS, lookOf, randomSettings, safeLinkUrl, settingsOf, settingsPatch } from "./look";

const ada = { username: "ada", origin_server: "chat.example", profile_settings: null };

describe("settingsOf", () => {
  it("gives the defaults to someone who chose nothing, as a copy", () => {
    const settings = settingsOf(ada);
    expect(settings).toEqual(DEFAULT_SETTINGS);
    settings.sections.play = false;
    expect(DEFAULT_SETTINGS.sections.play).toBe(true);
  });

  it("keeps what is valid and drops what is not", () => {
    const settings = settingsOf({
      profile_settings: { frame: "spines", tone: "sky", card_theme: "neon" as never, name_font: "marcellus", sections: { accounts: true, play: "yes" as never } },
    });
    expect(settings).toMatchObject({ frame: "spines", tone: "sky", card_theme: "mono", name_font: "marcellus" });
    expect(settings.sections).toEqual({ play: true, mains: true, accounts: true, badges: true });
  });
});

describe("lookOf", () => {
  it("falls back to what the handle gives", () => {
    const look = lookOf(ada);
    const derived = identity("ada@chat.example");
    expect(look).toMatchObject({ tone: derived.tone, expression: derived.expression, hex: derived.hex });
    expect(look.cardBackground).toBe("#1f1f1f"); // mono: nothing is tinted
    expect(look.ringSmall).toBe("none");
  });

  it("never mixes more than a quarter of the colour into the card, so white text stays readable", () => {
    for (const card_theme of ["tinted", "duo"] as const) {
      const look = lookOf(ada, { ...DEFAULT_SETTINGS, tone: "violet", tone2: "sky", card_theme });
      const percents = [...look.cardBackground.matchAll(/(\d+)%, #161616/g)].map((m) => Number(m[1]));
      expect(percents.length).toBeGreaterThan(0);
      for (const percent of percents) expect(percent).toBeLessThanOrEqual(24);
    }
  });

  it("uses a gradient banner for the duo choice and the second colour defaults to a different one", () => {
    const look = lookOf(ada, { ...DEFAULT_SETTINGS, tone: "violet", banner_pattern: "duo" });
    expect(look.tone2).not.toBe("violet");
    expect(look.banner).toContain("linear-gradient");
  });

  it("draws the frame as a ring in the colour", () => {
    expect(lookOf(ada, { ...DEFAULT_SETTINGS, tone: "coral", frame: "ring" }).ring).toContain("#ec8a6f");
    expect(lookOf(ada, { ...DEFAULT_SETTINGS, tone: "coral", frame: "spines" }).ringSmall).toContain("#ec8a6f");
  });
});

describe("links", () => {
  it("lets through web addresses only", () => {
    expect(safeLinkUrl(" https://example.org/a ")).toBe("https://example.org/a");
    for (const bad of ["javascript:alert(1)", "data:text/html,x", "example.org", "https://me:secret@example.org", "", 3, null, `https://example.org/${"a".repeat(LIMITS.link_url)}`]) {
      expect(safeLinkUrl(bad), String(bad)).toBeNull();
    }
  });

  it("drops the bad ones, shortens labels and keeps to the limit", () => {
    const links = [{ label: "x", url: "javascript:alert(1)" }, null, ...Array.from({ length: 6 }, () => ({ label: "a".repeat(50), url: "https://example.org" }))];
    const settings = settingsOf({ profile_settings: { links: links as never } });
    expect(settings.links).toHaveLength(LIMITS.links);
    expect(settings.links[0]).toEqual({ label: "a".repeat(LIMITS.link_label), url: "https://example.org/" });
    expect(settingsOf({ profile_settings: { links: "no" as never } }).links).toEqual([]);
  });

  it("are saved whole when any of them changed", () => {
    const next = { ...DEFAULT_SETTINGS, links: [{ label: "Site", url: "https://example.org/" }] };
    expect(settingsPatch(DEFAULT_SETTINGS, next)).toEqual({ links: next.links });
    expect(settingsPatch(next, { ...next, links: [...next.links] })).toEqual({});
  });
});

describe("the choices beyond the first ones", () => {
  it("takes a neutral colour, with a second one that differs", () => {
    for (const tone of ["paper", "silver", "ash"] as const) {
      const look = lookOf({ ...ada, profile_settings: { tone } });
      expect(look.tone).toBe(tone);
      expect(look.tone2).not.toBe(tone);
    }
  });

  it("paints the name only when asked, and gives a row background only when asked", () => {
    expect(lookOf(ada).namePaint).toEqual({});
    expect(lookOf(ada).nameplate).toBeNull();
    const look = lookOf(ada, { ...DEFAULT_SETTINGS, tone: "sky", tone2: "rose", name_effect: "gradient", nameplate: "tint" });
    expect(look.namePaint.backgroundImage).toContain("#7fc0e3");
    expect(look.namePaint.backgroundImage).toContain("#e59ac0");
    expect(look.nameplate).toContain("#e59ac0");
  });

  it("has ready-made looks that are valid and set everything that shows", () => {
    for (const { id, settings } of LOOK_PRESETS) {
      const whole = { ...DEFAULT_SETTINGS, ...settings };
      expect(settingsOf({ profile_settings: whole }), id).toEqual(whole);
      for (const key of ["expression", "tone", "tone2", "frame", "card_theme", "card_effect", "banner_pattern", "name_font", "name_effect", "nameplate"]) expect(settings, id).toHaveProperty(key);
      expect(settings, id).not.toHaveProperty("links");
    }
  });
});

describe("settingsPatch", () => {
  it("sends only what changed, and sections one at a time", () => {
    const next = { ...DEFAULT_SETTINGS, frame: "ring" as const, sections: { ...DEFAULT_SETTINGS.sections, accounts: true } };
    expect(settingsPatch(DEFAULT_SETTINGS, next)).toEqual({ frame: "ring", sections: { accounts: true } });
    expect(settingsPatch(DEFAULT_SETTINGS, DEFAULT_SETTINGS)).toEqual({});
  });

  it("can send a choice back to null", () => {
    const chosen = { ...DEFAULT_SETTINGS, tone: "sky" as const };
    expect(settingsPatch(chosen, DEFAULT_SETTINGS)).toEqual({ tone: null });
  });
});

describe("randomSettings", () => {
  it("picks only allowed values and leaves the sections alone", () => {
    const base = { ...DEFAULT_SETTINGS, sections: { ...DEFAULT_SETTINGS.sections, accounts: true } };
    for (const r of [0, 0.5, 0.999]) {
      const picked = randomSettings(base, () => r);
      expect(settingsOf({ profile_settings: picked })).toEqual(picked); // survives validation unchanged
      expect(picked.sections).toEqual(base.sections);
    }
  });
});
