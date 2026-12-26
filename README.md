# Myeloma Evidence Map — Phase 0 seed

A provenance-first evidence map for multiple myeloma, answering one question first:

> **In newly diagnosed multiple myeloma, what do modern regimens show for patients with high-risk genetics — by each trial's own definition and against the 2025 IMS–IMWG CGS — and where is the evidence missing?**

Research tool only. Not medical advice. No patient-specific treatment recommendations.

## Status

**Phase 0, sprint 2 (4 trials curated; 48 outcome rows; 6 definition entries incl. the IMS–IMWG CGS reference; 0 clinically reviewed).**

| Trial | NCT | Design | Population | Snapshots used |
|---|---|---|---|---|
| PERSEUS | NCT03710603 | Phase 3, randomized (D-VRd vs VRd) | NDMM, transplant-eligible | NEJM 2024 primary abstract; ASCO 2026 CGS post-hoc abstract 7505; ClinicalTrials.gov record/results |
| GMMG-HD7 | NCT03617731 | Phase 3, randomized (Isa-RVd vs RVd) | NDMM, transplant-eligible | J Clin Oncol 2025 (Part 1 final); EHA 2022 high-risk abstract |
| GMMG-CONCEPT | NCT03104842 | Phase 2, single-arm (Isa-KRd) | High-risk NDMM, TE + TNE cohorts | J Clin Oncol 2024; ClinicalTrials.gov record |
| MUKnine OPTIMUM | NCT03188172 | Phase 2, single-arm, externally controlled (vs Myeloma XI) | UHiR/PCL NDMM, transplant-eligible | J Clin Oncol 2023 abstract; Lancet Oncol 2026 5-year abstract; ClinicalTrials.gov record |

**First finding:** the high-risk answer depends on definition and design. PERSEUS's post-hoc CGS analysis (ASCO 2026 abstract; 434/709 NGS-evaluable) shows DVRd's relative PFS benefit preserved in CGS high-risk (adjusted HR 0.54, 95% CI 0.31–0.95; MRD 10⁻⁶ 56% vs 26%). GMMG-HD7's final analysis did **not** demonstrate PFS or post-transplant MRD benefit in its own high-risk subgroup (del17p/t(4;14)/t(14;16); 18–20%; underpowered), though its 2022 abstract with a wider definition showed an induction-MRD benefit. MUKnine OPTIMUM reports a large apparent PFS/OS advantage for intensified Dara-CVRd in UHiR disease versus a **non-randomized** Myeloma XI external control (5-year PFS HR 0.32, 0.22–0.45; OS HR 0.43, 0.28–0.65), except in patients with ≥3 HRCAs. The CGS consensus is now curated as the reference definition (its abstract and Table 1 disagree on two thresholds — logged). Definitions, assays, and designs differ; results cannot be pooled. No joint double-hit outcomes, subgroup safety, or mature OS by subgroup exist in this seed. See [evidence_map.md](evidence_map.md) and [data/evidence_gaps.md](data/evidence_gaps.md).

## Files

| File | What it holds |
|---|---|
| [index.html](index.html) | **The app**: zero-build static evidence explorer over the seed files (tap Run to open the preview) |
| [app.js](app.js), [styles.css](styles.css) | Explorer logic and styling (no dependencies, no build step) |
| [evidence_map.md](evidence_map.md) | One-page plain-language evidence map for the first question |
| [data/trials.json](data/trials.json) | Trial, arm, and source-snapshot register |
| [data/high_risk_definitions.json](data/high_risk_definitions.json) | Verbatim high-risk definitions, structured flags, baseline counts, CGS mapping status |
| [data/outcomes.json](data/outcomes.json) | Outcome rows with values, quotes, locators, tier labels, review status |
| [data/evidence_gaps.md](data/evidence_gaps.md) | Missing and insufficient evidence register |
| [data/discrepancies.md](data/discrepancies.md) | Claims ledger: contradictions, resolved errors, unverified leads |
| [data/reviews.json](data/reviews.json) | Review queue (clinical + statistical sign-off pending) |
| [docs/schema.md](docs/schema.md) | Data dictionary, controlled vocabularies, rules |
| [docs/extraction_log.md](docs/extraction_log.md) | Sources retrieved, access failures, what was not retrieved |

## Rules baked into these files

1. **No quote, no row.** Every outcome and definition carries a verbatim quote and locator.
2. **Primary sources only.** Registry records, primary papers, peer-reviewed conference abstracts. Secondary summaries are leads in `discrepancies.md`, never rows.
3. **Tier labels everywhere.** All rows so far are **Tier B — observed aggregate** (published subgroup or overall results), except one qualitative subgroup row marked `hypothesis`. No IPD (Tier A), no pseudo-IPD, no modelled estimates (Tier C).
4. **Within-trial comparisons only.** No cross-trial efficacy comparisons; different designs, definitions, and populations.
5. **Prognostic ≠ predictive.** GMMG-CONCEPT subgroup hazard ratios are prognostic (single-arm); they do not identify who benefits from which drug.
6. **Missingness is loud.** "Not retrieved" and "not reported" are recorded, not filled in.
7. **Definition harmonization is explicit.** Each trial's verbatim high-risk definition is stored alongside the flags needed to compare it; CGS mapping status is recorded.

## Open items for the next pass

- Clinical and biostatistical review of all 48 rows ([data/reviews.json](data/reviews.json)). None have been reviewed yet.
- **MUKnine OPTIMUM:** retrieve the open-access Lancet Oncol 2026 full text (subgroup HRs incl. ≥3 HRCAs, MRD, safety, baseline distribution, PCL outcomes); the 2023 JCO full text is subscription-only.
- **CGS reference:** check the erratum (J Clin Oncol 2025;43(22):2553; PMC13470823); resolve the abstract vs Table 1 threshold wording (D-010).
- **PERSEUS:** still missing NEJM full text/supplement/protocol detail (exact thresholds, data cutoff, per-arm subgroup n, absolute PFS by CGS group; full text HTTP 403).
- **GMMG-HD7:** resolve the high-risk definition discrepancy between the JCO 2025 Table 1 footnote (no 1q) and the EHA 2022 abstract (gain1q21 included); extract subgroup HRs from Fig 1B / Data Supplement Fig A4.
- Expand the seed: IMROZ, MAIA, ALCYONE, IsKia, DETERMINATION, FORTE, ENDURANCE, DRAMMATIC.
- The static explorer is the first app slice: Evidence map, Outcome explorer (filters + source quotes), High-risk definitions, Gaps & ledger. Next app work waits on the first review pass; then add validation and more trials.
