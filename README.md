# AB Decorator & Suppliers website

Static website (HTML + Tailwind CDN). No build step. Works on GitHub Pages.

## Publish on GitHub Pages
1. Unzip the download first (right-click, Extract All). Do not open files from inside the zip.
2. Upload **all the files** to the root of your repository (replace the old ones).
3. Go to **Settings > Pages**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then Save.
4. After about a minute the site is live at `https://allabakshu123.github.io/AB-Decorator-Suppliers/`.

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
- **Every photo has its own page** (`view-<photo-name>.html`). The Send button shares that page, and WhatsApp previews the exact photo. To add a new design, copy one `view-*.html` file, change the photo name, title and text, and add a card to the gallery (or ask SAB IT Solutions).
- **Send a customer one link instead of many photos:** every photo has a **Send** button that opens WhatsApp with a link straight to that photo, and every gallery page has **Send this gallery on WhatsApp**.
- **If you rename the repository again:** the Send and Book buttons adapt by themselves. Only the full address in the page head, `sitemap.xml`, `robots.txt` and the QR poster needs the new name.
- **Turn on the visitor counter:** sign up free at goatcounter.com, then put your site code in the first line of `site.js` (`GOATCOUNTER_CODE`). It then counts visits, WhatsApp taps, calls and enquiry-form sends, with no cookies.
- **Make the "Get directions" button exact:** it opens a Google Maps search for the address. In Google Maps, find the shop, tap Share, copy the link, then search every page for `google.com/maps` and replace the link.
- **Add customer reviews:** open `index.html`, find `CUSTOMER REVIEWS`, paste real reviews into the cards, then remove the opening comment and the `END REVIEWS` line.
- **Add a gallery photo:** copy one `<article class="card ...">` block in the gallery page, then change the image file name, title and text. Keep photos under about 300 KB.
- **Change the home page slideshow:** edit the four `<img class="slide ...">` lines in `index.html`.
- **Change the phone number:** search for `919491420236` in all files (also in `site.js`) and replace it.
- **Change colours:** edit the values at the top of `style.css`.
- File names are case-sensitive on GitHub: `Stage1.jpeg` is not the same as `stage1.jpeg`.
