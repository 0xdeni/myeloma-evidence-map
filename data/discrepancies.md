# Claims, contradictions, and unverified leads

Running ledger. Anything that contradicts, corrects, or was not verifiable is recorded here. Nothing in a curated row was silently adjusted to make a source agree with another.

## Resolved

**D-001 — GMMG-HD7 NCT ID was wrong in the earlier plan draft.**
- Plan draft: GMMG-HD7 = NCT03666000.
- Registry check: NCT03666000 is "Dose-escalation and Dose-expansion Study of Safety of Azer-cel (PBCAR0191) in ... NHL and B-ALL" (Imugene Limited; phase 1/1b; recruiting).
- Correct ID for GMMG-HD7: **NCT03617731** ("Trial on the Effect of Isatuximab to Lenalidomide/Bortezomib/Dexamethasone (RVd) Induction and Lenalidomide Maintenance... (GMMG HD7)"), University of Heidelberg Medical Center, phase 3, n=662.
- Sources: ClinicalTrials.gov API v2 for both NCTs (December 2026); JCO 2025 paper (NCT03617731). Resolution: corrected in `trials.json`.

**D-002 — GMMG-CONCEPT registry enrollment (246) vs first-cohort paper count (153).**
- Registry: enrollment 246 (NCT03104842).
- Paper: "Of 153 patients with HRNDMM enrolled in the first cohort, 127 TE patients entered arm A and 26 TNE patients arm B." And: "The trial was amended in 2021 to recruit a second cohort of TE patients."
- Resolution: not a contradiction. 153 = first cohort; the 2021 amendment added a second TE cohort, raising the registry total. The JCO 2024 analysis concerns the first cohort only. Recorded in `trials.json` notes.

## Unresolved

**D-003 — GMMG-HD7 high-risk definition differs between the 2022 abstract and the 2025 final analysis.**
- EHA 2022 abstract (data cutoff Dec 2021), Methods: "High-risk and ultra high-risk cytogenetics were defined as at least one or two of the following aberrations, respectively: del17p, t(4;14), t(14;16), gain1q21 (≥ 3 copies)." Reported 264/584 (45.2%) high-risk and 82/580 (14.1%) ultra-high-risk.
- JCO 2025 (data cutoff 31 Jan 2024), Table 1 footnote b: "High-risk cytogenetics defined as the presence of at least one of the following mutations: del(17) (p13), t(4;14) (p16;q32), or t(14;16) (q32;q23)." Table reports 58/331 (18%) and 66/329 (20%) high-risk, plus unknown 6%/9%.
- Why it matters: 1q21 gain was present in 37.4% of evaluable patients in the 2022 report; if it was dropped, the two "high-risk" groups are different populations, and the 18–20% vs 45.2% prevalence difference is expected. If instead the footnote is incomplete or refers to a different table variable, the discrepancy is an error.
- Status: unresolved. Needs the JCO Data Supplement / statistical analysis plan and author clarification. Both definitions are stored separately (`GMMG-HD7-DEF-EHA2022`, `GMMG-HD7-DEF-JCO2025`); no attempt to reconcile or pool.

**D-004 — GMMG-CONCEPT TNE follow-up: 33 vs 35 months within the same paper.**
- Abstract: "With a median follow-up of 44 (TE) and 33 (TNE) months, median PFS was not reached in either arm."
- Results (PFS and OS): "With a median follow-up of 44 (TE) and 33 (TNE) months, median PFS was not reached in either arm..."
- Next sentence (OS): "Similar to PFS, median (m)OS was not reached in either study arm after 44 (TE) and 35 (TNE) months of follow-up."
- Status: unresolved typographical inconsistency (33 vs 35). Recorded as "33 (PFS section/abstract) / 35 (OS sentence)"; likely 33. Not material to outcomes, but do not quote "35 months" as the trial's median follow-up without noting the other figure.

