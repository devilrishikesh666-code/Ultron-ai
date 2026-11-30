import { $, config } from './config.js';
import { initSunCore } from './three-scene.js';
import { initMemory, getMemories } from './memory.js';
import { initYouTube } from './youtube.js';
import { initVideo } from './video.js';
import { initInstagram } from './instagram.js';
import { initMonetize } from './monetize.js';
import { startVoice, speak } from './voice.js';

let ownerToken = '';
let lastReply = '';
let messages = [];
try { messages = JSON.parse(localStorage.getItem(config.chatKey) || '[]'); } catch { messages = []; }

function saveChat() { localStorage.setItem(config.chatKey, JSON.stringify(messages.slice(-20))); }
function addMsg(text, who = 'ai') {
  const div = document.createElement('div'); div.className = 'msg ' + (who === 'me' ? 'me' : 'ai'); div.textContent = text;
  $('chatBox').appendChild(div); $('chatBox').scrollTop = $('chatBox').scrollHeight;
  if (who === 'ai') lastReply = text;
}
function localBrain(q) {
  const text = q.toLowerCase(); const mem = getMemories().join(' ');
  if (text.includes('youtube') || text.includes('video')) return 'I can plan your video: strong hook, clear scenes, title, thumbnail text, description and upload checklist. Use YouTube Work below.';
  if (text.includes('monet')) return 'I can help track progress and improve videos, but YouTube decides monetization. Focus on original content and watch time.';
  if (text.includes('instagram')) return 'I can draft Instagram messages. Automatic DM sending needs a connected account and permission.';
  if (text.includes('remember') || text.includes('memory')) return mem ? 'I remember: ' + mem : 'Save something in Ultron Memory and I will use it here.';
  return 'Command received. Tell me your YouTube topic, video idea, or what to remember.';
}
async function checkHealth() {
  try { const r = await fetch('/api/health', { headers: ownerToken ? { 'x-owner-token': ownerToken } : {} }); const j = await r.json(); $('providerLine').textContent = j.apiKeyConfigured ? `${j.provider} • ${j.model}` : 'Local mode • add server key for live AI'; }
  catch { $('providerLine').textContent = 'Static preview • local mode'; }
}
async function sendChat() {
  const q = $('chatInput').value.trim(); if (!q) return;
  addMsg(q, 'me'); messages.push({ role: 'user', content: q }); $('chatInput').value = '';
  try {
    const r = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json', ...(ownerToken ? { 'x-owner-token': ownerToken } : {}) }, body: JSON.stringify({ messages }) });
    const j = await r.json(); if (!r.ok) throw new Error(j.error || 'AI unavailable');
    addMsg(j.reply, 'ai'); messages.push({ role: 'assistant', content: j.reply });
  } catch { const reply = localBrain(q); addMsg(reply, 'ai'); messages.push({ role: 'assistant', content: reply }); }
  saveChat();
}
function initOwner() {
  const dialog = $('ownerDialog');
  $('ownerBtn').addEventListener('click', () => dialog.showModal());
  $('unlockBtn').addEventListener('click', async event => {
    event.preventDefault(); ownerToken = $('ownerToken').value.trim();
    try { const r = await fetch('/api/admin/status', { headers: { 'x-owner-token': ownerToken } }); const j = await r.json(); if (!r.ok) throw new Error(j.error); $('ownerStatus').textContent = 'Owner Mode unlocked.'; $('ownerBtn').textContent = 'Owner Mode Active'; setTimeout(() => dialog.close(), 500); }
    catch (e) { ownerToken = ''; $('ownerStatus').textContent = e.message || 'Owner authentication failed.'; }
    checkHealth();
  });
  window.addEventListener('pagehide', () => { ownerToken = ''; });
}
messages.forEach(m => addMsg(m.content, m.role === 'user' ? 'me' : 'ai'));
if (!messages.length) addMsg('Ultron AI online. Drag the sun core, then tell me your YouTube topic or video idea.', 'ai');
$('sendBtn').addEventListener('click', sendChat);
$('chatInput').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendChat(); } });
$('voiceBtn').addEventListener('click', () => startVoice(text => { $('chatInput').value = text; sendChat(); }));
$('speakBtn').addEventListener('click', () => speak(lastReply));
initSunCore(); initMemory(addMsg); initYouTube(addMsg); initVideo(addMsg); initInstagram(); initMonetize(); initOwner(); checkHealth();
