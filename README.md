<div align="center">
  <h1>Alien Portfolio Template</h1>
  <img src="./assets/ufo.png" style="width: 25vw;" alt="ufo"/><br />
  <img src="./assets/logo.png" style="width: 25vw;" alt="logo"/>
</div>

## Description
A retro, sci-fi themed portfolio website template for freelancers and small businesses: a home page, services, projects, and a contact page built around a step-by-step message form. All personal content lives in a few JSON files, so you can make it your own without touching the components.

## Style
The scanlines and flickering provide the illusion that the website is being displayed on a retro cathode-ray tube monitor. The royal purple, violet, black, and white palette is influenced by the appearances of many command lines. The font, transitions, and animations are meant to convey a style akin to that of a video game; the background particles liven the video game style by achieving an outer space effect. Visitors can switch between color themes (violet, phosphor green, amber, ice blue, rose) from the swatches in the top right of the navbar; their choice is remembered.

## Running locally
Requires [Node.js](https://nodejs.org/) 20.19+ or 22.12+ (LTS recommended). Built with [Vite](https://vite.dev/).

```bash
npm install     # first time only
npm start       # runs the linter, then starts the dev server
# or
npm run dev     # starts the dev server without linting
```

The site opens at http://localhost:3000. Stop the server with `Ctrl + C`.

To create a production build in `build/`, run `npm run build`.

## Making it yours
All the text lives in `src/db/`, so you can replace the sample content without touching the components. The sample copy is written as a realistic example of an IT and web services business; keep the structure and swap in your own details.

| What | Where |
| --- | --- |
| Name, tagline, booking link, social links | `src/db/about.json` (set `booking` to `""` to hide the "Book a call" links; every entry in `links` shows as an icon in the footer, and the first `mailto:` link is where the contact form sends) |
| Services, prices and features | `src/db/services.json` (titles also feed the contact form's topics) |
| "How it works" steps on the Services page | `src/db/process.json` |
| Projects | `src/db/projects.json` (the first one is shown large; add `"image": "file.jpg"` and put the file in `src/assets/images/projects/` to replace the icon cover) |
| Navbar logo | `src/assets/images/logo.png` |
| Picture above the contact form | `src/assets/images/alien.png` |
| Browser tab title & description | `index.html`, `public/manifest.json` |
| Favicon | `public/favicon.svg` and friends; the tab icon is recolored to match the visitor's color theme automatically |
| Navigation links | `src/components/Navbar/routes.json` |
| Color themes | `src/theme/palettes.ts` (the first palette is the default; keep only one to hide the switcher) |

Available icons for `services.json` and `projects.json`: `web`, `support`, `network`, `cloud`, `security`, `code`, `devices`, `data`, `design`, `repair`, `settings`.

Available link icons for `about.json`: `mail`, `github`, `gitlab`, `linkedin`, `instagram`, `x`, `discord`, `youtube`, `bluesky`, `soundcloud` (in `src/assets/icons/`; use them as `"icon-path": "assets/icons/x.svg"`). To add another, drop a white SVG in that folder. The X, Discord, YouTube and Bluesky icons are from [Simple Icons](https://simpleicons.org/) (CC0).

## Deploying
Pages have plain URLs like `/services`, so the host has to send every path to `index.html`. That's already set up for each host below.

- **Vercel / Netlify:** import the repo; build command `npm run build`, output directory `build`. `vercel.json` and `public/_redirects` handle the routing.
- **GitHub Pages:** run `npm run deploy`. The build includes a `404.html` copy of the app so links like `/services` load. If the site lives at `username.github.io/repo-name`, set `base` in `vite.config.ts` to `'/repo-name/'`. To use a custom domain instead, add a `public/CNAME` file containing your domain and leave `base` at `'/'`.

## Tools & Technologies
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![npm](https://img.shields.io/badge/npm-CB3837?style=for-the-badge&logo=npm&logoColor=white)
![JSON](https://img.shields.io/badge/json-5E5C5C?style=for-the-badge&logo=json&logoColor=white)
![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![ESLint](https://img.shields.io/badge/eslint-3A33D1?style=for-the-badge&logo=eslint&logoColor=white)

## Attribution
This project is based on the original [portfolio website](https://github.com/thoresonjd/react-portfolio) created solely by [Justin Thoreson](https://github.com/thoresonjd).

## License
MIT. See [LICENSE](LICENSE).
