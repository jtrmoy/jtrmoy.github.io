# Jyotirmoy Mondal

Academic profile for Jyotirmoy Mondal, served by GitHub Pages from the root of the `main` branch at [jtrmoy.github.io](https://jtrmoy.github.io/).

The site is plain HTML, CSS, and a small script. There is no build step. `.nojekyll` is present so Pages serves the files as they are.

## Edit

- `index.html` holds the page: hero, about, research interests, education, experience, skills, and publications.
- `styles.css` holds layout, type, and the light and dark colors. Inter and Source Serif 4 (Latin, from Google Fonts, SIL Open Font License) live in `assets/fonts/`.
- `script.js` stores a manual light or dark choice, highlights the section in view, and opens the BibTeX panels. With no theme saved, the page follows the system setting.
- `favicon.svg` is the JM monogram.
- `robots.txt` and `sitemap.xml` point crawlers at the homepage.
- `assets/og.png` is the sharing image, made from the first frame of the profile GIF.

Publication text on the page should stay limited to works you can match on [ORCID](https://orcid.org/0009-0003-2704-0790) or [Google Scholar](https://scholar.google.com/citations?user=FaMQwYAAAAAJ). Each Cite panel is BibTeX returned by `https://api.crossref.org/works/<doi>/transform/application/x-bibtex`. Replace a panel only with a fresh response from that URL.

## Portrait

The hero uses `assets/profile.gif` inside the circular avatar. The file loops through a photo, the CUSAT logo, the KUET logo, and a question mark. `assets/profile-still.jpg` is the first frame, shown immediately, and the GIF replaces it once the type has loaded. Replace both files together if you change the picture. Keep the image alt text as `Jyotirmoy Mondal`.

If the GIF fails to load, the image element is removed and the JM monogram shows in the same circle.

## CV buttons

Download CV and Europass CV point at `assets/cv.pdf` and `assets/europass-cv.pdf`. The paths are `CV_LINKS` at the top of `script.js`. Set either value back to `""` to hide that button without leaving a broken link. The button markup lives in `<template id="cv-button-template">` in `index.html` and is added to the hero only when its path is set.

## Publish

Merge changes to `main`. GitHub Pages publishes that branch from the repository root.
