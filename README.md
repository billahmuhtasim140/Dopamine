# Dopamine Inn website

Open `index.html` in a browser, or upload the whole folder to any static host.

## Where to edit
| What | Where |
|---|---|
| Phone, email, opening hours, form endpoint | `js/script.js` (`SITE` at the top). Updates every page. |
| Menu dishes, descriptions, prices, photos | `js/menu.js` (`MENU`). `price: null` shows a dash. |
| Gallery photos and categories | `js/gallery.js` (`PHOTOS`). |
| Restaurant story, principles, offers, reviews | Plain text in `about.html` and `index.html` (all marked as sample/placeholder). |
| Colours and fonts | Tokens at the top of `css/style.css`. |

## Before launch
- Replace sample offers and sample reviews with real ones.
- Add food photos to `assets/images/food/` and reference them in `js/menu.js` / `js/gallery.js`.
- Forms only prepare a summary until `SITE.formEndpoint` is set (for example a Formspree URL).
- In each page's `<head>`, change the `og:image` path to the full `https://` address after deploying.
