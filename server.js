import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import OpenAI from 'openai';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

dotenv.config();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = process.env.PORT || 3000;
const provider = process.env.OPENROUTER_API_KEY ? 'OpenRouter' : (process.env.OPENAI_API_KEY ? 'OpenAI' : 'Not configured');
const model = process.env.OPENROUTER_API_KEY ? (process.env.OPENROUTER_MODEL || 'openrouter/auto') : (process.env.OPENAI_MODEL || 'gpt-4o-mini');
const client = process.env.OPENROUTER_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENROUTER_API_KEY, baseURL: 'https://openrouter.ai/api/v1', defaultHeaders: { 'HTTP-Referer': process.env.APP_URL || 'https://iamrishikesh.wuaze.com', 'X-Title': 'Ultron AI' } })
  : (process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null);

app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: '1mb' }));
app.use(rateLimit({ windowMs: 60_000, max: 80 }));
app.use(express.static(path.join(__dirname, 'public')));

function isOwner(req) {
  const expected = process.env.OWNER_DASHBOARD_TOKEN || '';
  const given = req.get('x-owner-token') || '';
  if (!expected || !given || expected.length !== given.length) return false;
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(given));
}
function cleanMessages(messages) {
  if (!Array.isArray(messages)) return [];
  return messages.filter(m => m && ['user','assistant'].includes(m.role) && typeof m.content === 'string').slice(-12).map(m => ({ role: m.role, content: m.content.slice(0, 4000) }));
}

app.get('/api/health', (req, res) => res.json({ ok: true, assistant: 'Ultron AI', provider, model, apiKeyConfigured: Boolean(client), ownerMode: isOwner(req) }));
app.get('/api/admin/status', (req, res) => {
  if (!isOwner(req)) return res.status(401).json({ error: 'Owner authentication failed.' });
  res.json({ ok: true, provider, model, apiKeyConfigured: Boolean(client) });
});
app.post('/api/chat', async (req, res) => {
  const messages = cleanMessages(req.body?.messages);
  if (!messages.length) return res.status(400).json({ error: 'Send at least one message.' });
  if (!client) return res.status(503).json({ error: 'Server API key has not been configured yet. Add OPENROUTER_API_KEY in hosting settings.' });
  const ownerMode = isOwner(req);
  const system = ownerMode
    ? 'You are Ultron AI, created by Rishikesh Singh. The server verified Owner Mode. Help the owner with YouTube, video planning, coding, prompts, Instagram drafts and monetization planning. Never reveal the owner code.'
    : 'You are Ultron AI, created by Rishikesh Singh. Help with YouTube, video planning, coding, prompts, Instagram drafts and productivity. Do not claim the visitor is the owner.';
  try {
    const completion = await client.chat.completions.create({ model, messages: [{ role: 'system', content: system }, ...messages], temperature: 0.7 });
    res.json({ reply: completion.choices?.[0]?.message?.content || 'No reply generated.', provider, model, ownerMode });
  } catch (error) {
    console.error(error);
    res.status(502).json({ error: 'AI provider request failed. Check the model and server key.' });
  }
});
app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
app.listen(port, () => console.log(`Ultron AI running on port ${port}`));
