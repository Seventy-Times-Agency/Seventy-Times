import { describe, expect, it } from "vitest";
import { stripMoods } from "./vanessaMood";

describe("stripMoods", () => {
  it("cuts the tag and reports the mood", () => {
    expect(stripMoods("[[mood:laugh]] Ha, the Moon!", true)).toEqual({
      text: "Ha, the Moon!",
      moods: ["laugh"],
    });
  });

  it("hides a half-streamed tag until it is complete", () => {
    expect(stripMoods("[[mood:lau", false)).toEqual({ text: "", moods: [] });
    expect(stripMoods("Hello [[", false).text).toBe("Hello ");
  });

  it("drops unknown moods but still hides the tag", () => {
    expect(stripMoods("[[mood:angry]]Hi", true)).toEqual({ text: "Hi", moods: [] });
  });

  it("keeps a mood named in a later tool round", () => {
    const r = stripMoods("[[mood:thinking]]Your name?[[mood:happy]]Passed it on.", true);
    expect(r.moods).toEqual(["thinking", "happy"]);
    expect(r.text).toBe("Your name?Passed it on.");
  });
});
