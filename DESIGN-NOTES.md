# Lament Art Society — Design Notes

## Purpose
Introduce Lament as an independent, non-profit art society for people who read, make, and share art, cinema, literature, and personal writing.

## The visual idea / moodboard style
The site is treated as a small field journal from Beyoğlu: part fanzine, part image archive, part letter. It uses the society’s own portrait, first issue, and editorial posts alongside a personally selected group of works from The Met. Paper tones, ink blue, warm brown, printed borders, and handwritten folio labels carry the fanzine mood.

## What makes this layout specific to Lament
- The home page is arranged like layered pages from Lament 01, with a portrait, issue cover, and a simple three-column art index.
- Section numbers read like notes in an editor’s copy rather than generic feature cards.
- The artwork captions connect the visual archive to longing, memory, waiting, and looking.
- The Society page explains the meaning of the name; the Fanzine page holds the issue, listening room, and Substack; the Contact page points to Beyoğlu.
- The palette and type come from Lament’s existing visual identity.

## Project brief checklist
- Four linked pages: Home, Society/Corporate, Fanzine, and Contact.
- Semantic HTML, shared css/style.css, and Grid/Flexbox layouts.
- Sticky navigation with page links, home-section links, search, social icons, and hover states.
- Responsive layouts for desktop and mobile.
- Contact details, a form with JavaScript behavior, and a Beyoğlu map iframe.
- A favicon and project-owned visual assets in the images folder.

## Explaining the code
The page sections use semantic HTML elements. A two-column CSS Grid arranges the home collage and a three-column Grid arranges the artwork; Flexbox aligns the navigation and small groups of links. Media queries stack the layouts on narrow screens. Also the contact form uses JavaScript to prepare an email in the visitor’s email app.