**D-005 — MRD negativity in PERSEUS: abstract vs registry wording.**
- NEJM abstract: "...as was the percentage of patients with MRD-negative status (75.2% vs. 47.5%, P<0.001)."
- ClinicalTrials.gov "Overall MRD Negativity Rate": "percentage of participants ... who achieved both MRD-negativity by NGS (at or below a sensitivity threshold of 10-5) in bone marrow aspirate and a CR or better response at any time after the date of randomization (and prior to disease progression, receipt of subsequent therapy, or both)." Posted counts: 267/355 vs 168/354 = 75.2% vs 47.5%.
- Status: same percentages; registry supplies the composite definition, assay, and sensitivity. Treated as the same endpoint with a more precise definition in `PERSEUS-002`. If a future analysis wants "MRD-negative irrespective of CR," the abstract does not guarantee that — flag before pooling.

**D-006 — PERSEUS maintenance differs from a plain "D-R maintenance" label.**
- NEJM abstract: D-VRd induction and consolidation "and with lenalidomide maintenance therapy"; VRd "and lenalidomide maintenance therapy alone."
- Registry arm B description: "Minimal residual disease (MRD)-negative subjects in Arm B will stop therapy with daratumumab after sustained MRD negativity for 12 months and after a minimum of 24 months of maintenance therapy... restart therapy with daratumumab if there is a recurrence of MRD or a confirmed loss of Complete Response (CR) without ... progression."
- Status: not a contradiction; a design nuance. Regimen normalization must not describe PERSEUS as fixed continuous D-R maintenance without this note.

**D-007 — High-risk subgroup MRD signal in HD7: 2022 abstract ("significant benefit") vs 2025 final analysis ("except ... high-risk cytogenetics").**
- EHA 2022, endpoint MRD after induction: "Among patients with high-risk cytogenetics, MRD negativity rates were 50.4% (63/125) vs. 37.4% (52/139; OR=1.70, 95% CI: 1.04-2.79, p=0.03) with Isa-RVd vs. RVd." Ultra-high-risk: 56.3% (27/48) vs 44.1% (15/34), OR 1.63 (0.67–3.99), p=0.28.
- JCO 2025, post-transplant MRD: "Preplanned exploratory analyses after transplant demonstrated higher MRD- rates in the Isa-RVd arm in most subgroups, except in patients with WHO performance status (WHO PS) >1, R-ISS stage III, and high-risk cytogenetics (Data Supplement, Fig A4)."
- Status: both are primary-reported; not a formal contradiction because the high-risk definition (1q included in 2022; not in the 2025 footnote), timepoint (end of induction vs post-transplant), sample size, and cutoff differ. Recorded as separate snapshots (`HD7-012`, `HD7-009`). Do not cite one as refuting or confirming the other; do not pool.

**D-008 — GMMG-CONCEPT abstract vs full text "more than three 1q21 copies".**
- Abstract and Methods: "more than three 1q21 copies (amplification 1q21 [amp1q21])"; Methods specifies "del17p (in >10% of purified cells)".
- Status: consistent. Logged only because "1q21 high-risk" is often reported as gain (≥3 copies) in other trials, while here only amplification (>3 copies) counts. Cross-trial definition mismatch is in evidence_gaps G-004.

## Verified / resolved after the shared-browser read (December 2026)

**L-001 — VERIFIED (was unverified). ASCO 2026 abstract 7505, Bertamini et al.**
- Footnote: J Clin Oncol. 2026;44(16_suppl):7505. DOI 10.1200/JCO.2026.44.16_suppl.7505. Published online May 27, 2026. FREE ACCESS meeting abstract (no full text component).
- Retrieved December 2026 in the shared in-app browser after the user passed the Cloudflare check; full abstract text read.
- Extracted into rows PERSEUS-010 to PERSEUS-016 and definition PERSEUS-DEF-ASCO2026: 434 of 709 patients had DNA available (664 BM collected); 152/434 (35%) CGS high-risk; CGS reclassified 17% standard→high and 4% high→standard. DVRd vs VRd PFS adjusted HR 0.54 (95% CI 0.31–0.95; P=0.039) in CGS high-risk and 0.38 (0.20–0.73; P=0.001) in CGS standard-risk (adjusted for ISS, LDH, age >65). MRD negativity at 10⁻⁶: 56% vs 26% (P=0.0003) high-risk; 67% vs 39% (P=0.0001) standard-risk. Sustained MRD negativity (10⁻⁶) ≥12 months: 41% vs 19% and 57% vs 24% (both P<0.0001).
- Caveats recorded with the rows: post-hoc NGS subset; meeting abstract only; per-arm subgroup n, absolute PFS, data cutoff and median follow-up not stated; CGS criteria wording is the abstract's summary, not the consensus paper's text.

