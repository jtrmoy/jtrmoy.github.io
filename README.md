# Jyotirmoy Mondal

Academic profile for Jyotirmoy Mondal, served by GitHub Pages from the root of the `main` branch at [jtrmoy.github.io](https://jtrmoy.github.io/).

The site is plain HTML and CSS, with a small script for the theme button and the section highlight in the navigation. There is no build step. `.nojekyll` is present so Pages serves the files as they are.

## Edit

- `index.html` holds the visible content: about, research, education, experience, skills, publications, and links.
- `styles.css` holds the layout and the light and dark colors.
- `script.js` stores a manual light or dark choice in the browser. With no choice saved, the page follows the system setting.
- `favicon.svg` is the JM monogram.

Publication entries should stay limited to works you can match on [ORCID](https://orcid.org/0009-0003-2704-0790) or [Google Scholar](https://scholar.google.com/citations?user=FaMQwYAAAAAJ). Link each item by its DOI.

## Portrait

The header shows a JM monogram until a photo is added. Save the photo as `assets/profile.jpg`, then add this image inside the `.avatar` element in `index.html`:

```html
<img src="assets/profile.jpg" alt="Portrait of Jyotirmoy Mondal">
```

The initials hide on their own once that image is in the avatar. Leave the image tag out until the file is in place, so the page does not request a missing photo.

## CV

A curriculum vitae link is commented out in the header of `index.html`, next to the other profile links. Save the PDF as `assets/cv.pdf`, then uncomment the list item marked `CV`. The link stays commented until that file exists, so visitors never see a broken CV link.

## Publish

Merge changes to `main`. GitHub Pages publishes that branch from the repository root.
