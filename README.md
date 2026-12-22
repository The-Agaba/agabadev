# Collin Agaba Raymund Portfolio

A responsive personal portfolio for Collin Agaba Raymund, a backend developer who builds practical web apps with an eye for interface design.

## Included

- Responsive dark and light themes with an aurora background
- Custom pointer motion and scroll reveal transitions
- Interactive portrait frame with subtle cursor response
- Live project cards with real project screenshots and hosted links
- Mchomvu Design and MonRay featured as separate live projects
- Official local technology icons
- GitHub repository and language sections
- Rounded glassmorphism surfaces with responsive navigation

## Live projects

- The Residence: https://the-residence-ten.vercel.app/
- Occassia: https://occassia.vercel.app/
- Mchomvu Design: https://mchomvudesign.vercel.app/
- MonRay Housing Project: https://the-agaba.github.io/MonRay_Plaza_3D/

## Run locally

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
```

## Deploy

### Vercel

Import this repository into Vercel. The included `vercel.json` uses `npm ci`, runs `npm run build`, and publishes the `dist` directory.

### GitHub Pages

Push to `main` and the included GitHub Actions workflow builds the site and deploys the `dist` directory to GitHub Pages. In the repository settings, set Pages to use GitHub Actions.

### Any static host

Run `npm ci` and `npm run build`, then serve the generated `dist` directory. The Vite build uses relative asset paths, so it works from a root domain or a repository subpath.

## Structure

- `src/App.jsx` contains the portfolio interface and interactions.
- `src/styles/App.css` contains the responsive theme and motion system.
- `src/img/project-screens/` contains the live project screenshots.
- `src/img/icons/` contains the local technology icons.
