# 12 Months

A React and Vite anniversary story with an animated hero, twelve expandable chapters, a lightbox gallery, interactive reasons, a letter, and a final surprise.

## Run locally

```sh
npm install
npm run dev
```

Create and preview a production build with `npm run build` and `npm run preview`.

## Personalize

- Replace `YOUR_NAME`, `HER_NAME`, `ANNIVERSARY_DATE`, and `WRITE YOUR MESSAGE HERE` in `src/data/config.js`.
- Edit the chapter text in `src/data/months.js` and the reasons in `src/data/reasons.js`.
- Add images under `public/photos/` and set their paths in `src/data/months.js` or `src/data/memories.js`. The default content uses styled placeholders.

The workflow in `.github/workflows/deploy.yml` builds and deploys to GitHub Pages when changes are pushed to `main`.
