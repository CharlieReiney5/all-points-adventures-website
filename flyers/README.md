# Flyers — How to Create & Export

This folder contains print-ready flyers and handout cards for All Points Adventures. Each flyer exists as a **source HTML file** and an **exported PDF**.

## Folder structure

```
flyers/
├── README.md                          ← you are here
├── flyer-great-outdoor-provisions.html
├── flyer-great-outdoor-provisions.pdf
├── flyer-jesse-browns.html
├── flyer-jesse-browns.pdf
├── postcard-upcoming-trips.html
└── postcard-upcoming-trips.pdf
```

---

## 1. Design the flyer (HTML + CSS)

All flyers are self-contained HTML files with inline `<style>` blocks — no build step required. Just open the `.html` file in a browser to preview.

### Conventions

- **Fonts**: Use [Outfit](https://fonts.google.com/specimen/Outfit) for headings/labels and [Inter](https://fonts.google.com/specimen/Inter) for body text. Load via Google Fonts CDN:
  ```html
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  ```
- **Brand colors**: Deep purple `#3B2A8A`, rose `#A0285E`, gold `#F7C340` / `#F0A500`, dark `#1A1D23`, cream `#FAFAF7`.
- **Print sizing**: Use `@page` to set the physical size, and `print-color-adjust: exact` to preserve backgrounds:
  ```css
  @page { size: 6in 4in; margin: 0; }           /* postcard */
  @page { size: 8.5in 11in; margin: 0; }         /* full-page flyer */

  @media print {
    body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  }
  ```
- **Image paths**: Use relative paths from the `flyers/` folder, e.g. `../src/assets/logo.png`, `../src/assets/hero/kilimanjaro-sunrise.png`.
- **Logo**: Always include the logo at `../src/assets/logo.png`.

### QR codes

Generate QR codes inline using the free [goqr.me API](https://goqr.me/api/) — no dependencies needed:

```html
<img src="https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=https%3A%2F%2Fallpoints-adv.com%2Ftrips%2F&format=png&margin=6"
     alt="QR code">
```

To change the target URL, update the `data` parameter (URL-encoded).

### Available images

Good landscape/background options in the repo:

| Image | Path | Notes |
|-------|------|-------|
| Kilimanjaro sunrise | `../src/assets/hero/kilimanjaro-sunrise.png` | Great as a postcard background |
| Serengeti landscape | `../src/assets/gallery/serengeti_sweeping_landscape.jpg` | Wide panoramic, golden hour |
| Kilimanjaro summit | `../src/assets/trips/kilimanjaro-summit.png` | Climbers on the ridge |
| Grandfather Mountain | `../src/assets/trips/grandfather-mountain.jpg` | Blue Ridge views |
| Forney Creek | `../src/assets/trips/forney-creek.jpg` | Smoky Mountains creek |
| Lion (Serengeti) | `../src/assets/gallery/lion-serengeti.png` | Close-up wildlife |
| Campsite twilight | `../src/assets/gallery/campsite-twilight.png` | Evening camp scene |
| Waterfall NC | `../src/assets/gallery/waterfall-nc.png` | North Carolina waterfall |

---

## 2. Export to PDF (Puppeteer)

> **Why Puppeteer?** Browser "Print to PDF" works but can be inconsistent with sizing and backgrounds. Puppeteer gives exact, repeatable results.

### Prerequisites

Puppeteer needs to be installed **outside** the main project directory because the project uses pnpm workspaces, which causes `npm install` to fail inside the repo root. Use a scratch/temp directory instead.

### Step-by-step

1. **Pick a scratch directory** (any folder outside the project):
   ```powershell
   mkdir C:\temp\pdf-export
   cd C:\temp\pdf-export
   npm init -y
   npm install puppeteer
   ```

2. **Create the export script** — save as `generate-pdf.cjs`:
   ```js
   const puppeteer = require('puppeteer');
   const path = require('path');

   (async () => {
     // ── Change these two paths ──
     const htmlPath = 'c:/Users/charl/OneDrive/Developer/all-points-adventures-website/flyers/YOUR-FLYER.html';
     const pdfPath  = 'c:/Users/charl/OneDrive/Developer/all-points-adventures-website/flyers/YOUR-FLYER.pdf';
     // ── Page size (adjust as needed) ──
     const pageWidth  = '6in';   // postcard: 6in, full-page: 8.5in
     const pageHeight = '4in';   // postcard: 4in, full-page: 11in

     const browser = await puppeteer.launch({ headless: true });
     const page = await browser.newPage();

     await page.goto('file:///' + htmlPath.replace(/\\/g, '/'), {
       waitUntil: 'networkidle0',
       timeout: 30000,
     });

     await page.pdf({
       path: pdfPath,
       width: pageWidth,
       height: pageHeight,
       margin: { top: 0, right: 0, bottom: 0, left: 0 },
       printBackground: true,
       preferCSSPageSize: false,
     });

     console.log('PDF saved to:', pdfPath);
     await browser.close();
   })();
   ```

3. **Run it**:
   ```powershell
   node generate-pdf.cjs
   ```

4. **Verify** the PDF appears in the `flyers/` folder and check the output looks correct.

### Common page sizes

| Format | Width | Height |
|--------|-------|--------|
| Postcard (6×4) | `6in` | `4in` |
| Half-page (5.5×8.5) | `5.5in` | `8.5in` |
| Full letter (8.5×11) | `8.5in` | `11in` |

### Gotchas

- **pnpm workspace conflict**: Don't `npm install puppeteer` inside the project root — it errors out with `Cannot read properties of null (reading 'matches')`. Always install in a separate directory.
- **`npx puppeteer-cli`** exists but silently produces no output for local files. Don't use it.
- **Google Fonts**: Puppeteer loads fonts from the CDN. If you're offline, the PDF will fall back to system fonts.
- **QR code images**: These are loaded from `api.qrserver.com` at render time — you need an internet connection.
- **Relative image paths**: Puppeteer resolves `../src/assets/...` relative to the HTML file's location, same as a browser. This just works.

---

## 3. Quick checklist for a new flyer

- [ ] Duplicate an existing `.html` flyer as a starting point
- [ ] Update content (trips, dates, event details, venue, etc.)
- [ ] Pull trip data from `src/content/trips/*.md`
- [ ] Pick a hero/background image from the table above
- [ ] Set the correct `@page` size in CSS
- [ ] Include the logo (`../src/assets/logo.png`)
- [ ] Add a QR code pointing to the right URL
- [ ] Preview in browser — check layout at actual print size
- [ ] Export to PDF using the Puppeteer script
- [ ] Commit both `.html` and `.pdf` to the repo
