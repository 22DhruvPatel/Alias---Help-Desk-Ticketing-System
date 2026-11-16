# Katalon Recorder Test

`Alias_Requester_Workflow.side` is an importable browser test for the requester workflow: sign in, create a ticket, and verify the ticket detail page.

## Before recording or running

1. Start Alias with `npm run dev` and keep `http://localhost:5173` open.
2. Ensure `supabase/schema.sql` has been run.
3. Create one verified Requester account in Supabase.

## Import and run in Katalon Recorder

1. Open the Katalon Recorder browser extension.
2. Select **Open** or **Import** and choose `Alias_Requester_Workflow.side`.
3. Create a Katalon **Profile** with global variables named `requesterEmail` and `requesterPassword`, then use them in the test as `${requesterEmail}` and `${requesterPassword}`. The account must have the `Requester` role. Do not save real credentials in Git.
4. Click **Play** for `Requester signs in and creates a ticket`.
5. Show the green command results as evidence of frontend interaction testing.

## Recording a new test yourself

1. Click **Record** in Katalon Recorder.
2. Perform the flow: sign in as Requester, create ticket, submit, open it; or sign in as Agent, claim a ticket, change status, add comment.
3. Click **Stop**, rename the test, then click **Export** and save the `.side` file in this `katalon` folder.

Katalon Recorder captures and replays browser actions. For an actual presentation video, use Windows Game Bar (`Win + Alt + R`) or another screen-video app while the Katalon test runs.

This version uses the portable `pause` command because some Katalon Recorder releases do not support `waitForElementVisible`.
