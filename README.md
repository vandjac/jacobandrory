# Jacob & Rory — Wedding Website

Static site for our wedding on August 20, 2027.

- `site/`: the website (plain HTML, CSS and JavaScript, no build step)
- `site/js/main.js`: settings at the top (Zola RSVP and registry links, wedding date)
- `site/css/style.css`: colors and fonts at the top
- `_photos/`: original photos, kept local only (not committed)

Every push to `main` publishes `site/` to GitHub Pages automatically.

To preview locally: `python -m http.server 8080 --directory site`, then open http://localhost:8080
