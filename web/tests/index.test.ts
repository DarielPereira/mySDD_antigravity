import { describe, expect, it } from "vitest";
import { formatGreeting } from "../src/index.js";

describe("formatGreeting", () => {
  it("returns a greeting for a valid name", () => {
    expect(formatGreeting("Antigravity")).toBe("Hello, Antigravity!");
  });

  it("trims surrounding whitespace", () => {
    expect(formatGreeting("  SDD  ")).toBe("Hello, SDD!");
  });

  it("throws when name is empty or whitespace", () => {
    expect(() => formatGreeting("   ")).toThrow("name must not be empty");
  });
});
