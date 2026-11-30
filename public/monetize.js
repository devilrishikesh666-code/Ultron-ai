import { $ } from './config.js';
export function trackMoney() {
  const subs = Number($('subs').value) || 0;
  const hours = Number($('hours').value) || 0;
  const views = Number($('shortsViews').value) || 0;
  const longPath = Math.min(100, Math.round((subs / 1000) * 50 + (hours / 4000) * 50));
  const shortsPath = Math.min(100, Math.round((subs / 1000) * 50 + (views / 10000000) * 50));
  const progress = Math.max(longPath, shortsPath);
  $('moneyBar').style.width = progress + '%';
  $('moneyOut').textContent = `Progress estimate: ${progress}%\nSubscribers: ${subs}/1000\nWatch hours path: ${hours}/4000\nShorts path: ${views}/10,000,000 views\n\nNext work: publish original videos, improve titles and thumbnails, increase watch time, avoid reused content, and check YouTube Studio eligibility.`;
}
export function initMonetize() { $('moneyBtn').addEventListener('click', trackMoney); trackMoney(); }
