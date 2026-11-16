import { describe, expect, it } from "vitest";
import { cleanText, validateComment, validateTicket } from "./ticketValidation";

const validTicket = { title: "Laptop will not charge", category: "Hardware", priority: "High", description: "The laptop does not charge when connected to either office power adapter." };

describe("ticket validation", () => {
  it("accepts a complete ticket with a 20-character description", () => {
    expect(validateTicket(validTicket)).toEqual({});
  });
  it("rejects a description shorter than 20 characters", () => {
    expect(validateTicket({ ...validTicket, description: "Too short" }).description).toMatch(/20/);
  });
  it("rejects comments longer than 1,000 characters", () => {
    expect(validateComment("a".repeat(1001))).toMatch(/1,000/);
  });
  it("removes angle brackets from stored text", () => {
    expect(cleanText("<script>test</script>")).toBe("scripttest/script");
  });
});
