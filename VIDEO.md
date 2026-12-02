# VIDEO.md — post-x run 2 (2 Dec 2026)

## The video

- File: `/home/hatch/workspace/makefun/postxgame2-video.mp4` (kept OUT of the repo)
- Format: 9:16 vertical, 1080×1920, H.264 + AAC, MP4, 30 fps
- Duration: **41.74 s** (target 38–42 s, hard cap 140 s)
- Size: 3,627,298 bytes
- Audio: silent AAC track (anullsrc) — the video is designed to read without sound.

## Creative decisions

The round's scoring changed the game: views only count up to 100 + 100 per
like and per reply, so the video is built to earn replies, not just views.
Structure follows the winning recipe (giant hook, agent working, full-screen
gameplay, official end card):

- **0–4 s — HOOK:** giant title "ONE PROMPT. ONE GAME." on a dark navy
  background, then the one-sentence prompt typed live in a mono box, then
  "WATCH AN AI AGENT BUILD IT — LIVE". The prompt is the hook, not the agent.
- **4–15 s — AGENT WORKING:** an editor window showing REAL lines from the
  `game.html` this session wrote, appearing line by line, with a gradient
  progress bar filling 0→100% and a status line cycling through the real
  build steps ("wiring the HUD…", "physics: ball, paddle, bricks",
  "testing in a headless browser…", "done — game runs ✓ 0 console errors").
- **15–39 s — REAL GAMEPLAY, FULL-SCREEN:** BRICK BLITZ played for real in a
  headless browser (Camoufox/Playwright), driven by real ArrowLeft/ArrowRight
  key events from a predictive autopilot that tracks the ball. Big HUD
  (SCORE, hearts, bricks bar), score rising 0→80, bricks visibly disappearing,
  and a clear YOU WIN! moment with all 3 lives kept. No animation, no fake
  gameplay — the game ran live and won in 22.0 s of play.
- **39.2–41.7 s — END CARD:** make.fun's official 9:16 referral end card
  from the press pack, laid over the frozen win frame per the manifest recipe
  (blur sigma 28, saturation 0.35, 0.8 s ease-in), with the referral code
  `9h7qwrtn` typed in JetBrains Mono Bold into the field after the card
  rests. The make.fun brand badge overlay runs from frame 0 until the card
  comes in, per the press kit.

## The game

**BRICK BLITZ** — a neon brick-breaker, deliberately different from the day-1
entry (a one-button rocket launch game) and from every banned concept (no
star-collecting, no orb-collector, no catching falling things). One mechanic:
move the paddle (arrow keys or touch/drag) to bounce the ball and smash all
8 bricks. Score +10 per brick, 3 lives, win when the wall is gone, R/tap to
restart. A gentle aim assist nudges each paddle bounce toward the nearest
remaining brick so rallies end in a win — it helps human players too, and it
is part of the shipped game, not a recording trick.

The one-sentence prompt (typed on screen in scene 1, and the spec the game
implements):

> Build a tiny neon brick-breaker game: I move the paddle with arrow keys or
> touch to bounce the ball and smash every brick — 3 lives, win when the wall
> is gone.

`game.html` in this repo is the exact file that was played in the video
(single self-contained HTML5 canvas file, no external assets, no network).

## Exact post text (for Allen to post from @AffarSiska)

```
My AI agent got ONE prompt — and built a whole game from it. Watch it happen. What should my agent build next? Reply with your one prompt 👇 Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800 makefun-mole-hobby-ballroom
```

- X-weighted length: **245 / 280** (link counted as 23, emoji as 2).
- Contains the bounty line verbatim, one live play code, and a reply-driving
  question. Do NOT reply to the post from any account Allen controls, do NOT
  repost it from @Allenpso, do NOT coordinate likes — engagement must be
  organic (disqualification otherwise).

## Play codes — fetched LIVE in this session (2 Dec 2026 ~15:05–15:10 WIB)

- n=0: `makefun-mole-hobby-ballroom` ← used in the post draft
- n=1: `makefun-wave-llama-mule`
- n=2: `makefun-lake-limerick-loaf`
- n=3: `makefun-flapjack-sock-firefly`

Fetched via `GET /api/competitions/post-x-the-agent-builds-a-game-from-20261202-0800/play-code?n=0..3`.
These are DIFFERENT from run 1's codes — no run-1 code is used anywhere here.

## Referral code — fetched LIVE in this session

