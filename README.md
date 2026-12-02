# Christopher T. Adams, P.C. – Website

A static HTML/CSS/JS recreation of the homepage, firm overview and client forms pages for [bigdawglaw.com](https://www.bigdawglaw.com/), with accessibility improvements.

## Structure

```
index.html          Homepage
firm-overview.html  Firm overview page
client-forms.html   Downloadable client questionnaires
styles.css          Styles and design tokens
script.js           Accessible dropdown menus
form.js             Contact form validation and sending
assets/             bulldog.jpg, plus optional hero.jpg, banner and footer photos
downloads/          PDF forms (placeholders, replace with the real files)
```

## Run locally

Open `index.html` in a browser, or run `python3 -m http.server` and visit http://localhost:8000.

## Accessibility changes

1. **Text contrast.** Body copy sat over a bright photo and red bands. It now sits on a dark panel so contrast stays above WCAG AAA (7:1) regardless of the image.
2. **Keyboard and screen-reader support.** Added a skip link, visible focus outlines, `aria-current` on the active page, button-based dropdowns with `aria-expanded` and Escape-to-close, real links for practice-area cards, hidden decorative icons, and a `tel:` phone link. The practice-area cards are aligned and stay inside the viewport instead of being clipped.

3. **Practice Areas menu.** The original used hover fly-outs that ran off the bottom of the screen and couldn't be scrolled. This version opens on click or Enter, lists every option under clear headings, scrolls inside the window with an always-visible scrollbar, uses large tap targets, and closes with Escape or when focus leaves it. A "Quick links" row gives returning visitors one-click shortcuts.
4. **Independent accordion** on `firm-overview.html`: opening one section never closes another.

5. **Footer.** Icon-only social links have real names, the back-to-top control is a labeled link, and the address and legal links use proper landmarks.
6. **Client forms and contact form.** Download links are clearly labeled, and the contact form has visible labels, written-out required fields and a required consent checkbox.

Also: a single `<h1>`, `<h2>` for "Practice Areas", `lang="en"`, and `prefers-reduced-motion` support.

## Notes

Icons are simple placeholder SVGs and the hero photo is not included. Replace them with your own licensed assets.

## Client forms page

Each link is labeled "Download PDF" and a notice at the top explains that selecting a link saves a file to the visitor's device. The PDFs in `downloads/` are placeholders: replace them with your real forms, keeping the same file names (or update the links).

## Contact form ("How can we help you?")

Appears above the footer on every page. It requires first name, last name, a preferred contact method (phone or email), and a consent checkbox. The phone or email field the visitor chooses as preferred becomes required. Errors are written out in text and linked to their fields.

**Before launch:** the form is not connected to anything yet. To send submissions, set `data-endpoint` on the `<form id="contact-form">` tag to a form service URL (for example Formspree or Netlify Forms). Until then, it shows a message saying nothing was sent. Also have your attorney review the consent wording.
