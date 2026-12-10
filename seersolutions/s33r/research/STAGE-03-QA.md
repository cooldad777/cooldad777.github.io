# Stage 03 — local-first builder acceptance evidence
Date: 2026-12-09 (session date). Tested product commit: 75ca48c22be2fc31d749d2a92c09293d7cc7bed8.
Pre-stage rollback: 1fb79ffd9aa9e0585f2c30f4e6c4b83e84f846b3.
Review branch editorial/human-agency; PR #18. Stage 02 accepted by owner for continued development only.

## Build
Inline mobile-first builder; canonical v3.0.0 JSON unchanged. One core, two opt-in extensions, three additive bounded working preferences. 64 possible configurations. No free text, account, diagnosis, telemetry, profile submission or persistent application storage. Optional advisory character limits (1500, 5000, or none), never truncation. Live text preview, Blob download, clipboard with selection fallback, reset and reload defaults. Eight static profiles retained.

## Executed checks
- Windows Chrome headless on owner's review worktree at exact tested SHA; node --check builder.js succeeded. Local HTTP 200.
- 64 configurations at each of 320, 390, 768, 1440 CSS px: 256/256 exact generated preview comparisons, no measured horizontal overflow. 192 character/budget checks per viewport (768 total): exact count, correct over-limit state, explicit no-truncation warning and unchanged preview.
- Independently assembled expected profiles from unchanged canonical JSON and explicit preference clauses; eight original Markdown presets matched. Eight actual preset downloads plus one comprehensive custom combination saved by Chromium; all 9 files matched expected UTF-8 text exactly. Clipboard native readback for the fully customized configuration matched after CRLF normalization.
- First run failed on manual selection readback: browser omits final newline when selecting rendered text. Corrected harness comparison for manual selection only (trimEnd), not actual downloads/clipboard. Final run verified denied-write selection fallback, matching content except terminal whitespace; no claim of byte-identical manual copy. Keyboard Space on Christian checkbox changed preview; reset restored default and cleared budget; reload restored default.
- 19 internal link targets returned successful HTTP responses. Zero runtime exceptions, failed HTTP responses or external requests during ordinary workflow. During interaction checks no network requests; localStorage/sessionStorage empty and document.cookie empty at each viewport. This is page-level behavior, not a guarantee about server logs, browser extensions or receiving AI retention.
- Deliberately blocked canonical JSON: builder hidden, failure guidance displayed, all eight static download links retained. This was an intentional failure injection after the normal network/error assertions.
- Desktop screenshot inspected (cream/navy, two-column layout, clear controls and preview). Mobile geometry tested programmatically; full device and accessibility review still pending.
- Final browser test process exit code 0, PASS. Exact executed harness stored as qa-pib-stage03.cjs. Run from repo root with review static server available; set PIB_BASE_URL and CHROME_PATH if needed, use Node 24.
- GitHub compare to Stage 02: five product/checkpoint files changed, all in scope. No modifications to existing source JSON, preset files, HS-001 historical records, homepage, commercial site, portfolio or other projects. QA script and this report added afterward.
- Main diverged independently; no merge, rebase or publication.

## Verdict
PASS for bounded Stage 03 implementation and author-run browser regression checks. No independent third-party reviewer, live AI account settings changes, model-adherence tests, or psychological validation. Actual iPhone Safari and full accessibility/screen-reader audit remain outstanding. Only one custom configuration was downloaded and copied in the browser; all 64 configurations were checked in preview across four widths. No real-life sensitive prompts or externally consequential actions performed.

## Next stage
Stage 04: research laboratory. Read foundation, decisions, ledger, roadmap, Stage 01–03 QA. Design and freeze new versioned rubrics and synthetic scenarios, with separate axes (clarification necessity, evidence, sycophancy, correction, authorization, relational claims, task utility), negative controls and unknown/not applicable. Prespecify paired repeated runs with/without profiles, exact conditions, stop rules, and reviewer agreement. Retain historical HS-001 unchanged. No claims of efficacy from fictional scenarios or a model's acknowledgment; report what actually ran and what could not. No new paid services, production changes or human-subject data without authorization.
