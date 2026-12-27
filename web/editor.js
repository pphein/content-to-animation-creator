// What only the web version of the editor has: backup, restore and the pilot code.
import * as store from './store.js';

const $ = (id) => document.getElementById(id);
const mb = (bytes) => (bytes < 1e9 ? `${(bytes / 1e6).toFixed(bytes < 1e7 ? 1 : 0)} MB` : `${(bytes / 1e9).toFixed(1)} GB`);

$('backup-open').onclick = async () => {
  $('backup-note').textContent = '';
  $('backup').showModal();
  const { used, total, safe } = await store.space();
  $('backup-space').textContent = `${mb(used)} used${total ? ` of about ${mb(total)}` : ''}. ${safe ? 'This browser keeps your videos until you delete them.' : 'This browser may clear them when space is low or after a long time, so make backups.'}`;
};
$('backup-close').onclick = () => $('backup').close();

$('backup-make').onclick = async () => {
  try {
    const { blob, count } = await store.backup();
    if (!count) { $('backup-note').textContent = 'There are no videos to back up yet.'; return; }
    const url = URL.createObjectURL(blob);
    Object.assign(document.createElement('a'), { href: url, download: `videos-${new Date().toLocaleDateString('sv')}.ctabackup` }).click();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    $('backup-note').textContent = `${count} ${count === 1 ? 'video' : 'videos'} in the file (${mb(blob.size)}). Keep it in a safe place.`;
  } catch (e) { $('backup-note').textContent = `No backup was made. ${e.message}`; }
};

$('backup-pick').onclick = () => $('backup-file').click();
$('backup-file').onchange = async () => {
  const [file] = $('backup-file').files;
  $('backup-file').value = '';
  if (!file) return;
  $('backup-pick').disabled = true;
  $('backup-note').textContent = 'Restoring…';
  try {
    const { added, same } = await store.restore(file);
    if (added) { location.reload(); return; }
    $('backup-note').textContent = same ? 'Everything in this backup is already here.' : 'This backup is empty.';
  } catch (e) { $('backup-note').textContent = e.message; }
  $('backup-pick').disabled = false;
};

// The voice function reads the code from a cookie.
const saved = () => { try { return localStorage.pilotCode ?? ''; } catch { return ''; } };
$('pilot-code').value = saved();
$('pilot-code').onchange = () => {
  const code = $('pilot-code').value.trim();
  const fine = /^[\w-]{6,64}$/.test(code);
  $('pilot-note').textContent = !code || fine ? '' : 'A code has 6 or more letters and numbers.';
  if (code && !fine) return;
  try { localStorage.pilotCode = code; } catch { /* only for this visit */ }
  document.cookie = `pilot=${code}; path=/api; max-age=${code ? 2592000 : 0}; samesite=strict${location.protocol === 'https:' ? '; secure' : ''}`;
};
if (saved()) $('pilot-code').onchange();
