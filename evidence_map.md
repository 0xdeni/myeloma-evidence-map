# Evidence map — newly diagnosed multiple myeloma with high-risk genetics

Phase 0 seed, v0.4 · 6 trials (added EMN24 IsKia and CEPHEUS) · CGS reference definition curated · **Research summary. Not medical advice. Not clinically reviewed.**

Question: *What do modern regimens show for patients with high-risk genetics — by each trial's own definition and by the 2025 IMS–IMWG CGS — and where is the evidence missing?*

Scope: 6 trials, 77 curated aggregate outcome rows. All Tier B (observed aggregate) except one qualitative subgroup row marked `hypothesis`. No individual-patient data, no reconstructed curves, no modelled estimates.

## Bottom line

1. **Overall, anti-CD38 quadruplets beat their triplet backbones in randomized trials.** PERSEUS (D-VRd vs VRd, TE): 48-month PFS 84.3% vs 67.7%, HR 0.42 (0.30–0.59). GMMG-HD7 (Isa-RVd vs RVd, TE): PFS HR 0.70 (0.52–0.95). CEPHEUS (D-VRd vs VRd, TIE/TDE): PFS HR 0.57 (0.41–0.79); MRD negativity at 10⁻⁵ 60.9% vs 39.4%. IsKia (Isa-KRd vs KRd, TE): MRD negativity at 10⁻⁵ after post-ASCT full-dose consolidation 77% vs 67% (OR 1.67, 1.00–2.80; P=0.049), at 10⁻⁶ 68% vs 48% (OR 2.36); PFS immature.
2. **PERSEUS post-hoc CGS:** among 434/709 patients with DNA for UMA-NGS, 152 (35%) were CGS high-risk. DVRd vs VRd: PFS adjusted HR **0.54** (0.31–0.95; P=0.039) in CGS high-risk, 0.38 (0.20–0.73) in CGS standard-risk; MRD 10⁻⁶ 56% vs 26% and 67% vs 39%; sustained ≥12 months 41% vs 19% and 57% vs 24%. Caveats: post-hoc, conference abstract only, NGS subset, per-arm n and absolute PFS missing.
3. **IsKia provides the first randomized numeric high-risk MRD data.** In its exploratory modified IMS/IMWG high-risk approximation (34 vs 35 patients): 10⁻⁵ 74% vs 57%, 10⁻⁶ 68% vs 40%. In 2+ HRCA (13 vs 15 patients): 10⁻⁵ 77% vs 53%, 10⁻⁶ 77% vs 27%. 1-year sustained 10⁻⁶: modified high-risk 50% vs 26% (OR 2.84, 1.00–8.11); 2+ HRCA 62% vs 20% (OR 6.30, 1.11–35.66). The text states a consistent MRD benefit across subgroups including IMWG high-risk and ultra-high-risk (figures only). Caveats: small exploratory subgroups, not full CGS (no TP53, t(14;20), mono/biallelic del1p32), PFS not evaluable (58 events; 4-year PFS 80% both arms).
4. **GMMG-HD7's final analysis did not demonstrate PFS or post-transplant MRD benefit in its high-risk subgroup** (del17p/t(4;14)/t(14;16); 18–20%; underpowered; figure-only numbers), though its 2022 abstract showed an induction-MRD benefit with a wider definition including gain1q21 (OR 1.70, 1.04–2.79). This is the same IMWG-style definition as IsKia's, but a different backbone (RVd vs KRd), comparator (RVd vs KRd) and endpoint/timepoint — not directly comparable.
5. **CEPHEUS high-risk subgroup is qualitative only:** 25 vs 27 patients (12.7% vs 13.6%; 23/22 indeterminate); text says PFS and MRD treatment effects were "generally consistent across prespecified subgroups". No numeric high-risk estimate extracted.
6. **MUKnine OPTIMUM** remains an external-control comparison: Dara-CVRd in UHiR disease vs molecularly matched Myeloma XI — 5-year PFS HR 0.32 (0.22–0.45), OS HR 0.43 (0.28–0.65), PFS2 HR 0.26 (0.17–0.41); consistent across subgroups except ≥3 HRCAs. Not randomized; different follow-up (71.1 vs 117.8 months).
7. **GMMG-CONCEPT** (single-arm Isa-KRd, high-risk only): MRD negativity 67.7% (TE) / 54.2% (TNE); sustained ≥12 months 62.6% / 46.2%; 3-year PFS 68.9% / 58.4%.
8. **Still missing:** full 2025 CGS outcomes outside PERSEUS's post-hoc abstract, joint double-hit outcomes, numeric high-risk estimates from CEPHEUS, mature PFS/OS from IsKia, randomized high-risk estimates in TNE patients, safety by subgroup, mature OS by subgroup, and any head-to-head randomized comparison of quadruplet strategies. Cross-trial ranking is invalid.

