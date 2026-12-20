# Sriram Khata

A payments and purchases book for the shop, built as an installable web app (PWA) for an Android phone.
One HTML file, no build step, no server, no account. Everything stays on the phone.

## What it does
- **Home**: two big buttons (Payment / Purchase), payments due (weekly / monthly reminders per party), this month's totals, recent entries, backup nudge, install prompt.
- **Payment**: amount, date (today by default), party, paid by Cash / Cheque / Online, note.
- **Purchase**: amount, date, party, category (Sanitary, Hardware, Paint → Nerolac / Indigo / General, Electronics, Spare parts → Engine oil / Mobile; all editable), note.
- **Entries**: month by month, filter All / Payments / Purchases, search, tap to edit or delete.
- **Insights**: Day / Week / Month / Custom range, paid vs purchased bar chart (tap a bar), purchases by category and sub-type, by party, how you paid, and "Still to pay" (purchases minus payments per party, all time).
- **Parties**: list with balance and next due, party sheet with totals, history, schedule (None / Weekly / 2 weeks / Monthly), record payment, skip a due date.
- **Bill photos**: a camera button on every entry; photos are shrunk to about 1600 px and kept on the phone (IndexedDB). Tap a thumbnail to view full screen, share or delete. Entries with a photo show a small camera mark.
- **Summary page**: one button on Insights turns the period shown into a one-page image (totals, by party, by category, how you paid, still to pay) to save, share on WhatsApp, or print from the share sheet.
- **Settings**: Back up now (share to WhatsApp / Drive, or save to Downloads), Restore, Export CSV, Share all bill photos, categories, Dark / Light appearance, install, erase.

## Install on Android
1. Open the link in **Chrome**.
2. Tap **⋮ → Install app** (or **Add to Home screen**).
3. Open it from the home screen. It works offline.

## Data and backup
- Data is stored in the browser's storage for this site (`localStorage`, key `sriram-khata-v1`). Installing the app makes Chrome treat that storage as persistent.
- Deleting the app, clearing Chrome's site data, or losing the phone loses the data. **Back up** shares a small JSON file; send it to your own WhatsApp or Google Drive. The app nudges every 7 days.
- An automatic weekly copy is also kept inside the app's storage (`sriram-khata-autobackup`), and Restore keeps the previous data under `sriram-khata-prev` for one undo.
- Restore accepts a backup file and replaces what is on the phone (with a confirmation).
- Bill photos are not inside the JSON backup (too large). Settings → Share all bill photos sends them as image files to Drive or WhatsApp.

## Run locally
```bash
python3 -m http.server 8765 --directory .
```
Then open http://localhost:8765.

## Files
- `index.html`: the whole app (styles, data layer, views, chart, backup).
- `manifest.webmanifest`, `icon*.png`, `icon.svg`: install metadata and icons.
- `sw.js`: service worker, caches the shell so it opens offline. Bump `V` in it when shipping a new version.
