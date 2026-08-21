# 🍝 Trattoria Bella — Restaurant Page

A small multi-page restaurant website for a fictional Italian trattoria, built as part of [The Odin Project](https://www.theodinproject.com/)'s JavaScript curriculum. All page content is created dynamically with vanilla JavaScript and bundled with Webpack.

**🔗 [Live demo](https://malvin149.github.io/restaurant-page/)**

## ✨ Features

- Three tabbed pages — Home, Menu, Contact — rendered entirely via JavaScript
- Tab-switching handled with event listeners, no page reloads
- Each page lives in its own module, exporting a single render function
- Custom styling: Fraunces + Inter type pairing, a sticky pill-style nav, card-based menu layout
- Bundled and served via Webpack, including native CSS handling and image asset processing

## 🛠️ Built with

- HTML, CSS, JavaScript (ES modules)
- [Webpack](https://webpack.js.org/) + `webpack-dev-server`
- [`html-webpack-plugin`](https://github.com/jantimon/html-webpack-plugin)

## 🚀 Running locally

```bash
git clone git@github.com:malvin149/restaurant-page.git
cd restaurant-page
npm install
npx webpack serve
```

## 📤 Deployment

Deployed to GitHub Pages from the `gh-pages` branch, using `git subtree` to push the built `dist/` output separately from `main`.

## 📸 Credits

Homepage photo by [Bruna Branco](https://unsplash.com/@brunabranco) on [Unsplash](https://unsplash.com/photos/pasta-on-plate-with-fork-t8hTmte4O_g).