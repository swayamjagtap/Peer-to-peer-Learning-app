# Alongside — Live Peer-to-Peer Skill Shadowing

**Alongside** is a high-fidelity UI prototype for a decentralized, peer-to-peer web application that addresses the **"Guidance Gap"** in online learning: the space between watching a pre-recorded tutorial and actually having someone experienced beside you while you practice.

Instead of on-demand video courses, Alongside connects beginners with experienced peers for **free, real-time skill shadowing** — learners "tag along" live while a mentor codes, trains, throws a pot, or plays guitar, and can ask questions in the moment rather than in a comments section six months later.

> **This repository is a front-end research prototype**, built to produce screenshots and illustrate interaction concepts for an academic paper. There is no backend, database, authentication, or real peer-to-peer networking implemented — every mentor, session, and message on screen is static mock data.

---

## Why this exists

Most online learning platforms optimize for scale: record once, sell to thousands. That model is efficient, but it removes the thing beginners often need most — a real person, live, who can say "no, angle your wrist like this" or "wait, why did that test just fail?" at the exact moment it matters.

Alongside proposes the opposite model:

- **Live, not recorded.** Sessions are real-time shadowing, not video-on-demand.
- **Peer-to-peer, not platform-owned.** Mentors are verified through attestations from other mentors in the network, not a central certifying authority.
- **Free.** The exchange is time and attention, not money — mentors host because they were once beginners too.

## What's in this prototype

Three core screens, each reachable from the others, styled as a cohesive product rather than three disconnected mockups:

| Screen | File | Purpose |
|---|---|---|
| **Discovery Dashboard** | `index.html` | Search and filter mentors by skill, see who's shadowing *live right now*, and browse upcoming sessions. |
| **Mentor Profile & Scheduling** | `mentor.html` | A mentor's verifiable, peer-attested credentials, rating, and a calendar of upcoming routines learners can RSVP to. |
| **Active Session & Chat** | `session.html` | A live shadowing session in progress: a real-time roadmap of the routine, who's tagging along, and the group chat between mentor and learners. |

### Design language

The recurring visual signature is the **shadow avatar** — every person in the product is rendered with a faint, offset duplicate of their own avatar trailing behind them, a literal echo of "shadowing" someone as you learn. The same dashed **trail** motif reappears as the schedule timeline on the mentor profile and as the live session roadmap, reinforcing the idea of following a path someone else is walking in real time.

- **Typography:** Space Grotesk (display), Inter (body), IBM Plex Mono (timestamps, data, tags)
- **Palette:** warm neutral fog background, deep ink text, a coral accent reserved for "live" and primary actions, moss green for verification/success, violet for skill tagging
- **Interactivity:** skill filters, a live/all segmented toggle, RSVP state toggles, and a functioning (client-side only) chat log — enough motion to feel like a real product in screenshots, without any backend.

## Tech stack

Deliberately minimal so it can be hosted anywhere with zero build step:

- **HTML5** — three static, hand-authored pages
- **Tailwind CSS** via CDN (`cdn.tailwindcss.com`) with an inline theme extension for the custom color palette and fonts
- **Vanilla JavaScript** (`js/app.js`) — tab/segment switching, skill filtering, RSVP toggles, and the demo chat input. No framework, no bundler, no dependencies to install.

## Directory structure

```
alongside-prototype/
├── index.html          # Discovery Dashboard
├── mentor.html         # Mentor Profile & Scheduling
├── session.html        # Active Session / Community Chat
├── css/
│   └── style.css       # Design tokens + signature components (shadow avatar, trail, pulse)
├── js/
│   └── app.js           # Vanilla JS interactivity shared across all three pages
└── README.md
```

## Running it locally

No install, no build step — it's plain HTML/CSS/JS loading Tailwind from a CDN.

**Option 1 — just open it:**

```bash
open index.html   # macOS
# or double-click index.html in a file browser
```

**Option 2 — serve it (recommended, avoids any local file/CORS quirks):**

```bash
npx serve .
# or
python3 -m http.server 8080
```

Then visit `http://localhost:8080` (or whatever port your server prints).

## Deploying

Because it's fully static, this repo can be pushed directly to:

- **GitHub Pages** — enable Pages on the repo, set the source to the root of `main`
- **Vercel** — import the repo, no framework preset needed, no build command
- **Netlify** — drag-and-drop the folder, or connect the repo with an empty build command and `/` as the publish directory

## Scope & limitations

This is intentionally **UI-only**:

- No backend, database, or real accounts — all mentors, sessions, ratings, and messages are hardcoded sample data for illustration.
- No real peer-to-peer networking, video, or WebRTC — the "live session" screen is a static mock of what that experience would look like.
- Chat, RSVP, and filter controls are functional in the browser (state changes, list filters), but nothing persists on reload.

## License

This prototype was built for academic/research purposes. Reuse the code and structure freely; attribution appreciated.
