# ❤️ Heart Kitchen

A heart-friendly recipe companion for traditional Syrian dishes, built for people recovering from a coronary stent. Made with love for **Ibrahim Alshikh Ali**.

> ⚠️ General guidance only. This app does not replace your cardiologist or dietitian.

## Screenshots

### Home and search
![Home page with search, in English with Arabic search support](screenshots/01-home.png)

Search works in English and Arabic.
![Arabic search in the hero](screenshots/03-search-arabic.png)

### Recipes with live filtering
![Recipe cards with vitamin K and sodium badges](screenshots/02-recipes.png)
![Live search filtering the recipe list](screenshots/03b-live-search.png)

### Recipe detail: why it is heart-friendly
![Recipe detail with ingredients, method, heart-friendly changes and vitamin K note](screenshots/04-recipe-detail.png)

### Day planner
![Day planner with breakfast, lunch, dinner, dessert and total sodium](screenshots/05-day-planner.png)

### Daily trackers: sodium, medicines, blood pressure
![Sodium counter, medicine tick-list and blood pressure log](screenshots/06-trackers.png)

### Shopping list from favorites
![Shopping list built from saved recipes](screenshots/07-shopping-list.png)

### Heart Health Guide
![Heart Health Guide explaining sodium, saturated fat, vitamin K and emergencies](screenshots/08-health-guide.png)

### Dark mode and mobile
![Dark mode](screenshots/09-dark-mode.png)

<img src="screenshots/10-mobile.png" alt="Mobile layout" width="320">

> The tracker screenshots use sample demo entries only.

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
