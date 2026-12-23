# Naturix — Fresh Food Market

A responsive landing page for an online grocery store selling fruit, vegetables and pantry staples. Built from a PSD design with HTML, CSS and vanilla JavaScript.

![Naturix home page](docs/preview.jpg)

## Features

- **Product filtering.** Category buttons filter the product grids without reloading the page.
- **Pagination.** Page buttons are generated automatically for each filtered grid.
- **Quick view.** A modal dialog shows a product's image, description and price.
- **Demo cart.** Add products, see the item count and total, and clear the cart in a modal dialog.
- **Wishlist.** Heart buttons save and unsave products.
- **Mobile menu.** The navigation collapses into a toggle button. It closes on Escape, on a link click, or when the screen becomes wide enough for the desktop menu.
- **Newsletter form.** Shows a confirmation message. This demo does not send or store email addresses.
- **Responsive layout.** Breakpoints at 1299, 1199, 991, 767, 575 and 479 px.
- **Accessibility.** Native `<dialog>` modals, `aria-pressed` and `aria-current` states, and a live region that announces filter, page and cart changes to screen readers. Transitions and smooth scrolling are turned off when the user prefers reduced motion.
- **Performance.** The hero image is preloaded in a smaller size on mobile.

## Tech stack

- HTML5 (semantic sections, native `<dialog>`)
- CSS3 (flexbox, grid, media queries)
- Vanilla JavaScript, no frameworks
- Google Fonts (Roboto, Great Vibes) and Font Awesome icons

## Getting started

No build step is needed.

1. Clone or download the project.
2. Open `index.html` in a browser.

You can also use a local server such as the Live Server extension in VS Code.

## Project structure

```
healthy/
├── index.html      # Page markup
├── css/style.css   # Styles and responsive rules
├── script.js       # Menu, filters, pagination, cart, wishlist, dialogs, newsletter
├── images/         # Product photos and illustrations
└── healthy.psd     # Original design file
```

## Note

This is a portfolio project. The cart and the newsletter form are demos and do not place orders or collect data.
