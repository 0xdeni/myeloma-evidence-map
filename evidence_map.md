# Evidence map — newly diagnosed multiple myeloma with high-risk genetics

Phase 0 seed, v0.3 · 4 trials (added MUKnine OPTIMUM) · CGS reference definition curated · **Research summary. Not medical advice. Not clinically reviewed.**

Question: *What do modern regimens show for patients with high-risk genetics — by each trial's own definition and by the 2025 IMS–IMWG CGS — and where is the evidence missing?*

Scope: 4 trials, 48 curated aggregate outcome rows. All Tier B (observed aggregate) except one qualitative subgroup row marked `hypothesis`. No individual-patient data, no reconstructed curves, no modelled estimates.

## Bottom line

1. **Overall, adding an anti-CD38 antibody to VRd worked in both randomized trials.** PERSEUS (D-VRd vs VRd, transplant-eligible): 48-month PFS 84.3% vs 67.7%, HR 0.42 (95% CI 0.30–0.59). GMMG-HD7 (Isa-RVd vs RVd, transplant-eligible): PFS HR 0.70 (0.52–0.95); 4-year PFS 76% vs 69%.
2. **PERSEUS post-hoc CGS analysis shows the relative benefit preserved in CGS high-risk.** Among 434/709 patients with DNA for UMA-NGS, 152 (35%) were CGS high-risk. DVRd vs VRd: PFS adjusted HR **0.54** (0.31–0.95; P=0.039) in CGS high-risk and 0.38 (0.20–0.73) in CGS standard-risk; MRD negativity at 10⁻⁶ 56% vs 26% and 67% vs 39%; sustained MRD negativity ≥12 months 41% vs 19% and 57% vs 24%. Caveats: post-hoc, conference abstract only, NGS subset, per-arm n and absolute PFS missing, wide CI.
3. **The high-risk answer flips with the definition and design.** GMMG-HD7's final analysis did **not** demonstrate PFS or post-transplant MRD benefit in its high-risk subgroup (del17p/t(4;14)/t(14;16); 18–20%; underpowered; figure-only numbers), though its 2022 abstract showed an induction-MRD benefit with a wider definition including gain1q21 (OR 1.70, 1.04–2.79). MUKnine OPTIMUM reports a large apparent advantage of intensified Dara-CVRd in UHiR disease (≥2 genetic markers, SKY92 high-risk signature, or plasma cell leukaemia) versus a molecularly matched Myeloma XI **external control**: 5-year PFS HR 0.32 (0.22–0.45), OS HR 0.43 (0.28–0.65), PFS2 HR 0.26 (0.17–0.41); benefit consistent across subgroups **except ≥3 HRCAs**. It is not randomized: follow-up differs (71.1 vs 117.8 months) and residual confounding is possible.
4. **GMMG-CONCEPT (single-arm Isa-KRd, high-risk only):** MRD negativity 67.7% (TE) / 54.2% (TNE); sustained ≥12 months 62.6% / 46.2%; 3-year PFS 68.9% / 58.4%. No randomized comparator; different high-risk definition.
5. **The 2025 IMS–IMWG CGS reference is now curated from its primary paper** (Table 1 thresholds and footnotes). It is binary (high-risk vs standard-risk, any one criterion suffices). The paper itself disagrees on two thresholds between abstract and Table 1 (see below).
6. **Still missing:** joint ("double-hit") outcomes, absolute PFS by CGS group, randomized TNE high-risk data, safety by subgroup, mature OS by subgroup, any head-to-head randomized comparison of quadruplet strategies in high-risk disease. Cross-trial ranking (D-VRd vs Isa-RVd vs Isa-KRd vs Dara-CVRd) is invalid.

## Trials in the seed

### PERSEUS — NCT03710603
- Phase 3 randomized, D-VRd vs VRd; NDMM, transplant-eligible; n=709.
- High-risk definition (per ASCO 2026 abstract): FISH per protocol — "del17p, t(14;16), and/or t(4;14)"; 1q not part of the per-protocol FISH definition. Post-hoc CGS applied by UMA-NGS (35% high-risk; 17% reclassified standard→high, 4% high→standard).
- Overall: 48-month PFS 84.3% vs 67.7% (HR 0.42, 0.30–0.59); MRD-negative 75.2% vs 47.5% at 10⁻⁵ + CR or better; CR+ 87.9% vs 70.1%; grade 3/4 neutropenia 62.1% vs 51.0%; serious AEs 57.0% vs 49.3%.
- CGS high-risk: PFS adjusted HR 0.54 (0.31–0.95); MRD 10⁻⁶ 56% vs 26%; sustained MRD 41% vs 19%. CGS standard-risk: HR 0.38; 67% vs 39%; 57% vs 24%.
- Key gaps: post-hoc abstract only; NGS subset 434/709; per-arm n and absolute PFS by CGS group missing; NEJM full text unavailable (HTTP 403).

