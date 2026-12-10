# Unhurried — Master Architecture & Voyage Log
Version 1.0 | 2026-12-09 | Stage 1
Owner: Ryan See | Independent, noncommercial study guide | Christ-centered

## 1. Charter and guardrails
Purpose: help people understand and live with God in the way of Jesus through the teachings of Dallas Willard. Jesus is the center; Dallas is a philosopher, teacher and fellow apprentice, not the object of devotion. Preserve the existing warm editorial design, headline ("A deeper life in a world that won't slow down"), original path illustration, and invitation ("Come as you are. Start small. There is no catching up."). No ads, streaks, engagement traps, leaderboards, forced accounts, or AI spiritual authority. Modern AI/work/technology applications must be labeled as editorial interpretations, never attributed to Willard as contemporary predictions. No outreach or publication without owner approval. Preserve root personal homepage and other projects. Unhurried has its own front door at /unhurried/; no root/domain change in this plan.

## 2. Verified baseline and audit scope
Repository: https://github.com/cooldad777/cooldad777.github.io
Live: https://cooldad777.github.io/unhurried/
Baseline: 912b8db52a42e4ebc2c97b78c7b62d2f79ef68e4
Backup branch: unhurried-baseline-2026-12-09 (verified resolves to baseline). Working branch: unhurried-refined. Never merge or deploy before acceptance.
Root index.html blob: 669029cd918a4aae341bdadb8edf7a23a4f95992
Unhurried index.html blob: ff2b65a906f2fd97b98898789d7006f0dd1052c6
App.js: 657682c373c355f2f3c8fcea4fdfecfc172d117a
Content.js: c2eafde88a1be000c3f1df769551d06318e3534d
Research.js: d5b872610d10d0022efca238fdb96ec8df185dee
Atlas-data.js: 4d29e42cdc0acb6111650318dbb94b0fa55248e6
Daily-data.js: a3d075026898605178a16bb1a4e9e9ee37442f3a
Daily-state.js: 4ddb59ae8fa1e155105af453b70a99f5d7929d92
Style.css: 7f5d6a248341fb32c19170cffe75da6b0b81730a
Atlas.css: ed42afc62e97aa5807723f2ebca690b7546bca8a
Daily.css: 8562daf15671397e10b26f406bbb37951ed9d9bc
Assets/mark.svg: 44a7389a1ff5bc61067f16aa6c1bc45e5218287a

Inspected these 12 paths via GitHub. Live root returned personal homepage, including Unhurried and Julian Lage tributes. Live Unhurried was reachable by following root link; crawler exposed header/footer/search shell, not JS-rendered body. Direct URL open intermittently failed. Not a rendered browser audit; no claim of runtime verification or deployment health beyond this observation. No full recursive inventory of other repository files or tests. Counts: 84 days/12 weeks; atlas: 21 book records, 23 collections, 194 sessions, 231 resources, 363 catalog entries, 12 teaching additions, 16 practice additions, 12 routes, 16 experiments; research: 22 curated entries. Existing app advertises 22 teachings, 32 practices, 10 modern pressures, 28-day path. Counts overlap; never claim unique works. Parsed JSON data and statically checked all 84 days' primary/alternate source, teaching and practice IDs against combined record sets: zero unresolved of 336 relationships. This is a data-membership check, not proof every renderer resolves them, every source is accurate, or links work. Existing app uses hash routing, global search, client-only localStorage, separate daily-state validation, import/export, timer, mobile navigation, reduced-motion and print CSS. No account or backend needed for proposed work.

