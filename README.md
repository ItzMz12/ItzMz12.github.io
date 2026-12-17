# Akshaj — Portfolio

A fast, single-page portfolio for **Akshaj** — Discord & Minecraft developer, server management expert, community manager, animator, and freelancer.

Built with plain HTML, CSS, and JavaScript. No build step, no frameworks, no tracking.

**Live site:** https://itzmz12.github.io/

## What is included

- Hero with availability, core focus, and an infrastructure snapshot
- Key numbers: 4+ years, 120+ servers managed, 40+ popular servers
- About section, profile summary, and nine filterable capabilities
- **NexoWave** and **SkyLight** project cards with full details, highlights, and deliverables
- SkyLight early access request dialog
- Three upcoming public collaboration slots
- Discord contact card with a copy button and optional live presence
- Email, GitHub, response-time details, and a contact form
- **10 themes** with a theme picker in the header (saved per browser)
- Mobile menu, keyboard navigation, reduced-motion support, and print styles

## Project files

```
index.html               All page content
assets/css/styles.css    Layout, components, and all 10 themes
assets/js/config.js      Contact details and Discord user ID
assets/js/app.js         Theme switch, menu, forms, filters, Discord card
assets/img/favicon.svg   Favicon
.nojekyll                Tells GitHub Pages to serve files as-is
```

## Themes

Open the **Theme** button in the header and pick any of these:

Professional (default), Midnight, Aurora, Ocean, Ember, Violet, Crimson, Slate, Paper, Terminal.

The choice is stored in `localStorage` under `akshaj-theme`, so visitors keep their last theme when they return.

## Turn on the live Discord widget

The Discord card works now as a contact card with the handle **ItzAz12_** and a copy button. To show live online status, avatar, and current activity:

1. In Discord, open **User Settings → Advanced** and turn on **Developer Mode**.
2. Right-click your profile and choose **Copy User ID**.
3. Open `assets/js/config.js` and paste the number into `discordUserId`:

   ```js
   discordUserId: "123456789012345678",
   ```

4. Join the Lanyard Discord server (https://discord.gg/lanyard) with that account. Lanyard can only track accounts in its server.
5. Commit and push to `main`. The site updates automatically.

The card uses the public Lanyard API and WebSocket. If the ID is empty or Lanyard cannot find the account, the contact card stays visible as a fallback.

## Update contact details

Edit `assets/js/config.js` for the Discord handle, email, and GitHub URL. Some visible links also live directly in `index.html` (for example the `mailto:` links and the Discord handle in the copy buttons). Search for `itzakshaj12@gmail.com` and `ItzAz12_` and replace both copies if they change.

## How the forms work

There is no backend, so the contact form and the SkyLight early access form do not send data by themselves. They open the visitor's email app with a pre-filled message to **itzakshaj12@gmail.com**. The page tells the visitor that this is what happens and never claims a message was sent.

If you later want real form submissions, connect a form service or serverless function and change the submit handlers in `assets/js/app.js`.

## Run locally

No installation is needed. From this folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

To test the live Discord card locally, run a local HTTPS tunnel or deploy to GitHub Pages, because clipboard and WebSocket behavior can differ on localhost.

## Deploy on GitHub Pages

This repository is named `ItzMz12.github.io`, so it is a GitHub user site.

1. Push the files to the `main` branch.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main** and folder **/ (root)**, then save.

The site is published at **https://itzmz12.github.io/**. Every push to `main` updates it within a few minutes.

## Content sources

All written content comes from the existing portfolio at https://akshaj-portfolio.ai.studio/ and the public details on GitHub. No client names, testimonials, or private-server details were invented.
