import { afterEach, describe, expect, it, vi } from "vitest";
import { safeErrorMessage } from "./errorHandling";

afterEach(() => vi.restoreAllMocks());

describe("safe user-facing errors (NFR2.1 frontend portion)", () => {
  it("does not expose provider details to users", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const message = safeErrorMessage("Loading tickets", { message: "relation private_table does not exist" });
    expect(message).not.toContain("private_table");
    expect(message).toContain("Something went wrong");
  });
});