## Trials in the seed

### PERSEUS — NCT03710603
- Phase 3 randomized, D-VRd vs VRd; NDMM, transplant-eligible; n=709.
- High-risk definition (ASCO 2026 abstract): FISH per protocol — "del17p, t(14;16), and/or t(4;14)"; 1q not part of it. Post-hoc CGS by UMA-NGS: 152/434 (35%) high-risk; 17% reclassified standard→high, 4% high→standard.
- Overall: 48-month PFS 84.3% vs 67.7% (HR 0.42); MRD-negative 75.2% vs 47.5% at 10⁻⁵ + CR+; CR+ 87.9% vs 70.1%; grade 3/4 neutropenia 62.1% vs 51.0%; serious AEs 57.0% vs 49.3%.
- CGS high-risk: PFS adjusted HR 0.54 (0.31–0.95); MRD 10⁻⁶ 56% vs 26%; sustained MRD 41% vs 19%. CGS standard-risk: HR 0.38; 67% vs 39%; 57% vs 24%.
- Key gaps: post-hoc abstract only; NGS subset; per-arm n and absolute PFS missing; NEJM full text unavailable (HTTP 403).

### GMMG-HD7 — NCT03617731
- Phase 3 randomized, Isa-RVd vs RVd; NDMM, transplant-eligible; n=662.
- High-risk definition: JCO 2025 Table 1 footnote — ≥1 of del(17p), t(4;14), t(14;16) (18% / 20%, unknown 6% / 9%). EHA 2022 abstract also counted gain1q21 (≥3 copies): 45.2% high-risk, 14.1% ultra-high.
- Overall: PFS HR 0.70 (0.52–0.95), P=.0184; 4-year PFS 76% vs 69%; post-transplant MRD 66.2% vs 47.7% (OR 2.13, 1.56–2.92); CR 43.5% vs 34.0%.
- High-risk subgroup: PFS and post-transplant MRD benefits "except in patients with ... high-risk cytogenetics" (figure-only; underpowered). EHA 2022: induction MRD 50.4% vs 37.4%, OR 1.70 (1.04–2.79); ultra-high 56.3% vs 44.1%, OR 1.63 (0.67–3.99).
- Key gaps: 1q inconsistency; subgroup numbers figure-only; no safety in Part 1 final; OS immature (P=.548).

### GMMG-CONCEPT — NCT03104842
- Phase 2 single-arm, Isa-KRd; high-risk NDMM only; first cohort 153 (127 TE, 26 TNE); IA 125 (99 TE, 26 TNE).
- High-risk definition: ISS II/III **and** ≥1 of del17p (>10% purified cells), t(4;14), t(14;16), amp1q21 (>3 copies); PCL eligible.
- Results (TE / TNE): MRD negativity at end of consolidation 67.7% / 54.2%; any time 81.8% / 69.2%; sustained ≥12 months 62.6% / 46.2%; 3-year PFS 68.9% / 58.4%; 2-year OS 83.9% / 71.0%.
- Within-cohort prognostic factors (TE): ≥2 HRCAs PFS HR 2.10 (1.09–4.04); LDH HR 3.18 (1.63–6.19); del17p HR 1.34 (0.71–2.54). Safety: ≥3 neutropenia 36.9%; infections 27.9%; grade ≥3 cardiac TE 1.6% vs TNE 20%.
- Key gaps: no comparator; definition not CGS-equivalent; small TNE cohort.

