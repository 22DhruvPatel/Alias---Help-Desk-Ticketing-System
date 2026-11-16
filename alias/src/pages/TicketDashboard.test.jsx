import { describe, expect, it } from "vitest";
import { normalizeRole } from "../lib/roles";

describe("role-aware routing", () => {
  it("maps user profile role values to the three supported workspaces", () => {
    expect(normalizeRole("Requester")).toBe("Requester");
    expect(normalizeRole("IT Support Agent")).toBe("Agent");
    expect(normalizeRole("Administrator")).toBe("Administrator");
  });
});
