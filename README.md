# ❤️ Heart Kitchen

A heart-friendly recipe companion for traditional Syrian dishes, built for people recovering from a coronary stent. Made with love for **Ibrahim Alshikh Ali**.

> ⚠️ General guidance only. This app does not replace your cardiologist or dietitian.

## Features
- **28 heart-friendly Syrian recipes**: low sodium, no heavy saturated fat, baked or boiled instead of fried
- **Vitamin K and blood-thinner badges** on every dish, with plain-English explanations
- **Live search** in English or Arabic, category filters, and a switch to hide high vitamin K dishes
- **Day planner** that builds breakfast, lunch, dinner and dessert and totals the sodium
- **Trackers**: daily sodium counter, medicine tick-list, blood pressure log
- **Favorites and shopping list** that collects ingredients from saved recipes
- **Heart Health Guide**: why sodium, saturated fat and vitamin K matter, and when to call for help
- Light and dark themes, adjustable text size, printable recipes, works on phones

## Project structure
| File | Purpose |
|---|---|
| `index.html` | Page structure and the Health Guide text |
| `style.css` | Design, themes and print styles |
| `data.js` | All recipes (one line per dish) |
| `app.js` | Search, favorites, planner and trackers |

## Run locally
Open `index.html` in any modern browser. No server or install needed.

## Deploy with GitHub Pages
Settings → Pages → Branch `main` / root → Save.

## Add a recipe
Add one line to the array `R` in `data.js`:
`Name|Arabic name|emoji|search keywords|low/med/high (vitamin K)|sodium mg|Category|ingredients~separated~by~tildes|method~steps|heart-friendly~changes`

## Privacy
Favorites, medicines and blood pressure readings are stored only in your own browser (localStorage). Nothing is sent anywhere.
