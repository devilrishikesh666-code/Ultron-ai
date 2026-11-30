import { $ } from './config.js';
function makeDraft() {
  const user = $('igUser').value.trim().replace('@', '');
  const msg = $('igMsg').value.trim() || 'Hi! Please check my new video and tell me your feedback.';
  $('igOut').textContent = (user ? `To: @${user}\n` : '') + msg;
  return user;
}
export function initInstagram() {
  $('igBtn').addEventListener('click', makeDraft);
  $('igOpenBtn').addEventListener('click', async () => { const user = makeDraft(); try { await navigator.clipboard.writeText($('igOut').textContent); } catch {} window.open(user ? `https://www.instagram.com/${user}/` : 'https://www.instagram.com/', '_blank'); });
}
