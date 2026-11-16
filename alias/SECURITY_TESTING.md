# Security Hardening Evidence

Week 10 implementation addresses the milestone security requirements as follows.

| Requirement | Implementation | Verification |
|---|---|---|
| Password hashing | Supabase Auth owns password storage; the frontend never stores or writes password hashes. | Register a user, then verify login succeeds without any password field in public database tables. |
| SQL injection protection | All ticket/database requests use Supabase's typed query builder and Row Level Security policies in `supabase/schema.sql`; no SQL string concatenation is used by the browser. | In Postman, try a title search containing `' OR 1=1 --`; confirm it is treated as plain text and does not return other users' tickets. |
| XSS protection | Ticket/comment input is normalized with `cleanText`; React renders text nodes escaped rather than injecting HTML. | Run `npm run test:run`; the ticket-validation tests include input sanitization. Manually submit `<script>alert(1)</script>` as ticket text and confirm no script runs. |
| Safe errors | Browser-facing errors use `safeErrorMessage` where ticket data loads or writes fail. | Run `npm run test:run`; `errorHandling.test.js` verifies provider details are not returned to users. |
| Access restriction | Supabase Row Level Security scopes Requester, Agent, and Administrator ticket actions. | Use the Postman collection with separate Requester and Agent accounts. Confirm a Requester cannot claim/update another ticket. |

## Optional OWASP ZAP scan

Run ZAP only against your own local Alias instance or your own deployed project. Start the app, use ZAP's automated scan against the local URL, and save the generated report outside Git. Do not scan third-party systems.
