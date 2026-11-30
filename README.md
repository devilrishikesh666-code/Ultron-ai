# Ultron AI

Ultron AI is a professional 3D AI command center created by **Rishikesh Singh**.

## Highlights

- Draggable 360° sun-core 3D scene with rings, sparks, corona glow, zoom and inertia
- AI chat with OpenRouter support and secure Owner Mode
- Browser memory with export
- YouTube planner: titles, hooks, script outline, description, tags and checklist
- Video storyboard and SRT download
- Instagram message draft helper
- Monetization progress tracker

## Run locally

```bash
npm install
cp .env.example .env
npm start
```

Open `http://localhost:3000`.

## Deploy

Use Render from GitHub:

- Build Command: `npm install`
- Start Command: `npm start`
- Add `OPENROUTER_API_KEY`, `OPENROUTER_MODEL=openrouter/auto`, and `OWNER_DASHBOARD_TOKEN` privately in Render environment settings.

For InfinityFree static hosting, upload the `public` files to `htdocs`; live server AI needs Node hosting such as Render.

## Honest limits

Ultron helps plan and organize creator work. It does not guarantee YouTube monetization, and Instagram automatic DM sending requires a connected account and permission.
