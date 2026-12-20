# Drive backup: one-time setup (about 10 minutes, no login needed on the phone)

> Status: deployed on 2026-12-20 under the owner's Google account as the Apps Script project "Sriram Khata backup"; its web app URL is in `SYNC_URL` in `index.html`. The pairing code is not stored in this repo.

The app sends every change to a tiny Google Apps Script that you deploy in **your** Google account. The script writes the files into **your** Drive, in a folder called `Sriram Khata`. The phone never signs in to Google; it only needs the backup code you choose.

## Steps (on your Mac, signed in to the Google account that should hold the backups)

1. Open https://script.google.com → **New project**. Name it `Sriram Khata backup`.
2. Delete the sample code, paste the whole of `apps-script/Code.gs` from this repo.
3. On the first line, replace `CHANGE-ME` with a code of your choice, for example `SRIRAM-KHATA-2026`. Anything typed on a phone easily. Save (⌘S).
4. Top right: **Deploy → New deployment**. Click the gear next to "Select type" → **Web app**.
   - Description: `v1`
   - Execute as: **Me**
   - Who has access: **Anyone**
   - **Deploy**. Google asks you to authorise: Review permissions → choose your account → "Advanced" → "Go to Sriram Khata backup (unsafe)" (it says unsafe only because you wrote it yourself) → Allow.
5. Copy the **Web app URL**. It looks like `https://script.google.com/macros/s/AKfy…/exec`.
6. Send me the URL and the code. I put the URL into `SYNC_URL` in `index.html` and push. The code is never in the repo; it is typed once on the phone.

Later changes to the script need **Deploy → Manage deployments → edit (pencil) → Version: New version → Deploy**, keeping the same URL.

## What the phone user does, once
Settings (gear) → **Turn on Drive backup** → type the code → **Connect**. The first backup runs immediately. From then on every change is copied by itself whenever the phone is online. If something stops working for more than three days, Home shows one "Backup is not reaching Drive" card with a Retry button.

## Restore on a new phone
Install the app → Settings → Turn on Drive backup (same code) → **Restore from Drive** → pick the newest file. Entries come back at once; bill photos download in the background.

## What ends up in Drive
`Sriram Khata/Khata backup.json` (always the latest), `Khata backup 2026-12.json` (one per month, last state of that month), `Bills/<photo id>.jpg`. Drive also keeps earlier versions of the rolling file for 30 days (right-click → Manage versions).
