import "@testing-library/jest-dom/vitest";

import { describe, it, expect, vi, afterEach } from "vitest";
import {
    render,
    screen,
    fireEvent,
    waitFor,
    cleanup,
} from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import LoginPage from "./LoginPage";
import { supabase } from "../lib/supabaseclient";

vi.mock("../lib/roles", () => ({
    getCurrentProfile: vi.fn().mockResolvedValue({
        profile: { user_id: "profile-123", role: "Requester" },
        error: null,
    }),
}));
vi.mock("../utils/errorHandling.js", () => ({ safeErrorMessage: () => "Something went wrong. Please try again." }));

vi.mock("../lib/supabaseclient", () => ({
    supabase: {
        auth: {
            signInWithPassword: vi.fn(),
        },
    },
}));

afterEach(() => {
    cleanup();
    vi.clearAllMocks();
});

const renderLoginPage = () => {
    render(
        <MemoryRouter>
            <LoginPage />
        </MemoryRouter>
    );
};

describe("Login Page", () => {

    it("renders the email field", () => {
        renderLoginPage();

        expect(
            screen.getByLabelText(/email/i)
        ).toBeInTheDocument();
    });


    it("renders the password field", () => {
        renderLoginPage();

        expect(
            screen.getByLabelText(/password/i)
        ).toBeInTheDocument();
    });


    it("renders the login form button", () => {
        renderLoginPage();

        expect(
            screen.getByRole("button", { name: /^sign in$/i })
        ).toBeInTheDocument();
    });


    it("logs in with valid credentials", async () => {
        supabase.auth.signInWithPassword.mockResolvedValue({
            data: { user: { id: "123" } },
            error: null,
        });

        renderLoginPage();

        fireEvent.change(screen.getByLabelText(/email/i), {
            target: { value: "test@example.com" },
        });

        fireEvent.change(screen.getByLabelText(/password/i), {
            target: { value: "Password123!" },
        });

        const loginButton = screen.getByRole("button", {
            name: /^sign in$/i,
        });

        fireEvent.click(loginButton);

        await waitFor(() => {
            expect(
                supabase.auth.signInWithPassword
            ).toHaveBeenCalledWith({
                email: "test@example.com",
                password: "Password123!",
            });
        });
    });







    it("shows an error for invalid credentials", async () => {
        supabase.auth.signInWithPassword.mockResolvedValue({
            data: null,
            error: {
                message: "Invalid login credentials",
            },
        });

        renderLoginPage();

        fireEvent.change(screen.getByLabelText(/email/i), {
            target: { value: "wrong@example.com" },
        });

        fireEvent.change(screen.getByLabelText(/password/i), {
            target: { value: "WrongPassword123!" },
        });

        const loginButton = screen.getByRole("button", {
            name: /^sign in$/i,
        });

        fireEvent.click(loginButton);

            await waitFor(() => {
            expect(
                screen.getByText("Invalid login credentials")
            ).toBeInTheDocument();
        });
    });

});
