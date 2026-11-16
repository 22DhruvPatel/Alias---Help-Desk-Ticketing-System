import { cleanText } from "./ticketValidation";

const STORAGE_KEY = "alias-demo-tickets";

const initialTickets = Array.from({ length: 16 }, (_, index) => ({
  id: index + 1,
  title: ["VPN access is unavailable", "Laptop battery drains quickly", "Cannot install approved software", "Office Wi-Fi disconnects"][index % 4],
  category: ["Access", "Hardware", "Software", "Network"][index % 4],
  priority: ["High", "Medium", "Low", "Critical"][index % 4],
  status: ["Open", "In Progress", "Pending User Response", "Resolved"][index % 4],
  description: "This demonstration ticket contains enough detail for the IT support team to investigate and respond.",
  requester: "Alex Morgan",
  assignedTo: index % 3 === 0 ? "Jordan Lee" : "",
  createdAt: `2026-10-${String(26 - (index % 8)).padStart(2, "0")}`,
  comments: index === 0 ? [{ id: 1, author: "Jordan Lee", text: "I am reviewing the connection logs now.", createdAt: "2026-10-26" }] : [],
}));

export function getTickets() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialTickets;
  } catch {
    return initialTickets;
  }
}

export function saveTickets(tickets) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
}

export function createTicket(values) {
  const ticket = {
    id: Date.now(), title: cleanText(values.title), category: values.category, priority: values.priority,
    description: cleanText(values.description), status: "Open", requester: "Demo Requester", assignedTo: "",
    createdAt: new Date().toISOString().slice(0, 10), comments: [],
  };
  const tickets = [ticket, ...getTickets()];
  saveTickets(tickets);
  return ticket;
}

export function updateTicket(id, changes) {
  const tickets = getTickets().map((ticket) => ticket.id === id ? { ...ticket, ...changes } : ticket);
  saveTickets(tickets);
  return tickets.find((ticket) => ticket.id === id);
}

export function addComment(id, text) {
  const comment = { id: Date.now(), author: "Demo Agent", text: cleanText(text), createdAt: new Date().toISOString().slice(0, 10) };
  return updateTicket(id, { comments: [...(getTickets().find((ticket) => ticket.id === id)?.comments || []), comment] });
}

export function resetDemoTickets() { saveTickets(initialTickets); }
