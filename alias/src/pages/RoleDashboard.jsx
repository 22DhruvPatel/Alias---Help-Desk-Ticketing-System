import { Link, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "../lib/supabaseclient";
import { getCurrentProfile } from "../lib/roles";
import { PRIORITIES, STATUSES } from "../utils/ticketValidation.js";
import { filterTickets, paginateTickets } from "../utils/ticketList";
import { safeErrorMessage } from "../utils/errorHandling";

const PAGE_SIZE = 15;

function RoleDashboard() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null); const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true); const [error, setError] = useState("");
  const [search, setSearch] = useState(""); const [status, setStatus] = useState(""); const [priority, setPriority] = useState(""); const [page, setPage] = useState(1);
  const load = async () => {
    setLoading(true); const current = await getCurrentProfile();
    if (current.error || !current.profile) { setError(safeErrorMessage("Loading profile", current.error)); setLoading(false); return; }
    if (current.profile.role === "Agent") { navigate("/agent", { replace: true }); return; }
    setProfile(current.profile);
    let query = supabase.from("alias_tickets").select("*").order("created_at", { ascending: false });
    if (current.profile.role === "Requester") query = query.eq("requester_id", current.profile.auth_user_id);
    const { data, error: ticketError } = await query;
    setTickets(data || []); setError(ticketError ? safeErrorMessage("Loading tickets", ticketError) : ""); setLoading(false);
  };
  useEffect(() => { load(); }, []);
  const visible = useMemo(() => filterTickets(tickets, { search, status, priority }), [tickets, search, status, priority]);
  const pagination = useMemo(() => paginateTickets(visible, page, PAGE_SIZE), [visible, page]);
  const { totalPages, items: currentTickets } = pagination;
  const isRequester = profile?.role === "Requester";
  if (loading) return <main className="app-page"><p className="empty-state">Loading your workspace...</p></main>;
  if (error) return <main className="app-page"><p className="empty-state">{error} <Link to="/login">Sign in</Link></p></main>;
  return <main className="app-page"><header className="app-header"><Link className="app-brand" to="/">Alias</Link><nav><span className="role-label">{profile.role}</span><Link to="/profile">My profile</Link>{isRequester && <Link className="button small" to="/tickets/new">New ticket</Link>}</nav></header>
    <section className="page-heading"><div><p className="eyebrow">{profile.role.toUpperCase()} WORKSPACE</p><h1>{isRequester ? "My support requests" : profile.role === "Agent" ? "Assigned support queue" : "Service desk administration"}</h1><p>{isRequester ? "Track your requests and add information when support needs it." : "Search and manage the current support queue."}</p></div></section>
    {!isRequester && <section className="summary-grid" aria-label="Ticket summary">{STATUSES.map((item) => <div className="summary-card" key={item}><span>{item}</span><strong>{tickets.filter((ticket) => ticket.status === item).length}</strong></div>)}</section>}
    <section className="filter-bar" aria-label="Ticket filters"><label>Search tickets<input value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} placeholder="Title or description" /></label><label>Status<select value={status} onChange={(event) => { setStatus(event.target.value); setPage(1); }}><option value="">All statuses</option>{STATUSES.map((item) => <option key={item}>{item}</option>)}</select></label><label>Priority<select value={priority} onChange={(event) => { setPriority(event.target.value); setPage(1); }}><option value="">All priorities</option>{PRIORITIES.map((item) => <option key={item}>{item}</option>)}</select></label><button className="secondary-button" onClick={() => { setSearch(""); setStatus(""); setPriority(""); setPage(1); }}>Clear</button></section>
    <section className="ticket-list"><p className="result-count">{visible.length} matching ticket{visible.length === 1 ? "" : "s"}</p>{currentTickets.map((ticket) => <article className="ticket-row" key={ticket.ticket_id}><div><p className="ticket-id">#{ticket.ticket_id}</p><h2>{ticket.title}</h2><p>{ticket.category} · Created {new Date(ticket.created_at).toLocaleDateString()}</p></div><div className="ticket-tags"><span className={`tag priority-${ticket.priority.toLowerCase()}`}>{ticket.priority}</span><span className="tag status">{ticket.status}</span><button className="secondary-button" onClick={() => navigate(`/tickets/${ticket.ticket_id}`)}>Open</button></div></article>)}{!currentTickets.length && <p className="empty-state">No tickets found.</p>}</section>
    <nav className="pagination" aria-label="Ticket pages"><button disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button><span>Page {page} of {totalPages}</span><button disabled={page === totalPages} onClick={() => setPage(page + 1)}>Next</button></nav>
  </main>;
}
export default RoleDashboard;
