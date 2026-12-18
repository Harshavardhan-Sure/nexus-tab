# 🪐 Nexus Tab

> A premium, distraction-free search dashboard for your browser's new tab page.

[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](LICENSE)
[![Manifest Version](https://img.shields.io/badge/Manifest-V3-blue.svg)](manifest.json)
[![Version](https://img.shields.io/badge/Version-1.6.0-purple.svg)](manifest.json)

**Nexus Tab** is a beautiful, distraction-free dashboard that replaces your default new tab page. It helps you search faster and stay organized with built-in productivity tools like a Pomodoro timer, quick notes, and a checklist.

---

## ✨ Features

- **🔍 Multi-Engine Prefix Search & Inline Converter:** Switch between 60+ built-in engines (Google, GitHub, PyPI, Docker, Crates.io, HuggingFace, DeepSeek, arXiv, Netflix, YouTube, etc.) or custom engines via prefixes, and convert units, currencies, and timezones inline (e.g., `100 usd to inr`, `5 km to mi`, `3pm est to ist`).
- **⏱️ Integrated Productivity Dock:** A sleek dock containing:
  - **Pomodoro Timer + Ambient Sound Mixer:** 25-minute focus intervals, break presets, and Web Audio Rain / Brown Noise / Lo-Fi Drone tracks with auto-play.
  - **Sticky Notes:** Quick text pad with Markdown preview that auto-saves your thoughts.
  - **To-Do List:** Interactive task tracker with priorities and due dates.
  - **Workspaces:** Save and restore open browser tab sessions.
  - **Habit Tracker:** Daily check-ins with streak tracking and a 7-day heatmap.
  - **Quick Snippets:** Save frequently used text for 1-click copy or instant `Ctrl` + `K` clipboard access.
- **🌐 World Clock & Weather:** Top-left pinned city clocks and top-right live weather forecast.
- **🎨 Premium Customization & Aesthetics:**
  - **Curated & Full Custom Accents:** Color coordinate your dashboard with presets (Emerald, Blue, Purple, Amber, Rose, Cyan), a full color picker, custom hex input, or auto-match your wallpaper palette.
  - **Zen Focus Mode:** Instant distraction-free mode via dedicated button, `Alt` + `F`, command palette, or settings.
  - **Light/Dark Theme:** Flawless transition between themes.
  - **Custom Backgrounds:** Upload any image and dial in the visual aesthetic with interactive **blur** and **dim (opacity)** controls.
  - **Layout Density:** Switch between Compact, Balanced, or Spacious views.
- **⌨️ Keyboard-Centric Control:** Search, change engines, and execute operations purely with keyboard shortcuts.
- **⚡ Command Palette:** Press `Ctrl` + `K` to launch a command center to quickly trigger settings, change engines, or navigate dashboard options.
- **🔒 Privacy & Portability:** Import and export your entire setup configuration as a JSON file. All settings and data are stored locally in your browser storage.

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|:---|:---|
| `/` | Focus search box |
| `←` / `→` | Switch active search engine |
| `↑` / `↓` | Select autocomplete suggestion |
| `Esc` | Clear active search |
| `Enter` | Perform search using the active engine |
| `Ctrl` + `K` | Open command palette |
| `Alt` + `F` | Toggle Focus Mode (Zen) |
| `[prefix] [query]` | Quick search with specific engine (e.g., `gh typescript`) |
| `set [prefix]` | Set active engine as the default (e.g., `set ddg`) |

---

## 🛠️ Installation (Developer Mode)

To run Nexus Tab locally or customize it to your liking:

1. Clone or download this repository to your local system:
   ```bash
   git clone https://github.com/yourusername/nexus-tab.git
   ```
2. Open your Google Chrome (or any Chromium-based browser like Brave, Edge, Opera).
3. Navigate to `chrome://extensions/` by typing it in the URL bar.
4. Enable **Developer mode** using the toggle switch in the top-right corner of the Extensions page.
5. Click the **Load unpacked** button in the top-left corner.
6. Select the `nexus-tab` directory (the folder containing `manifest.json`).
7. Open a new tab and start enjoying Nexus Tab! 🚀

---

## 📂 Project Structure

```
nexus-tab/
├── manifest.json       # Extension configuration & permissions
├── newtab.html         # Main dashboard layout
├── styles.css          # Premium layout styling & animations
├── script.js           # Core application & interaction logic
├── config.js           # Engine and links configuration managers
├── background.js       # Background service worker
├── content.js          # Injected helper scripts
├── engine-icons.js     # Search engine visual assets
├── quotes.js           # Curated collection of daily wisdom
├── popup.html/.css/.js # Extension toolbar popup interface
└── LICENSE             # MIT License
```

---

## 🔒 Permissions & Security

Nexus Tab values your privacy. It operates entirely locally and uses minimal permissions:
- `bookmarks`: To quickly query your bookmarks in the search bar.
- `history`: To show your recent history queries.
- `topSites`: To display your most frequently visited sites in the Quick Links panel.
- `contextMenus`: Adds browser context menu options.
- `https://suggestqueries.google.com/*`: Fetches search suggestions securely on your behalf.
- `https://api.open-meteo.com/*` & `https://geocoding-api.open-meteo.com/*`: Powers the local weather widget.
- `https://open.er-api.com/*`: Refreshes live exchange rates for the inline currency converter.

---

## 📄 License

Distributed under the MIT License. See [LICENSE](LICENSE) for more details.