### MUKnine OPTIMUM — NCT03188172
- Phase 2, single-arm, externally controlled; UHiR/PCL NDMM; 412 screened, 103 treated (2023); 2026: 108 recruited, 107 analyzed, 120 matched Myeloma XI controls.
- High-risk definition: UHiR = ≥2 of t(4;14), t(14;16), t(14;20), del(1p), gain(1q), del(17p), and/or SKY92 gene-expression signature; PCL eligible. Copy thresholds and del(1p) mono/biallelic not specified in abstracts.
- Results vs external Myeloma XI: 30-month PFS 77% vs 39.8%, OS 83.5% vs 73.5% (2023). 5-year: PFS HR 0.32 (0.22–0.45); OS HR 0.43 (0.28–0.65); PFS2 HR 0.26 (0.17–0.41); medians not reached vs 24.4, 57.4, 43.9 months. Benefit "consistent ... except for patients with three or more HRCAs" (qualitative).
- Key gaps: not randomized; follow-up imbalance; full-text subgroup, MRD and safety numbers not extracted.

### EMN24 IsKia — NCT04483739
- Phase 3 randomized, open-label; Isa-KRd vs KRd; NDMM, transplant-eligible, ≤70 years; n=302 (151 per arm); 42 European centres.
- High-risk definitions (three reported):
  - IMWG high-risk for stratification: t(4;14), t(14;16), del(17p); 25 (18%) vs 26 (19%); missing 11/12.
  - HRCA count: HRCAs = del(17p13.1), t(4;14), t(14;16), gain(1q21) or amp(1q21); 2+ HRCA = ultra-high-risk; 13 vs 15; missing 11/12.
  - Modified IMS/IMWG (exploratory, closest to CGS): del(17p) >20% clonal fraction; t(4;14)/t(14;16) + 1q+ and/or del(1p32); del(1p32) + 1q+; β2M ≥5.5 mg/L with normal creatinine; 34 vs 35; missing 10/10. No TP53, t(14;20), mono/biallelic del(1p32).
- Overall (ITT; data cutoff 10 Sep 2025; median follow-up 48 months): MRD 10⁻⁵ post-ASCT full-dose consolidation 77% vs 67% (OR 1.67, 1.00–2.80; P=0.049); 10⁻⁶ 68% vs 48% (OR 2.36); post-induction 10⁻⁵ 46% vs 27%, 10⁻⁶ 28% vs 14%; post-ASCT 10⁻⁵ 64% vs 50%, 10⁻⁶ 52% vs 27%; 1-year sustained 10⁻⁶ 52% vs 38% (OR 1.82, 1.14–2.91; P=0.012). PFS immature: 58 events, 4-year PFS 80% both arms, no HR.
- High-risk MRD (post-consolidation): modified high-risk 10⁻⁵ 74% vs 57%, 10⁻⁶ 68% vs 40%; 2+ HRCA 10⁻⁵ 77% vs 53%, 10⁻⁶ 77% vs 27%. 1-year sustained 10⁻⁶: modified high-risk 50% vs 26% (OR 2.84, 1.00–8.11); 2+ HRCA 62% vs 20% (OR 6.30, 1.11–35.66). IMWG high-risk: text says consistent benefit; ORs figure-only.
- Safety: grade 3–4 neutropenia 34% vs 18%; thrombocytopenia 7% vs 8%; vascular 5% vs 10%; treatment-related SAEs 23% vs 21%; AE discontinuation 8% vs 7%.
- Key gaps: PFS/OS immature; subgroup ORs and IMWG high-risk numbers figure-only; modified criteria not full CGS; 1q copy-number thresholds unspecified.

