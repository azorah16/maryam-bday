# Maryam's birthday

A standalone, two-page website, ready for GitHub Pages. All files are flat. No build, packages, online fonts, or external images are required.

## Open and personalize

Open index.html in a browser, or run `python3 -m http.server 4180` in this folder and visit http://localhost:4180.

Your supplied birthday paragraphs and Ali Asghar sign-off are in content.js; edit them there for future changes. Each theme key holds that chapter’s paragraph. Keep quotes and commas; use double quotes if your sentence has an apostrophe, or escape the apostrophe. Personal text is rendered as plain text.

## Pages

- index.html: birthday greeting, illustrated theme, and your letter
- sorry.html: question, cycling nahi captions, and haan message reveal
- content.js: personal messages and caption list
- app.js: theme switching, navigation and interactions
- styles.css: four palettes, responsive layout and reduced-motion support
- bulbul.svg, billi.svg, baby.svg, jaan.svg: original editable illustrations
- heart.svg: favicon

## Themes

Bulbul: pale sky blue, sage flowers and an illustrated bird.
Moti Billi: peach and cream with a round sleeping cat.
Baby: blush pink, paper envelope, heart and ribbon.
Jaan: plum evening, warm gold crescent and rose heart.

Bulbul is the first-visit default. The selected theme travels between pages through the navigation URL and is remembered in browser storage where available. Answers are not recorded or sent anywhere.

Nahi moves on click, tap or keyboard activation, stays inside the answer area, and cycles the seven supplied captions. Haan reveals the supplied message and postscript. Reduced-motion preferences disable decorative animations.

## GitHub Pages

Extract the ZIP and put all these files together in the repository's publishing root. Keep index.html and sorry.html side by side. All links are relative, including artwork. The .nojekyll file marks this as a static website. No publication has been performed.

## Verification

JavaScript syntax checked. Browser checked at phone and desktop sizes: all four theme controls, theme navigation between pages, caption wraparound after four nahi activations, bounded button movement on phone, haan message reveal, loaded artwork and no console warnings/errors observed.

The birthday headline and letter heading follow the selected nickname. The underlined “stack overflow” term opens an explanation on hover, focus, or tap; tap again, click outside, or press Escape to dismiss it.

## Chapter navigation

The letter is split across Bulbul, Moti Billi, Baby, and Jaan in that order. Named links below each chapter open its neighbors. Only Jaan shows the signature and end-of-letter apology invitation. The Home button opens Bulbul. The three-line menu opens a keyboard-accessible drawer containing all four chapters and A little sorry; close it with the close button, Escape, or the backdrop. Each chapter has a shareable theme URL.
