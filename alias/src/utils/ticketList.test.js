import { describe, expect, it } from "vitest";
import { filterTickets, paginateTickets, TICKETS_PER_PAGE } from "./ticketList";

const sample = [
  { title: "VPN access", description: "Cannot connect remotely", status: "Open", priority: "High" },
  { title: "Laptop issue", description: "VPN client crashes", status: "In Progress", priority: "Medium" },
  { title: "Printer offline", description: "Paper jam", status: "Open", priority: "Low" },
];

describe("ticket search and filters (F4.1 / F4.2)", () => {
  it("searches title and description without searching other fields", () => {
    expect(filterTickets(sample, { search: "remotely" })).toHaveLength(1);
    expect(filterTickets(sample, { search: "vpn" })).toHaveLength(2);
    expect(filterTickets(sample, { search: "High" })).toHaveLength(0);
  });
  it("filters by status and priority together", () => {
    expect(filterTickets(sample, { status: "Open", priority: "Low" })).toEqual([sample[2]]);
  });
});

describe("ticket pagination (F4.3)", () => {
  it("uses exactly 15 tickets per page", () => {
    const result = paginateTickets(Array.from({ length: 32 }, (_, id) => ({ id })), 1);
    expect(TICKETS_PER_PAGE).toBe(15);
    expect(result.items).toHaveLength(15);
    expect(result.totalPages).toBe(3);
  });
  it("returns the remaining tickets on the final page", () => {
    expect(paginateTickets(Array.from({ length: 32 }, (_, id) => ({ id })), 3).items).toHaveLength(2);
  });
});
