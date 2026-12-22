# Portfolio

Personal portfolio of Shashank Nigam. Plain static site: `index.html`, `styles.css`, `main.js`, `favicon.svg`. No build step, no external requests (system fonts, inline SVG).

Open `index.html` in a browser, or serve the folder (for example `python -m http.server`) and visit it. Deploys as-is to Netlify, GitHub Pages or any static host.

## Where the content came from

Taken from the SmartHire project (`Cornerstone 5th/src/content/developer.ts`, its README, and its git remote):
name, role, tagline, location, about text, facts, skills, SmartHire summary/highlights/stack/score weights, Chayan and NoteStack descriptions and dates, competitive programming, Hacksagon 2026, education, email, LinkedIn and GitHub.

FlashDeal (in progress) comes from `Projects/flashdeal`: its README, `docs/benchmarks.md` (the v1 to v4 table), `server/package.json` (stack) and git history (started Dec 2026, repo URL from the remote).

## Placeholders to fill in

Search for `data-placeholder` (and `PLACEHOLDER` comments) in `index.html`. Each shows on the page as a dashed "TODO" badge.

- SmartHire live demo link
- Chayan: tech stack and repository/demo link
- NoteStack: tech stack and repository/demo link
- Résumé PDF (put `resume.pdf` next to `index.html` and link it in the contact section)
- Work experience / internships (none were listed; add to the "Achievements" timeline or a new column)

Also check that `https://github.com/ShashankNigam27/smarthire-cornerstone` and `https://github.com/ShashankNigam27/flashdeal` are public before sharing the site; they came from the local git remotes. The FlashDeal benchmark numbers are copied from `docs/benchmarks.md`; update them if you re-run.

## Motion and accessibility

Motion (title rise, mascot, marquee, scroll reveals) is off when the system asks for reduced motion, and the "Pause motion" button in the header turns it off by hand (remembered in localStorage). The mascot is a real button: clicking or pressing Enter shows a fact in a live region.
