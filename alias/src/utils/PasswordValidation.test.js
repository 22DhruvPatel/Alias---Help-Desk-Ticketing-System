import { describe, it, expect } from "vitest";
import { isValidPassword } from "./PasswordValidation";

describe("Password Validation", () => {

    it("rejects a password shorter than 8 characters", () => {
        expect(isValidPassword("Pass1!")).toBe(false);
    });

    it("rejects a password without uppercase", () => {
        expect(isValidPassword("password123!")).toBe(false);
    });

    it("rejects a password without lowercase", () => {
        expect(isValidPassword("PASSWORD123!")).toBe(false);
    });

    it("rejects a password without a number", () => {
        expect(isValidPassword("Password!")).toBe(false);
    });

    it("rejects a password without a special character", () => {
        expect(isValidPassword("Password123")).toBe(false);
    });

    it("accepts a valid password", () => {
        expect(isValidPassword("Password123!")).toBe(true);
    });

});
