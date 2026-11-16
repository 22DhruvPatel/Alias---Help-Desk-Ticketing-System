import "@testing-library/jest-dom/vitest";
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import AgentDashboard from "./AgentDashboard";

const getCurrentProfile = vi.fn();
const from = vi.fn();
vi.mock("../lib/roles", () => ({ getCurrentProfile: (...args) => getCurrentProfile(...args) }));
vi.mock("../lib/supabaseclient", () => ({ supabase: { from: (...args) => from(...args) } }));
vi.mock("../utils/ticketValidation.js", () => ({ STATUSES: ["Open", "In Progress", "Pending User Response", "Resolved"] }));
vi.mock("../utils/errorHandling.js", () => ({ safeErrorMessage: () => "Something went wrong. Please try again." }));

afterEach(() => { cleanup(); vi.clearAllMocks(); });

describe("Agent workspace interactions", () => {
  it("shows unassigned tickets and lets an Agent claim one", async () => {
    const ticket = { ticket_id: 8, title: "Network connection fails", category: "Network", priority: "High", status: "Open", assigned_agent_id: null, created_at: "2026-10-28T12:00:00Z" };
    getCurrentProfile.mockResolvedValue({ profile: { role: "Agent", auth_user_id: "agent-auth-id" }, error: null });
    const single = vi.fn().mockResolvedValue({ data: { ...ticket, assigned_agent_id: "agent-auth-id", status: "In Progress" }, error: null });
    const update = vi.fn(() => ({ eq: () => ({ select: () => ({ single }) }) }));
    from.mockReturnValue({ select: () => ({ order: async () => ({ data: [ticket], error: null }) }), update });
    render(<MemoryRouter><AgentDashboard /></MemoryRouter>);
    await waitFor(() => expect(screen.getByText("Support queue")).toBeInTheDocument());
    fireEvent.click(screen.getByRole("button", { name: /unassigned/i }));
    fireEvent.click(screen.getByRole("button", { name: "Claim ticket" }));
    await waitFor(() => expect(update).toHaveBeenCalledWith({ assigned_agent_id: "agent-auth-id", status: "In Progress" }));
  });
});
