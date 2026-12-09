# TastyGo — Food Delivery Menu Application

A food delivery menu app that fetches its menu from **JSON Server** (a mock REST API)
and renders it entirely with small, **reusable React components**.

## Stack

- React 18 + Vite (no CRA, faster dev server)
- JSON Server for the mock backend (`db.json`)
- Plain CSS (no framework) — a custom "order ticket" design system

## Project structure

```
food-delivery-menu-app/
├── db.json                     # Mock menu data served by JSON Server
├── index.html                  # Vite entry HTML
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                # React root
    ├── App.jsx                 # State + data fetching, wires components together
    ├── index.css               # Global styles / design tokens
    ├── api/
    │   └── foodService.js      # fetch() calls to JSON Server, isolated from UI
    └── components/
        ├── Header.jsx          # Logo + cart button (reusable, stateless)
        ├── SearchBar.jsx        # Controlled search input
        ├── CategoryFilter.jsx  # Renders a tab per category, reused for any list
        ├── FoodCard.jsx         # One menu item — the core reusable unit
        ├── FoodList.jsx         # Maps food data onto <FoodCard>
        ├── Cart.jsx             # Slide-in drawer, quantity controls, total
        └── Footer.jsx
```

Every component takes data and callbacks as **props** and renders nothing it wasn't
handed — that's what makes them reusable: `FoodCard` doesn't know where its data
came from, `CategoryFilter` doesn't know what it's filtering, etc.

## Running it locally

You need **two terminals** — one for the mock API, one for the React app.

```bash
# 1. Install dependencies (once)
npm install

# 2. Terminal A — start JSON Server (serves db.json on http://localhost:3001)
npm run server

# 3. Terminal B — start the React dev server
npm run dev
```

Then open the URL Vite prints (usually **http://localhost:5173**).

JSON Server exposes the menu at `http://localhost:3001/foods` — you can open that
URL directly in a browser to see the raw JSON, or try filtering it, e.g.
`http://localhost:3001/foods?category=Desserts`.

## How the data flows

1. `src/api/foodService.js` calls `fetch('http://localhost:3001/foods')`.
2. `App.jsx` fetches on mount, stores the result in state, and derives:
   - the list of categories (for `CategoryFilter`)
   - the filtered list (search text + active category) passed to `FoodList`
3. `FoodList` maps that array onto one `FoodCard` per item.
4. Clicking **Add to order** in a card lifts the item up into `App`'s cart state;
   `Cart` is just a dumb display of whatever `App` hands it.

## Customizing the menu

Edit `db.json` and refresh — no server restart needed, JSON Server watches the file.
Add new categories freely; `CategoryFilter` picks them up automatically since it
derives its tabs from whatever categories exist in the data.

## Building for production

```bash
npm run build
```

This outputs a static `dist/` folder. Note you'd still need `db.json` served from
somewhere (JSON Server is a dev-only mock — swap `BASE_URL` in `foodService.js`
for a real API before deploying).
