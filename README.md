# Portfolio

Source for [hoangph10.github.io/portfolio](https://hoangph10.github.io/portfolio/), the personal site of Hoang Pham, AI Engineer.

Built with React, Vite and Tailwind CSS 4, and hosted on GitHub Pages.

## Run locally

```bash
npm install
npm run dev
```

## Edit the content

| What | Where |
|---|---|
| Email, GitHub and LinkedIn links | `src/profile.ts` |
| Each section of the page | `src/components/<Section>.tsx` |
| Title, description and link preview | `index.html`, `public/og-image.png` |
| CV download | Add `public/CV_AI_Engineer_PhamHuyHoang.pdf`. The button is hidden while the file is missing. |

## Deploy

```bash
npm run build      # outputs to build/
npx vite preview   # check the build
npm run deploy     # publishes build/ to the gh-pages branch
```
