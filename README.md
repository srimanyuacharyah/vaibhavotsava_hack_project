# Vaibhavotsava Hack Project

Prototype: a polished web demo (Vite + React) showcasing an event schedule, a registration mock, and a Notification Simulator to emulate push notifications without Firebase.

Quick start

1. Install dependencies

```bash
npm install
```

2. Run dev server

```bash
npm run dev
```

3. Open the URL printed by Vite (usually http://localhost:5173)

What this prototype includes

- `EventList` — schedule and a one-click registration mock
- `NotificationSimulator` — admin-like composer that uses the Browser Notification API to simulate push notifications and keeps a recent log

Notes

- The screenshot you attached instructed to simulate notifications rather than integrate Firebase; this prototype follows that direction (no Firebase integrated).
- For a hackathon-ready submission we added an admin mock, event detail view, and a basic service worker for offline caching.

For a hackathon-ready submission we added an admin mock, event detail view, keyboard accessibility (Escape to close modals, focus management), subtle UI animations, and a production-minded service worker with cache versioning and SPA fallback.

Testing notes

- To test scheduled notifications: open the Admin Panel in the right column, provide a title/body and a small delay (e.g., 5 seconds), then click `Schedule Notification`. The browser notification will appear after the delay (you may need to allow notifications).
- The Notification Simulator still lets you compose and instantly simulate notifications.
- The service worker registers automatically in the dev server and caches core assets; for production, build the app and serve the `dist` folder — then the SW will be able to cache the build output. See the Node/npm steps below to run the dev server.

Windows: install Node (two options)

1) Recommended — installer from Node.js website

 - Download the LTS installer from https://nodejs.org and run it. This installs `node` and `npm` and adds them to PATH.

2) Quick — use `winget` (Windows 10/11 with App Installer)

```powershell
winget install --id OpenJS.NodeJS.LTS -e
```

Verify installation

```powershell
node -v
npm -v
```

Run the prototype locally (once Node/npm present)

```powershell
cd C:\Users\Lenovo\Desktop\sri\vaibhavotsava_hack_project
npm install
npm run dev
```

When you're ready I can re-run `npm install` and start the dev server in this environment — tell me after you've installed Node/npm or paste the `node -v`/`npm -v` output and I'll continue.

# vaibhavotsava_hack_project