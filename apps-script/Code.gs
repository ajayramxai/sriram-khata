/**
 * Sriram Khata: Drive backup endpoint.
 * Paste this whole file into a Google Apps Script project (script.google.com), set CODE, then
 * Deploy → New deployment → Web app → Execute as: Me, Who has access: Anyone → Deploy → copy the URL.
 * Files land in a "Sriram Khata" folder in the Drive of the account that deployed it.
 */
const CODE = 'CHANGE-ME';            // the pairing code typed once in the app's Settings, e.g. SRIRAM-KHATA-2026
const FOLDER = 'Sriram Khata';

function folder_() { const it = DriveApp.getFoldersByName(FOLDER); return it.hasNext() ? it.next() : DriveApp.createFolder(FOLDER); }
function sub_(parent, name) { const it = parent.getFoldersByName(name); return it.hasNext() ? it.next() : parent.createFolder(name); }
function out_(obj) { return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON); }
function put_(folder, name, content, mime) { const it = folder.getFilesByName(name); if (it.hasNext()) { it.next().setContent(content); } else { folder.createFile(name, content, mime); } }

function doPost(e) {
  let body; try { body = JSON.parse(e.postData.contents); } catch (err) { return out_({ ok: false, error: 'bad json' }); }
  if (!body || body.code !== CODE) return out_({ ok: false, error: 'wrong code' });
  const root = folder_();
  if (body.kind === 'ledger' && typeof body.data === 'string') {
    put_(root, 'Khata backup.json', body.data, 'application/json');
    if (body.month && /^\d{4}-\d{2}$/.test(body.month)) put_(root, 'Khata backup ' + body.month + '.json', body.data, 'application/json');
    return out_({ ok: true, at: new Date().toISOString() });
  }
  if (body.kind === 'photo' && body.id && body.data) {
    const bills = sub_(root, 'Bills'); const name = String(body.id).replace(/[^\w.-]/g, '') + '.jpg';
    if (!bills.getFilesByName(name).hasNext()) bills.createFile(Utilities.newBlob(Utilities.base64Decode(body.data), 'image/jpeg', name));
    return out_({ ok: true });
  }
  return out_({ ok: false, error: 'unknown kind' });
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.code !== CODE) return out_({ ok: false, error: 'wrong code' });
  const root = folder_();
  if (p.action === 'ping') return out_({ ok: true, folder: FOLDER });
  if (p.action === 'list') {
    const files = root.getFiles(); const list = [];
    while (files.hasNext()) { const f = files.next(); if (f.getName().indexOf('Khata backup') === 0) list.push({ id: f.getId(), name: f.getName(), modified: f.getLastUpdated().toISOString(), size: f.getSize() }); }
    list.sort(function (a, b) { return b.modified < a.modified ? -1 : b.modified > a.modified ? 1 : 0; });
    return out_({ ok: true, files: list });
  }
  if (p.action === 'get' && p.id) {
    const f = DriveApp.getFileById(p.id);
    const parents = f.getParents(); let inFolder = false; while (parents.hasNext()) if (parents.next().getId() === root.getId()) inFolder = true;
    if (!inFolder) return out_({ ok: false, error: 'not a backup' });
    return ContentService.createTextOutput(f.getBlob().getDataAsString()).setMimeType(ContentService.MimeType.JSON);
  }
  if (p.action === 'photo' && p.id) {
    const it = sub_(root, 'Bills').getFilesByName(String(p.id).replace(/[^\w.-]/g, '') + '.jpg');
    if (!it.hasNext()) return out_({ ok: false, error: 'missing' });
    return out_({ ok: true, data: Utilities.base64Encode(it.next().getBlob().getBytes()) });
  }
  return out_({ ok: false, error: 'unknown action' });
}