### GMMG-HD7 — NCT03617731
- Phase 3 randomized, Isa-RVd vs RVd; NDMM, transplant-eligible; n=662.
- High-risk definition: JCO 2025 Table 1 footnote — ≥1 of del(17p), t(4;14), t(14;16) (18% / 20%, unknown 6% / 9%). EHA 2022 abstract definition also counted gain1q21 (≥3 copies): 45.2% high-risk, 14.1% ultra-high (≥2 aberrations).
- Overall: PFS HR 0.70 (0.52–0.95), P=.0184; 4-year PFS 76% vs 69%; post-transplant MRD 66.2% vs 47.7% (OR 2.13, 1.56–2.92); CR 43.5% vs 34.0%.
- High-risk subgroup: PFS benefit and post-transplant MRD benefit "except in patients with ... high-risk cytogenetics" (Fig 1B / Data Supplement Fig A4; no numbers in text; underpowered). EHA 2022: induction MRD 50.4% vs 37.4%, OR 1.70 (1.04–2.79); ultra-high 56.3% vs 44.1%, OR 1.63 (0.67–3.99).
- Key gaps: 1q definition inconsistency; subgroup numbers figure-only; no safety data in Part 1 final; OS immature (P=.548).

### GMMG-CONCEPT — NCT03104842
- Phase 2 single-arm, Isa-KRd; high-risk NDMM only; first cohort 153 (127 TE, 26 TNE); IA 125 (99 TE, 26 TNE).
- High-risk definition: ISS II/III **and** ≥1 of del17p (>10% purified cells), t(4;14), t(14;16), amp1q21 (>3 copies); plasma cell leukaemia eligible.
- Results (TE / TNE): MRD negativity at end of consolidation 67.7% / 54.2%; any time 81.8% / 69.2%; sustained ≥12 months 62.6% / 46.2%; 3-year PFS 68.9% / 58.4%; 2-year OS 83.9% / 71.0%.
- Within-cohort prognostic factors (TE): ≥2 HRCAs PFS HR 2.10 (1.09–4.04); elevated LDH HR 3.18 (1.63–6.19); del17p HR 1.34 (0.71–2.54). Safety: ≥3 neutropenia 36.9%; infections 27.9%; grade ≥3 cardiac events TE 1.6% vs TNE 20%.
- Key gaps: no comparator; definition not CGS-equivalent; small TNE cohort; baseline counts by cohort partly missing.

### MUKnine OPTIMUM — NCT03188172
- Phase 2, single-arm, externally controlled; UHiR/PCL NDMM; 412 screened, 103 treated (2023); 2026: 108 recruited, 107 analyzed, 120 matched Myeloma XI controls.
- High-risk definition: UHiR = ≥2 of t(4;14), t(14;16), t(14;20), del(1p), gain(1q), del(17p), **and/or** SKY92 high-risk gene-expression signature; plasma cell leukaemia eligible. Copy-number thresholds and del(1p) mono/biallelic status not specified in abstracts.
- Treatment: Dara-CVRd induction before/after ASCT, extended Dara-VRd/Dara-VR consolidation, Dara-R maintenance.
- Results versus Myeloma XI external control: 30-month PFS 77% vs 39.8% (posterior probability of superiority 99.5%), 30-month OS 83.5% vs 73.5% (2023). 5-year: PFS HR 0.32 (0.22–0.45), median not reached vs 24.4 months; OS HR 0.43 (0.28–0.65), median not reached vs 57.4 months; PFS2 HR 0.26 (0.17–0.41), median not reached vs 43.9 months. Benefit "consistent ... except for patients with three or more HRCAs" (qualitative; no numbers in abstract).
- Key gaps: not randomized; follow-up imbalance (71.1 vs 117.8 months); full-text subgroup, MRD and safety numbers not yet extracted (Lancet Oncol 2026 is open access); registry enrollment/status disagreements.

## Definitions and why they do not line up

- **CGS 2025 (reference, now curated):** any one of del(17p) (CCF ≥20% by Table 1 footnote; abstract says >20%) and/or TP53 mutation (NGS); t(4;14)/t(14;16)/t(14;20) co-occurring with 1q+ and/or del(1p32); monoallelic del(1p32) + 1q+, or biallelic del(1p32); β2M >5.5 mg/dL with creatinine <1.2 mg/dL (Table 1; abstract says ≥5.5 mg/L, body text ≥5.5 mg/dL). 1q+ = gain (3 copies) or amplification (≥4 copies).
- **PERSEUS:** per-protocol FISH ignores 1q, TP53 and del(1p32); CGS applied post hoc by NGS in 434/709.
- **GMMG-HD7:** two different definitions in two reports (gain1q21 included or not); no ISS gating.
- **GMMG-CONCEPT:** ISS II/III mandatory; only amp1q21 (>3 copies); del17p threshold >10%.
- **MUKnine OPTIMUM:** UHiR requires ≥2 markers or a GEP signature or PCL; copy thresholds unspecified.
- Consequence: a patient can be high-risk in one and standard-risk in another; only PERSEUS has CGS-assigned outcomes in this seed.

