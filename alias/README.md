# Alias Help Desk Ticketing System

Alias is a React/Vite capstone prototype for managing internal IT support tickets.

## Demonstrate it locally

```powershell
npm run dev
```

Open the local URL Vite prints, then choose **View Demo Dashboard** on the home page. The ticket demo is stored in browser storage, so a Supabase database is not required for the classroom walkthrough.

To enable Sign In, Registration, and Profile, copy `.env.example` to `.env.local` and provide your Supabase project URL and publishable key. Do not commit `.env.local`.

Before using signed-in ticket workflows, run `supabase/schema.sql` in **Supabase Dashboard > SQL Editor**. It creates dedicated `alias_tickets` and `alias_ticket_comments` tables, avoiding conflicts with any existing `tickets` table, and adds role-based Row Level Security policies. Assign each profile's `system_role` to `Requester`, `Agent`, or `Administrator`.

## Demonstration features

- Create a validated ticket with category, priority, and detailed description.
- Search title/description and filter by status or priority.
- Assign a ticket, change its status, and add comments.
- View 15 tickets per page; reset demo data at any time.

## Verify

```powershell
npm test -- --run
npm run build
```

If test startup says a native binding is missing, remove only `node_modules`, run `npm install`, and then rerun the commands. Do not delete `package-lock.json`.

See `PROJECT_STATUS_REPORT.md` for completed work, limitations, and next steps.

---

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
