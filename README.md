# Copperline Plumbing

A one-page marketing site for a plumbing business, built with React and Vite. Light theme, navy and yellow palette, with a squeegee-wipe preloader and several interactive sections.

**This is a demo.** "Copperline" is a made-up brand. Every business detail on the page (phone number, address, prices, reviews, licence number, suburbs, statistics) is a placeholder and must be replaced before the site is used for a real business. The booking form does not send anything.

## Run it

```bash
npm install
npm run dev      # http://localhost:5350
npm run build    # production build into dist/
npm run preview  # serve the production build
```

Needs Node 18 or newer.

## What is on the page

| Section | What it does |
| --- | --- |
| Preloader | A dirty-glass film is wiped off by a squeegee in six strokes while a badge counts to 100% |
| Hero | Headline, calls to action, and a photo with a draggable before/after divider |
| Stats band | Four numbers that count up once the preloader finishes |
| Price and book | Three-step calculator with a live fixed price (job, size, timing, extras) |
| How a visit works | Pinned section. Scrolling moves four step cards sideways |
| Trust tape | Slow marquee of the main promises |
| Point to the problem | Bathroom photo with hotspots. Pick a fixture and a symptom to see the likely cause and price |
| Inside your walls | Pinned section. Scrolling draws the pipes through a house cutaway, room by room |
| Whole-home check | Tabbed checklist of what is inspected on every visit |
| Hot water dial | Drag the dial to change the temperature and see what each setting means |
| Why us | Four numbered reasons |
| Commercial | Dark estimator panel with site type, fixture slider and visits per year |
| Areas | Suburb checker and two sample reviews |
| FAQ | Accordion |
| Footer | Call to action, contact columns, legal line |

## Project structure

```
index.html            page shell, font, title
src/
  main.jsx            entry point, loads the three stylesheets
  App.jsx             nav, hero, stats band, page order
  Preloader.jsx       canvas squeegee-wipe preloader
  Sections.jsx        calculator, journey cards, home check, why us,
                      commercial, areas, FAQ, footer
  Extras.jsx          trust tape, hotspot diagnoser, house cutaway, hot water dial
  hooks.js            in-view, reveal-on-scroll and number tween hooks
  styles.css          tokens, nav, hero, stats, preloader
  sections.css        styles for Sections.jsx
  extras.css          styles for Extras.jsx and page polish
  Scene.jsx           React Three Fiber scenes (not mounted at the moment)
```

## Editing content

All copy and prices live in plain arrays at the top of each component:

- `STATS`, `TICKS` in `src/App.jsx`
- `JOBS`, `WHEN`, `EXTRAS`, `ROOMS`, `WHY`, `SITES`, `SUBURBS`, `FAQS`, `JOURNEY` in `src/Sections.jsx`
- `SPOTS`, `HOUSE`, `TAPE` in `src/Extras.jsx`

Colours are CSS variables at the top of `src/styles.css` (`--bg`, `--ink`, `--yellow`, and so on).

## Before going live

- Replace every placeholder: brand name, phone, email, address, hours, licence number, prices, statistics, suburbs and reviews. The two reviews are labelled "Sample review" and are not real.
- Replace the two photos. They are hotlinked from Unsplash as stand-ins (`HERO_PHOTO` in `src/App.jsx`, `SPOT_PHOTO` in `src/Extras.jsx`). Use the business's own job photos and host them with the site. If the hotspot photo changes, update the `x` and `y` positions in `SPOTS`.
- Connect the booking form to a real backend. At the moment "Confirm booking" only shows a demo message.
- Have the hot water temperature notes checked against local plumbing rules for the area the business works in.
- The 3D scenes in `src/Scene.jsx` are not used on the page. Either mount them again or remove the file along with the `three`, `@react-three/fiber` and `@react-three/drei` dependencies.

## Accessibility and motion

- Interactive controls are real buttons, inputs and sliders with keyboard support.
- Animations ease in and out, and are reduced or switched off when the visitor has "reduce motion" turned on.
- The page is laid out for desktop, tablet and phone widths.

## Tech

React 18, Vite 5. Three.js, React Three Fiber and drei are installed for the scenes in `src/Scene.jsx`.

---

Developed by Shagun Mishra.
