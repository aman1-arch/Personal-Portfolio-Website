# Personal Portfolio Website

A responsive, single-page developer portfolio in plain HTML, CSS and JavaScript. No build step, no dependencies.

## Sections
Home, About Me (education, skills), Experience, Projects, Achievements (patents and certifications), Process and Contact. All content comes from Aman Tripathi's resume.

## Run locally
Open `index.html`, or run `python3 -m http.server 8000`.

## Make it yours
1. `images/profile.jpg` is the photo from the resume. The other pictures in `images/` are original SVG illustrations. To use real photos, save them as `profile.jpg`, `about.jpg` and `project-1.jpg` to `project-4.jpg`, then change the `src` paths in `index.html`.
2. Edit the text, projects, skills and stats in `index.html` (all sample values are placeholders).
3. Replace `your.email@example.com` and the LinkedIn link.
4. Colors and fonts are variables at the top of `css/style.css`.

## Deploy with GitHub Pages
Settings → Pages → branch `main`, folder `/ (root)`.

## Contact form
The form sends messages to your email through [FormSubmit](https://formsubmit.co). The first time anyone submits it, FormSubmit emails you an activation link. Click it once, and after that every message arrives in your inbox. This only works once the site is online (for example on GitHub Pages), not when `index.html` is opened from a folder.
