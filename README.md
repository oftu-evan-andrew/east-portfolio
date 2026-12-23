# Evan Tilaon's portfolio

https://eastworks.vercel.app

Plain HTML and CSS, built with Vite. `motion.js` adds small movements; the site works without it.

- `index.html`: the home page
- `binderly/`, `barbershop/`, `gulaman/`: one page per project
- `style.css`: all styles, with light and dark colours
- `scripts/check-site.mjs`: runs after every build and fails on broken links, missing styles or private details

```sh
npm install
npm run dev      # work on it
npm run build    # build and check
npm run check:layout  # look for overlaps and cut-off parts (needs Brave)
```
