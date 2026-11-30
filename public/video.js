import { $, download } from './config.js';
export function initVideo(addMsg) {
  $('storyBtn').addEventListener('click', () => {
    const idea = $('videoIdea').value.trim() || 'A hero robot saves a city';
    const duration = $('videoDuration').value;
    $('videoOut').textContent = `Duration: ${duration}\nStyle: cinematic 3D, glowing sun core, dark navy room, orange-gold light, smooth camera push-in\n\nScene 1: Opening wide shot — ${idea}\nScene 2: Hero enters with glowing core light\nScene 3: Problem appears, people need help\nScene 4: Hero uses smart power and solves it\nScene 5: Emotional victory, sunrise, final title\n\nPrompt: cinematic 3D robot hero, glowing orange sun core, concentric rings, sparks, dark navy background, ultra detailed, no text except final title.`;
    addMsg('Storyboard ready.', 'ai');
  });
  $('srtBtn').addEventListener('click', () => {
    const idea = $('videoIdea').value.trim() || 'Ultron AI video';
    download('ultron-video.srt', `1\n00:00:00,000 --> 00:00:05,000\n${idea}\n\n2\n00:00:05,000 --> 00:00:12,000\nUltron AI begins the mission.\n\n3\n00:00:12,000 --> 00:00:20,000\nThe hero solves the problem.\n\n4\n00:00:20,000 --> 00:00:30,000\nCreated by Rishikesh Singh.\n`);
  });
}
