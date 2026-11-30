import { $ } from './config.js';
import { getMemories, setMemories } from './memory.js';
export function initYouTube(addMsg) {
  $('ytBtn').addEventListener('click', () => {
    const topic = $('ytTopic').value.trim() || 'AI tools';
    const channel = $('channelName').value.trim() || 'your channel';
    const type = $('ytType').value;
    $('ytOut').textContent = `Channel: ${channel}\nType: ${type}\nTopic: ${topic}\n\nTitles:\n1. ${topic} — Nobody Tells You This\n2. I Tried ${topic} for 7 Days\n3. ${topic} in Simple Steps\n\nHook: "Stop scrolling. In this video, I will show ${topic} in the easiest way."\n\nScript outline:\n0:00 Hook\n0:10 Problem\n0:30 Main points with examples\n2:00 Best tip\n2:30 Summary + subscribe call\n\nThumbnail text: ${topic.split(' ').slice(0, 3).join(' ').toUpperCase()}\nDescription: Learn ${topic} step by step. Comment your doubt and subscribe for more.\nTags: ${topic}, youtube, tutorial, ai, hindi, shorts\n\nUpload checklist: original content, clear audio, captions, pinned comment, reply to first comments.`;
    addMsg(`YouTube plan ready for: ${topic}`, 'ai');
  });
  $('savePlanBtn').addEventListener('click', () => { const plan = $('ytOut').textContent.trim(); if (!plan) return; const items = getMemories(); items.push('YouTube plan: ' + plan.slice(0, 600)); setMemories(items); addMsg('Plan saved to memory.', 'ai'); });
}
