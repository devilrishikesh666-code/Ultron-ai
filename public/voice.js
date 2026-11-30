export function startVoice(onText) {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) { alert('Voice input is not supported in this browser.'); return; }
  const recognition = new Recognition(); recognition.lang = 'en-IN';
  recognition.onresult = event => onText(event.results[0][0].transcript);
  recognition.start();
}
export function speak(text) {
  if (!text || !window.speechSynthesis) return;
  const utterance = new SpeechSynthesisUtterance(text); utterance.rate = 0.95; utterance.pitch = 0.65; speechSynthesis.speak(utterance);
}
