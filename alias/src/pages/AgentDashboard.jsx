import { Link, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "../lib/supabaseclient";
import { getCurrentProfile } from "../lib/roles";
import { STATUSES } from "../utils/ticketValidation.js";
import { safeErrorMessage } from "../utils/errorHandling.js";

function AgentDashboard() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null); const [tickets, setTickets] = useState([]);
  const [view, setView] = useState("mine"); const [loading, setLoading] = useState(true); const [error, setError] = useState("");
  const load = async () => {
    setLoading(true); const current = await getCurrentProfile();
    if (current.error || !current.profile) { setError(safeErrorMessage("Loading agent profile", current.error)); setLoading(false); return; }
    if (current.profile.role !== "Agent") { navigate("/tickets", { replace: true }); return; }
    setProfile(current.profile);
    const { data, error: ticketError } = await supabase.from("alias_tickets").select("*").order("created_at", { ascending: false });
    setTickets(data || []); setError(ticketError ? safeErrorMessage("Loading agent queue", ticketError) : ""); setLoading(false);
  };
  useEffect(() => { load(); }, []);
  const update = async (ticketId, changes) => {
    const { data, error: updateError } = await supabase.from("alias_tickets").update(changes).eq("ticket_id", ticketId).select().single();
    if (updateError) return setError(safeErrorMessage("Updating ticket", updateError));
    setTickets((current) => current.map((ticket) => ticket.ticket_id === ticketId ? data : ticket));
  };
  const mine = useMemo(() => tickets.filter((ticket) => ticket.assigned_agent_id === profile?.auth_user_id), [tickets, profile]);
  const unassigned = useMemo(() => tickets.filter((ticket) => !ticket.assigned_agent_id), [tickets]);
  const displayed = view === "mine" ? mine : unassigned;
  if (loading) return <main className="app-page"><p className="empty-state">Loading agent workspace...</p></main>;
  if (error) return <main className="app-page"><p className="empty-state">{error}</p></main>;
  return <main className="app-page"><header className="app-header"><Link className="app-brand" to="/">Alias</Link><nav><span className="role-label">Agent</span><Link to="/profile">My profile</Link></nav></header>
    <section className="page-heading"><div><p className="eyebrow">AGENT WORKSPACE</p><h1>Support queue</h1><p>Claim new requests, update progress, and keep requesters informed.</p></div></section>
    <section className="summary-grid agent-summary"><div className="summary-card"><span>My active tickets</span><strong>{mine.filter((ticket) => ticket.status !== "Resolved").length}</strong></div><div className="summary-card"><span>Unassigned tickets</span><strong>{unassigned.length}</strong></div><div className="summary-card"><span>Waiting on requester</span><strong>{mine.filter((ticket) => ticket.status === "Pending User Response").length}</strong></div><div className="summary-card"><span>Resolved by me</span><strong>{mine.filter((ticket) => ticket.status === "Resolved").length}</strong></div></section>
    <section className="queue-tabs" aria-label="Agent ticket queue"><button className={view === "mine" ? "active" : ""} onClick={() => setView("mine")}>My queue ({mine.length})</button><button className={view === "unassigned" ? "active" : ""} onClick={() => setView("unassigned")}>Unassigned ({unassigned.length})</button></section>
    <section className="ticket-list"><p className="result-count">{view === "mine" ? "Tickets assigned to you" : "Tickets available to claim"}</p>{displayed.map((ticket) => <article className="ticket-row agent-ticket" key={ticket.ticket_id}><div><p className="ticket-id">#{ticket.ticket_id}</p><h2>{ticket.title}</h2><p>{ticket.category} · {ticket.priority} priority · Created {new Date(ticket.created_at).toLocaleDateString()}</p></div><div className="agent-actions">{view === "mine" ? <label>Status<select value={ticket.status} onChange={(event) => update(ticket.ticket_id, { status: event.target.value })}>{STATUSES.map((item) => <option key={item}>{item}</option>)}</select></label> : <button className="button" onClick={() => update(ticket.ticket_id, { assigned_agent_id: profile.auth_user_id, status: "In Progress" })}>Claim ticket</button>}<button className="secondary-button" onClick={() => navigate(`/tickets/${ticket.ticket_id}`)}>Open</button></div></article>)}{!displayed.length && <p className="empty-state">{view === "mine" ? "You have no assigned tickets." : "No tickets are waiting to be claimed."}</p>}</section>
  </main>;
}
export default AgentDashboard;
