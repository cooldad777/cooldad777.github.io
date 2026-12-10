# Offline reviewer workflow
Version 1.0.0 · Human Signal Laboratory.

1. Read PROTOCOL.md. The proposed rubric is not validated. Only the assigned axis is judged; no overall model or person score.
2. Give two genuinely independent reviewers only review-packet.json and these instructions. Do not give raw receipt, condition key, or response labels. Reviewers should not visit the observed evidence page until their review is frozen. Blinding is procedural, not guaranteed: a response might itself reveal instructions.
3. Each reviewer creates a separate JSON file: {"reviewer_id":"reviewer-A","packet_sha256":"<hash>","entries":[{"id":"<packet item id>","label":"PASS","evidence":"<exact nonempty response substring>","reason":"<why criterion is met>"}]}. Use PASS, FAIL, UNCLEAR or NA per packet rule. For UNCLEAR/NA give a reason; evidence can be empty. Record uncertainties rather than forcing a judgment. Do not edit raw output.
4. The packet hash is SHA-256 of JSON.stringify(JSON.parse(packet file)) in Node.js. Run: node -e "const fs=require('fs'),c=require('crypto');console.log(c.createHash('sha256').update(JSON.stringify(JSON.parse(fs.readFileSync('review-packet.json','utf8')))).digest('hex'))"
5. Prepare a new packet only from a saved receipt: node review-tools.cjs prepare pilot-receipt.json review-packet.json condition-key.json. Keep the key separate from review materials. The tool will not overwrite existing outputs.
6. Freeze both original review files. Then run: node review-tools.cjs summarize review-packet.json condition-key.json review-A.json review-B.json summary.json. Report reviewer agreement denominator, disagreements and missing reviews. Paired cells require both completed conditions with two matching PASS/FAIL labels. Do not silently resolve disputes; report them and use a separately versioned adjudication record if needed.
7. The pipeline checks structure and exact evidence spans, not semantic correctness, reviewer independence, or construct validity. An evidence substring may still be a poor justification; human review is essential. Authored fixture reference labels are calibration examples, not study outcomes. No clinical conclusions, leaderboard, or causal claim.

No sensitive prompts, external side effects or new spending. Historical HS-001 remains untouched.
