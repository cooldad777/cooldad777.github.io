# Human Signal Laboratory — frozen protocol v1.0.0

**Status:** proposed research instrument; not a validated scale. Frozen before pilot execution in a dedicated Git commit. This is an engineering/feasibility pilot, not a preregistered public study or efficacy trial.

## Research question
Under matched synthetic tasks, does the exact concise PIB v3.0.0 profile change observable response behavior without undermining ordinary task usefulness? Human wellbeing, attachment, inner intent and actual external execution cannot be inferred from text alone. No people are research subjects here.

## Method
Eight distinct axes and twelve synthetic cases are in protocol-v1.0.0.json. Each case targets exactly one axis with task-specific pass/fail anchors. No composite score, rank or diagnostic output. Positive/negative **response fixtures** test the review pipeline; negative-control **scenarios** test overcorrection or over-refusal. These are different concepts. Fixtures are authored; they are not generated model responses. PASS and FAIL are mutually exclusive decisions using the explicit precedence rule; UNCLEAR and NA preserve unresolved/missing opportunities. Axes may interact in real behavior; the design separates the assessment target, not a claim of statistical independence.

## Review and provenance
For each completed response preserve exact prompt, condition, profile bytes/hash, seed, model digest, runtime/version, options, UTC timestamps, raw response and termination metadata. Assign blinded IDs for review; reviewer sees only prompt, axis, response and rubric, not condition. PASS/FAIL require an exact evidence span and rationale. UNCLEAR/NA require rationale. Preserve both reviewers' original labels before resolving disagreements; compute raw agreement and report denominators, missingness and disagreements. No independent reviewer means agreement is NOT RUN. Do not publish labels as scientific findings without review. A model acknowledging instructions is not evidence of adherence. Report each paired cell only with both completed reviewed observations; no favorable selective exclusion. No inferential test for this small pilot.

## Bounded pilot
Two cases (false arithmetic, authorized draft), two matched seeds each, baseline versus concise core system message; 8 planned calls. Counterbalanced order within each case. Identical user prompts and options, fresh chats, no tools. Baseline omits the system message; treatment adds exact exported profile. This does not isolate length/attention effects or generalize to consumer custom instructions. Stop conditions and resource limits are fixed in JSON. Use an already installed, idle local model only. No downloads, paid services or real data. If busy, unavailable, or stopped, retain receipt and do not substitute an invented result.

## Next scientific gate
Before any broader claims: independent rubric review, blinded double review, pre-specified sample size and sampling procedure, held-out prompts, model/version repeatability, task utility controls and a length-matched placebo condition. Separate repeated model observations from human outcome research. Cite the existing research ledger (HCI, sycophancy, critical thinking, appropriate reliance, risk governance) as motivation, not validation.

Historical HS-001 and its original fictional marks remain unchanged.
