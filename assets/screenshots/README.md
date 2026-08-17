# assets/screenshots/

Real product screenshots. Drop the PNGs in here using these exact filenames — the
`src` references in `index.html` depend on them.

| File | Used by | Alt text describes |
|---|---|---|
| `mapping-dashboard.png` | `.hero__visual` **and** the first feature block ("Nothing ships without a sign-off") | Mapping dashboard: client columns mapped to WMS-ready fields, with confidence scores and approval status |
| `overview.png` | *Not currently referenced.* | Kept on disk for later use. It was pulled from the hero because its "Overall Accuracy 100%" tile and 2-client sample read as an accuracy claim we haven't validated — see the "no accuracy numbers" non-goal in `CLAUDE.md`. Re-check that tile before using it anywhere on the page. |

Both `<img>` tags carry an `onerror` handler: if the file is missing, the image is
removed and a "Product preview coming soon." box is shown instead, so the page never
renders a broken-image icon. An `onload` handler drops the placeholder's 16:9 ratio
once the real image is present, so screenshots are never cropped — any aspect ratio
is safe.
