import { describe, it, expect } from "vitest";
import { backlogRisk, slaBand } from "../../src/services/taskScoringService";

describe("taskScoringService", () => {
  it("empty backlog is zero", () => {
    expect(backlogRisk([])).toBe(0);
  });

  it("open and blocked increase risk", () => {
    const tasks = [
      { id: 1, projectId: 1, title: "a", status: "OPEN" as const, storyPoints: 8, priority: 3 },
      { id: 2, projectId: 1, title: "b", status: "BLOCKED" as const, storyPoints: 1, priority: 1 }
    ];
    expect(backlogRisk(tasks)).toBe(8 + 5 + 2);
  });

  it("caps at 100", () => {
    expect(
      backlogRisk([{ id: 1, projectId: 1, title: "a", status: "OPEN", storyPoints: 200, priority: 1 }])
    ).toBe(100);
  });

  it("covers SLA bands", () => {
    expect(slaBand(80, true, false)).toBe("P1");
    expect(slaBand(50, false, false)).toBe("P2");
    expect(slaBand(10, false, true)).toBe("P2");
    expect(slaBand(20, false, false)).toBe("P3");
    expect(slaBand(0, false, false)).toBe("P4");
  });
});
