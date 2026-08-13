import { describe, it, expect } from "vitest";
import { canManageProject, requireActive, DomainError } from "../../src/security/accessGuard";
import { sanitizeText } from "../../src/validators/taskRequestValidator";
import { streamRows } from "../../src/performance/memory/boundedProcessor";
import { filterAndSort } from "../../src/performance/algorithms/searchSupport";

describe("access and validation", () => {
  it("admin can manage any project", () => {
    expect(canManageProject({ id: 1, role: "ADMIN", active: true }, 99)).toBe(true);
  });

  it("rejects inactive users", () => {
    expect(() => requireActive(null)).toThrow(DomainError);
  });

  it("sanitizer rejects markup", () => {
    expect(sanitizeText(" backlog ")).toBe("backlog");
    expect(() => sanitizeText("<script>")).toThrow(DomainError);
  });
});

describe("memory and search", () => {
  it("bounds streamed rows", () => {
    expect(streamRows("a\nb\nc\n", 2)).toEqual(["a", "b"]);
  });

  it("filters linearly", () => {
    expect(filterAndSort(["Beta", "Alpha", "Gamma"], "lph")).toEqual(["Alpha"]);
  });
});
