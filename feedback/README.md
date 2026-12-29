# SAGE feedback

**Status: switched on (29 Dec 2026).** The web app is deployed as "SAGE feedback receiver" and its URL is already in `config.js`. The steps below are kept for reference, for example if you ever need to redeploy.

## How it was set up

Feedback from teachers is saved as rows in the Google Sheet **SAGE feedback** in Prem Chandran's Google Drive:
https://docs.google.com/spreadsheets/d/130kMovzuDKnRhVI4TqqylMTSJ8rnrvQaemyGbGTRedw/edit

1. Open the sheet. Choose **Extensions > Apps Script**.
2. Delete the sample code, paste everything from `apps-script.gs`, and click **Save**.
3. Optional check: choose `testRow` in the toolbar and click **Run**. Approve the permissions Google asks for (it is your own script editing your own sheet). A test row should appear in the sheet; delete it afterwards.
4. Click **Deploy > New deployment**. Choose the type **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Click **Deploy**, then copy the **Web app URL** (it ends in `/exec`).
6. Open `config.js` in the SAGE folder and paste the URL between the quotes of `feedbackUrl`:
   `window.SAGE_CONFIG = { aiEndpoint: "", feedbackUrl: "https://script.google.com/macros/s/…/exec" };`
7. Upload the updated SAGE folder to your site (GitHub Pages, Netlify or Vercel).

"Anyone" lets SAGE send rows to the sheet without teachers signing in. Teachers cannot see or open the sheet; only you can.

If you change the script later, use **Deploy > Manage deployments > Edit > New version** so the URL stays the same.
