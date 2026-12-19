# reymedillo.github.io

Personal profile and portfolio site for **Rey Mark Medillo**, Full Stack Developer based in Perth, Western Australia.

**Live site:** https://reymedillo.github.io/

## About

A single-page static site covering:

- **Experience** – career timeline, from Evaran (previously Health Metrics) back to 2010
- **Projects** – selected client and personal projects (Laravel, Golang, MEAN, EC-CUBE and more)
- **Skills** – programming languages, databases, cloud (AWS Certified Solutions Architect – Associate) and tooling
- **Education**
- **Get in touch** – contact details and a contact form

Built on the [Hyperspace](https://html5up.net/hyperspace) template by HTML5 UP. Plain HTML, CSS and jQuery, with no build step.

## Project structure

```
.
├── index.html              # The whole site
├── assets/
│   ├── css/
│   │   ├── main.css        # Hyperspace template styles (unmodified)
│   │   └── custom.css      # Site-specific styles: profile photo, timeline, tags, project cards
│   ├── js/                 # Template scripts (jQuery, scrolling, breakpoints)
│   ├── sass/               # Template SCSS sources (reference only, not compiled)
│   └── webfonts/           # Font Awesome
├── images/
│   └── profile.png         # Profile photo
├── favicon.ico             # Favicon (16/32/48px)
├── favicon-32x32.png
├── apple-touch-icon.png    # iOS home screen icon
├── .nojekyll               # Tells GitHub Pages to serve files as-is
└── LICENSE.txt             # Template license (CCA 3.0)
```

## Running locally

Open `index.html` in a browser, or serve the folder to mirror GitHub Pages:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Updating content

All content lives in `index.html`, split into commented sections (`<!-- Experience -->`, `<!-- Projects -->`, etc.):

- **New job:** add an `<li>` at the top of the `timeline` list in the Experience section.
- **New project:** add a `<section>` inside `<div class="features projects">`. Icons use [Font Awesome 5 Free](https://fontawesome.com/v5/search?m=free) class names, e.g. `fa-code`.
- **Styling tweaks:** put them in `assets/css/custom.css` and leave `main.css` untouched, so template updates stay easy.

## Contact form

GitHub Pages can't process form submissions, so the **Get in touch** form posts to [Formspree](https://formspree.io/) (free plan: 50 submissions a month). `assets/js/contact.js` sends it in the background and shows a success or error message under the button.

To turn it on:

1. Sign up at Formspree, create a form and copy its ID (the part after `/f/` in `https://formspree.io/f/abcdwxyz`).
2. In `index.html`, replace `YOUR_FORM_ID` in the contact form's `action` with that ID.
3. Push, then send a test message from the live site. Formspree asks you to confirm the first submission by email.

Until the ID is set, **Send Message** opens the visitor's email app with the message filled in, addressed to the email in the form's `data-fallback-email` attribute.

Spam protection: the hidden `_gotcha` field is a honeypot that Formspree drops automatically. The `_subject` hidden field sets the email subject line.

## Deployment

The site deploys automatically with GitHub Pages from the `main` branch (root folder). Push to `main` and the live site updates within a minute or two.

```bash
git add .
git commit -m "Update site content"
git push
```

## Credits

- Template: [Hyperspace](https://html5up.net/hyperspace) by [HTML5 UP](https://html5up.net), free under the [Creative Commons Attribution 3.0 License](https://html5up.net/license). The footer credit must stay in place.
- Icons: [Font Awesome](https://fontawesome.com) Free.
