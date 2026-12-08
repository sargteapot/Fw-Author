# FW Author — Falcon Blue / Literary

Status: first design prototype committed to GitHub main; Pages deployment not yet verified. Existing author website remains unchanged.

## Preview
Open `index.html` in a browser. No dependencies or build step. Responsive, keyboard-friendly, offline-capable. The cover illustrations are deliberately temporary CSS mockups, not the published artwork. All blurbs are provisional; publication status and retailer links have deliberately been omitted until verified. Replace all mock covers with approved front-cover assets before public deployment, including the hero. Confirm approved biography and copy, existing URLs and any legacy redirects. No purchase or contact functionality has been fabricated.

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
