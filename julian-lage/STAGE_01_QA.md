# Stage 01 validation plan

Baseline: 912b8db52a42e4ebc2c97b78c7b62d2f79ef68e4. Candidate branch: atlas/stage-01-foundation.

- Compare full HTML to baseline after reversing precisely three metadata URL substitutions; no data, style, script, routes or notebook changes allowed.
- Confirm canonical and OG URLs target the GitHub Pages directory; confirm OG image file is valid PNG 1200x630.
- Parse embedded atlas-data JSON and compare existing counts and photo credit fields; parse both executable scripts with Node --check.
- Open baseline live site and candidate locally at desktop/mobile viewport sizes where browser available; verify no route fallback and inspect console errors, home, study, musical mind, records, notebook and hash routes. Record exact test scope; no claim of persistence or full accessibility without testing.
- Confirm main remains at its original commit and candidate contains only expected paths. Deployment/social crawler check is pending owner approval and merge.
- Full external media availability and independent license verification are deliberately pending; do not mark rights reviewed merely because metadata exists.
