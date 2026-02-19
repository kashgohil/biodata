<p align="center">
  <img src="public/favicon.svg" width="80" height="80" alt="Biodata Generator" />
</p>

<h1 align="center">Biodata Generator</h1>

<p align="center">
  Create beautiful Hindu matrimonial biodata as downloadable PDFs — entirely in the browser.
</p>

---

## Features

- **7 Templates** — Classic Traditional, Royal Elegant, Modern Fusion, Peacock Paradise, Divine Lotus, Rangoli Festive, and Sandalwood Grace
- **Live Preview** — Side-by-side editing with real-time A4 preview that updates as you type
- **Photo Upload** — Crop, zoom, and rotate with an in-browser editor
- **PDF Download** — High-quality A4 PDF generated client-side (no server needed)
- **Auto-Save** — All form data, photo, and template choice persist in localStorage
- **Responsive** — Desktop side-by-side layout; mobile stacked layout with floating preview button

## Tech Stack

| Layer | Tech |
|-------|------|
| Framework | React 19 + TypeScript |
| Styling | Tailwind CSS 4 |
| Components | shadcn/ui (Radix primitives) |
| PDF | html2canvas-pro + jsPDF |
| Photo Editor | react-easy-crop |
| Build | Vite |

## Getting Started

```bash
# Install dependencies
bun install

# Start dev server
bun dev

# Build for production
bun run build
```

## Project Structure

```
src/
  components/       # UI — DetailsForm, PhotoUpload, PreviewDownload, TemplateGallery
  templates/         # 7 A4 template components + TemplateRenderer
  context/           # BiodataContext (global state + localStorage persistence)
  utils/             # PDF generation, image cropping, sample data, storage helpers
  types/             # TypeScript types
```

## License

MIT
