# Stage 01 validation plan

Baseline: 912b8db52a42e4ebc2c97b78c7b62d2f79ef68e4. Candidate branch: atlas/stage-01-foundation.

- Compare full HTML to baseline after reversing precisely three metadata URL substitutions; no data, style, script, routes or notebook changes allowed.
- Confirm canonical and OG URLs target the GitHub Pages directory; confirm OG image file is valid PNG 1200x630.
- Parse embedded atlas-data JSON and compare existing counts and photo credit fields; parse both executable scripts with Node --check.
- Open baseline live site and candidate locally at desktop/mobile viewport sizes where browser available; verify no route fallback and inspect console errors, home, study, musical mind, records, notebook and hash routes. Record exact test scope; no claim of persistence or full accessibility without testing.
- Confirm main remains at its original commit and candidate contains only expected paths. Deployment/social crawler check is pending owner approval and merge.
- Full external media availability and independent license verification are deliberately pending; do not mark rights reviewed merely because metadata exists.


## Executed verification receipt — 2026-12-09 Eastern

Candidate tested: c675408edbb7fd186e69c5a34096f48e29f9f358. Independent readback through Ryan's authorized workstation: downloaded baseline and candidate from immutable raw GitHub commit URLs, not the generation buffer. No production site changes. 
- PASS exact full HTML equality after replacing precisely three old metadata URLs. Styles, embedded data, scripts and UI all unchanged.
- PASS both executable scripts parsed with Node v24.22.0 --check.
- PASS embedded JSON and ledger count (32); three existing photos retained. Initial PowerShell test had a variable collision with the built-in Matches variable; fixed test harness and reran successfully. This was a harness defect, not a website defect.
- PASS new original PNG readback decoded at 1200 x 630; SHA-256 matched the locally rendered card.
- PASS live baseline URL returned HTTP 200 from workstation. Web lookup tool could not independently open it.
- PASS Edge/Puppeteer isolated loopback browser: 16 route views each at 1440px and 390px, candidate versus baseline; 32 comparisons of rendered main text and diagnostic counts; zero browser page errors and zero measured horizontal overflows. Routes: home, moments, mind, watch, songs, journey, explore, listen, records, compare, people, gear, study, routes, sources, notebook.
- Notebook smoke: clicked a save control and reloaded; notebook localStorage key present (91 characters). Full saved item round-trip, import/export, individual detail routes, keyboard and screen reader tests not established.
- GitHub compare before receipt: 1 commit ahead, 0 behind, only five intended paths changed, 3 lines modified in index.html. Main remains baseline.
- Card visually inspected: no third-party images or quotations.
- Outstanding: independently verify all existing external links and third-party photo license records; actual social crawler preview after deployment; full accessibility and functional regression. No claims of exhaustive rights clearance or sonic audition. No new instructional claims published.
- Verdict: PASS for isolated foundation candidate's narrow change scope. HOLD deployment until owner approval; full release gate remains open.
