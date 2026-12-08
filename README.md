# Insha Dosani — Cloud & Security Portfolio

A personal professional portfolio built with React and Vite, maintained in GitHub and hosted on Vercel.

**Live website: [inshadosani.com](https://inshadosani.com)**

The site presents cloud infrastructure and security projects, professional experience, Linux operations labs, certifications and a downloadable résumé.

## Technology stack

- React 19 and Vite
- CSS and Tailwind CSS tooling
- GitHub for version control
- Vercel for current hosting and deployment
- Custom domain integration

## Related projects

- [AWS Cloud Security & IAM](https://github.com/insha-projects/cloud-grc-portfolio)
- [Cloud Operations & Linux Infrastructure Labs](https://github.com/insha-projects/cloud-operations-learning)

## Run locally

With a Node.js version compatible with the project's Vite dependencies, run:

```bash
npm ci
npm run dev
```

Use the local address printed by Vite.

## Build and validation

```bash
npm run lint
npm run build
npm run preview
```

The production build is generated in `dist/`. The preview command serves that build locally.

## Repository structure

| Path | Purpose |
| --- | --- |
| `src/App.jsx` | Portfolio content, navigation and React components |
| `src/App.css` | Site styling and responsive layout |
| `public/` | Static assets, résumé and certificate documents |
| `package.json` | Dependencies and development scripts |
| `vite.config.js` | Build configuration |

## Deployment

The current site uses Vercel with GitHub version control. Preview deployments can be used to review changes before production release. The portfolio was previously hosted using AWS Amplify.

This repository documents a personal website deployment workflow; it is not a claim of production cloud infrastructure administration.

## Professional links

[Portfolio](https://inshadosani.com) · [LinkedIn](https://www.linkedin.com/in/insha-dosani/)
