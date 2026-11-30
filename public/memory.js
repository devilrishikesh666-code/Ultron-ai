import { $, config, download } from './config.js';
export function getMemories() { try { return JSON.parse(localStorage.getItem(config.memoryKey) || '[]'); } catch { return []; } }
export function setMemories(items) { localStorage.setItem(config.memoryKey, JSON.stringify(items)); renderMemory(); }
export function renderMemory() { const items = getMemories(); $('memoryOut').textContent = items.length ? items.map((x, i) => `${i + 1}. ${x}`).join('\n') : 'No memories saved yet.'; }
export function initMemory(addMsg) {
  renderMemory();
  $('saveMemoryBtn').addEventListener('click', () => { const v = $('memoryInput').value.trim(); if (!v) return; const items = getMemories(); items.push(v); setMemories(items); $('memoryInput').value = ''; addMsg('Memory saved. I will use it in this browser.', 'ai'); });
  $('exportMemoryBtn').addEventListener('click', () => download('ultron-memory.txt', getMemories().join('\n')));
  $('clearMemoryBtn').addEventListener('click', () => { if (confirm('Clear all Ultron memories in this browser?')) setMemories([]); });
}
