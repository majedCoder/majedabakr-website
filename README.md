# Learn with Majed Abakr — Website

Personal educational website for **Abdelmajed Abakr Adam**, known as Mr. Majed.
Domain: `majedabakr.com`

## How to read this code

Read in this order:

1. `index.html` — page structure: header, hero, learning paths, latest lessons, footer.
2. `css/styles.css` — design tokens first, then layout, cards, responsive rules, dark mode.
3. `js/main.js` — shared behaviour: theme toggle, mobile menu, footer year.
4. `data/lessons.json` — lesson data. Add a lesson here; do not edit HTML for each lesson.
5. `js/lessons.js` — renders lesson cards, category filter, and the single-lesson page.
6. `learn.html`, `lesson.html`, `about.html`, `portfolio.html`, `contact.html` — the other pages.

## How to run it locally

Because lessons are loaded from JSON with `fetch()`, open the site through a local server, not by double-clicking the HTML file.

Option A — VS Code: install the **Live Server** extension, right-click `index.html`, choose **Open with Live Server**.

Option B — terminal, inside this folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## How to add a lesson

1. Upload the video to YouTube and copy its video ID.
2. Add one object to `data/lessons.json` with a unique `id`, title, category, level, summary, duration, and `youtubeId`.
3. Refresh `learn.html`. The new card and lesson page appear automatically.

Categories: `english`, `dutch`, `programming`, `software-testing`.

## Publishing checklist

- [ ] Buy/connect `majedabakr.com` in Cloudflare.
- [ ] Push this folder to GitHub.
- [ ] Connect the GitHub repo to Cloudflare Pages.
- [ ] Test desktop + mobile, light + dark mode, all links, lesson filter, and an unknown lesson id.
- [ ] Add the first 3 real YouTube video IDs to `data/lessons.json`.
- [ ] Announce on LinkedIn and Facebook.

## Safety rules

Never commit passwords, API keys, customer/employer data, or a private phone/WhatsApp number to this public website or repo.
