# Quiet Spot — CSE304 HCI prototype

A mobile-first functional front-end based on the existing Quiet Spot Figma screens, including the three peer-review changes. HTML, CSS, and vanilla JavaScript; no build tools required.

## Run locally
Open `index.html` in a browser, or open this folder in VS Code and use a local static server. For example, with Python installed, run `python -m http.server 8000` from the project folder and visit `http://localhost:8000`.

## Host on GitHub Pages
1. Create a GitHub repository (e.g. `quiet-spot`).
2. Upload index.html, style.css, app.js and README.md to the repository root.
3. Open Settings > Pages. Select Deploy from a branch, main, /(root), then Save.
4. Open the published URL displayed by GitHub Pages and test it in a private browser window. Use that URL in your HCI report.

## Demo script
- Continue as student (no credentials needed). Find a room > Today / 14:00 / 2–4 > Search > Room 2A > 14:00 > Book > enable reminder and choose 15 min > Confirm > loading > Booking confirmed.
- Go to my booking > Extend by 1 hour > confirm updated range > Go to my booking > Cancel booking > Yes, cancel booking > Booking cancelled.
- Empty results: search 10:00 for group 5+.
- Slot conflict: choose any 17:00 slot and confirm; use Choose another time.
- Extension unavailable: try extending the same booking twice.
- Cancel during loading: use Cancel before the simulated booking completes.

## Scope and limitations
Room availability, authentication and slot conflicts are simulated. One booking and the demo sign-in flag are stored locally in the current browser. Reminder choices are saved as preferences, not actual timed notifications. No server, real university accounts, multi-user synchronization, or notification service. The room illustration is a placeholder, as in the source Figma. Font loads from Google Fonts when available, otherwise Arial. The web app adds responsive sizing, 44px minimum tap targets, and explicit demo labels. It is a faithful functional adaptation, not a pixel-perfect automatic Figma export. Do not claim real backend or user testing. The project was AI-assisted; inspect and test the implementation yourself for coursework.
