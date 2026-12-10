# Jayan's Portfolio

A responsive React + TypeScript portfolio built with Vite, Framer Motion and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy

This repository is configured for GitHub Pages as a user site. Create a public repository named exactly:

`Jayankeasavvennih.github.io`

Push the project to the `main` branch. In GitHub, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. The workflow at `.github/workflows/deploy.yml` builds the app and deploys `dist/` automatically.

Your site URL will be:

`https://jayankeasavvennih.github.io`

## Personalise before publishing

- Check the email, LinkedIn and GitHub links in `src/App.tsx`.
- Review project descriptions and contribution wording in `src/data.ts`.
- Add approved app screenshots in `public/images/` only if you have permission to publish them. Do not use internal/customer screenshots.
- Add a downloadable resume only if you want it publicly accessible. Place it in `public/` and link it from the page.
