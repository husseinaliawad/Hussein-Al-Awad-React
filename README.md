# Hussein Ali Al Awad — React portfolio
A redesigned personal website implemented in React and Vite. Its public-facing content is in English and covers software development, AI, research, academic experience, and projects. It includes 14 linked pages, an interactive demonstration of a knowledge-aware support workflow, project search and filtering, and a printable résumé.

## Development
Requires Node.js 20.19+ or 22.12+ (Node.js 24 was used to build this version).

```bash
npm ci
npm run dev
```

Open the URL Vite prints in the terminal.

## Production build
```bash
npm run build
npm run preview
```

The `dist/` directory is ready for static deployment. The build prerenders each page with React on the build machine, then hydrates it in the visitor's browser. There is no backend server, account system, database, or API key. The contact form opens an email draft locally.

## GitHub Pages
For a public personal site, make a repository named `husseinaliawad.github.io` in your `husseinaliawad` account. Push the extracted source tree (excluding `node_modules`, `.ssr` and `offline`) to main. Enable GitHub Actions as the Pages deployment source. The included workflow installs dependencies, builds the site and publishes the `dist` directory. Alternatively, upload the contents of the prebuilt `dist` directory to the root of a public repository and deploy from the main branch.

The expected publication address is https://husseinaliawad.github.io/. It is not a verified live link. If you publish to a different domain, update `baseUrl` in `src/data.js` and rebuild.

Canonical URLs, descriptive per-page titles, Person/ProfilePage structured data, robots.txt, sitemap.xml, and a social sharing image are included. After publishing, verify the site in Google Search Console and submit its sitemap. Search ranking and indexing are not guaranteed.

## One-file preview
`offline/Hussein-Al-Awad-React-Preview.html` embeds all React code, styles and assets. Open it directly in a modern browser. It works without a Node development server; navigation uses browser hashes in this offline edition. Recreate it with `npm run build:offline`.

## Content and demonstrations
- Career details are based on the provided résumé and known development work. Research is accurately labelled as unpublished experimental work.
- The Nabd AI demonstration uses 3 built-in sample tickets and predetermined sample classifications; it is not connected to a live AI model or backend.
- Product interface visuals are illustrative reconstructions, not verified production screenshots; the Hawlak logo and sample listing images are from the existing project assets.
- The generated workspace image is illustrative, not the user's real workplace. No personal portrait was provided. The site omits the private phone number.
- Review external project URLs and exact contribution descriptions before public release.

## Validation
The production React build and SSR prerender passed; all 14 static pages and their local links/assets were checked. DOM-level tests verified the offline React navigation, demo selection, project filtering and research interaction, as well as production hydration. No final real-browser visual/mobile QA was available in the environment.
