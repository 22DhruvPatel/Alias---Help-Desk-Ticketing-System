# Alias Testing Evidence

This repository contains the tests planned for the current milestone. Run the automated tests after a clean dependency installation:

```powershell
Remove-Item -Recurse -Force node_modules
npm install
npm run test:run
npm run build
```

## Unit tests

| Test file | Evidence covered |
|---|---|
| `src/utils/PasswordValidation.test.js` | Password length, uppercase, lowercase, numeric, special-character rules |
| `src/utils/ticketValidation.test.js` | Ticket description minimum, comment maximum, input sanitization |
| `src/pages/TicketDashboard.test.jsx` | Requester, Agent, and Administrator role mapping |

## Frontend interaction tests

| Test file | Evidence covered |
|---|---|
| `src/pages/LoginPage.test.jsx` | Form fields, successful sign-in request, invalid-credential error |
| `src/pages/NewTicketPage.test.jsx` | Description validation and valid requester ticket submission to Supabase |
| `src/pages/AgentDashboard.test.jsx` | Agent unassigned-queue interaction and claim-ticket update |

## API endpoint tests

`postman/Alias_Supabase_API.postman_collection.json` is a Postman collection for the actual Supabase REST API. It tests sign-in, ticket creation/retrieval, Agent queue retrieval, ticket claim/status update, and comments. Import the paired environment file, enter your project values, then run the collection in its listed order.

## Required manual setup for Postman

1. Run `supabase/schema.sql` successfully in Supabase SQL Editor.
2. Create two verified accounts: one `Requester`, one `Agent`; set those values in `public.users.system_role` from Table Editor.
3. In Postman environment values, set `supabaseUrl`, `anonKey`, `requesterEmail`, `requesterPassword`, `agentEmail`, and `agentPassword`.
4. Run the collection with the Collection Runner. Its first requester/agent sign-in requests save the temporary access tokens and authenticated user IDs automatically.

The collection deliberately does not contain any real passwords, keys, or access tokens.

## Katalon Recorder evidence

`katalon/Alias_Requester_Workflow.side` is an importable requester frontend smoke test. See `katalon/README.md` for import, recording, and replay steps.
