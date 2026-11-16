import { supabase } from "./supabaseclient";

export function normalizeRole(role) {
  const value = String(role || "").toLowerCase();
  if (value.includes("admin")) return "Administrator";
  if (value.includes("agent") || value.includes("support")) return "Agent";
  return "Requester";
}

function profileValues(user) {
  const names = String(user.user_metadata?.full_name || "").trim().split(/\s+/).filter(Boolean);
  return {
    auth_user_id: user.id,
    corporate_email: user.email,
    first_name: names[0] || "New",
    last_name: names.slice(1).join(" ") || "User",
  };
}

export async function getCurrentProfile() {
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) return { profile: null, error: authError || { message: "Please sign in to continue." } };
  const fields = "user_id, auth_user_id, first_name, last_name, corporate_email, system_role";
  let { data, error } = await supabase.from("users").select(fields).eq("auth_user_id", user.id).maybeSingle();

  // Authentication records created before a profile trigger was configured are
  // repaired at their first successful sign-in.
  if (!data && (!error || error.code === "PGRST116")) {
    const created = await supabase.from("users").insert(profileValues(user)).select(fields).single();
    data = created.data;
    error = created.error;

    // A pre-existing employee profile may have the same corporate email but
    // an outdated Auth user ID. Reconnect it instead of inserting a duplicate.
    if (!data && error?.code === "23505" && user.email) {
      const repaired = await supabase.from("users").update({ auth_user_id: user.id }).eq("corporate_email", user.email).select(fields).single();
      data = repaired.data;
      error = repaired.error;
    }
  }

  return { profile: data ? { ...data, role: normalizeRole(data.system_role) } : null, error };
}