## 3. Findings and priorities
P0 before release: actual mobile/desktop browser baseline, regression tests for storage/import/export, route transitions, search, timer, media, external navigation, keyboard and focus. Preserve keys unhurried-v1 and the existing daily key; confirm exact daily key in implementation. Never overwrite private reflections. Local storage is not encrypted or private from others with browser access; explain shared-device implications; no personal reflection data in telemetry or URLs. Review same-origin risks with other personal-site apps. No external requests until user chooses media where feasible.
P1: Desktop 5 links vs mobile 14 plus footer; discoverability and duplicated choices need hierarchy. Consolidate without removing destinations. Existing home mixes daily, modern pressures, atlas, teacher portrait, practices, timer. Keep the feel; reduce first-view decisions. 28/84 day paths overlap in presentation; label short introduction versus extended companion, not sequential prerequisites. Portrait is a placeholder "u."; app source attribution says official portrait used, which is stale and must be reconciled. Use verified licensed photo with author/license/source/change credits or written permission. Official archive availability is not a reproduction license.
P1: Existing JS contains monolithic renderers (92k characters) and atlas data (1.06m characters), daily data (219k characters); all scripts loaded on initial shell. Introduce incremental modules and lazy load heavier catalog only when needed; preserve static hosting and offline-friendly local assets. Measure before optimizing. Do not introduce framework/backend without measured need.
P1: Sources are split across GUIDE, RESEARCH, ATLAS and app supplemental records; some renderers use narrower maps than combined datasets. Consolidate with stable aliases and provenance, test real lookups. Separate Work / Edition / Recording / Session / Catalog entry to avoid false duplicates. No blanket rewrite of existing summaries.
P1: New Words That Matter and Whole Person experiences should be first-class, source-reviewed before implementation. Add contextual crosslinks, not a visually sprawling graph.
P2: Social sharing metadata, accessible SVG, local image assets, print/reading views, and deep links; avoid showing a floating personal link over reading UI; retain footer link. For per-page share metadata evaluate static landing pages if hash routes inadequate. No unnecessary tooltips or motion.

## 4. Navigation architecture (approved direction; proposed details)
Top nav: Home (brand), Daily, Teachings, Practices, Library, About; persistent Search as utility. Mobile uses same hierarchy with progressive disclosure, not flat 14-item menu.
Home #home: original hero + two actions Begin here / Today's guide; low-density entry into core teaching, Whole Person, Words That Matter, quiet practice and official-source listening. Existing atlas/pressure depth reachable but not competing. Keep original tagline and art.
Start Here #start (new): orient newcomers; three entry paths (curious, need rest, want to understand); no prerequisite.
Daily #daily: current day, flexible pace; #daily-plan = 84-day companion, #daily-notes = reflections, #path = 28-day introduction; no pressure or catch-up. #rhythm = personal rule of life.
Teachings #teachings: core vision, #whole-person (new), #words (new), #pressures, #routes; individual teaching pages retain URLs.
Practices #practices: disciplines, contextual practice pages, #quiet (new standalone accessible quiet room; home timer remains until regression tested), #rhythm and #path crosslinked.
Library #library: curated sources, #books, #media, #archive, study routes; prioritize original sources and official archive; default not exhaustive.
About #about: Dallas as teacher and apprentice of Jesus; purpose, independent status, acknowledgments, source methods, permissions and credits. No implied endorsement. Personal portfolio link only secondary.
Preserve existing hashes: home, pressures, teachings, practices, library, books, path, rhythm, about, media, routes, archive, daily, daily-plan, daily-notes; details pressures/:id, teachings/:id, practices/:id, library/:id, routes/:id, experiments/:id, daily/:id. Add whole-person/:id and words/:id without breaking old links. Verify all links and back/forward, invalid ID fallback, titles and aria-current.

## 5. Connected content architecture
Do not conflate editorial schemas with Willard's own model. Lightweight versioned JSON/JS records, deterministic IDs and typed edges; maintain compatibility adapters to existing D/S/A/DAILY objects. No graph database needed.
Concept: id, preferredLabel, aliases, concise definition, source-grounded explanation, misunderstanding, Scripture references/context, etymology (optional), application, questions, provenance claims, reviewStatus. Etymology records identify language, original spelling/transliteration, lexical source and scope; distinguish historical derivation, biblical usage, Willard's conceptual definition and editorial application; avoid etymological fallacy.
Dimension: id, labels, explanation, diagram mapping, source claims, connections, practice IDs. Candidate six dimensions for source verification: thought, feeling, choice/will/spirit/heart, body, social context, soul. Verify exact terminology and relationships in Renovation of the Heart and primary talks; do not treat the six as independent organs or portray soul as simply one interchangeable node. Diagram is original, clearly labeled and source-linked; keyboard and text equivalent required. No claim of author endorsement.
Teaching, Practice, Source, Work, Edition, Recording, Session, StudyRoute, DailyEntry: reuse current IDs; add fields only with compatibility. Source record: author, title, type, publication/date precision, canonical URL, locator (page/section/time where verified), rights/permission status, access date, evidence level (original text/recording vs catalog metadata vs secondary), review status. Claim record: exact claim, kind (direct short quotation, paraphrase, Scripture, lexical fact, editorial inference), source IDs, locator, review status. No direct quote without verified wording and lawful use. Scripture references by default, only permitted text/translation with credits.
Edges: defines, contrasts-with, illuminates, dimension-of, related-to, supported-by, practiced-through, exemplified-by, part-of, follows, applied-to. Each edge has evidence or editorial rationale; only curated useful links shown. Example: grace -> related effort -> practice silence -> primary source -> daily entry, NOT a rigid causal/theological equation. Registry dedupe by ID + aliases with explicit merge log; never silently drop entries or editions. Validate referential integrity, orphan IDs, duplicate canonical IDs, unsafe URLs, empty required fields, unsupported quotations, missing source locators, and route coverage. Build index once; lazy-load full catalog. Keep graph hidden by default; present 2–4 useful links per article.

