# A1 Decorator & Suppliers website

Static website (HTML + Tailwind CDN). No build step. Works on GitHub Pages.

## Publish on GitHub Pages
1. Unzip the download first (right-click, Extract All). Do not open files from inside the zip.
2. Upload **all the files** to the root of your repository (replace the old ones).
3. Go to **Settings > Pages**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then Save.
4. After about a minute the site is live at `https://allabakshu123.github.io/A1-Decorator-Suppliers/`.

## Files
| File | Purpose |
|---|---|
| `index.html` | Home page, enquiry form (opens WhatsApp), contact |
| `light-decoration.html`, `stage-decoration.html` | Photo galleries |
| `stock.html` | Rental items |
| `style.css` | Colours, fonts, garland, arch frames |
| `site.js` | Photo viewer and the enquiry form |
| `404.html` | Shown for wrong addresses |
| `hero.jpeg` | Not used on the pages at the moment |

## Updating
- **Add customer reviews:** open `index.html`, find `CUSTOMER REVIEWS`, paste real reviews into the cards, then remove the opening comment and the `END REVIEWS` line.
- **Add a gallery photo:** copy one `<article class="card ...">` block in the gallery page, then change the image file name, title and text. Keep photos under about 300 KB.
- **Change the home page slideshow:** edit the four `<img class="slide ...">` lines in `index.html`.
- **Change the phone number:** search for `919491420236` in all files (also in `site.js`) and replace it.
- **Change colours:** edit the values at the top of `style.css`.
- File names are case-sensitive on GitHub: `Stage1.jpeg` is not the same as `stage1.jpeg`.
