# Khata: a credit book for small shops

A payments and purchases book for a small shop, built as an installable web app. One HTML file, no account, no server. Everything stays on the owner's phone, with an automatic backup to Google Drive that the owner never has to think about.

**[▶ Try the demo](https://ajayramxai.github.io/sriram-khata/demo/)** with three months of made-up data. Open it on a phone for the real feel. Nothing you do in the demo touches anyone's ledger.

<p>
  <img src="docs/home.jpg" width="230" alt="Home: payments due, this month, recent entries">
  <img src="docs/insights.jpg" width="230" alt="Insights: paid versus purchased by day">
  <img src="docs/search.jpg" width="230" alt="Search across parties, notes, categories and amounts">
  <img src="docs/party.jpg" width="230" alt="A party page with schedule and history">
</p>

## The story

A hardware, sanitary and paint shop in Odisha ran on thick notebooks. Whom was paid, how much is still owed to whom, which bill was for which purchase, when the next weekly payment is due. Finding anything meant turning pages. The owner is not a phone person and was never going to learn accounting software.

This app replaced the notebooks in one evening. Two big buttons, Payment and Purchase. Everything else follows from that.

## What it does

- **Home**: payments due (overdue, today, this week) with a prefilled Pay button, this month's paid / purchased / to pay, recent entries, one-tap search.
- **Entries**: amount (sums like 2500 + 3200 work), date from a calendar, party and category from searchable pickers that can add new ones on the spot, Cash / Cheque / Online, note, up to four bill photos from the camera.
- **Insights**: day, week, month, year or custom range. Paid versus purchased chart, purchases by category and sub-type, by party, how you paid, and what is still owed to each party. One button turns the period into a one-page image to save, share on WhatsApp or print.
- **Parties**: balance per party, a weekly / fortnightly / monthly payment schedule with an editable amount for the current cycle, partial payments carry the remainder forward.
- **Categories**: rename, sub-types, delete with "move these entries to…".
- **Search**: party, note, category, amount or date, with a filter for entries that have a bill photo and a thumbnail of the bill in the results.
- **Backup**: every change is copied by itself to a folder in Google Drive through a tiny Apps Script, with no Google login on the phone (see `DRIVE-SETUP.md`). Monthly copies, bill photos included, restore to a new phone in two taps. Also: share a backup file, restore from a file, export CSV.
- **Look**: Apple-style dark or light interface, glass tab bar, large type, nothing to configure before use.

## Install on Android

1. Open the app link in **Chrome**.
2. Tap **⋮ → Install app** (older phones say **Add to Home screen**).
3. Open **Khata** from the home screen. It works offline and updates itself.

## Privacy

Data lives in the browser's storage on the phone and, when backup is turned on, in the owner's chosen Google Drive. The hosted page is the empty app; it holds no one's data. This public repository holds only the code and the demo.

## Files

- `index.html`: the whole app (styles, data, views, chart, backup client).
- `sw.js`: service worker for offline use. Bump `V` when shipping.
- `manifest.webmanifest`, `icon-*`: install metadata and icons.
- `apps-script/Code.gs`: the Drive backup endpoint, deployed in the owner's Google account.
- `demo/`: the same app with its own storage, no backup, and sample data seeded on first open.
- `DRIVE-SETUP.md`: backup setup, once.

## Run locally

```bash
python3 -m http.server 8765 --directory .
```

Then open http://localhost:8765 (or `/demo/`).

## Licence

Source available for reading and learning. All rights reserved; please ask before reusing it in a product. Built by [Ajay Ram](https://github.com/ajayramxai) · [Instagram](https://instagram.com/ajayram.xai) · [YouTube](https://www.youtube.com/@AjayRamXAI)
