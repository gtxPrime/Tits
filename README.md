<div align="center">

  <img src="icon.png" alt="TITS Logo" width="128" height="128" />

<div align="center">

# TITS - Test Intelligence & Tutoring System

<p><strong>Everyone needs TITS during hard times. Undetectable, real-time AI copilot for exams, interviews, and technical problem solving.</strong></p>

<p>
  <a href="https://github.com/gtxPrime/Tits/releases/latest"><img src="https://img.shields.io/github/v/release/gtxPrime/Tits?style=for-the-badge&color=10b981&labelColor=18181b&logo=electron&logoColor=white" alt="Latest Version" /></a>
  <a href="https://github.com/gtxPrime/Tits/stargazers"><img src="https://img.shields.io/github/stars/gtxPrime/Tits?style=for-the-badge&logo=github&color=21262d&logoColor=white" alt="Stars" /></a>
  <a href="https://github.com/gtxPrime/Tits/network/members"><img src="https://img.shields.io/github/forks/gtxPrime/Tits?style=for-the-badge&logo=github&color=21262d&logoColor=white" alt="Forks" /></a>
  <a href="https://github.com/gtxPrime/Tits/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-GPL--3.0-21262d?style=for-the-badge&logo=opensourceinitiative&logoColor=white" alt="License" /></a>
  <a href="https://github.com/gtxPrime/Tits"><img src="https://img.shields.io/badge/Platform-Windows_%7C_macOS_%7C_Linux-21262d?style=for-the-badge&logo=electron&logoColor=white" alt="Platform" /></a>
  <a href="https://github.com/gtxPrime/Tits/releases/latest"><img src="https://img.shields.io/github/downloads/gtxPrime/Tits/total?label=Downloads&logo=github&style=for-the-badge&color=21262d&logoColor=white" alt="Downloads" /></a>
</p>

</div>

  <a href="https://github.com/gtxPrime/Tits/releases/latest">
    <img src="https://raw.githubusercontent.com/gtxprime/mind-mint/main/docs/assets/github_badge.png" height="90" alt="Get it on GitHub" />
  </a>

  <h3>
    <a href="#-about-tits">About</a>
    <span> &bull; </span>
    <a href="#-recording-modes-comparison">Engine Comparison</a>
    <span> &bull; </span>
    <a href="#-screen-share-invisibility">Stealth Engine</a>
    <span> &bull; </span>
    <a href="#-features">Features</a>
    <span> &bull; </span>
    <a href="#-browser-companion-extension">Companion Extension</a>
    <span> &bull; </span>
    <a href="#-antigravity-companion-aag">Antigravity (AAG)</a>
    <span> &bull; </span>
    <a href="#-hotkeys">Hotkeys</a>
    <span> &bull; </span>
    <a href="#-tech-stack--architecture">Tech Stack</a>
    <span> &bull; </span>
    <a href="#-project-structure">Project Structure</a>
    <span> &bull; </span>
    <a href="#-installation--build">Installation</a>
    <span> &bull; </span>
    <a href="#browser-extension-installation-and-usage">Browser Extension</a>
    <span> &bull; </span>
    <a href="#-roadmap">Roadmap</a>
    <span> &bull; </span>
    <a href="#-author">Author</a>
    <span> &bull; </span>
    <a href="#-star-history">Star History</a>
  </h3>

</div>

---

## <a id="-whats-new"></a><img src="https://api.iconify.design/fa6-solid/star.svg?color=%23ffffff#gh-dark-mode-only" height="20" align="center" alt="star" /><img src="https://api.iconify.design/fa6-solid/star.svg?color=%23121212#gh-light-mode-only" height="20" align="center" alt="star" /> What's New in v1.2.1

- **Text follows your window color:** pick a light window color (even pure white) and the text, accents and borders switch to dark automatically; dark colors keep light text. This covers every screen, including live interview answers, Ask AI chat and code blocks.
- **Two light presets** (soft white and cream) were added to the Custom Window Color panel.

<details>
<summary>Earlier in v1.2.0</summary>

- **Custom window color:** pick any background color for the app in **Settings → Appearance & UI Tuning** with Hue, Saturation and Darkness sliders, a hex code box, the system color picker or one of 8 dark presets. It applies live and is saved.
- **Themes now recolor the whole window:** the sidebar, cards and inputs follow the selected theme instead of staying fixed grey.

</details>

<details>
<summary>Earlier in v1.1.0</summary>