## What this evidence does not answer

- Absolute outcomes for CGS high-risk patients: PERSEUS gives adjusted HR and MRD rates, not median/48-month PFS or OS by CGS group.
- Which regimen is best for a CGS high-risk patient: no head-to-head randomized comparison; one post-hoc abstract shows relative benefit preserved.
- Whether the HD7 high-risk signal is real: underpowered, figure-only, and definition differs from CGS.
- Double-, triple- and higher-hit disease: no joint-lesion outcomes published in these reports; OPTIMUM's "except ≥3 HRCAs" is a qualitative exception; CONCEPT's aggregate ≥2 HRCAs is prognostic only.
- Transplant-ineligible high-risk patients beyond a 26-patient single-arm cohort.
- Safety by subgroup, quality of life, and mature OS by subgroup.
- Whether PERSEUS's NGS subset is representative; whether its CGS findings hold in the full randomized population or peer-reviewed analysis.
- Whether OPTIMUM's external-control advantage survives adjustment and sourcing of comparator differences.

## What would change the picture

1. **Peer-reviewed full paper of the PERSEUS CGS analysis**, plus NEJM supplement/protocol for exact thresholds, cutoff, per-arm n, and absolute PFS by CGS group.
2. **MUKnine OPTIMUM full text** (Lancet Oncol 2026; open access): subgroup HRs (especially ≥3 HRCAs), MRD, safety, baseline distribution, PCL outcomes.
3. **CGS or harmonized re-analysis in an independent randomized trial** (GMMG-HD7 NGS data, IMROZ, IsKia) to test whether the PERSEUS CGS result replicates.
4. **Add the other modern first-line trials** — IMROZ, MAIA, ALCYONE, IsKia, DETERMINATION, FORTE — with the same rigor.
5. **Digitize GMMG-HD7 Fig 1B and supplement Fig A4**; flag as reconstructed.
6. **Check the CGS erratum** (J Clin Oncol 2025;43(22):2553; PMC13470823) and resolve the threshold inconsistencies (D-010).
7. **Pursue IPD** (CoMMpass, Vivli, YODA) for joint multi-lesion analyses and treatment-by-subgroup interaction tests.
8. **Human sign-off**: all 48 rows are `pending` in [data/reviews.json](data/reviews.json).

## Sources

- PERSEUS: Sonneveld P, et al. *N Engl J Med.* 2024;390(4):301-313. doi:10.1056/NEJMoa2312054 (abstract; full text HTTP 403). Bertamini L, et al. *J Clin Oncol.* 2026;44(16_suppl):7505. doi:10.1200/JCO.2026.44.16_suppl.7505 (ASCO 2026 abstract, CGS post-hoc). ClinicalTrials.gov NCT03710603.
- GMMG-HD7: Mai EK, et al. *J Clin Oncol.* 2025;43(11):1279-1288. doi:10.1200/JCO-24-02266 (PMC11974620). Mai EK, et al. *HemaSphere.* 2022;6(Suppl):820-821. doi:10.1097/01.HS9.0000846588.94000.04 (PMC9429267). ClinicalTrials.gov NCT03617731.
- GMMG-CONCEPT: Leypoldt LB, et al. *J Clin Oncol.* 2024;42(1):26-37. doi:10.1200/JCO.23.01696 (PMC10730063). ClinicalTrials.gov NCT03104842.
- MUKnine OPTIMUM: Kaiser MF, et al. *J Clin Oncol.* 2023;41(23):3945-3955. doi:10.1200/JCO.22.02567 (PMID 37315268, abstract). Kaiser MF, et al. *Lancet Oncol.* 2026;27(10):1271-1282. doi:10.1016/S1470-2045(26)00286-X (PMID 42705255, abstract; CC BY 4.0). ClinicalTrials.gov NCT03188172.
- CGS reference: Avet-Loiseau H, et al. *J Clin Oncol.* 2025;43(24):2739-2751. doi:10.1200/JCO-24-01893 (PMID 40489728; PMC13445576; erratum *J Clin Oncol.* 2025;43(22):2553, PMC13470823).

Caveat: every number is an aggregate from a trial report, abstract, or registry; none is individual-patient data; none is pooled across trials. Definitions are as printed in each source. Not for clinical decisions.
