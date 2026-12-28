# EstateVision 3D — Premium Real Estate Website Template

A responsive, multi-page static real-estate demonstration with a procedural Three.js architectural scene, sample property listings, interactive plot inventory, floor-plan concept and WhatsApp enquiry handoff.

## Pages
- `index.html` — 3D cinematic hero, featured projects, amenities, gallery, clearly labeled fictional testimonials
- `projects.html` — six sample listings with category filters
- `project.html?id=aurora` — reusable project detail view and illustrative SVG floor plan
- `masterplan.html` — clickable, keyboard-accessible 24-plot demonstration
- `about.html` — experience / about
- `contact.html` — validated enquiry form and configurable WhatsApp handoff

## Run locally
Use a local HTTP server because Three.js is loaded as an ES module. From this directory:

```bash
python -m http.server 8000
```

Open http://localhost:8000. For GitHub Pages, upload the files to a repository root, then enable **Settings → Pages → Deploy from a branch → main / (root)**. Relative links work at project subpaths.

## Customize for a client
1. Update `window.ESTATE_CONFIG` in `assets/site.js`. Set `whatsapp` to an international-format number without spaces, such as `919876543210` (example only; not a working contact). Leave empty for safe demo mode.
2. Replace `PROJECTS` in `assets/site.js` with verified project data. Replace every sample image URL with properly licensed, client-approved photos.
3. Replace all demonstration copy, fictional testimonials, sample pricing and amenities with approved claims. Add real project approvals, RERA registration and legal disclosures as required.
4. Customize the color variables in `assets/style.css` and logo/nav in `mount()`.
5. Replace the sample floor-plan SVG in `setupDetail()` with approved plans.
6. Replace the procedural 3D tower geometry in `assets/scene.js` with client-approved architectural assets if needed.
7. Update page titles, descriptions, Open Graph metadata and add actual canonical URLs after deployment.

## Important limitations
- This is a **frontend demo**, not a live property inventory or booking system. Plot statuses are hardcoded; there is no database, authentication, admin dashboard or real-time sync.
- The WhatsApp form **does not submit data to a server**. It only opens WhatsApp with a prefilled message when a number is configured; the user must send it manually.
- All six projects, prices, locations, statuses and testimonials are fictional demonstration content. Photographs are illustrative stock images and do not represent the named projects.
- Three.js, Google Fonts and Unsplash photos require an internet connection. The page remains navigable if 3D cannot load.
- Test on mobile devices and audit performance, accessibility, privacy and applicable Indian real-estate regulations before production.

## Cinematic redesign (v2)
- Added an original luxury editorial homepage inspired by broad high-end real-estate design conventions, not a reproduction of Emaar's copyrighted site.
- Hero includes manual image controls, architectural 3D overlay and reduced-motion support.
- Discovery form routes visitors to sample listings with type/location query parameters.
- Added lifestyle editorial and architectural experience sections.
- All external imagery is illustrative and must be licensed/approved before commercial use.
- For GitHub Pages, upload the **contents** of this directory, not the parent folder.
