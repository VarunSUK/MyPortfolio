# Varun Sukhavasi's portfolio

A personal site that introduces me and my data science and machine learning projects, with a neon, neural network theme.

![The landing section and the project cards](docs/preview.png)

## Run it locally

You need Node.js 18 or newer.

```bash
git clone https://github.com/VarunSUK/MyPortfolio.git
cd MyPortfolio/client
npm install
npm run dev
```

Then open http://localhost:3000.

## Edit the content

| To change | Edit |
|---|---|
| Bio, education, skills and links | `client/src/data/profile.js` |
| Projects | `client/src/data/projects.js` |
| Colours and fonts | `client/src/index.css` |

## Hosting

The site is static, so any static host works. A GitHub Actions workflow checks every push, and publishes to GitHub Pages once Pages is turned on under **Settings > Pages** with **GitHub Actions** as the source.

On a static host, the contact form opens the visitor's email app with the message filled in.

## Optional server

`server/` is a small Express API that sends contact form messages by email and can show a Spotify playlist. The site works without it.

1. Copy `server/env.example` to `server/.env` and fill in the email and Spotify settings you want.
2. From the repo root, run `npm run install-all`, then `npm run dev`.

To use it in a hosted build, set `VITE_CONTACT_API` to the address of its `/api/contact` endpoint. Set `VITE_SHOW_PLAYLIST=true` to show the playlist.

## Built with

React, Vite, Tailwind CSS and Framer Motion.

## License

[MIT](LICENSE)
