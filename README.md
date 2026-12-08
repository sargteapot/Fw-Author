# FW Author — Falcon Blue / Literary

Status: first design prototype committed to GitHub main; Pages deployment not yet verified. Existing author website remains unchanged.

## Preview
Open `index.html` in a browser. No dependencies or build step. Responsive, keyboard-friendly, offline-capable. The four current cover images are extracted from the existing book artwork. All blurbs are provisional; publication status and retailer links have deliberately been omitted until verified. Cover artwork has been added to the hero and catalogue; Steve remains text-only until artwork is available. Confirm approved biography and copy, existing URLs and any legacy redirects. No purchase or contact functionality has been fabricated.

## Brand
Matches FW Hub's actual palette: midnight #101923, panel #172431, line #324253, Falcon blue #1557a6, ice #80baff, near-white #f3f5f8. Author-only accent #d3b67d. Georgia serif headings and system UI body. FW Hub parent brand is unchanged.

## Migration
1. Public repository `sargteapot/Fw-Author` created; prototype source committed to main. Do not add a custom domain yet.
2. Enable GitHub Pages from main / (root), and test the default project site. This draft is not the final production content.
3. Locate and archive the existing Firebase author-site source, verify its site ID and capture DNS and hosting settings. Preserve old routes and confirmed sales links. Do not delete the Firebase site or project.
4. After owner approves final content and design, verify domain ownership in GitHub Pages and set the custom domain jesse.fordwalls.co.nz. Use the exact current provider instructions, replacing only conflicting jesse DNS records with the appropriate GitHub Pages CNAME (normally sargteapot.github.io). Remove only the author custom-domain mapping from Firebase if necessary for cutover. Keep all other DNS records unchanged.
5. Verify DNS, HTTPS, navigation, mobile layout, cover imagery, retailer links and previous URL redirects. Enable Enforce HTTPS when available. Rollback: restore captured jesse DNS and original Firebase mapping; remove GitHub custom-domain mapping as appropriate.
6. Update the Fordwalls.co.nz LIVE README & Handover in Drive with actual deployment state, commit and rollback records.

No CNAME is supplied in this prototype to avoid prematurely claiming the active domain.

## Cover artwork and release schedule — 9 December 2026 NZDT

Front-only cover crops from the Drive KDP print wraps for the Empty Chair trilogy and latest joke-book ebook cover are now web-optimised WebP assets in `assets/`. Steve has no cover yet. Released dates reflect the earliest KDP live notifications found, in NZ local time: Bad Jokes 15 September 2026; The World Before 8 November 2026. Planned: At War early 2027, After mid 2027, Steve late 2027. No DNS or Firebase changes made. Private recovery asset bundle stored in the Fordwalls website recovery folder.
