# Glass planner

A day planner made of glass. Six small habits pour into a star, and a full star turns gold. The sky behind it follows the real time of day.

It runs in the browser, works with no signal, and goes on the Home Screen like an app. There is no account and no server. Everything you add stays on your phone.

## What's in it

- **Home:** the daily star, today's list, a focus timer, the week's must-dos, countdowns
- **Plan:** week and month, things for later, dinners and the shopping trolley, projects, a map of places to go
- **Health:** energy and mood, steps and protein, weight, measurements, a month of hearts, a garden that grows on gold days
- **Training:** the week's sessions, bests, twelve weeks of balance, you against last week

The first time it opens it asks for your name and starts empty. **Look around first** opens Sam's sample planner, which is made up and kept apart from yours.

## Put it online

1. On GitHub, open **Settings**, then **Pages**.
2. Under **Branch**, choose `main` and `/ (root)`, then **Save**.
3. After a minute or two the address shows at the top of that page.

Any web host works too. Upload the whole folder. There is nothing to build.

## Put it on an iPhone

Open the address in Safari, tap **Share**, then **Add to Home Screen**. Do this before you start using it. iPhones give the Home Screen copy its own empty storage, so anything typed in Safari has to be moved across with a backup.

## Good to know

- **Back up now and then.** Tap your initial at the top left, then **Back up**. Clearing Safari's website data clears the planner too. The backup file isn't locked, so keep it somewhere private.
- Steps and protein are typed in. A web app can't read a watch or Apple Health.
- The map covers the Perth coast.

## Changing it

Plain HTML, CSS and JavaScript, loaded in this order:

| File | What it holds |
| --- | --- |
| `js/icons.js` | the icons |
| `js/spring.js` | the springs and the one clock that moves everything |
| `js/map.js` | the coastline |
| `js/glass.js` | the sky, and the glass star and heart |
| `js/app.js` | saving, Home, the week, search |
| `js/screens.js` | month, meals, places, health, training |
| `js/mine.js` | your own planner: welcome, habits, settings, backup, updates |
| `js/start.js` | start-up |

**Every time you change something, raise the version** in both `sw.js` and `js/mine.js`. That is what makes phones offer the Update button. The two numbers must match, and any new file goes in the list in `sw.js`.

The icon is drawn by `tools/icon.py`, which says how to run it at the top.

To run it on a computer: `python3 -m http.server`, then open `http://localhost:8000`.

## Tests

```
cd tests
npm install
npm test
```

They need Google Chrome. Set `CHROME` if it isn't at `/usr/bin/google-chrome`. `mend.cjs` keeps old bugs from coming back. `tour.cjs` and `notch.cjs` photograph every screen, and `webkit.sh` does it in Safari's engine on Linux.

## Credits

Icons from [Lucide](https://lucide.dev) (ISC). Lettering is Fraunces and Figtree (SIL Open Font License, in `fonts/LICENSE.txt`). Coastline from [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors (ODbL).
