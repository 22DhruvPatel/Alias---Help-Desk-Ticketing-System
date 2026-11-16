export const TICKETS_PER_PAGE = 15;

// Search intentionally checks only title and detailed description (F4.1).
export function filterTickets(tickets, { search = "", status = "", priority = "" } = {}) {
  const needle = search.trim().toLowerCase();
  return tickets.filter((ticket) =>
    (!needle || ticket.title.toLowerCase().includes(needle) || ticket.description.toLowerCase().includes(needle)) &&
    (!status || ticket.status === status) &&
    (!priority || ticket.priority === priority)
  );
}

export function paginateTickets(tickets, page = 1, pageSize = TICKETS_PER_PAGE) {
  const totalPages = Math.max(1, Math.ceil(tickets.length / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  return { page: safePage, totalPages, items: tickets.slice((safePage - 1) * pageSize, safePage * pageSize) };
}
