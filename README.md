# Curious Rooms — Spot the Difference

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/calebakinjomo/curious-rooms-spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/calebakinjomo/curious-rooms-spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

A spot-the-difference game for the make.fun bounty
[best-spot-the-difference-game-20261216-0400](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).
Six original rooms, drawn from scratch with Canvas 2D — no images, no
network, no libraries. Two near-identical pictures side by side; find
all seven differences in each room before the clock runs out.

## How to play

Open `game/index.html` in a desktop browser (or run `node serve.ts`
and open http://localhost:8080). Click a difference in either picture:
a gold ring marks it on **both** panels and the counter drops. Find all
seven to clear the room and move on.

- **Wrong click** — costs 5 seconds and leaves a red X where you clicked.
- **Hint (H)** — pulses one difference you haven't found yet, for 3
  seconds. Three hints per room; each one costs 10 seconds.
- **Scoring** — 100 points per difference, plus 5 points per second left
  when you clear a room. A room cleared with no mistakes and no hints
  earns 3 stars.
- **Pause (P)**, **mute (M)**, **restart the room (R)**, **next room (N)**
  after a clear, **1–6** to jump to any room. All sounds are synthesised
  with WebAudio — there are no audio files.

## The rooms

| # | Room | Time | What's hiding |
|---|------|------|---------------|
| 1 | Cosy Library | 2:30 | A clock, a book, a cat's tail, a lamp, a bird, a teapot, a rug |
| 2 | Garden at Dusk | 2:30 | Sun, flower, birdhouse, lantern, frog, apple, stepping stone |
| 3 | Baker's Kitchen | 2:15 | Clock, jar, mixer, cupcake, curtains, oven, rolling pin |
| 4 | The Workshop | 2:15 | Hammer, antenna, wrench, lamp, gear, flower, rocket poster |
| 5 | Beach Shack | 2:00 | Sun, crab, surfboard, shell, sail, coconut, bucket |
| 6 | Starlight Observatory | 2:00 | Planet rings, telescope, star, chart, lamp, mug, moon |

The rooms get harder as you go: smaller differences, busier pictures,
and less time on the clock.

## Files

- `game/index.html` — page shell
- `game/styles.css` — page styles
- `game/src/main.js` — bootstrap, input, frame loop, `?shot=` demo states
- `game/src/scenes.js` — the six rooms: canvas art plus the seven
  difference spots in each
- `game/src/render.js` — panels, markers, HUD, title / clear / game-over
  screens
- `game/src/game.js` — state machine, timer, hints, scoring, stars
- `game/src/audio.js` — synthesised WebAudio sounds
- `main.ts` — hand-in program: copies `game/` and `screenshots/` to
  `/output` and writes `dossier.json`
- `serve.ts` — tiny static server for local play-testing
- `screenshots/` — four real renders of the game

## Screenshots

The cover (`1-cover.jpg`) is the Cosy Library mid-game with three
differences found and four still hiding. `2-start.jpg` is the title
screen, `3-level3.jpg` is the Baker's Kitchen mid-game, and `4-win.jpg`
is a room cleared with three stars. Each was taken from the game's own
code with `?shot=` states; nothing was edited or composited.

## License

MIT — see `LICENSE`.
