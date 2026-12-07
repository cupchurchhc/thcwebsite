# Haven Contemporary — website

Static site for Haven Contemporary (artist management). Plain HTML, CSS and JavaScript, so there's no build step and no dependencies. It's hosted on GitHub Pages.

## Pages
- `/` — Home (hero, marquee, about)
- `/artists/` — Roster (Never Twice)
- `/contact/` — Contact form, sent to cupchurch@thehavencontemporary.com

## Branches
- **`staging`**: where changes are made and reviewed first.
- **`production`**: the live site. GitHub Pages publishes this branch. To go live, merge `staging` into `production`.

## Files
- `assets/css/site.css`: all styles (design tokens at the top)
- `assets/js/site.js`: mobile menu, scroll animations, contact form
- `assets/img/`: logos, favicon, share image

## Contact form
The form posts to [FormSubmit](https://formsubmit.co), which emails each message to `cupchurch@thehavencontemporary.com`. No account is needed. **The very first submission sends a one-time activation email to that inbox.** Click the link in it, and every message after that is delivered. Once it's activated, FormSubmit can give you a random alias to use in the form URL in place of the plain address, which keeps the email out of the page source.

## Artist artwork
Put a white, transparent PNG of the Never Twice logo at `assets/img/never-twice-logo.png` and it shows up on the Artists page automatically. If the file is missing, the panel shows the name as text instead.