**L-002 — RESOLVED. PERSEUS per-protocol high-risk definition.**
- Earlier plan drafts claimed the protocol defined high-risk as del(17p), t(4;14), t(14;16) with 1q21 added in later analyses. The ASCO 2026 abstract states: "Classic FISH high risk was defined per-protocol by the presence of del17p, t(14;16), and/or t(4;14)." No 1q in the per-protocol FISH definition; 1q enters only through the post-hoc CGS criteria (amp1q with an IgH translocation or del1p, or amp1q + del1p, or biallelic del1p). Stored in `PERSEUS-DEF-ASCO2026`.
- Still not checked against the NEJM primary paper/protocol or supplement (HTTP 403); exact del17p threshold is not stated in the abstract. Best available primary-adjacent source until NEJM access.

**D-009 — PERSEUS MRD percentages differ by threshold and denominator across reports.**
- NEJM 2024 abstract (overall): MRD-negative 75.2% vs 47.5%; ClinicalTrials.gov specifies NGS ≤10⁻⁵ plus CR or better, all randomized (355/354).
- ASCO 2026 CGS abstract: MRD negativity at 10⁻⁶ 56% vs 26% in CGS high-risk and 67% vs 39% in CGS standard-risk; NGS-evaluable subset (434/709), patients with CR or better.
- Status: not a contradiction. Different sensitivity threshold (10⁻⁵ vs 10⁻⁶), assay (NGS local vs Adaptive), and denominator. Never compare or pool across thresholds; assay/sensitivity is recorded on every MRD row.

**L-003 — Secondary summaries retrieved in search but not used.**
- Plain-language summaries (Future Oncol), reviews, meta-analyses, and news items appeared in search/Europe PMC. They were not used for any row. The Future Oncol PERSEUS plain-language summary fetch timed out and is not relied upon.

## Later additions (sprint 2): CGS reference and MUKnine OPTIMUM

**D-010 — CGS thresholds disagree between the abstract and Table 1 of the same paper.**
- Abstract (PMID 40489728): "del(17p), with a cutoff of >20% clonal fraction..." and "β2 microglobulin ≥5.5 mg/L with normal creatinine (<1.2 mg/dL)."
- Table 1 footnote a: "CCF ≥20%, by analyses conducted on CD138-positive/purified cells." Table 1 criterion 4: "High β2M (>5.5 mg/dL) with normal creatinine (<1.2 mg/dL)." Body text: "consensus recommendation for the del(17p) threshold was CCF ≥ 20%..." and "high β2M (≥5.5 mg/dL)".
- Table 1 footnote b: "1q+, gain (3 copies) or amplification (≥4 copies) of the long arm of chromosome 1."
- Status: unresolved internal inconsistency (also abstract unit mg/L vs mg/dL; β2M is conventionally mg/dL). `CGS-2025-CONSENSUS` stores both quotes; Table 1/footnotes are treated as the operational criteria. Erratum not yet checked. Boundary cases near 20% or 5.5 mg/dL could change classification.

**D-011 — MUKnine OPTIMUM denominators and status disagree across registry and papers.**
- Registry: enrollment 95; status UNKNOWN; start 2017-09-28; primary completion 2025-10-01; completion 2026-05-31.
- JCO 2023: "Of 412 screened ... 103 were identified as UHiR or PCL and subsequently treated ... 117 MyeXI patients ... external comparator arm."
- Lancet Oncol 2026: "108 participants ... recruited ... 107 were included in the analysis, with 120 genetically matched patients from the Myeloma XI trial"; describes the trial as active (not recruiting) with ongoing follow-up.
- Status: unresolved; likely registry lag vs later accrual/analysis counts and an unupdated registry status. All figures recorded; rows carry the denominators of their own snapshot (103/117 in 2023; 107/120 in 2026).

**D-012 — MUKnine OPTIMUM is externally controlled, not randomized.**
- Design: single-arm phase 2; comparator is a molecularly matched Myeloma XI cohort (2023: 117; 2026: 120).
- Follow-up differs: 71.1 months (IQR 66.9–77.7) vs 117.8 months (98.3–128.6).
- Status: not a discrepancy; a design caveat recorded on every MUKnine row (`claim_type: externally_controlled_comparison`). HRs 0.32/0.43/0.26 are not randomized treatment effects.

