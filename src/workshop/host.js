/* Where the page is running. As a claude.ai artifact it saves through its host
   and survives reloads; as a local page it saves through a download link. */
import {$, setText} from './dom.js';

const claude = window.claude;
const hosted = !!claude?.use;
let downloads = null;
if (hosted) claude.use('downloads').then(d => { downloads = d; }).catch(() => {});

function tell(message) {
  setText('note', message);
  if ($('exports').open) setText('info', message);
}

export async function save(blob, name) {
  if (!blob) { tell('The image could not be saved.'); return; }
  if (downloads) {
    try {
      await downloads.save({filename: name, data: blob});
      tell('Saved ' + name + '.');
    } catch { tell('The file was not saved.'); }
    return;
  }
  // Where the host offers no saving, text is copied and images are explained.
  if (hosted) {
    if (blob.type === 'application/json') try {
      await navigator.clipboard.writeText(await blob.text());
      tell('Saving is not available here, so ' + name + ' was copied as text. Paste it into a file with that name.');
      return;
    } catch { /* fall through to the plain explanation */ }
    tell('Saving is not available in this view.' + (blob.type === 'image/png' ? ' Try right-clicking the picture to save it.' : ''));
    return;
  }
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 20000);
}

export const saveJSON = (data, name) =>
  save(new Blob([JSON.stringify(data, null, 2)], {type: 'application/json'}), name);

// Keep the cast when a shared page reloads for a new version.
export function keepAcrossReloads(snapshot, restore) {
  const hot = claude?.hot;
  hot?.snapshot?.(snapshot);
  if (hot?.ready) hot.ready(restore);
  else if (hot?.data) restore(hot.data);
}
