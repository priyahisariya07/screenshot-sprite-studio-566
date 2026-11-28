import { describe, expect, it } from "vitest";
import { contributions, profile, skills } from "@/data/portfolio";

describe("Portfolio authenticity", () => {
  it("lists only the five declared current skills", () => {
    expect([...skills]).toEqual(["Python", "HTML", "CSS", "Git", "GitHub"]);
  });
  it("keeps the unsupplied career objective blank", () => {
    expect(profile.careerObjective).toBe("");
  });
  it("keeps the ten verified task-to-PR mappings", () => {
    expect(contributions.map(({ taskId, number }) => [taskId, number])).toEqual([
      ["R25-T051", 62], ["R25-T052", 63], ["R25-T053", 64], ["R25-T054", 65], ["R25-T055", 66],
      ["R25-T056", 67], ["R25-T057", 68], ["R25-T058", 69], ["R25-T059", 70], ["R25-T060", 71],
    ]);
  });
  it("preserves official PR URLs and verified open statuses", () => {
    for (const contribution of contributions) {
      expect(contribution.url).toBe(`https://github.com/S-AI-Projects/geekcomputers-Python/pull/${contribution.number}`);
      expect(contribution.status).toBe("Open");
    }
  });
});