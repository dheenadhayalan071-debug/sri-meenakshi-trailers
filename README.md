# Sri Meenakshi Trailers

Static website preview. Run `python3 -m http.server 8000 --bind 0.0.0.0` from the project root. No build step or backend is required. The Field Fit form passes an editable enquiry to WhatsApp; it does not submit or store a lead here.

## Editing and pre-launch review

- `index.html`: catalog, opening hours, contact details and Maps search link.
- `site.js`: filters, product preselection and WhatsApp message. Update the number in both files if it changes.
- `style.css`: brand palette and responsive layouts.
- Replace `assets/listing/` crops with original, approved company photos. Confirm the wheel terminology and what “9 ploughs” / “5 mould ploughs” mean before creating individual model pages. Add capacities, compatibility, warranty, and pricing only once confirmed.
- `assets/concepts/` is AI-generated illustrative photography, not proof of products or workshop. `assets/mark.svg` is a draft original brand mark.
- Maps link is an address search, not a verified pin. Confirm the listing/pin and test calls and WhatsApp on a phone before publishing. No domain or deployment configured.

## Vercel

Use the **Other** preset from the repository root. `vercel.json` runs `sh scripts/build.sh`, which puts `index.html` and its assets directly at the root of `dist`. Deploy the branch containing this site, or merge the site PR before deploying the `main` branch. A Vercel project without a successful deployment does not serve the repository files.

The 31 original workshop photos are grouped in `assets/gallery/` as optimized WebP copies with embedded metadata stripped. The original Drive folder is unchanged.

The root page is Tamil-first (`index.html`); `english.html` is the English version. Tamil typography uses Noto Sans Tamil, self-hosted from Fontsource under the SIL Open Font License.
