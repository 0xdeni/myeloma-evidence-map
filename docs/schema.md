# Data dictionary and rules (v0.1)

## Principles

1. **No quote, no row.** Every data point carries `verbatim_quote` (or, for registry results, the registry outcome description and counts) and a `locator`.
2. **Evidence classes never mix.**
   - `observed_aggregate` — published overall or subgroup result from a trial report (Tier B).
   - `observed_ipd` — individual-participant data (Tier A). None yet.
   - `pseudo_ipd` — reconstructed from published Kaplan–Meier curves (Tier B-derived; `is_pseudo_ipd = true`). None yet.
   - `modelled_estimate` — statistical/AI estimate (Tier C). None yet.
   - `hypothesis` — exploratory lead requiring validation.
3. **Primary sources only.** Secondary summaries (news, reviews, AI summaries) are tracked in `discrepancies.md` as leads, never as rows.
4. **Within-trial comparisons.** `comparison = within_trial_randomized` only when the data come from one randomized trial. Single-arm results are `single_arm`; subgroup associations within a single arm are `within_trial_prognostic_subgroup`.
5. **Prognostic vs predictive.** A subgroup association in a single-arm study is prognostic. Only a treatment-by-subgroup interaction (within a randomized trial) is predictive. Record which one a row is in `claim_type`.
6. **Deduplication key** (when scaling): `(nct_id, arm_or_cohort, data_cutoff_date, median_followup_months)`. One trial with multiple reports is a chain of snapshots, not multiple trials.
7. **Missingness is data.** Absent fields are recorded in `evidence_gaps.md` and/or as rows with `metric: null` and `direction: not_estimable`, with the quote showing what is known.

## Files and keys

### `data/trials.json`

Top-level object with `trials[]`.

| Field | Meaning |
|---|---|
| `trial_id` | Short trial name used across files (e.g. `PERSEUS`) |
| `aliases` | Other names / sponsor codes |
| `nct_id` | ClinicalTrials.gov identifier (verified against registry and paper) |
| `registry_title`, `official_title` | Titles as registered |
| `disease`, `setting` | `setting`: `NDMM_TE`, `NDMM_TNE`, `NDMM_HIGH_RISK`, `RRMM` |
| `phase`, `design` | Registry/paper description |
| `sponsor` | Lead sponsor |
| `registry_status`, dates, `registry_enrollment` | Registry facts as retrieved |
| `era_tag` | `pre-CD38`, `anti-CD38_triplet`, `anti-CD38_quadruplet`, `BCMA_GPRC5D_immunotherapy` |
| `arms[]` | `arm_id`, `label`, `role` (experimental/comparator), `regimen[]`, `maintenance[]`, `n` |
| `primary_endpoint` | As reported |
| `sources[]` | `source_id`, `type`, citation, DOI/PMID/PMCID, URL, `data_cutoff`, `median_followup_months`, `access`, `license`, `retrieved` |

### `data/high_risk_definitions.json`

Each entry is one **verbatim definition from one source snapshot**. A trial can have several.

| Field | Meaning |
|---|---|
| `def_id` | Unique id referenced from `outcomes.json` |
| `trial_id`, `snapshot_id` | Where it comes from |
| `definition_status` | `verbatim`, `not_retrieved`, or `reference_standard` (e.g. the IMS–IMWG CGS consensus entry, which is not a trial arm) |
| `verbatim_definition` | Exact quote; `null` if not retrieved |
| `locator` | Section/table/footnote |
| `structured_flags` | Boolean/structured fields for comparison: `iss_required`, `gain_1q`, `amp_1q`, `del17p_clonal_fraction`, `tp53_mutation`, `del_1p32`, `separate_ultra_high_risk` |
| `baseline_counts` | Counts/percentages of high-risk patients per arm/cohort, with quote and locator |
| `cgs_mapping` | `status` (`not_retrieved`, `not_directly_comparable`, `possible_with_caveats`) and what is missing |

### `data/outcomes.json`

Top-level object with `outcomes[]`. One row = one endpoint × one subgroup/cohort × one snapshot.

| Field | Meaning |
|---|---|
| `outcome_id` | Stable id |
| `trial_id`, `snapshot_id` | Links to `trials.json` sources |
| `endpoint` | Controlled vocabulary: `PFS`, `PFS2`, `OS`, `ORR`, `CR_or_better`, `CR_plus_MRD_negative`, `MRD_negative`, `MRD_negative_any_time`, `sustained_MRD_negative_12m`, `grade_3_4_neutropenia`, `grade_3_4_thrombocytopenia`, `serious_AE`, `safety_composite`, `response_composite`, `survival_benefit` |
| `timepoint_context` | e.g. `overall_from_randomization`, `post_transplant`, `after_induction`, `end_of_consolidation`, `any_time_on_study`, `to_cutoff` |
| `subgroup` | `{type, label, definition_ref}`; `type` in `overall`, `high_risk`, `ultra_high_risk`, `high_risk_feature`, `cohort_TE`, `cohort_TNE` |
| `claim_type` | `treatment_effect_randomized` (overall or within-trial randomized comparison), `treatment_effect_subgroup` (randomized subgroup; may be underpowered), `prognostic_association` (single-arm or post-baseline association), `descriptive`, `externally_controlled_comparison` (non-randomized comparison vs external control), `externally_controlled_subgroup` (subgroup statement in an externally controlled study) |
| `design` | `randomized`, `single_arm`, or `externally_controlled` |
| `comparison` | `within_trial_randomized`, `within_trial_randomized_subgroup`, `single_arm`, `within_cohort_prognostic_subgroup`, `within_trial_prognostic_subgroup`, `externally_controlled`, `externally_controlled_subgroup` |
| `groups[]` | For randomized: experimental + comparator; for single-arm: one or two cohorts. Each: `id`, `label`, `n`, `numerator`, `value_pct`, `ci_low`, `ci_high` |
| `effect_measure` | `{measure, value, ci_low, ci_high, p, statistic, favors}` for HR/OR/weighted log-rank p; `null` when not reported |
| `extra_metrics` | Named rates at other timepoints/meta values (e.g. 3-year PFS) |
| `direction` | `favors_experimental`, `no_significant_difference`, `not_demonstrated`, `not_estimable`, `descriptive_only` |
| `verbatim_quote`, `locator` | Exact source text and where it lives (abstract, results paragraph, table/figure caption, registry outcome) |
| `evidence_tier`, `evidence_class`, `is_pseudo_ipd` | See principles above |
| `notes` | Caveats, unit/assay/definition notes, cross-references |
| `entered_by`, `review_status` | `pending` until reviewed |

## Review workflow (pending)

1. Extractor (AI or human) enters a row with quote + locator + status `pending`.
2. Clinical reviewer checks: quote matches source; numbers transcribed correctly; population/subgroup as described; no silent assumption.
3. Biostatistician checks: claim_type, comparison, underpowered caveats, definition harmonization.
4. Only after sign-off does a row show publicly; reviewer name and date recorded in `reviews.json`.

## Naming

Working name: **Myeloma Evidence Map (MEM)** — distinct from MMRF's Myeloma Immune Atlas.
