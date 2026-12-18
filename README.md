<p align="center">
  <img src="brand/banner.png" alt="Locus — your place on the web." width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Manifest-V3-3b82f6" alt="Manifest V3">
  <img src="https://img.shields.io/badge/data-local-22c55e" alt="Data stays local">
  <img src="https://img.shields.io/badge/license-MIT-3b82f6" alt="MIT license">
</p>

# Locus

Your browser gives you a new tab dozens of times a day. Most of the time, it
gives you nowhere useful to begin.

**Locus turns that moment into a calm home for the things you are trying to
keep track of** — bookmarks, tasks, habits, notes, and the next clear step.

<p align="center">
  <img src="brand/screenshot.png" alt="The latest Locus dashboard with boards, notes, habits, calendar, tasks and Pomodoro" width="100%">
</p>

## Why Locus

Work gets scattered across tabs. Small intentions disappear. Tomorrow starts
with the same unfinished things you meant to remember yesterday.

Locus keeps the useful parts of your day together on every new tab:

- bookmark boards in the middle;
- quick notes, habits, and a calendar on the left;
- today’s to-dos and Pomodoro focus on the right;
- a private Daily Compass that helps you begin with context;
- separate pages for different parts of your life, with a Recycle Bin for safe recovery.

Everything stays in the browser. There is no account, server, analytics, or
runtime network dependency.

## A workspace that feels familiar

One Locus workspace might hold an arXiv reading list, a GitHub build queue, a
few Figma and YouTube Studio links, notes from a research session, a habit to
read ten pages, and the one task that should not get lost today. The point is
not to organise a perfect life—it is to make the scattered pieces visible
enough to choose what comes next.

## Install (GitHub Releases)

1. Download the latest `locus-*.zip` from [GitHub Releases]([https://github.com/atkareprathmesh/Locus/releases/latest](https://github.com/abinash2553J/Locus/releases/tag/Locus)) and unzip it to a permanent folder.
2. Open `chrome://extensions` (or `edge://extensions`), enable **Developer mode**, choose **Load unpacked**, and select the unzipped folder.
3. Open a new tab and choose **Keep it** when Chrome asks to confirm the new-tab provider.

To update later, download the newer release, overwrite the files in that same folder, and press the reload button on the Locus card in `chrome://extensions`.

## Build from source

```bash
git clone https://github.com/atkareprathmesh/Locus.git
cd Locus
npm install
npm run build
```

Then open `chrome://extensions`, enable **Developer mode**, choose **Load unpacked**, and select the generated `dist/` folder.

To update an existing source install:

```bash
git pull
npm run build
```

Then press the reload button on the Locus card in `chrome://extensions`.

## Privacy by default

Locus stores personal data in the browser’s local extension storage. Bookmark
boards sync with Chrome’s bookmark store; notes, tasks, habits, journal entries,
and settings do not leave the browser.

## Develop

```bash
npm run dev      # local preview at http://localhost:5173
npm test
npm run lint
npm run build    # outputs extension bundle to dist/
```

To package a GitHub Release, run `npm run build` and zip the **contents** of `dist/` (so `manifest.json` is at the zip root).

Built with Vite, React, TypeScript, and Manifest V3.

## License

MIT
