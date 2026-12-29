/* SAGE settings.
   aiEndpoint: leave empty to run SAGE fully on its own (no AI, no data leaves the browser).
   To switch on the optional "Tailor" and "Re-read" features, set it to your school's
   AI endpoint, e.g. "/api/sage-ai" when deployed with the included Vercel function.
   feedbackUrl: the Google Apps Script web app URL that saves feedback to the
   "SAGE feedback" Google Sheet (see feedback/README.md). Leave empty to turn sending off.
   goatcounterCode: the site code from goatcounter.com (e.g. "sage-sg" for sage-sg.goatcounter.com).
   Counts visits with no cookies. Leave empty to turn it off. */
window.SAGE_CONFIG = { aiEndpoint: "", feedbackUrl: "https://script.google.com/macros/s/AKfycbxQBSZahslhi5WM-b-Q4rdp70IE9l6zlNMZryDpVxM_FTqwby0i_yHQmNDguZ1MC6WW/exec", goatcounterCode: "sage-sg" };
