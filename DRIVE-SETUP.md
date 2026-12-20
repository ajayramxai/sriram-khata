# Google Drive backup: one-time setup (about 15 minutes)

The app backs up to the user's own Google Drive. Google requires a free "OAuth client" that names the app and its web address. You create it once in your Google account; nothing is paid and Google does not review it, because the app only asks for permission to touch files it created itself (`drive.file`).

## Steps

1. Open https://console.cloud.google.com and sign in.
2. Top bar → project picker → **New project** → name `Sriram Khata` → Create. Make sure it is the selected project.
3. Left menu → **APIs & Services → Library** → search **Google Drive API** → **Enable**.
4. Left menu → **Google Auth Platform** (older consoles call it **OAuth consent screen**):
   - **Branding**: App name `Sriram Khata`, User support email and Developer contact = the Google account you are signed in with. Save.
   - **Audience**: choose **External**. Then click **Publish app** (so it is "In production"). Because the only scope is non-sensitive, no verification is needed.
   - **Data access** (or "Scopes"): Add scope → tick `.../auth/drive.file` ("See, edit, create, and delete only the specific Google Drive files you use with this app") → Update → Save.
5. **Clients** (or Credentials → Create credentials → OAuth client ID):
   - Application type: **Web application**. Name: `Khata web`.
   - **Authorized JavaScript origins**: add exactly
     - `https://ajayramxai.github.io`
     - `http://localhost:8765` (for testing on the Mac)
   - Authorized redirect URIs: leave empty. Create.
6. Copy the **Client ID**. It looks like `1234567890-abc123.apps.googleusercontent.com`. It is not a secret.
7. Paste it into `DRIVE_CLIENT_ID` in `index.html` and push. The "Connect Google Drive" row then appears in the app's Settings for everyone who opens it.

## What the user does, once
Settings (gear) → **Connect Google Drive** → pick the Google account → **Allow**. Done. From then on the app keeps a `Sriram Khata` folder in Drive with the ledger file, one copy per month, and the bill photos. When a backup is due and Google needs a fresh sign-in, Home shows a single "Back up to Google Drive" card; one tap and it runs by itself again.

## Restore on a new phone
Install the app → Settings → Connect Google Drive (same account) → **Restore from Drive** → pick the newest file. Entries come back at once; bill photos download in the background.
