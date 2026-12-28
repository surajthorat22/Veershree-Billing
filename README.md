# Veershree Realty — Bill Generator

Frontend-only bill creation app. Enter bill data, add payments, preview an A4 payment statement, then print or download PDF.

## Run

```bash
npm start
```

Open `http://localhost:4200`.

## Production build

```bash
npm run build
```

Company logo, stamp, signature and the current draft are stored in the browser (`localStorage`).

## GitHub Pages

Pushing to `main` builds the app and deploys it with GitHub Actions.

1. In the GitHub repo go to **Settings → Pages**.
2. Set **Source** to **GitHub Actions**.
3. After the workflow succeeds, the app is at `https://surajthorat22.github.io/Veershree-Billing/`.
