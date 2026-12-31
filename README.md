# Hibiki and Friends' Mandarin Quest

A Traditional Mandarin learning game for primary school kids, starring Hibiki the Shiba Inu and three cat friends.

Play it: https://stacylin023.github.io/hibiki-mandarin-quest/

- `index.html`: the page, topics, mini games and worksheets
- `pets.js`, `pets.css`: the pets, outfits, rides and places
- `learn.js`, `learn.css`: sentence patterns, dialogues and traditional games
- `app.js`, `app.css`: tabs, game lobby, sound effects and the speed challenge
- `manifest.webmanifest`, `sw.js`: let phones install it as an app
- `speak.js`: everyday speaking phrases and practice
- `culture.js`: Taiwan seasons, festivals and everyday life (lunar festival dates to 2030)
- `food.js`: Taiwan food menu, the night market stall and the ordering game
- `path.js`: the 40-week year plan and daily review

## Adding high school years

1. In `index.html`, copy an `<article class="unit">` block and give it a new `data-unit` name and a new year group, such as `data-band="78"` for Years 7 and 8. Eight topics fill a whole year plan.
2. Add a button for it beside the others under "Choose your year": `<button class="chip" data-band="78" aria-pressed="false">Years 7 – 8</button>`.
3. Add sentence patterns and dialogues for `band:'78'` in `learn.js`, and speaking phrases in `speak.js`.

The games, worksheets, review and year plan pick the new topics up by themselves.
