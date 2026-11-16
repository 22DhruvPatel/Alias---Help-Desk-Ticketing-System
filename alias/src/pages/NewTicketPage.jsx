import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { CATEGORIES, PRIORITIES, validateTicket } from "../utils/ticketValidation.js";
import { supabase } from "../lib/supabaseclient";
import { getCurrentProfile } from "../lib/roles";
import { safeErrorMessage } from "../utils/errorHandling.js";

function NewTicketPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", category: "Hardware", priority: "Medium", description: "" });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const submit = async (event) => {
    event.preventDefault(); const nextErrors = validateTicket(form); setErrors(nextErrors); setSubmitError("");
    if (Object.keys(nextErrors).length) return;
    const { profile, error } = await getCurrentProfile();
    if (error || !profile) return setSubmitError(safeErrorMessage("Loading requester profile", error));
    if (profile.role !== "Requester") return setSubmitError("Only Requester accounts can create support tickets.");
    const { data, error: insertError } = await supabase.from("alias_tickets").insert({ title: form.title.trim(), category: form.category, priority: form.priority, description: form.description.trim(), requester_id: profile.auth_user_id }).select("ticket_id").single();
    if (insertError) return setSubmitError(safeErrorMessage("Creating ticket", insertError));
    navigate(`/tickets/${data.ticket_id}`);
  };
  return <main className="app-page narrow"><header className="app-header"><Link className="app-brand" to="/">Alias</Link><Link to="/tickets">Back to tickets</Link></header><section className="form-card"><p className="eyebrow">REQUEST SUPPORT</p><h1>Create a ticket</h1><p>Give the support team enough detail to start helping right away.</p><form onSubmit={submit} noValidate>
    <label htmlFor="ticket-title">Title</label><input id="ticket-title" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} aria-describedby="title-error" />{errors.title && <small id="title-error" className="error-text">{errors.title}</small>}
    <div className="two-column"><div><label htmlFor="ticket-category">Category</label><select id="ticket-category" value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}>{CATEGORIES.map((item) => <option key={item}>{item}</option>)}</select></div><div><label htmlFor="ticket-priority">Priority</label><select id="ticket-priority" value={form.priority} onChange={(event) => setForm({ ...form, priority: event.target.value })}>{PRIORITIES.map((item) => <option key={item}>{item}</option>)}</select></div></div>
    <label htmlFor="ticket-description">Detailed description</label><textarea id="ticket-description" rows="7" maxLength="2000" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} aria-describedby="description-error" /><small>{form.description.length}/2000 characters (minimum 20)</small>{errors.description && <small id="description-error" className="error-text">{errors.description}</small>}
    {submitError && <p className="error-text" role="alert">{submitError}</p>}<button className="button" type="submit">Submit ticket</button></form></section></main>;
}
export default NewTicketPage;
