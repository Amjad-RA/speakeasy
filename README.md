# SpeakEasy

Daily speaking practice cards that launch a Gemini tutor. Mobile first, works on iPhone, Android and desktop.

- **Today's topic:** a new random card every day (seeded shuffle, no repeats until the deck is done). Swipe, use the arrows, or ← → keys to pick another.
- **Mic button:** copies a level-appropriate tutor prompt and opens Gemini. Paste, send, then tap **Live** and talk for about 10 minutes. Say "I'm done, feedback please" for corrections, tips and tricks.
- **Languages:** English (intermediate, 160 topics, led by the everyday themes real conversation is made of), Hindi and Tamil (beginner, 130 topics each, including repair phrases and goal-based roleplays in spoken Hindi and spoken Tamil). Explanations in English or Malayalam.
- **Office practice:** chit-chat, meetings, presentations, asking questions, calls, interviews.
- **Fluency tools:** shadowing, 60-second talk, filler-word swap, pronunciation, quick debate, story builder.
- **Everyday English patterns:** 40 reusable phrases and all tenses, each with Malayalam meaning, a short Malayalam-English note and 4 examples.
- **Session style (Settings):** Conversation, or the 3-round retell (tell it 3 times, faster each time, then fix 2–3 mistakes yourself).
- **Pronunciation and accent:** 36 short sentences in 12 sound groups (TH, V/W, the UK R, bath words, linking, weak forms…) with UK and US read-aloud, slow mode and word highlighting. The audio is the device's own text-to-speech voice, not a human recording.
- **Progress:** streak, sessions and a notebook, saved on the device only.

## Why copy and paste?
Gemini has no official link that opens it with a prompt already filled in, so the app copies the prompt to the clipboard first. Gemini Live (voice) is in the Gemini phone apps; on desktop, use the mic in the Gemini chat box.

## Run locally
Static files only: `npx serve .` then open http://localhost:3000.

## Host on GitHub Pages
Settings → Pages → Deploy from branch → `main` / root. On a free GitHub account the repo must be public for Pages.

## Edit content
- Topics and tips: `js/data.js`
- Phrases and tenses: `js/phrases.js`
- Prompt templates: `js/prompts.js`

After changing files, bump `VERSION` in `sw.js` so installed copies update.

## App icon
`icons/icon.svg` is the master logo (light card background, indigo speech bubble). The orange spark badge in the bottom-right corner (`icons/claude-built-badge.svg`) marks apps built with Claude; reuse the same badge, in the same corner, on future apps so they group together on the Home Screen.