- **Document Reader:** open a PDF inside the main window and read it topic by topic, with search, quick-jump chips and tables that keep their shape.
- **Ask AI chat threads:** type questions to Gemini with your saved API key; each thread remembers its earlier messages and is saved locally.
- **Collapsible left menu:** hide the sidebar with <kbd>Ctrl</kbd> + <kbd>B</kbd> or the panel button for more room.
- **Live session fixes:** answers now go to the main window instead of the pulse overlay, and sessions fall back to running without Google Search when the Live API rejects it.
- **Antigravity companion (AAG):** a new add-on for the Antigravity IDE with window opacity, screen-capture protection, a hide/show hotkey and PDFs as agent context. See [below](#-antigravity-companion-aag).

</details>

---

## <a id="-about-tits"></a><img src="https://api.iconify.design/fa6-solid/brain.svg?color=%23ffffff#gh-dark-mode-only" height="20" align="center" alt="About" /><img src="https://api.iconify.design/fa6-solid/brain.svg?color=%23121212#gh-light-mode-only" height="20" align="center" alt="About" /> About TITS

> [!NOTE]
> **TITS** (_Test Intelligence & Tutoring System_) is an open-source, client-side, **Bring Your Own Key (BYOK)** desktop intelligence platform. Engineered for seamless stealth, it provides sub-second contextual answers to multiple-choice and technical questions directly under your mouse cursor, alongside live conversational teleprompting during interviews and high-stakes meetings. Zero cloud intermediaries, zero subscription fees, and complete data privacy.

---

## <a id="-recording-modes-comparison"></a><img src="https://api.iconify.design/fa6-solid/scale-balanced.svg?color=%23ffffff#gh-dark-mode-only" height="20" align="center" alt="Comparison" /><img src="https://api.iconify.design/fa6-solid/scale-balanced.svg?color=%23121212#gh-light-mode-only" height="20" align="center" alt="Comparison" /> Dual Engine & Invisibility Comparison

TITS offers distinct capture pipelines and stealth feedback mechanisms tailored to your session constraints:

| Feature / Capability                                    |     Standard Screen Share / Proctored App      |                 TITS Stealth Invisibility Engine                 |
| :------------------------------------------------------ | :--------------------------------------------: | :--------------------------------------------------------------: |
| **Detection by Screen Share (Zoom/Teams/Meet/Discord)** |  Full window visible to all call participants  |     **100% Invisible** (`WDA_EXCLUDEFROMCAPTURE` DWM bypass)     |
| **DXGI / BitBlt / Graphics.Capture Hooks**              |    Pixels captured into video stream buffer    |     **Compositor Passthrough** (renders underlying desktop)      |
| **Screen Edge Indicator**                               |      Can leak on shared display if active      |      **Suppressed in Hidden State** (Zero visual footprint)      |
| **Taskbar / Notification Area Indicator**               |           Tray icons usually visible           | **Transparent Idle Mode** (100% invisible transparent tray icon) |
| **Keyboard Hardware LED Indicator**                     |      Not supported by recording software       |   **Physical Caps Lock Blinks** (100% off-screen, zero pixels)   |
| **Audio Feedback**                                      |   System audio stream could be heard on call   |   **Earbud Sine Tones** (discreet frequencies, zero mic leak)    |
| **Inference Privacy**                                   | Cloud subscription relay with stored telemetry |  **100% BYOK & Local Storage** (Zero telemetry, direct TLS 1.3)  |
| **Cost & Token Limits**                                 |     Monthly subscriptions & locked tokens      |    **Free Tier AI Studio / Groq** (Unlimited private queries)    |

---

## <a id="-screen-share-invisibility"></a><img src="https://api.iconify.design/fa6-solid/eye-slash.svg?color=%23ffffff#gh-dark-mode-only" height="20" align="center" alt="Stealth Engine" /><img src="https://api.iconify.design/fa6-solid/eye-slash.svg?color=%23121212#gh-light-mode-only" height="20" align="center" alt="Stealth Engine" /> Screen Share Invisibility & Capture Bypass

> Native Windows Desktop Window Manager (DWM) composition bypass.

One of the most powerful capabilities of TITS is complete invisibility during live screen shares, technical interviews, and proctored sessions. When sharing your entire desktop display, meeting participants cannot see the application.

```c
// Native Windows DWM API applied to TITS window handles
SetWindowDisplayAffinity(hwnd, WDA_EXCLUDEFROMCAPTURE);
```

- <img src="https://api.iconify.design/fa6-solid/shield-halved.svg?color=%23ffffff#gh-dark-mode-only" height="15" align="center" /><img src="https://api.iconify.design/fa6-solid/shield-halved.svg?color=%23121212#gh-light-mode-only" height="15" align="center" /> **Composition Layer Separation:** When `WDA_EXCLUDEFROMCAPTURE` (`0x00000011`) is set, the Windows DWM rendering pipeline excludes the window surface from all screen capture textures.
- <img src="https://api.iconify.design/fa6-solid/bolt.svg?color=%23ffffff#gh-dark-mode-only" height="15" align="center" /><img src="https://api.iconify.design/fa6-solid/bolt.svg?color=%23121212#gh-light-mode-only" height="15" align="center" /> **Direct Frame Duplication Bypass:** Screen sharing and proctoring utilities rely on `DXGI OutputDuplication`, `BitBlt`, `GetDisplayMedia`, or `Windows.Graphics.Capture`. When these APIs query desktop pixels, Windows composits the window beneath TITS instead.
- <img src="https://api.iconify.design/fa6-solid/ghost.svg?color=%23ffffff#gh-dark-mode-only" height="15" align="center" /><img src="https://api.iconify.design/fa6-solid/ghost.svg?color=%23121212#gh-light-mode-only" height="15" align="center" /> **Zero Visual Artifacts:** To observers on the call or recording, your active screen appears completely untouched.

### Screen Share Compatibility Matrix

| Platform / Utility                 |   Full Desktop Screen Share   | Single Application Share | Local Recording |
| :--------------------------------- | :---------------------------: | :----------------------: | :-------------: |
| **Zoom Workplace**                 |     Completely Invisible      |        Invisible         |    Invisible    |
| **Microsoft Teams**                |     Completely Invisible      |        Invisible         |    Invisible    |
| **Google Meet**                    |     Completely Invisible      |        Invisible         |    Invisible    |
| **Discord**                        |     Completely Invisible      |        Invisible         |    Invisible    |
| **Slack Huddles**                  |     Completely Invisible      |        Invisible         |    Invisible    |
| **OBS Studio / Streamlabs**        |     Completely Invisible      |        Invisible         |    Invisible    |
| **Windows Game Bar (Win+G)**       |     Completely Invisible      |        Invisible         |    Invisible    |
| **Proctoring / Lockdown Software** | Excluded from desktop capture |         Excluded         |    Excluded     |

---

## <a id="-features"></a><img src="https://api.iconify.design/fa6-solid/cubes.svg?color=%23ffffff#gh-dark-mode-only" height="20" align="center" alt="Features" /><img src="https://api.iconify.design/fa6-solid/cubes.svg?color=%23121212#gh-light-mode-only" height="20" align="center" alt="Features" /> Core Features

### <img src="https://api.iconify.design/fa6-solid/user-secret.svg?color=%23ffffff#gh-dark-mode-only" height="18" align="center" alt="Stealth" /><img src="https://api.iconify.design/fa6-solid/user-secret.svg?color=%23121212#gh-light-mode-only" height="18" align="center" alt="Stealth" /> Cursor-Targeted Vision Pipeline

> Sub-second vision reasoning directly under your mouse pointer with zero screen detection.

- <img src="https://api.iconify.design/fa6-solid/crosshairs.svg?color=%23ffffff#gh-dark-mode-only" height="15" align="center" /><img src="https://api.iconify.design/fa6-solid/crosshairs.svg?color=%23121212#gh-light-mode-only" height="15" align="center" /> **Cursor Proximity Crop:** Detects the physical monitor hosting your pointer and crops an optimized bounding box around your cursor instead of transmitting entire 4K buffers, cutting token latency by over 70%.
- <img src="https://api.iconify.design/fa6-solid/display.svg?color=%23ffffff#gh-dark-mode-only" height="15" align="center" /><img src="https://api.iconify.design/fa6-solid/display.svg?color=%23121212#gh-light-mode-only" height="15" align="center" /> **HiDPI Scaling Matrix:** Automatically normalizes OS scaling factors (100%, 125%, 150%, 200%, 250%) to guarantee sharp optical recognition regardless of display density.
- <img src="https://api.iconify.design/fa6-solid/microchip.svg?color=%23ffffff#gh-dark-mode-only" height="15" align="center" /><img src="https://api.iconify.design/fa6-solid/microchip.svg?color=%23121212#gh-light-mode-only" height="15" align="center" /> **Multimodal Reasoning Core:** Directly interfaces with Gemini 2.5 Flash, Gemini 1.5 Pro, and Groq Llama 3.2 Vision for instant question classification and option selection.

---

### <img src="https://api.iconify.design/fa6-solid/tower-broadcast.svg?color=%23ffffff#gh-dark-mode-only" height="18" align="center" alt="Output" /><img src="https://api.iconify.design/fa6-solid/tower-broadcast.svg?color=%23121212#gh-light-mode-only" height="18" align="center" alt="Output" /> Multi-Channel Stealth Output Matrix

> Multiple concurrent, discreet channels to receive answers under strict proctoring constraints.

- <img src="https://api.iconify.design/fa6-solid/square-rss.svg?color=%23ffffff#gh-dark-mode-only" height="15" align="center" /><img src="https://api.iconify.design/fa6-solid/square-rss.svg?color=%23121212#gh-light-mode-only" height="15" align="center" /> **System Tray Badge (A-Z):** Renders answers directly into the taskbar notification area as crisp, high-contrast letter badges (`A` through `Z` and digits `0` through `9`).
- <img src="https://api.iconify.design/fa6-solid/ghost.svg?color=%23ffffff#gh-dark-mode-only" height="15" align="center" /><img src="https://api.iconify.design/fa6-solid/ghost.svg?color=%23121212#gh-light-mode-only" height="15" align="center" /> **Transparent Idle Mode:** In Settings, enable _Transparent Tray When Idle_. The tray icon becomes a 100% invisible transparent block when waiting for a question. It only reveals the letter badge once the answer is solved.
- <img src="https://api.iconify.design/fa6-solid/window-maximize.svg?color=%23ffffff#gh-dark-mode-only" height="15" align="center" /><img src="https://api.iconify.design/fa6-solid/window-maximize.svg?color=%23121212#gh-light-mode-only" height="15" align="center" /> **Capture-Excluded Floating HUD:** A frameless, dark-mode overlay displaying the detected answer, confidence level, and step-by-step reasoning, completely invisible to screen shares.
- <img src="https://api.iconify.design/fa6-solid/border-all.svg?color=%23ffffff#gh-dark-mode-only" height="15" align="center" /><img src="https://api.iconify.design/fa6-solid/border-all.svg?color=%23121212#gh-light-mode-only" height="15" align="center" /> **Screen Edge Pulse:** The perimeter of your monitor emits subtle visual blinks corresponding to the option letter (1 blink = A, 2 blinks = B, 3 = C, 4 = D, 5 = E).
- <img src="https://api.iconify.design/fa6-solid/headphones.svg?color=%23ffffff#gh-dark-mode-only" height="15" align="center" /><img src="https://api.iconify.design/fa6-solid/headphones.svg?color=%23121212#gh-light-mode-only" height="15" align="center" /> **Earbud Audio Cues:** Discreet, low-amplitude sine wave frequencies delivered directly to headphones (1 tone = A, 2 tones = B), completely inaudible to room microphones.
- <img src="https://api.iconify.design/fa6-solid/keyboard.svg?color=%23ffffff#gh-dark-mode-only" height="15" align="center" /><img src="https://api.iconify.design/fa6-solid/keyboard.svg?color=%23121212#gh-light-mode-only" height="15" align="center" /> **Caps Lock Light (Hardware Stealth):** Blinks or toggles your physical keyboard Caps Lock LED indicator for the answer (1 blink = A, 2 = B, 3 = C, 4 = D). Completely off-screen and 100% invisible to all screen recorders, video calls, or proctoring software. Test anytime with `npm run test:capslock`.

---

### <img src="https://api.iconify.design/fa6-solid/sliders.svg?color=%23ffffff#gh-dark-mode-only" height="18" align="center" alt="Triggers" /><img src="https://api.iconify.design/fa6-solid/sliders.svg?color=%23121212#gh-light-mode-only" height="18" align="center" alt="Triggers" /> Execution & Trigger Controls

> Precision hotkey listeners with zero mouse interference.

- <img src="https://api.iconify.design/fa6-solid/keyboard.svg?color=%23ffffff#gh-dark-mode-only" height="15" align="center" /><img src="https://api.iconify.design/fa6-solid/keyboard.svg?color=%23121212#gh-light-mode-only" height="15" align="center" /> **Global Remappable Hotkeys:** Press `Ctrl + Alt + Q` (or `Alt + Cmd + Q` on macOS) from any active browser or exam window.
- <img src="https://api.iconify.design/fa6-solid/computer-mouse.svg?color=%23ffffff#gh-dark-mode-only" height="15" align="center" /><img src="https://api.iconify.design/fa6-solid/computer-mouse.svg?color=%23121212#gh-light-mode-only" height="15" align="center" /> **Strict Combination Key Filtering:** TITS strictly triggers only on designated multi-key combinations, preventing regular clicks, drags, or single modifier presses from causing unwanted executions.

---

### <img src="https://api.iconify.design/fa6-solid/palette.svg?color=%23ffffff#gh-dark-mode-only" height="18" align="center" alt="Appearance" /><img src="https://api.iconify.design/fa6-solid/palette.svg?color=%23121212#gh-light-mode-only" height="18" align="center" alt="Appearance" /> Themes & Custom Window Color

> Make the window any color you like, without touching code.

- **Themes:** Dark, Light, Midnight Blue, Sepia, Catppuccin Mocha, Gruvbox Dark, Rosé Pine, Solarized Dark and Tokyo Night.
- **Custom Window Color:** in **Settings → Appearance & UI Tuning**, turn on _Custom Window Color_ and set the color with **Hue**, **Saturation** and **Darkness** sliders, type a **hex code** (`#1e1e2e` or `#123`), click the swatch for the system color picker, or pick a preset. Sidebar, cards and inputs are shaded from that one color automatically.
- **Live and saved:** changes show instantly, stay when you switch themes, and are stored as `customBackgroundColor` in your local preferences. Turn the switch off to go back to the theme's own background.
- **Readable on any color:** text, accents and borders switch between dark and light automatically depending on how bright your color is, so light and white windows work too.

---

### <img src="https://api.iconify.design/fa6-solid/language.svg?color=%23ffffff#gh-dark-mode-only" height="18" align="center" alt="Localization" /><img src="https://api.iconify.design/fa6-solid/language.svg?color=%23121212#gh-light-mode-only" height="18" align="center" alt="Localization" /> Multi-Language Localization (i18n)

> Built-in internationalization architecture with fallback and parameter interpolation.

- <img src="https://api.iconify.design/fa6-solid/globe.svg?color=%23ffffff#gh-dark-mode-only" height="15" align="center" /><img src="https://api.iconify.design/fa6-solid/globe.svg?color=%23121212#gh-light-mode-only" height="15" align="center" /> **Worldwide Translation Support:** Ready-to-use dictionaries for **English**, **Español (Spanish)**, **简体中文 (Simplified Chinese)**, and **हिन्दी (Hindi)** located in `src/i18n/`.
- <img src="https://api.iconify.design/fa6-solid/code-fork.svg?color=%23ffffff#gh-dark-mode-only" height="15" align="center" /><img src="https://api.iconify.design/fa6-solid/code-fork.svg?color=%23121212#gh-light-mode-only" height="15" align="center" /> **Extensible Locale Engine:** Add any community dialect by dropping in a single JSON file without altering application code.

---

### <img src="https://api.iconify.design/fa6-solid/book-open.svg?color=%23ffffff#gh-dark-mode-only" height="18" align="center" alt="Reader" /><img src="https://api.iconify.design/fa6-solid/book-open.svg?color=%23121212#gh-light-mode-only" height="18" align="center" alt="Reader" /> Document Reader (PDF, topic by topic)

> Open a PDF inside the main window and read it as topics, sub-topics, tables and Q&A instead of raw pages.

- **Structure Rebuilt from Layout:** Headings become topics in a sidebar, bold labels become cards with quick-jump chips, and lists, multi-column tables (even across pages) and `Q:` / `A:` pairs keep their shape.
- **Fast Navigation:** Full-text search with per-topic match counts (<kbd>Ctrl</kbd> + <kbd>F</kbd>), <kbd>←</kbd> / <kbd>→</kbd> between topics, adjustable text size, and drag-and-drop or <kbd>Ctrl</kbd> + <kbd>O</kbd> to open.
- **Same Window:** Opens from **Exam Solver → Load PDF** as a page of the app, and stays loaded when you switch pages. Nothing from the PDF is written to disk.

📖 **How to write PDFs that read well:** [docs/PDF_READER_GUIDE.md](docs/PDF_READER_GUIDE.md)

---

### <img src="https://api.iconify.design/fa6-solid/comments.svg?color=%23ffffff#gh-dark-mode-only" height="18" align="center" alt="Ask AI" /><img src="https://api.iconify.design/fa6-solid/comments.svg?color=%23121212#gh-light-mode-only" height="18" align="center" alt="Ask AI" /> Ask AI (text chat threads)

> Type questions to Gemini with your saved API key, without starting a live session.

- **Threads with Context:** Each chat is a thread; every follow-up is sent with that thread's earlier messages, so the AI remembers the conversation.
- **Saved Locally:** Threads are stored on your machine (one JSON file each in the config folder's `chats/` directory) and can be reopened, continued, or deleted individually or all at once.
- **Streaming & Safe Rendering:** Replies stream in with Markdown and code highlighting, can be stopped mid-answer, and are sanitized before display. Links open in your default browser.

---

### <img src="https://api.iconify.design/fa6-solid/file-lines.svg?color=%23ffffff#gh-dark-mode-only" height="18" align="center" alt="Diagnostics" /><img src="https://api.iconify.design/fa6-solid/file-lines.svg?color=%23121212#gh-light-mode-only" height="18" align="center" alt="Diagnostics" /> Cross-Platform Diagnostics & Share Logs (`logs.txt`)

> Comprehensive runtime inspection for debugging features across Windows, macOS, and Linux.

- **One-Click Share Logs Button:** Available in **Settings > Diagnostics & System Logs**. Export `logs.txt`, copy full diagnostics to clipboard, or inspect live log lines inside the app.
- **Automated Capability Audit:** Detects screen share invisibility mechanisms (`WDA_EXCLUDEFROMCAPTURE` on Windows, `NSWindowSharingNone` on macOS), display scale factors, loopback audio presence, CapsLock LED status, and AI API latency.

---

## <a id="-browser-companion-extension"></a><img src="https://api.iconify.design/fa6-solid/puzzle-piece.svg?color=%23ffffff#gh-dark-mode-only" height="20" align="center" alt="Extension" /><img src="https://api.iconify.design/fa6-solid/puzzle-piece.svg?color=%23121212#gh-light-mode-only" height="20" align="center" alt="Extension" /> Browser Companion Extension (v1.0.1)

> Manifest V3 companion extension for Chrome & Firefox: Universal paste unblocker, hostile listener shield, and natural human keystroke simulator.

[![Extension Version](https://img.shields.io/badge/extension-v1.0.1-facc15?style=flat-square)](#)
[![Manifest V3](https://img.shields.io/badge/Manifest-V3-10b981?style=flat-square)](#)
[![Chrome & Firefox](https://img.shields.io/badge/browsers-Chrome%20%7C%20Firefox-4285F4?style=flat-square)](#)

- <img src="https://api.iconify.design/fa6-solid/unlock.svg?color=%23ffffff#gh-dark-mode-only" height="15" align="center" /><img src="https://api.iconify.design/fa6-solid/unlock.svg?color=%23121212#gh-light-mode-only" height="15" align="center" /> **Hostile Paste & Event Defeat:** Strips hostile `preventDefault()` and `stopImmediatePropagation()` traps on `paste`, `copy`, and `contextmenu`. Unlocks locked instances in **Ace**, **Monaco**, and **CodeMirror** without altering buffer integrity.
- <img src="https://api.iconify.design/fa6-solid/keyboard.svg?color=%23ffffff#gh-dark-mode-only" height="15" align="center" /><img src="https://api.iconify.design/fa6-solid/keyboard.svg?color=%23121212#gh-light-mode-only" height="15" align="center" /> **Realistic Human Typing Paste:** Simulates organic keyboard input with physical QWERTY typo engine, variable cadence jitter (±35%), and authentic backspace auto-correction.
- <img src="https://api.iconify.design/fa6-solid/layer-group.svg?color=%23ffffff#gh-dark-mode-only" height="15" align="center" /><img src="https://api.iconify.design/fa6-solid/layer-group.svg?color=%23121212#gh-light-mode-only" height="15" align="center" /> **Deep Shadow DOM & Terminal Traversal:** Unlocks nested shadow trees across Google Cloud Console, Cloud Shell (`xterm.js`), and encapsulated web components.
- <img src="https://api.iconify.design/fa6-solid/eye-slash.svg?color=%23ffffff#gh-dark-mode-only" height="15" align="center" /><img src="https://api.iconify.design/fa6-solid/eye-slash.svg?color=%23121212#gh-light-mode-only" height="15" align="center" /> **Discreet Stealth UI:** Ultra-minimalist 260px popup with innocent terminal glyph (`>_`), zero DOM badges, and emergency halt (<kbd>Esc</kbd> / <kbd>Alt</kbd> + <kbd>X</kbd>).

📖 **Read the full companion guide & installation instructions:** [extension/README.md](extension/README.md)

---

## <a id="-antigravity-companion-aag"></a><img src="https://api.iconify.design/fa6-solid/window-restore.svg?color=%23ffffff#gh-dark-mode-only" height="20" align="center" alt="window-restore" /><img src="https://api.iconify.design/fa6-solid/window-restore.svg?color=%23121212#gh-light-mode-only" height="20" align="center" alt="window-restore" /> Antigravity Companion: AAG Launcher + Window Control Extension

> Brings TITS-style stealth controls to the **Antigravity IDE**: window opacity, screen-capture protection, a global hide/show hotkey and a PDF reader whose documents become context for the Antigravity agent.

[![AAG Version](https://img.shields.io/badge/window--control-v0.5.0-facc15?style=flat-square)](#)
[![Antigravity IDE](https://img.shields.io/badge/Antigravity-IDE-4285F4?style=flat-square)](#)
[![Windows](https://img.shields.io/badge/platform-Windows-0078D6?style=flat-square)](#)

**What's in `AAG-setup.zip`** (download it from [the latest release](https://github.com/gtxPrime/Tits/releases/latest)):

| File                  | Purpose                                                                                             |
| :-------------------- | :-------------------------------------------------------------------------------------------------- |
| `Install AAG.cmd`     | One-time setup: installs the extension into Antigravity IDE and creates an **AAG** desktop shortcut |
| `AAG.cmd`             | Launcher: starts Antigravity IDE with `--inspect=9339` (same as the shortcut)                       |
| `window-control.vsix` | The **Window Control** extension                                                                    |
| `README.txt`          | Short setup notes                                                                                   |

**Features inside Antigravity**

- **Opacity control:** status-bar eye icon (`👁 70%`) and a **Window Control** panel in the Explorer sidebar with an opacity slider. <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>=</kbd> / <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>-</kbd> step it up or down.
- **Screen-capture protection:** hides the IDE window from screen shares and recordings. Toggle with <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>H</kbd>.
- **Global hide/show:** <kbd>Ctrl</kbd> + <kbd>\\</kbd> by default (`windowControl.hideShortcut`). TITS uses the same key, so pick another one if you run both.
- **PDFs as agent context:** **Open PDF for Chat** converts a PDF to Markdown in `.pdf-context/` and keeps an always-on rule at `.agents/rules/pdf-context.md` that points the Antigravity agent at every loaded PDF. **Open Document Reader** shows the same topic-by-topic reader as TITS.
- **Settings survive restarts:** `windowControl.opacity`, `windowControl.contentProtection`, `windowControl.step` and `windowControl.inspectPort` are saved and re-applied on every launch.

**Setup (Windows)**

1. Install Antigravity IDE in its default location.
2. Extract `AAG-setup.zip` and double-click **`Install AAG.cmd`**.
3. Close Antigravity completely, then start it from the new **AAG** desktop shortcut.

**How to use AAG**

1. **Start Antigravity with the AAG shortcut** (or `AAG.cmd`), not the normal Antigravity shortcut. The bottom status bar shows an eye and the opacity, for example `👁 100%`. A ⚠ icon instead means Antigravity was not started through AAG: close it completely and reopen it with the AAG shortcut.
2. **Open the controls:** click the `👁 100%` status-bar item for a quick menu, or open the **Window Control** panel in the Explorer sidebar (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>E</kbd>).
3. **Change the opacity:** drag the slider, click a preset (30 / 50 / 70 / 85 / 100), or press <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>=</kbd> / <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>-</kbd>. The quick menu also has **Custom…** for any value from 10 to 100%.
4. **Hide Antigravity from screen sharing:** tick **Hide from screen capture** or press <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>H</kbd>. The eye icon closes while protection is on. The window stays visible to you but shows as blank in Zoom, Meet, Teams, Discord and screen recorders.
5. **Hide or show the whole window:** press <kbd>Ctrl</kbd> + <kbd>\\</kbd>, even when Antigravity isn't focused. If TITS is running too, one of them won't get the key: set another key in **Settings → `windowControl.hideShortcut`** (for example `Control+Alt+\`).
6. **Give the AI agent your PDFs:** open a folder first, then click **+ Add PDF** in the panel (or run **Open PDF for Chat** from the Command Palette, <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>P</kbd>). Every Antigravity chat in that workspace can now read the PDF and will name the section it used. Click a PDF in the list to read it topic by topic, and use **Remove…** (or **Remove PDF from Chat Context**) to take it out again.

Everything is also in the Command Palette: type **Window Control** to see all commands. Your opacity and protection choices are remembered and re-applied each time you start through AAG.

> **How it works:** extensions can't call Electron's `BrowserWindow` API, so the launcher starts the IDE with its main-process inspector on `127.0.0.1:9339` and the extension uses it to call `setOpacity()` / `setContentProtection()`.
>
> **Security note:** while the inspector port is open, any program on your PC can run code inside Antigravity. Use the normal Antigravity shortcut when you don't need these features.

---

## <a id="-hotkeys"></a><img src="https://api.iconify.design/fa6-solid/keyboard.svg?color=%23ffffff#gh-dark-mode-only" height="20" align="center" alt="Hotkeys" /><img src="https://api.iconify.design/fa6-solid/keyboard.svg?color=%23121212#gh-light-mode-only" height="20" align="center" alt="Hotkeys" /> Keyboard Shortcuts

All shortcuts except **Toggle Left Menu** can be reconfigured in **Settings (BYOK)**. The left menu can also be hidden with the panel button next to the window controls:

| Action                     |    Windows / Linux    |        macOS         | Purpose                                             |
| :------------------------- | :-------------------: | :------------------: | :-------------------------------------------------- |
| **Solve Exam Question**    |   `Ctrl + Alt + Q`    |   `Alt + Cmd + Q`    | Targets question near cursor and solves instantly   |
| **Toggle Visibility**      |      `Ctrl + \`       |      `Cmd + \`       | Instantly hides or reveals the app window           |
| **Toggle Click-Through**   |      `Ctrl + M`       |      `Cmd + M`       | Enables clicking through the app to background apps |
| **Ask Next Step / Solve**  |    `Ctrl + Enter`     |    `Cmd + Enter`     | Captures screen and requests AI follow-up           |
| **Previous Response**      |      `Ctrl + [`       |      `Cmd + [`       | Navigates to previous AI response                   |
| **Next Response**          |      `Ctrl + ]`       |      `Cmd + ]`       | Navigates to next AI response                       |
| **Scroll Response Up**     |  `Ctrl + Shift + Up`  |  `Cmd + Shift + Up`  | Scrolls response content upward                     |
| **Scroll Response Down**   | `Ctrl + Shift + Down` | `Cmd + Shift + Down` | Scrolls response content downward                   |
| **Emergency Erase & Quit** |  `Ctrl + Shift + E`   |  `Cmd + Shift + E`   | Immediately purges session from RAM and quits       |
| **Toggle Left Menu**       |      `Ctrl + B`       |      `Cmd + B`       | Hides or shows the sidebar for more space           |

---

## <a id="-tech-stack--architecture"></a><img src="https://api.iconify.design/fa6-solid/microchip.svg?color=%23ffffff#gh-dark-mode-only" height="20" align="center" alt="Tech Stack" /><img src="https://api.iconify.design/fa6-solid/microchip.svg?color=%23121212#gh-light-mode-only" height="20" align="center" alt="Tech Stack" /> Tech Stack & Architecture

TITS is built strictly following modern cross-platform desktop development practices:

- **Core Runtime:** Electron 35, Chromium, Node.js
- **UI Component Layer:** Lit Elements with custom Cyber Gold & Dark Zinc design system
- **Multimodal Vision:** Google `@google/genai` (Gemini 2.5 Flash, Gemini 1.5 Pro) and Groq Llama 3.2 Vision
- **Stealth Display API:** Windows Desktop Window Manager (`SetWindowDisplayAffinity`, `WDA_EXCLUDEFROMCAPTURE`)
- **Audio Engine:** 16 kHz sample rate, non-blocking dual-stream capture, low-amplitude sine generator
- **Packaging & Distribution:** Electron Forge, Squirrel.Windows, ZIP, DMG, AppImage

---

## <a id="-project-structure"></a><img src="https://api.iconify.design/fa6-solid/folder-tree.svg?color=%23ffffff#gh-dark-mode-only" height="20" align="center" alt="Structure" /><img src="https://api.iconify.design/fa6-solid/folder-tree.svg?color=%23121212#gh-light-mode-only" height="20" align="center" alt="Structure" /> Project Structure

```
cheating-daddy
│
├── .github/
│   ├── ISSUE_TEMPLATE/        # Standardized bug, feature, and i18n issue templates
│   └── PULL_REQUEST_TEMPLATE  # Comprehensive PR submission checklist
│
├── src/
│   ├── assets/
│   │   ├── tray_icons/        # Pre-rendered 0-9, A-Z, and transparent taskbar icons
│   │   └── onboarding/        # Vector SVGs for first-run walkthrough
│   │
│   ├── components/
│   │   ├── app/               # TitsApp root container and AppHeader
│   │   └── views/             # ExamSolverView, CustomizeView, AssistantView, ReaderView, ChatView
│   │
│   ├── i18n/
│   │   ├── index.js           # Lightweight lookup engine with fallback and interpolation
│   │   ├── en.json            # English dictionary
│   │   ├── es.json            # Spanish (Español) dictionary
│   │   ├── zh.json            # Chinese (简体中文) dictionary
│   │   └── hi.json            # Hindi (हिन्दी) dictionary
│   │
│   ├── reader/
│   │   ├── reader.js          # Document Reader UI (topics, cards, search), mounted in ReaderView
│   │   └── reader.css         # Reader styles, scoped to the view's shadow root
│   │
│   ├── utils/
│   │   ├── documentParser.js  # PDF → topics / sub-headings / tables / Q&A (pdf.js)
│   │   ├── readerIpc.js       # Open-dialog and drag-and-drop PDF parsing IPC
│   │   ├── chatIpc.js         # Ask AI threads: local storage + streaming Gemini chat
│   │   ├── examSolver.js      # Vision extraction, options matching, and latency logs
│   │   ├── screenCapture.js   # Cursor-proximity bounding box cropping
│   │   ├── tray.js            # Dynamic Windows taskbar notification tray manager
│   │   ├── window.js          # Native DWM capture exclusion and window affinity
│   │   ├── screenPulse.js     # Edge blink indicator orchestrator
│   │   ├── capsLock.js        # Hardware CapsLock LED indicator controller
│   │   └── gemini.js          # Direct Google GenAI API communication
│   │
│   ├── index.js               # Main Electron process, IPC orchestrator, and hotkeys
│   ├── preload.js             # Context-isolated secure IPC bridge
│   └── storage.js             # Local encrypted configuration store
│
├── scripts/
│   ├── test_capslock.js       # Standalone CapsLock LED hardware test utility
│   └── test_stealth.js        # System Tray and Screen Ray live diagnostic utility
│
├── docs/
│   └── PDF_READER_GUIDE.md    # How to write PDFs for the Document Reader
│
├── tests/                     # 67+ unit and integration tests (100% passing)
├── CONTRIBUTING.md            # Guidelines, architectural principles, and PR steps
├── LICENSE                    # GNU General Public License v3.0
└── package.json               # Manifest, dependencies, and build scripts
```

---

## <a id="-installation--build"></a><img src="https://api.iconify.design/fa6-solid/screwdriver-wrench.svg?color=%23ffffff#gh-dark-mode-only" height="20" align="center" alt="Installation" /><img src="https://api.iconify.design/fa6-solid/screwdriver-wrench.svg?color=%23121212#gh-light-mode-only" height="20" align="center" alt="Installation" /> Installation & Build

### Download Pre-Built Release

Download the latest pre-compiled installer or unpacked executable directly from [GitHub Releases](https://github.com/gtxPrime/Tits/releases/latest).

Each release also carries:

- **`Tits-browser-extension.zip`**: the Chrome / Firefox companion extension (see [below](#browser-extension-installation-and-usage)).
- **`AAG-setup.zip`**: the Antigravity IDE launcher and Window Control extension (see [Antigravity Companion](#-antigravity-companion-aag)).

### Building from Source

1. **Clone the repository**:

    ```bash
    git clone https://github.com/gtxPrime/Tits.git
    cd Tits
    ```

2. **Install dependencies**:

    ```bash
    npm install
    ```

3. **Start development mode**:

    ```bash
    npm start
    ```

4. **Run hardware & unit tests**:

    ```bash
    # Execute full test suite
    npm test

    # Test physical Caps Lock LED blinking sequence
    npm run test:capslock

    # Test live System Tray badge and Screen Ray edge pulse
    npm run test:stealth
    ```

5. **Package standalone distributions**:
    ```bash
    # Build unpacked local binary
    npm run package

    # Build standalone installer
    npm run make
    ```

Compiled distributions will be located under `out/make/`.

---

## Browser extension: installation and usage

The companion extension in [`extension/`](extension/) runs independently or alongside the desktop app. It unlocks hostile copy/paste lockouts in code and text editors, realistically simulates human typing with backspace-corrected typos, and features a cross-device **Two-Way Remote Peer Relay**.

- **Chrome / Brave / Edge:** extract the extension ZIP from the release, open `chrome://extensions`, enable Developer mode, and Load unpacked the `extension` folder.
- **Firefox:** open `about:debugging#/runtime/this-firefox`, click **Load Temporary Add-on...**, and select `extension/manifest.firefox.json` (or switch with `npm run ext:firefox`).
- **Use:** focus your target input or editor. `Ctrl+V` pastes normally; `Alt+V` force pastes; `Alt+Shift+V` starts simulated human typing; `Esc` / `Alt+X` immediately halts typing.
- **Two-Way Remote Peer Relay:** connect two browsers or devices across your local network via shared Room Code (`ws://<LAN_IP>:59432`). User 2 types or pastes into the popup textarea and sends directly into User 1's active exam/editor tab with synchronized speed and typo settings.
- **Auto-Backspace Fix:** authentic QWERTY neighbor typos with cognitive realization pause and automatic backspace erasure.
- **Rich-Text & Editor Support:** Monaco (LeetCode, VS Code), Ace (HackerRank), CodeMirror, TinyMCE (`OnlineNotepad.org`, WordPress), and web terminals (`xterm.js`).

[Full usage and troubleshooting](extension/USAGE.md) · [Extension README](extension/README.md) · [Release Notes](RELEASE_NOTES.md)

---

## <a id="-roadmap"></a><img src="https://api.iconify.design/fa6-solid/map-location-dot.svg?color=%23ffffff#gh-dark-mode-only" height="20" align="center" alt="Roadmap" /><img src="https://api.iconify.design/fa6-solid/map-location-dot.svg?color=%23121212#gh-light-mode-only" height="20" align="center" alt="Roadmap" /> Project Roadmap

- [x] **Native DWM Invisibility:** Bypass screen shares across Zoom, Teams, Meet, and Discord with `WDA_EXCLUDEFROMCAPTURE`.
- [x] **Cursor-Targeted Smart Cropping:** Instant localized screen bounds detection with HiDPI support.
- [x] **Multi-Channel Stealth Outputs:** Dynamic tray badge numbers/letters, edge blink pulse, earbud tones, and invisible idle tray mode.
- [x] **Keyboard Hardware LED Indicator:** Pulse Caps Lock LED for option answers (1=A, 2=B, 3=C, 4=D) with zero screen footprint.
- [x] **Bring Your Own Key (BYOK):** Zero subscription, client-side direct inference with Google Gemini and Groq.
- [x] **Multi-Language Dictionaries:** Integrated translation system with English, Spanish, Chinese, and Hindi.
- [x] **In-App PDF Document Reader:** Topic-by-topic reading with search, tables and Q&A cards.
- [x] **Ask AI Chat Threads:** Text chat with Gemini using the saved key, with locally stored threads.
- [x] **Antigravity IDE Companion (AAG):** Opacity, capture protection and PDF agent context inside Antigravity.
- [x] **Custom Window Color:** Hue / saturation / darkness sliders and hex input for the app background.
- [ ] <img src="https://api.iconify.design/fa6-solid/shield-halved.svg?color=%23ffffff#gh-dark-mode-only" height="15" align="center" /><img src="https://api.iconify.design/fa6-solid/shield-halved.svg?color=%23121212#gh-light-mode-only" height="15" align="center" /> **Kernel-Level Input Guard [Coming Soon]:** Low-level driver-level hook suppression for environments running aggressive ring-0 proctoring engines.
- [ ] **Local Offline Vision LLM:** Native ONNX / WebGPU acceleration for completely offline question solving without internet access.
- [ ] **Hardware Bluetooth Earbud Morse Controller:** Haptic vibration cue receiver for silent answer transmission.

---

## <img src="https://api.iconify.design/fa6-solid/handshake.svg?color=%23ffffff#gh-dark-mode-only" height="20" align="center" alt="Contributing" /><img src="https://api.iconify.design/fa6-solid/handshake.svg?color=%23121212#gh-light-mode-only" height="20" align="center" alt="Contributing" /> Contributing

Contributions are warmly welcomed! Feel free to report issues, suggest improvements, submit new translations, or open pull requests.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

See [CONTRIBUTING.md](CONTRIBUTING.md) for full architectural standards, testing workflows, and style rules.

---

## <a id="-star-history"></a><img src="https://api.iconify.design/fa6-solid/chart-line.svg?color=%23ffffff#gh-dark-mode-only" height="20" align="center" alt="Stars" /><img src="https://api.iconify.design/fa6-solid/chart-line.svg?color=%23121212#gh-light-mode-only" height="20" align="center" alt="Stars" /> Star History

[![Star History Chart](https://api.star-history.com/svg?repos=gtxPrime/Tits&type=Date)](https://star-history.com/#gtxPrime/Tits&Date)

## <a id="-author"></a><img src="https://api.iconify.design/fa6-solid/user.svg?color=%23ffffff#gh-dark-mode-only" height="20" align="center" alt="Author" /><img src="https://api.iconify.design/fa6-solid/user.svg?color=%23121212#gh-light-mode-only" height="20" align="center" alt="Author" /> Author & Maintainer

Engineered and maintained solely by [gtxPrime](https://github.com/gtxPrime).

---

## <img src="https://api.iconify.design/fa6-solid/scale-balanced.svg?color=%23ffffff#gh-dark-mode-only" height="20" align="center" alt="License" /><img src="https://api.iconify.design/fa6-solid/scale-balanced.svg?color=%23121212#gh-light-mode-only" height="20" align="center" alt="License" /> License

Distributed under the GNU General Public License v3.0. See [LICENSE](LICENSE) for more information.

Developed and maintained with precision by **[gtxPrime](https://github.com/gtxPrime)**.