### CEPHEUS — NCT03652064
- Phase 3 randomized, open-label; D-VRd (n=197) vs VRd (n=198), 8 cycles then D-Rd vs Rd until progression; NDMM transplant-ineligible or transplant-deferred (ages 18–80, median 70); n=395. Data cutoff 7 May 2024; median follow-up 58.7 months.
- High-risk definition (FISH, Table 1 footnote g): del(17p), t(4;14) and/or t(14;16); 25 (12.7%) vs 27 (13.6%); indeterminate 23 (11.7%) vs 22 (11.1%).
- Overall: MRD 10⁻⁵ 60.9% vs 39.4% (OR 2.37, 1.58–3.55); 10⁻⁶ 46.2% vs 27.3% (OR 2.24); sustained MRD ≥12 months 48.7% vs 26.3% (OR 2.63); PFS HR 0.57 (0.41–0.79), median NR vs 52.6 months; ≥CR 81.2% vs 61.6% (OR 2.73); OS immature: HR 0.85 (0.58–1.24), 51 vs 60 deaths incl. 24 COVID-19.
- Safety: grade 3/4 neutropenia 44.2% vs 29.7%; thrombocytopenia 28.4% vs 20.0%; infection grade 3/4 40.1% vs 31.8%.
- High-risk subgroup: PFS and MRD treatment effects "generally consistent across prespecified subgroups" — qualitative; no numeric estimate in text (Extended Data Figs 1 and 3).
- Key gaps: high-risk numeric estimates missing; registry record not queried this sprint; author correction not checked; comparator is Rd until progression (not lenalidomide alone).

## Definitions and why they do not line up

- **CGS 2025 (reference, curated from primary paper):** any one of del(17p) (CCF ≥20% per Table 1; abstract >20%) and/or TP53 mutation; t(4;14)/t(14;16)/t(14;20) with 1q+ and/or del(1p32); monoallelic del(1p32)+1q+ or biallelic del(1p32); β2M >5.5 mg/dL with creatinine <1.2 mg/dL. 1q+ = gain (3 copies) or amp (≥4 copies). The paper disagrees with itself on two thresholds (D-010).
- **PERSEUS:** per-protocol FISH ignores 1q/TP53/1p32; CGS applied post hoc by NGS in 434/709.
- **GMMG-HD7:** two definitions in two reports (gain1q21 included or not); no ISS gating.
- **GMMG-CONCEPT:** ISS II/III mandatory; only amp1q21 (>3 copies); del17p >10%.
- **MUKnine OPTIMUM:** UHiR requires ≥2 markers or GEP or PCL; thresholds unspecified.
- **IsKia:** IMWG high-risk (t(4;14)/t(14;16)/del17p); HRCA count includes gain/amp1q21; modified IMS/IMWG is a partial CGS approximation (no TP53, t(14;20), mono/biallelic 1p).
- **CEPHEUS:** FISH del17p/t(4;14)/t(14;16); 23/22 indeterminate.
- Consequence: a patient can be high-risk in one trial and standard-risk in another. Only PERSEUS reports outcomes by CGS as defined by NGS; IsKia's modified IMS/IMWG is the closest randomized approximation.

## What this evidence does not answer

- Full CGS-defined outcomes beyond PERSEUS's post-hoc abstract; absolute PFS by CGS group.
- Which regimen is best for a CGS high-risk or double-hit patient: no head-to-head randomized comparison between quadruplets.
- Whether IsKia's high-risk MRD advantage translates into PFS or OS benefit (PFS immature).
- Numeric high-risk estimates from CEPHEUS (only qualitative).
- Why GMMG-HD7's high-risk subgroup did not show the MRD/PFS benefit seen in IsKia's high-risk subgroup (different backbone, control, endpoint, and timepoint; both underpowered for subgroups).
- Transplant-ineligible high-risk quantitative randomized outcomes beyond CEPHEUS's qualitative statement.
- Joint ("double-hit") outcomes; safety by subgroup; quality of life; mature OS by subgroup.
- Whether OPTIMUM's external-control advantage survives adjustment.

