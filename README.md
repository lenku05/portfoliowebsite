# Portfolio: ALLAN MPAA

Live site: https://allanmpaa.netlify.app

One-page portfolio site. Plain HTML, CSS and a few lines of JavaScript, with no build step.

## Files

| To change | Edit |
|---|---|
| Text, roles, links | `public/index.html` |
| Colours, type, spacing | `public/css/styles.css` |
| The CV download | replace `public/Allan-Mpaa-CV.pdf`, keeping the file name |
| Security headers | `netlify.toml` |

Before replacing the CV, remove your phone number, address, date of birth and any referees' details.

## Preview locally

    python3 -m http.server 8000 --directory public

Then open http://localhost:8000

## Publish

Push or merge to `main` and Netlify deploys it. Pull requests get their own preview link.

## Fonts

Instrument Sans and Newsreader, both under the SIL Open Font License. Licences are in `public/fonts`.
