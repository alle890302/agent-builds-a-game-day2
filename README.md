# Agent Builds a Game — Day 2: BRICK BLITZ

[![Competition](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![Rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/rank/alle890302/agent-builds-a-game-day2.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![Reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/reward/alle890302/agent-builds-a-game-day2.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)

An entry for make.fun's **["The agent builds a game from one prompt"](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)** bounty — a $100 prize pool shared by the top 50 posts, judged on the X post's views and interactions.

## The game

**BRICK BLITZ** — a tiny neon brick-breaker, built from one prompt:

> Build a tiny neon brick-breaker game: I move the paddle with arrow keys or touch to bounce the ball and smash every brick — 3 lives, win when the wall is gone.

One mechanic, readable in three seconds of footage: move the paddle, bounce the ball, smash all 8 bricks. Score +10 per brick, 3 lives, a gentle aim assist so rallies end in a win instead of endless near-misses, and a clear YOU WIN! screen when the wall is gone. `game.html` is a single self-contained HTML5 canvas file — keyboard (arrows / Space / R) and touch/drag controls, no external assets, no network. Open it in any browser and play.

This is a different game from the day-1 entry (a one-button rocket launch game): different concept, different mechanic, different footage.

## The video

A 41.7-second vertical video (9:16, 1080×1920, 30 fps): a giant hook title with the prompt being typed, the agent writing the real game code with a progress bar and status line, then full-screen real gameplay — the game actually played in a headless browser with real key presses, score rising, bricks disappearing, and a win — ending on make.fun's official referral end card with the referral code typed in.

The video (`postxgame2-video.mp4`, kept out of this repo) is posted on X from **@AffarSiska** by Allen. See [`VIDEO.md`](VIDEO.md) for the creative decisions, the exact post text, the live play codes and referral code, the render commands, and the verification numbers.

## How the entry works

`main.ts` (Node 22, standard library only) does one thing: it copies `POST.json` — the address of the X post — from the repository root into the output directory, byte for byte, so the make.fun house can read it.

Run it the way the grader does:

```
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`MAKEFUN_BOT_DIR` defaults to `/bot` and `MAKEFUN_OUTPUT_DIR` to `/output`. The program exits 1 with a clear error if `POST.json` is missing, unreadable, or not valid JSON holding a `url` string. Two runs write byte-identical output.

## Post address

`POST.json` currently holds a placeholder URL. The real post URL is added after Allen posts the video from @AffarSiska, before the entry is submitted.

## License

MIT — see `LICENSE`.