## What would change the picture

1. **Peer-reviewed full paper of the PERSEUS CGS analysis**, plus NEJM supplement/protocol for exact thresholds, cutoff, per-arm n, and absolute PFS by CGS group.
2. **IsKia PFS/OS with longer follow-up**, and digitized subgroup ORs/CI (Fig 2, Fig 3, Extended Data Tables 3–4).
3. **CEPHEUS high-risk numeric estimates** (Extended Data Figs 1 and 3) and registry verification/correction check.
4. **MUKnine OPTIMUM full text** (Lancet Oncol 2026; open access): subgroup HRs (especially ≥3 HRCAs), MRD, safety, PCL outcomes.
5. **CGS or harmonized re-analysis in an independent randomized trial** (GMMG-HD7 NGS data, IMROZ, MAIA) to test whether PERSEUS and IsKia's high-risk signals replicate.
6. **Add the remaining first-line trials** — IMROZ, MAIA, ALCYONE, DETERMINATION, FORTE — with the same rigor.
7. **Digitize GMMG-HD7 Fig 1B and supplement Fig A4**; flag as reconstructed.
8. **Check the CGS erratum** (J Clin Oncol 2025;43(22):2553; PMC13470823).
9. **Pursue IPD** (CoMMpass, Vivli, YODA) for joint multi-lesion analyses and treatment-by-subgroup interaction tests.
10. **Human sign-off:** all 77 rows are `pending` in [data/reviews.json](data/reviews.json).

## Sources

- PERSEUS: Sonneveld P, et al. *N Engl J Med.* 2024;390(4):301-313. doi:10.1056/NEJMoa2312054 (abstract; full text HTTP 403). Bertamini L, et al. *J Clin Oncol.* 2026;44(16_suppl):7505. doi:10.1200/JCO.2026.44.16_suppl.7505 (ASCO 2026 abstract, CGS post-hoc). ClinicalTrials.gov NCT03710603.
- GMMG-HD7: Mai EK, et al. *J Clin Oncol.* 2025;43(11):1279-1288. doi:10.1200/JCO-24-02266 (PMC11974620). Mai EK, et al. *HemaSphere.* 2022;6(Suppl):820-821. doi:10.1097/01.HS9.0000846588.94000.04 (PMC9429267). ClinicalTrials.gov NCT03617731.
- GMMG-CONCEPT: Leypoldt LB, et al. *J Clin Oncol.* 2024;42(1):26-37. doi:10.1200/JCO.23.01696 (PMC10730063). ClinicalTrials.gov NCT03104842.
- MUKnine OPTIMUM: Kaiser MF, et al. *J Clin Oncol.* 2023;41(23):3945-3955. doi:10.1200/JCO.22.02567 (PMID 37315268, abstract). Kaiser MF, et al. *Lancet Oncol.* 2026;27(10):1271-1282. doi:10.1016/S1470-2045(26)00286-X (PMID 42705255, abstract). ClinicalTrials.gov NCT03188172.
- EMN24 IsKia: Gay F, et al. *Nat Med.* 2026;32(5):1773-1782. doi:10.1038/s41591-026-04282-0 (PMC13190300; PMID 41942646). ClinicalTrials.gov NCT04483739.
- CEPHEUS: Usmani SZ, et al. *Nat Med.* 2025;31(4):1195-1202. doi:10.1038/s41591-024-03485-7 (PMC12003169; PMID 39910273). ClinicalTrials.gov NCT03652064 (not separately queried this sprint).
- CGS reference: Avet-Loiseau H, et al. *J Clin Oncol.* 2025;43(24):2739-2751. doi:10.1200/JCO-24-01893 (PMID 40489728; PMC13445576; erratum *J Clin Oncol.* 2025;43(22):2553, PMC13470823).

Caveat: every number is an aggregate from a trial report, abstract, or registry; none is individual-patient data; none is pooled across trials. Definitions are as printed in each source. Not for clinical decisions.
