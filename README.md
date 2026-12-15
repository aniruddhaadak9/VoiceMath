# 🎤 VoiceMath

**Do math out loud.** VoiceMath is a small, voice-first mental-math trainer: hear a question, say the answer, and watch your personal best climb.

🌐 Live: **https://voicemath.vercel.app**

---

## ✨ Features

- **Voice answers** – tap the mic and say the number (“forty two”, “minus seven”, “three hundred and five”). Uses the browser's built-in [Web Speech API](https://developer.mozilla.org/docs/Web/API/Web_Speech_API).
- **Questions read aloud** – any question can be spoken with the browser's speech synthesis.
- **Typing fallback** – every mode also accepts typed answers, so it works in browsers without speech recognition (e.g. Firefox).
- **Three modes**
  - *Math quiz*: ten addition questions (1–20).
  - *Logical reasoning*: ten arithmetic sequences with one missing term.
  - *Practice*: untimed questions at Easy (addition to 10), Medium and Hard (+ − × up to 50 / 100).
- **Progress tracking** – high scores, quizzes completed and total correct answers, shown on the Profile and Leaderboard pages.
- **Private by default** – no account and no backend. Your name and scores are stored only in your browser's `localStorage`.
- **Dark and light themes**, responsive layout, keyboard and screen-reader friendly, and animations that respect `prefers-reduced-motion`.

> ℹ️ The leaderboard's “Top players” list is **sample data**. There is no shared online leaderboard yet; your own bests on this device are shown above it.

## 🧰 Tech stack

| Area | Choice |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router) + React 19 + TypeScript |
| Styling | Tailwind CSS v4, Geist + Instrument Serif fonts (self-hosted via `next/font`) |
| Motion | [Motion](https://motion.dev) (`motion/react`) |
| Speech | Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`, `speechSynthesis`) |
| Validation | [Zod](https://zod.dev) for everything read from or written to `localStorage` |
| Misc | `next-themes`, `sonner` toasts, `lucide-react` icons |

There are **no API keys or environment variables**. (Earlier versions of this README mentioned AssemblyAI; the app has never used it.)

## 🚀 Getting started

Requirements: **Node.js 20.9+** (22 recommended, see `.nvmrc`) and npm.

```bash
git clone https://github.com/aniruddhaadak9/VoiceMath.git
cd VoiceMath
npm install
npm run dev
```

Open http://localhost:3000. Voice input needs a secure context (`localhost` or HTTPS) and microphone permission.

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint (flat config, `eslint-config-next`) |
| `npm run typecheck` | `tsc --noEmit` |

### Browser support for voice

Speech recognition works in Chrome, Edge and Safari. Firefox doesn't support it yet, so use the typing field there. In Chrome, recognition is performed by the browser vendor's speech service; VoiceMath itself never receives or stores audio.

## 🗂️ Project structure

```
app/                 routes: / , /quiz, /practice, /leaderboard, /profile
components/          header, footer, mic orb + waveform, shared voice quiz
hooks/               use-speech-recognition, use-local-storage (validated), use-is-client
lib/                 question generators, spoken-number parser, storage schemas
types/speech.d.ts    minimal Web Speech API typings
```

## 🔒 Security

- Strict response headers from `next.config.ts`: Content-Security-Policy (`'self'` only, `frame-ancestors 'none'`, `object-src 'none'`), `Permissions-Policy` (microphone limited to this origin; camera, geolocation, payment disabled), HSTS, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy` and `Cross-Origin-Opener-Policy`.
- All `localStorage` data is schema-validated with Zod on read and write; tampered values fall back to safe defaults. React escapes all rendered text.
- CI runs `npm audit --audit-level=high`, lint, typecheck and build on every pull request. CodeQL scans the code, and Dependabot keeps npm packages and GitHub Actions up to date. Workflow actions are pinned to commit SHAs.
- Found a vulnerability? Please report it privately; see [SECURITY.md](SECURITY.md).

## 🤝 Contributing

1. Fork the repo and create a branch: `git checkout -b my-change`
2. Make your change and run `npm run lint && npm run typecheck && npm run build`
3. Open a pull request against `main`

## 📄 License

No license has been chosen yet, so all rights are reserved by the author by default. If you'd like to reuse the code, please open an issue.

---

Built by [Aniruddha Adak](https://github.com/aniruddhaadak9).
