import { Link, useNavigate } from "react-router-dom";
import { useMemo, useState } from "react";
import { getTickets, resetDemoTickets } from "../utils/ticketStore";
import { PRIORITIES, STATUSES } from "../utils/ticketValidation";

const PAGE_SIZE = 15;

function TicketDashboard() {
  const navigate = useNavigate();
  const [tickets, setTickets] = useState(getTickets());
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [page, setPage] = useState(1);
  const filtered = useMemo(() => tickets.filter((ticket) => {
    const query = search.toLowerCase();
    return (!query || ticket.title.toLowerCase().includes(query) || ticket.description.toLowerCase().includes(query)) &&
      (!status || ticket.status === status) && (!priority || ticket.priority === priority);
  }), [tickets, search, status, priority]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageTickets = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const refresh = () => { setTickets(getTickets()); setPage(1); };
  const clearFilters = () => { setSearch(""); setStatus(""); setPriority(""); setPage(1); };

  return <main className="app-page">
    <header className="app-header"><Link className="app-brand" to="/">Alias</Link><nav><Link to="/profile">My profile</Link><Link className="button small" to="/tickets/new">New ticket</Link></nav></header>
    <section className="page-heading"><div><p className="eyebrow">DEMO AGENT DASHBOARD</p><h1>Support tickets</h1><p>Search, prioritize, assign, and follow requests from one workspace.</p></div><button className="text-button" onClick={() => { resetDemoTickets(); refresh(); }}>Reset demo data</button></section>
    <section className="summary-grid" aria-label="Ticket summary">
      {STATUSES.map((item) => <div className="summary-card" key={item}><span>{item}</span><strong>{tickets.filter((ticket) => ticket.status === item).length}</strong></div>)}
    </section>
    <section className="filter-bar" aria-label="Ticket filters"><label>Search tickets<input value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} placeholder="Title or description" /></label>
      <label>Status<select value={status} onChange={(event) => { setStatus(event.target.value); setPage(1); }}><option value="">All statuses</option>{STATUSES.map((item) => <option key={item}>{item}</option>)}</select></label>
      <label>Priority<select value={priority} onChange={(event) => { setPriority(event.target.value); setPage(1); }}><option value="">All priorities</option>{PRIORITIES.map((item) => <option key={item}>{item}</option>)}</select></label>
      <button className="secondary-button" onClick={clearFilters}>Clear</button></section>
    <section className="ticket-list" aria-live="polite"><p className="result-count">{filtered.length} matching ticket{filtered.length === 1 ? "" : "s"}</p>
      {pageTickets.map((ticket) => <article className="ticket-row" key={ticket.id}><div><p className="ticket-id">#{ticket.id}</p><h2>{ticket.title}</h2><p>{ticket.category} · Requested by {ticket.requester} · {ticket.createdAt}</p></div><div className="ticket-tags"><span className={`tag priority-${ticket.priority.toLowerCase()}`}>{ticket.priority}</span><span className="tag status">{ticket.status}</span><button className="secondary-button" onClick={() => navigate(`/tickets/${ticket.id}`)}>Open</button></div></article>)}
      {!pageTickets.length && <p className="empty-state">No tickets match these filters. Try clearing the search.</p>}</section>
    <nav className="pagination" aria-label="Ticket pages"><button disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button><span>Page {page} of {totalPages}</span><button disabled={page === totalPages} onClick={() => setPage(page + 1)}>Next</button></nav>
  </main>;
}
export default TicketDashboard;
