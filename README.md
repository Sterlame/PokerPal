# Poker Pal

A poker trainer in short, tappable lessons. It covers Texas hold'em from "what beats what" to heads-up play at a final table.

- 93 lessons in 12 units, including 8 full hands to play out
- 21 endless drills, a glossary of 119 terms and an all-in or fold chart
- A practice table: a six-player tournament against computer opponents with three playing styles, rising blinds, labeled seats, hints on request and a review of your costliest decisions
- A coached table for beginners, with plain-English advice on every move
- Habit tracking across tables: what costs you chips, how often, and the drill or lesson that fixes it
- Sound effects, made in the browser with no audio files, with quiet and off settings
- Streaks, XP and a daily goal
- Tap a dotted word in a lesson for its meaning, and see where you sit on a table diagram
- Missed questions come back in later lessons

## Run it

Open `index.html` in a browser. There is no build step and nothing to install.

To host it on GitHub Pages, go to **Settings > Pages**, choose **Deploy from a branch**, then pick `main` and `/ (root)`.

## Saved data

Progress is kept in the browser's `localStorage`, under the key `firehall-poker`. There is no account or server, and the app sends progress nowhere. Each person and each device has separate progress.

Clearing site data erases it. Safari can also clear it after about a week without a visit, unless the app is added to the Home Screen. Use **Copy my progress** and **Restore progress** in Settings to back up or move to another device. Restoring keeps the best results from both.

The app makes no outside requests. Its two typefaces, Bowlby One and Figtree, are in `fonts/` under the SIL Open Font License. `sw.js` keeps a copy of the app so it opens offline, and always fetches the newest version when there is a connection.

## Edit it

Everything is in `index.html`:

- `W` is the glossary, `MORE` holds extra words, and `SAY` lists how each one appears in sentences.
- `AT` says where people sit in a question, for the table diagram.
- `CORE` and `U` are the lessons. A question is `[prompt, cards, options with the right one first, why]`.
- `GEN` holds the random question makers.
- `POST` and `policy` say how each computer opponent plays, `LV` is the blind schedule, `think` and `review` are the dog's advice, `plain` puts it in everyday words, and `HAB` lists the habits it tracks.

Lesson ids and the order of questions inside a lesson are part of saved progress. Add new questions at the end of a lesson, and don't reuse or rename ids.

## About the numbers

At the practice table, computer players choose their moves without seeing anyone else's cards. The dog's advice works the same way: it estimates what each opponent could hold from how they have played the hand, then deals out the rest of the cards many times.

The shove chart and drills are simplified estimates against loose callers. They ignore antes and prize jumps, and they are not solver output.
