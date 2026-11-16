import "@testing-library/jest-dom/vitest";
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import NewTicketPage from "./NewTicketPage";

const insert = vi.fn();
const getCurrentProfile = vi.fn();

vi.mock("../lib/roles", () => ({ getCurrentProfile: (...args) => getCurrentProfile(...args) }));
vi.mock("../lib/supabaseclient", () => ({ supabase: { from: () => ({ insert }) } }));
vi.mock("../utils/ticketValidation.js", () => ({
  CATEGORIES: ["Hardware", "Software", "Network", "Access"],
  PRIORITIES: ["Low", "Medium", "High", "Critical"],
  validateTicket: (ticket) => ticket.description.length < 20 ? { description: "Description must be between 20 and 2,000 characters." } : {},
}));
vi.mock("../utils/errorHandling.js", () => ({ safeErrorMessage: () => "Something went wrong. Please try again." }));

afterEach(() => { cleanup(); vi.clearAllMocks(); });

describe("New ticket form", () => {
  it("shows validation feedback for a short description", () => {
    render(<MemoryRouter><NewTicketPage /></MemoryRouter>);
    fireEvent.change(screen.getByLabelText("Detailed description"), { target: { value: "Too short" } });
    fireEvent.click(screen.getByRole("button", { name: "Submit ticket" }));
    expect(screen.getByText(/between 20 and 2,000 characters/i)).toBeInTheDocument();
  });

  it("submits a valid requester ticket to Supabase", async () => {
    getCurrentProfile.mockResolvedValue({ profile: { role: "Requester", auth_user_id: "requester-auth-id" }, error: null });
    const single = vi.fn().mockResolvedValue({ data: { ticket_id: 42 }, error: null });
    const select = vi.fn(() => ({ single }));
    insert.mockReturnValue({ select });
    render(<MemoryRouter><NewTicketPage /></MemoryRouter>);
    fireEvent.change(screen.getByLabelText("Title"), { target: { value: "Laptop will not boot" } });
    fireEvent.change(screen.getByLabelText("Detailed description"), { target: { value: "The device stops at the startup screen and cannot load the operating system." } });
    fireEvent.click(screen.getByRole("button", { name: "Submit ticket" }));
    await waitFor(() => expect(insert).toHaveBeenCalledWith(expect.objectContaining({ requester_id: "requester-auth-id", title: "Laptop will not boot" })));
  });
});
