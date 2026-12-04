import { describe, expect, it } from "vitest";
import { findPhraseHints } from "./phrases";

describe("findPhraseHints", () => {
  const job =
    "You'll work on complex booking flows, including product selection, availability, pricing, and checkout. You'll join sprint planning. Booking flows matter.";

  it("lists job phrases that the CV lacks, most repeated first", () => {
    const hints = findPhraseHints(job, "Built checkout pages.");
    expect(hints[0]).toBe("booking flows");
    expect(hints).toContain("product selection");
    expect(hints).toContain("sprint planning");
  });

  it("skips phrases that start or end with a filler word", () => {
    const hints = findPhraseHints(job, "");
    expect(hints).not.toContain("work on");
    expect(hints).not.toContain("on complex");
    expect(hints).not.toContain("including product");
  });

  it("counts a phrase as present when the CV has it in singular or plural", () => {
    const hints = findPhraseHints(job, "Owned the booking flow and sprint planning.");
    expect(hints).not.toContain("booking flows");
    expect(hints).not.toContain("sprint planning");
    expect(hints).toContain("product selection");
  });

  it("does not split phrases across commas or sentences", () => {
    const hints = findPhraseHints("Pricing, checkout. Availability rules", "");
    expect(hints).not.toContain("pricing checkout");
    expect(hints).not.toContain("checkout availability");
    expect(hints).toContain("availability rules");
  });

  it("caps the list", () => {
    const letters = "abcdefghijklmnopqrst";
    const longJob = [...letters].map((c) => `alpha${c} beta${c}.`).join(" ");
    expect(findPhraseHints(longJob, "", 5)).toHaveLength(5);
  });
});

describe("findPhraseHints noise", () => {
  it("ignores markdown markers, dates and contractions", () => {
    const hints = findPhraseHints(
      "# Frontend Developer\nSource: read 2026-12-04. We’re partnering with clients.",
      "Frontend Developer",
    );
    expect(hints.some((hint) => hint.includes("#"))).toBe(false);
    expect(hints.some((hint) => /\d/.test(hint))).toBe(false);
    expect(hints).not.toContain("we're partnering");
  });

  it("treats a hyphenated word and its joined spelling as the same", () => {
    const hints = findPhraseHints("Senior frontend developer for e-commerce flows", "Front-end Developer. Ecommerce flows.");
    expect(hints).not.toContain("frontend developer");
    expect(hints).not.toContain("e-commerce flows");
  });
});
