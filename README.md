# The Navigator — Life Management System

A responsive, local-first React application for personal direction, weekly planning, reflection and action tracking.

## Included tools

- **Home:** entry point and overview of the Navigator system.
- **Life Scan:** rate six life areas and record the reasons behind each score.
- **Life Map:** define the next chapter, three major priorities, area intentions and a guiding word.
- **Weekly Compass:** set a weekly theme, Big 3 outcomes, day-by-day intentions and a weekly review.
- **Next Move:** work through what is flowing, what is off, what is next, a situation analysis and a commitment.
- **7-Day Reset:** daily reflection prompts with completion tracking.
- **Action Tracker:** add, categorize, date, complete and delete practical actions.
- **Navigator Guide:** local guided prompts using selected saved context. It is not a connected generative-AI service and does not send personal entries to an external provider.

## Stage 2 personalisation improvements

- The home dashboard now includes seven editable life-focus areas: career stability, income and financial independence, The Stack Pen and content, Gumroad and digital products, PAVE and community development, health/relationships/personal growth, and purpose/contribution/legacy.
- Each focus area has fields for a desired outcome and one visible next action. These entries are stored inside the existing Life Map data, so they are included in backups, restores and text exports.
- Added realistic operating-condition fields for available weekly hours, monthly project/growth budget, and current constraints.
- The dashboard labels these as focus areas rather than implying that every goal must be pursued simultaneously.

## Stage 1 reliability improvements

- Save status now distinguishes saving, saved and failed browser-storage writes.
- Backup restore checks the application/version and validates the data structure before replacing current data.
- Imported life-area scores are normalized to the supported 1–10 range; action records are checked before import.
- Downloaded files retain their temporary object URL briefly so mobile browsers have time to start the download.
- Main navigation, home shortcuts and 7-Day Reset controls use keyboard-accessible buttons and visible focus styles.
- The app shows a warning when browser storage writes fail. If this happens, download a backup and check the browser's available storage.

## Data and privacy

The application saves each section in the browser's `localStorage` on the device and browser where it is used. Data is not automatically synchronized between devices or browsers. Use **Backup** to download a complete JSON backup and **Restore** to import one. Keep backup files somewhere safe. The text export is useful for reading or sharing a snapshot.

The application does not require an API key. Do not add a private AI API key to frontend React code. If a live AI coach is added later, connect it through a secure backend that keeps credentials off the user's device.

## Requirements

- Node.js 20.19+ (or a compatible newer LTS release)
- npm
- Internet access for the initial dependency installation

## Run locally

From this project directory:

```bash
npm install
npm run dev
```

Open the local address printed by Vite, normally `http://localhost:5173`.

## Create a production build

```bash
npm run build
npm run preview
```

The production files are written to `dist/` and can be deployed to a static hosting provider such as Netlify, Vercel or Cloudflare Pages.

## Deployment

Deploy the contents of `dist/` after a successful production build. No server-side environment variables are required for the current local-first feature set.

## Verification note

The Stage 2 source changes and project structure have been reviewed. A production build could not be run in this environment because npm dependency installation timed out while reaching the package registry. Run `npm install` and `npm run build` in an environment with npm registry access before deploying. Browser interaction testing and live deployment remain outstanding.


## Android installation (PWA)

The project includes a web app manifest, 192px/512px icons, a service worker and an in-app Install control. After deployment over HTTPS, open the site in Chrome on Android, then use the Install control or Chrome menu → Install app / Add to Home screen. The service worker caches the app shell for a basic offline launch; external fonts may not be available offline.

## Backup and recovery safeguards

- Use Backup regularly and store the downloaded JSON file somewhere outside the browser (for example, Google Drive or a computer).
- Restore validates the file and creates a one-step safety copy of the current browser data before replacing it.
- Use Undo restore immediately if you imported the wrong backup.
- Browser storage persistence is requested where supported, but it is not a substitute for exporting backups.
- The service worker caches app files only; it does not back up or sync personal data.
