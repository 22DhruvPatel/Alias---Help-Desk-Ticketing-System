import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

const configurationError = {
  message: "Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to .env.local to use authentication and profiles.",
};

const unavailableQuery = {
  select: () => unavailableQuery,
  update: () => unavailableQuery,
  eq: () => unavailableQuery,
  single: async () => ({ data: null, error: configurationError }),
  then: (resolve) => resolve({ data: null, error: configurationError }),
};

const demoSupabase = {
  auth: {
    signInWithPassword: async () => ({ data: null, error: configurationError }),
    signUp: async () => ({ data: null, error: configurationError }),
    resetPasswordForEmail: async () => ({ error: configurationError }),
    updateUser: async () => ({ error: configurationError }),
    getUser: async () => ({ data: { user: null }, error: configurationError }),
  },
  from: () => unavailableQuery,
};

// The ticket demonstration works without Supabase. Authentication and profiles
// become available automatically when the two Vite variables are supplied.
export const supabase = supabaseUrl && supabasePublishableKey
  ? createClient(supabaseUrl, supabasePublishableKey)
  : demoSupabase;
