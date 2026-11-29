/* ------------------------------------------------------------------
   Pantry Watch — settings
   After deploying the Google Apps Script (see README), paste its
   Web app URL into API_URL.
------------------------------------------------------------------- */
window.SAAF_CONFIG = {
  API_URL: "https://script.google.com/macros/s/AKfycby_R4zASPDMW_fEhy4Nt4h1XWHa4x1tI-eT-4NuBhKglmYpVmVgvMcxhTc4ctr2MMYS/exec",

  // Public address of the site. QR codes point here.
  SITE_URL: "https://saumya-a-chauhan.github.io/Water_Filter/",

  HOSTELS: ["boys", "girls"],
  FLOORS: 10,

  // How often each item should be done, in days. Cleaning is weekly;
  // the plastic dispenser jar is replaced every 6 months.
  INTERVAL: { filter: 7, dispenser: 7, jar: 180, fridge: 7 },

  // Days after which an item turns amber (first number) and red (second).
  // Weekly items: green up to 5 days, amber on days 6–7 (due), red after 7.
  THRESHOLDS: {
    filter: [5, 7],       // steel filter cleaning
    dispenser: [5, 7],    // dispenser cleaning
    jar: [150, 180],      // plastic jar replacement
    fridge: [5, 7]        // fridge clear-out of expired food
  },

  // Planned cleanings shown to students and the warden.
  // hostel: "boys" | "girls"; floor: 1–10 or "all"; type: filter | dispenser | jar | fridge
  SCHEDULE: [
    { hostel: "girls", floor: 4, type: "fridge", date: "2026-12-01", time: "10:00" }
  ]
};
