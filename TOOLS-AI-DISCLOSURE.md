# Tools & AI Disclosure — InteractUp Reimagined

**Hackathon:** InteractUp Nexus National Hackathon — Round 1: Website Reimagination Challenge (Unstop)
**Entrant:** Adi (GEMMA WORKS) — solo entry
**Submission date:** November 2026 (Round 1 closes 12 December 2026)
**Live website:** https://gemmahadi.github.io/interactup-reimagined/
**Source:** https://github.com/Gemmahadi/interactup-reimagined

## 1. What was built
A complete reimagination of the InteractUp website (interactup.in) as a deployable static website: a working in-browser 30-Second Speaker Booth (impromptu topic generator, 30-second timer, live voice waveform, filler-word counting, fluency scorecard), a 3-question circle matcher, a filterable directory of InteractUp's 14 real initiatives, a certificate streak ladder, committee pages, FAQ, and a working join form that opens WhatsApp to InteractUp's published number with a pre-filled message.

## 2. Technologies used
| Layer | Technology | Purpose |
|---|---|---|
| Markup | HTML5 (semantic, accessible) | Page structure |
| Styling | Vanilla CSS3 (custom properties, mobile-first) | All visual design, responsive layout, reduced-motion support |
| Logic | Vanilla JavaScript (no frameworks, no libraries) | Booth timer, waveform, matcher, filters, streak demo, form validation |
| Browser APIs | Web Audio API (AnalyserNode), getUserMedia, SpeechRecognition (webkit prefix where available) | Live waveform + optional automatic filler-word counting from the microphone |
| Fonts | Google Fonts: Space Grotesk + Inter (with system-font fallback) | Typography only; the site renders fully without them |
| Hosting | GitHub Pages (static) | Free public hosting — the site is 3 files, no server, no database |
| Version control | Git + GitHub | Source history |
| Verification | Playwright + headless Chromium | Automated checks: layout, interactions, screenshots (desktop 1280px + mobile 390px) |

No frameworks, no build step, no backend, no database, no tracking/analytics, no cookies. All processing (speech scoring, matching, streak demo) happens locally in the visitor's browser; nothing is recorded or uploaded.

## 3. AI tools used
| AI tool | How it was used |
|---|---|
| **Muse (Meta) — robo agent** | The primary build agent, acting on the entrant's instructions. It researched the current interactup.in site, studied website-competition judging guidance, wrote the diagnosis, designed the concept, and wrote all HTML/CSS/JavaScript and documentation in this repository. The entrant directed the work ("gas semua" — build every buildable prize entry) and reviews the finished result before submission. |
| **Web search / page fetch (Muse browser tools)** | Research only: reading the live interactup.in homepage and the Unstop hackathon page to verify facts, rules, deadlines and prize details. |

**No AI-generated images, no AI-generated video, and no AI-generated audio** are used in this entry. All visuals are CSS/SVG/canvas drawn in code. All copy was written for this entry; figures quoted (5,000+ members, 45+ colleges, 120+ showcases, 300+ stage fears beaten, 400+ casing outlines) are InteractUp's own published figures from interactup.in, and the site labels itself as a concept redesign, not the official site.

## 4. Originality & sources
- Design, code and copy are original work created for this hackathon. No templates were bought or copied.
- Facts about InteractUp (initiative names, committee names, pillars, motto, member counts, WhatsApp number +91 83838 48516) were taken from the public website interactup.in (accessed 29 November 2026) and are credited on the site itself.
- The InteractUp name, motto ("You don't have to be great to start, but you have to start to be great.") and figures belong to InteractUp; this entry is a concept redesign submitted for the hackathon's reimagination challenge.
- The 24 impromptu speaking topics in the booth are original prompts written for this entry.
- No invented testimonials, member names, photos or reviews appear anywhere on the site. Anything simulated (demo waveform when the microphone is unavailable, demo streak counter) is labelled as a demo on the page.

## 5. Accessibility & performance notes
- Mobile-first; no horizontal scroll at 360–390px; 44px minimum tap targets; keyboard-focus styles; `aria-live` scorecard; `prefers-reduced-motion` respected.
- No external requests except Google Fonts (graceful system-font fallback). No JavaScript library downloads, so first paint is fast and the site works offline once loaded (except fonts).