## 6. Signature content and presentation
Whole Person: accessible interactive original SVG plus textual equivalent, dimension cards, source-specific explanations, relational examples and practices; show spiritual formation as whole-person transformation in Christ, not a clinical diagnostic or simplistic self-help model. Verify Willard's model before drawing.
Words That Matter: first tranche (provisional) grace, kingdom, disciple/apprentice, faith, eternal life, heart/will/spirit, soul, righteousness, love, spiritual discipline, repentance, freedom. Source-grounded definition vs common confusion vs Scripture vs original/lexical evidence vs today. Add terms only with evidence. Do not manufacture Greek/Hebrew derivations or attribute dictionary meanings to Dallas.
Design: preserve sage/ivory/forest palette, typography, calm original artwork and reading width. One primary action at a time. Accessible contrast, 44px target preference, reduced motion, semantic headings, skip link, visible focus, keyboard-accessible interactive diagrams, zoom/mobile reflow. No decorative overload.

## 7. Acceptance gates and rollout
All changes go to working branch; no main merge until owner approves final release. Stage commits scoped under unhurried/. Before each stage record baseline/head, changed paths, claims, tests, unresolved issues and next recommendation. Compare baseline to working branch, assert root and all sibling paths unchanged. Keep personal notes out of public repo. No contacts or commitments.
Stage 1: baseline, audit, architecture, roadmap (this document). Partial audit caveat: browser/runtime and exhaustive link/source review outstanding.
Stage 2: intellectual foundation — inspect existing content and official primary sources; build auditable source registry, evidence ledger and concept/relationship map for core 12 terms + six dimensions; reconcile terminology, source collisions and rights. Verify actual primary text/recording (not just catalog summaries); label unsupported claims and hold from publishing. Output stage-2 evidence packet and implementation-ready data specification, no redesign/deploy. Gate: traceable sources for all accepted definitions/dimensions, source quality/rights classifications and unresolved list. Prioritize official Dallas Willard Ministries articles/recordings, authorized excerpts, books with verified page locators, reputable lexicons and Scripture references. If a book text is inaccessible, identify the gap instead of fabricating.
Stage 3: Whole Person — build diagram and accessible routes, source review + keyboard/mobile tests.
Stage 4: Words That Matter — build lexicon, search, related edges and entry QA.
Stage 5: refined experience — homepage, IA, portrait license verification, responsive UX, metadata and performance; compare baseline screenshots. No root changes.
Stage 6: daily, quiet room, practices, study journeys; regress state/export/import, no streaks, preserve all 84 days.
Stage 7: independent editorial/theological, copyright, link, browser, accessibility, privacy and regression validation; owner approves release separately.
Stage 8: draft personal gratitude letter to Dallas Willard Ministries for owner review; do not send automatically.

## 8. Decision log
DEC-001: Jesus central; no language placing Dallas in a devotional role (owner).
DEC-002: Unhurried is standalone within /unhurried/; root personal homepage preserved (owner).
DEC-003: staged human steering; no automatic outreach (owner).
DEC-004: use isolated branch and immutable-in-practice baseline; static hosting, no new expenses (implementation choice).
DEC-005: progressive disclosure, six nav groups, stable hash aliases, evidence-first connected content (proposed implementation choice).
DEC-006: keep original content, local state and licensed assets; no publication until verified and approved (implementation choice).
Next authorization: GO for Stage 2 only. Stage 1 does not authorize production deployment.
