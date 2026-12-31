# VMM Jharkhand Trackers

Daily portal for the Jharkhand stores (Live Sale, Today's Agenda, Communication Update, Training, Signage Printing, Brilliant Basics).

- `index.html` – the portal (GitHub Pages). Sign in with E-Code + EOSS PIN (first PIN 1234, separate from Leave Planner).
- Article-wise sale for Today's Agenda comes from the BW report (asale.js) or the 0ANALYSIS sale file and is stored in the separate "EOSS Tracker" Google Sheet via its own Apps Script backend (apps-script/Code.gs).
- `signage/` – Signage Printing. The portal shows it inside its tile (`?embed=1`); opened directly it is its own installable app where a store signs in with only its store code (`store.js` holds the store list). Same templates in both.
