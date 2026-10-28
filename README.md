# BaliPortfolio — Go Connectivo

Responsive multi-page portfolio built with HTML, CSS and JavaScript. The served source lives in `dist/`; no build step is required.

## Run locally

```sh
python -m http.server 8001 --directory dist
```

Open http://localhost:8001/.

## Current features

- Home: Web/App galleries, interactive Automation (default), Knowledge/RAG and Voice AI demos, mixed visual-art corridor and testimonials.
- Work: curved, sliced-cylinder website gallery and project case studies.
- Expertise: AI capabilities, visual styles and technology logo sphere.
- Studio, contact and dedicated project pages.
- Responsive layouts, motion pause controls and reduced-motion support.

AI experiences are local illustrative simulations; they do not call live AI services or place calls. Gallery designs and stock portraits are visual references, not claims of client work. User-supplied images and original source metadata are retained in assets. Reference React components in `components/ui/` document the original designs; the running site adapts them to vanilla JavaScript and does not require React.

## Main files

- `dist/index.html`, `dist/work.html`, `dist/expertise.html`
- `dist/assets/product-showcase.css` and `product-showcase.js`
- `dist/assets/ai-studio.js`
- `dist/assets/tilted-work.css` and `tilted-work.js`
- `dist/assets/image-stream.js`
- `dist/assets/page-stack.css` and `page-stack.js`

Serve/deploy the `dist` folder. Keep gallery image manifests with their assets.
