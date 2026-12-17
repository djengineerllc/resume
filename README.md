# Phill Moore | Resume

Live site: https://djengineerllc.github.io/resume/

| File | What it is |
|---|---|
| `index.html` | Resume page |
| `factory.html` | AI Software Factory write-up |
| `styles.css`, `theme.js` | Shared styles and the light/dark toggle |
| `build-docx.js` | Builds the Word version |
| `.github/workflows/pages.yml` | Builds the PDF and Word files and deploys to GitHub Pages on every push to `main` |

The PDF is printed from `index.html` with headless Chrome, so the site and PDF always match. The Word file uses the same colors and layout. A pipeline check fails the build if a phone number shows up in the public files.