## Later additions (sprint 3): EMN24 IsKia and CEPHEUS

**D-013 — IsKia "modified IMS/IMWG" is not full 2025 CGS.**
- Paper: "we defined high risk as per modified IMS/IMWG Consensus Recommendations as the presence of at least one of these abnormalities: (1) del(17p) with a cut-off of >20% clonal fraction; (2) an IgH translocation including t(4;14) or t(14;16) along with 1q+ and/or del(1p32); (3) del(1p32) along with 1q+; and (4) β2 microglobulin ≥5.5 mg l-1 with normal creatinine (<1.2 mg dl-1)." Also: "As data on t(14;20), TP53 mutations and differentiation between monoallelic versus biallelic del(1p32) were not available for the current analyses..."
- Status: an approximation to CGS, missing TP53, t(14;20) and mono/biallelic del(1p32); exploratory, not prespecified in the protocol. Stored as `ISKIA-DEF-MODIFIED-IMS-IMWG`; never label these patients as full CGS high-risk.

**D-014 — IsKia 1q copy-number thresholds undefined.**
- HRCA count: "gain(1q21) or amp(1q21)" — no copy-number threshold. Modified IMS/IMWG: "1q+" — threshold not stated. The CGS reference defines gain = 3 copies, amp ≥4 copies.
- Status: open. Check protocol/supplement. Rows using 2+ HRCA do not equate it to CGS 1q+.

**D-015 — CEPHEUS high-risk subgroup and missingness.**
- Table 1: high risk 25 (12.7%) vs 27 (13.6%); indeterminate 23 (11.7%) vs 22 (11.1%) (missing or unevaluable samples; footnote h). Footnote g: "High risk was defined as the presence of del(17p), t(4;14) and/or t(14;16)."
- Text says PFS and MRD treatment effects were "generally consistent" across prespecified subgroups (Extended Data Figs 1 and 3); no subgroup estimates in text. Rows CEPHEUS-010 and -011 are qualitative only.
- Also open: author correction (Nat Med 2025;31:1366; PMC12003187) not checked; registry record not separately queried (NCT03652064 taken from the paper).

**D-016 — CEPHEUS comparator is not lenalidomide alone.**
- CEPHEUS: D-VRd x8 then D-Rd vs VRd x8 then Rd until progression. This differs from PERSEUS (VRd then R maintenance) and from MAIA (D-Rd vs Rd). Recorded on CEPHEUS arm labels and the PFS row note; regimen normalization must not collapse the two.

**D-017 — IsKia PFS not evaluable at this cutoff.**
- "At the current follow-up, the number of events (progressive disease (PD)/death) was 58, and the 4-year PFS was 80% across both arms. The current number of events does not yet allow for an evaluation of the PFS comparison ... according to the trial Redacted Statistical Analysis Plan." Stored as not_estimable in ISKIA-008. Not a discrepancy; prevents over-reading an immature endpoint.

## Source-access notes (see extraction_log.md for full table)

- NEJM full text (PERSEUS): HTTP 403; NEJM protocol thresholds and per-arm subgroup detail remain unretrieved.
- ascopubs.org: abstract 7505 retrieved after the user passed the Cloudflare check in the shared browser; other ASCO pages not attempted.
- MUKnine OPTIMUM: abstracts retrieved via PubMed; Lancet Oncol 2026 full text (CC BY 4.0) not yet parsed; JCO 2023 full text subscription only.
- CGS consensus: PMC HTML full text and PubMed abstract retrieved; Europe PMC full-text XML returned HTTP 500; erratum not checked.
- EMN24 IsKia: PMC13190300 full-text XML retrieved (Nat Med 2026;32(5):1773-1782, CC BY 4.0); ClinicalTrials.gov NCT04483739 record retrieved.
- CEPHEUS: PMC12003169 full-text XML retrieved (Nat Med 2025;31(4):1195-1202, CC BY 4.0); registry record not queried; author correction PMC12003187 not checked.
- Europe PMC full-text XML for PMC13178181 and PMC7993167: timed out.
