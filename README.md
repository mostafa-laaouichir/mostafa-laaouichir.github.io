# Mostafa Laaouichir — Portfolio website

A standalone portfolio for management control and data analysis, published at **https://mostafa-laaouichir.github.io/**.

The website introduces my analytical approach and presents four projects through their business questions, findings, recommended follow-up and technical preparation. The existing project repositories remain independent.

## Run locally

Serve this directory with any static web server, for example:

```sh
python -m http.server 4173
```

Open `http://localhost:4173`. No build step, package installation, API keys or backend are required.

## Edit the content

- `index.html`: introduction, approach, biography, skills and contact links.
- `projects.js`: project summaries, findings, gallery images and repository links.
- `style.css`: responsive layout, typography and motion styles.
- `app.js`: project filtering, accessible project dialogs, workflow tabs and the original Canvas data sculpture.
- `experience.css` and `experience.js`: the light palette, floating report preview, previous/next controls, project selection and scroll choreography.
- `assets/`: optimized report screenshots, portrait, self-hosted fonts and the one-page PDF résumé.

## Accessibility and performance

The website uses a light palette throughout. The portrait stays in full colour. A manual motion preference is stored locally in the visitor’s browser.

The website supports keyboard navigation, native modal focus management, mobile navigation, reduced-motion preferences and a manual motion toggle. The hero shows a single floating report. Previous/next controls and project buttons switch previews with a short slide transition; previews never advance automatically. Résumé links open the PDF in a new tab, with a separate direct download link in Contact. The decorative Canvas illustration pauses when offscreen or when the page is hidden. Report images are optimized as WebP and gallery views load on demand. Project repositories remain reachable when JavaScript is disabled.

## Content and credits

Project metrics refer to the dated snapshots documented in the linked repositories. They are analytical observations, not claims of realized commercial improvements. Source definitions, assumptions and validation stay one click away in each project’s methodology.

The visual direction draws on the editorial hierarchy and interaction patterns reviewed at [Modulify](https://modulify.ai/templates), [Julia Silva’s portfolio](https://juliamarcella.github.io/), [Nesreen Hadjidj’s portfolio](https://portfolio.hadjidjnessrin.workers.dev/), and the open portfolios of [Aitezaz Sikandar](https://github.com/aitezazdev/Portfolio) and [Evangelos Giatsidis](https://github.com/Giats2498/giats-portfolio). The implementation and Canvas illustration are original; no template source was copied.

Manrope and Space Grotesk are used under the SIL Open Font License. Their license files are included in `assets/fonts`. The portrait is from my public GitHub profile. Report images are from my published project galleries; asset notices remain in their respective repositories.
