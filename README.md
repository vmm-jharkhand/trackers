# VMM Jharkhand Trackers

Daily portal for the Jharkhand stores (Live Sale, Today's Agenda, Communication Update, Training, Brilliant Basics).

- `index.html` – the portal (GitHub Pages). Sign in with E-Code + EOSS PIN (first PIN 1234, separate from Leave Planner).
- Article-wise sale for Today's Agenda comes from the BW report (asale.js) or the 0ANALYSIS sale file and is stored in the separate "EOSS Tracker" Google Sheet via its own Apps Script backend (apps-script/Code.gs).
- `signage/` – Signage Printing, its own installable app (not in the portal since 1 Jan 2027). A store signs in with only its store code (`store.js` holds the store list). Templates: `signage/admin.html`.
