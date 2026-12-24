# Shashank Nigam · Portfolio

**Live site:** https://shashanknigam27.github.io/my-portfolio/

Personal portfolio of **Shashank Nigam**, a backend-focused full-stack developer and full-stack development intern at Tribling Solutions. B.Tech in Information Technology at MITS Gwalior (2028).

The site introduces my work and background, and is a small project in its own right: a hand-built, dependency-free static site with a bold, playful design, written to be fast, responsive and accessible.

## Highlights

- **Featured projects:** SmartHire (explainable résumé screening), FlashDeal (a flash-sale backend that stays correct under concurrency, with load-test results), and NoteStack (an exam preparation app with OCR and AI-generated practice questions)
- **Sections:** introduction, about, work, skills, achievements and education, contact
- **Original illustration:** an interactive inline-SVG mascot whose eyes follow the cursor and which shares facts when clicked
- **Motion with restraint:** headline reveal, scrolling ticker, scroll-triggered reveals and animated score bars, all switched off when the system asks for reduced motion, and pausable from a header toggle that remembers the choice
- **Accessible:** semantic landmarks, skip link, one clear heading hierarchy, visible keyboard focus, AA colour contrast, labelled controls and a polite live region
- **Fast:** no frameworks, no build step, no external fonts or requests; system font stacks and inline SVG only

## Tech stack

HTML5 · CSS3 (custom properties, Grid, Flexbox, `clamp()` fluid type) · vanilla JavaScript (IntersectionObserver, requestAnimationFrame)

## Project structure

```
.
├── index.html    # Page content and markup
├── styles.css    # Design tokens, layout, components, responsive and reduced-motion rules
├── main.js       # Progressive enhancements: motion toggle, scroll reveals, mascot interaction
└── favicon.svg   # Site icon
```

The page is fully readable without JavaScript; the script only adds enhancements.

## Running locally

Open `index.html` directly in a browser, or serve the folder:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Deployment

The site is plain static files, so it deploys as-is to GitHub Pages, Netlify, Vercel or any static host. For GitHub Pages: **Settings → Pages → Deploy from a branch**, choose `master` and the root folder.

## Contact

- Email: [nigamshashank27@gmail.com](mailto:nigamshashank27@gmail.com)
- LinkedIn: [linkedin.com/in/shashanknigam2712](https://www.linkedin.com/in/shashanknigam2712)
- GitHub: [github.com/ShashankNigam27](https://github.com/ShashankNigam27)
- LeetCode: [leetcode.com/u/xSKlavL7hP](https://leetcode.com/u/xSKlavL7hP/)

---

© 2026 Shashank Nigam. All rights reserved.