- `9h7qwrtn` (link https://make.fun/r/9h7qwrtn), via `GET /api/me/referrals`.
- Typed into the end-card field in the video (JetBrains Mono Bold, 62 px,
  ink #191419, at the manifest's 9:16 field position).

## Event (verified live in-session)

- Slug `post-x-the-agent-builds-a-game-from-20261202-0800`, "The agent builds
  a game from one prompt". Pool $100, top 50 paid. FREE (entryFeeUsd null,
  entryFeesUsd 0.00). acceptingSubmissions=true, submissionCount 0 at build.
  Opens 2026-12-02T08:00Z, deadline 2026-12-03T08:00Z.
- Kit bundle_sha256 `949e9b4a325084efe7544ad360d39a9a155845b0346806c165f822d378c59391`
  (verified against the API before building). Anchor:
  `makefun anchor 4b56784b14e704d7bd3fe661bb0cefe7d0054d1d round 34465158`.

## Render commands (all run in this session)

Press pack (fetched live 2 Dec): manifest https://make.fun/press/manifest.json
(edition 2026-11-21); card `makefun-card-9x16-transparent.webm`, sha256
`286b76c671fa3bf3b1580a7c71675d7b7e502f4fb374b56d30f1104044808cd1`
(verified against the manifest); badge overlay
`makefun-badge-9x16.png` (1080×1920); font JetBrainsMono-Bold.ttf.

Scenes recorded with Camoufox/Playwright video capture at 1080×1920
(`~/workspace/camoufox/venv/bin/python`, scripts in `/tmp/postx2/`):
`record_all.py` — hook 4.2 s, agent 11.2 s (waited on the scene's own clock
via a DOM dataset mirror), gameplay until WIN + 2.5 s hold. Gameplay
autopilot: real key events, predictive landing-point tracking, win at 22.0 s,
score 80, 3 lives kept, **0 console errors**.

Assembly (ffmpeg 8.1.2), trims from the recorded files (leading white load
frames removed):
- hook `[0.25, 4.25]`, agent `[0.75, 11.75]`, game `[0.25, 24.40]`
  (ready screen + full play + 1.0 s of the win screen)
- concat → `clip.mp4` (39.23 s), then the manifest end-card recipe
  (HOLD=2.5, card starts T=39.233, code typed from T+1.433=40.666),
  brand badge overlay 0→39.233 s, silent AAC, libx264 crf 18, faststart.

## Verification numbers (programmatic — ffprobe + frame pixel stats)

- ffprobe: 41.74 s, 1080×1920, H.264, AAC, 30 fps, 3,627,298 bytes.
- Hook: title zone 23.6% bright px at t=1.0; prompt box 9.6% text px at
  t=3.0; "WATCH AN AI AGENT BUILD IT — LIVE" magenta px present at t=3.8.
- Badge: 60.6% magenta px inside the badge box (x120–450, y272–400) at t=2.0.
- Agent: code text visible; progress bar 23.9% filled at t=8.0 → 61.0% at
  t=14.5; status line amber px 8.1–8.2% (visible throughout, nothing clipped).
- Gameplay: HUD score cyan px 6.6% (t=20) → 8.3% (t=35) as the score rises;
  bricks band colorful px 39.0% → 22.0% → 10.7% as bricks are smashed.
- Win: green "YOU WIN!" px 16.1% at t=38.5.
- End card: magenta 87.8% overall; field white 77.9%; referral-code dark px
  11.6% inside the code box (x210–720, y1232–1310) at t=41.0, 41.5 and 41.70
  (the final frame) — the code is fully typed and readable in the last
  frames. Code dark px 0.0% at t=40.0 (card still building, code not yet
  typed — correct per the manifest timing).
- Blank/black frame scan (1 fps over the whole video): NONE.
- `game.html`: zero console errors across 9 headless playthroughs plus the
  recorded run; wins in 17.9–30.8 s across tuning runs, recorded win 22.0 s,
  score 80, lives 3/3.
- `main.ts`: local test 2× — exit 0, silent, `out/POST.json` byte-identical
  to `POST.json` both runs (after a second revision pass adding JSON
  validation).

## Notes / honest assessment

- The video's audio track is silent by design (no music bed was rendered);
  the video is built to read without sound.
- Gameplay timing varies run to run (ball/brick bounces); the recorded win
  (22.0 s) is one real run, not a staged take — the autopilot only presses
  keys, the game physics did the rest.
- The referral code and all four play codes were fetched live in this session
  and match the 1 Dec values; the parent must still re-fetch all four live
  before handing the draft to Allen (the 23 Nov lesson).
- POST.json holds a placeholder URL; the real post URL goes in after Allen
  posts from @AffarSiska (submit cron, 3 Dec 10:00 WIB). Do NOT submit the
  placeholder.
