# Nylix Corporations Website

A responsive multi-page website for Nylix Corporations and Nylix Host.

## Pages

- Home (`index.html`)
- Projects (`projects.html`)
- Nylix Host (`hosting.html`)
- Community Rules (`rules.html`)
- Terms of Service (`tos.html`)
- Privacy Policy (`privacy.html`)

## Local preview

No build step or dependencies are required. Start any static web server from the repository root:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

The site uses shared `styles.css` and `script.js` files. Light/dark mode preferences are saved in the browser. Open Graph and Twitter metadata provide rich link previews when deployed at `https://www.nylix.pro`.
