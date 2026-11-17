# Copperline Plumbing

A one-page marketing site for a plumbing business, built with React and Vite. Warm cream theme with navy and gold accents, a squeegee-wipe preloader and several interactive sections.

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
| Hero | Full-width scene image with the headline, calls to action, four promises and a live "plumber on the way" pill |
| Services | Serif headline over a glass pipe scene, with four glass service cards |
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
| Closing banner | Scene image with the last call to action |
| Footer | Contact columns, legal line |

## Project structure

```
index.html            page shell, fonts (Outfit and Playfair Display), title
public/               hero.jpg, services.jpg, bathroom.jpg, cta.jpg
src/
  main.jsx            entry point, loads the four stylesheets
  App.jsx             nav, hero, stats band, page order
  Preloader.jsx       canvas squeegee-wipe preloader
  Sections.jsx        calculator, journey cards, home check, why us,
                      commercial, areas, FAQ, footer
  Extras.jsx          services, trust tape, hotspot diagnoser, house cutaway, hot water dial
  hooks.js            in-view, reveal-on-scroll and number tween hooks
  styles.css          tokens, nav, hero, stats, preloader
  sections.css        styles for Sections.jsx
  extras.css          styles for Extras.jsx and page polish
  theme.css           cream theme tokens, type, hero, services, glass cards,
                      closing banner (loaded last)
  Scene.jsx           React Three Fiber scenes (not mounted at the moment)
```

## Editing content

All copy and prices live in plain arrays at the top of each component:

- `STATS`, `HERO_TICKS` in `src/App.jsx`
- `JOBS`, `WHEN`, `EXTRAS`, `ROOMS`, `WHY`, `SITES`, `SUBURBS`, `FAQS`, `JOURNEY` in `src/Sections.jsx`
- `SERVICES`, `SPOTS`, `HOUSE`, `TAPE` in `src/Extras.jsx`

Colours and fonts are CSS variables at the top of `src/theme.css` (`--bg`, `--ink`, `--yellow`, `--sans`, `--serif`, and so on). It loads last and overrides the older values in `src/styles.css`.

## Before going live

- Replace every placeholder: brand name, phone, email, address, hours, licence number, prices, statistics, suburbs and reviews. The two reviews are labelled "Sample review" and are not real.
- The four images in `public/` (`hero.jpg`, `services.jpg`, `bathroom.jpg`, `cta.jpg`) are AI-generated scenes made with Google Flow, not photos of real work. Swap in the business's own photos where it matters. If the hotspot photo (`bathroom.jpg`) changes, update the `x` and `y` positions in `SPOTS`.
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
