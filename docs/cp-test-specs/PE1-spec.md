PE1 Chem/Phys: what each question needs
What this is: the spec for the step-1 flashcards built from AAMC Practice Exam 1, Chem/Phys section.
How I checked it:

* I checked each of the 59 questions against the real AAMC question in the AAMC review on 2026-11-15, one by one.
* Everything below is in my own words. No AAMC wording, numbers or answer choices are copied.
* 10 Dec 2026: the per-question "Asked" summaries, passage topics and question-specific summary notes were removed, so this file no longer describes the AAMC questions. The flashcard test reads only the labels and the Needs lists.

Codes on each line:

* Category: the AAMC content category, e.g. 5C.
* Discipline: OCH organic chemistry, GCH general chemistry, BCH biochemistry, PHY physics, BIO biology.
* Skill: S1–S4 are the AAMC scientific-reasoning skills 1–4.
* Difficulty: AAMC's own label: Easy, Moderate, Difficult or Expert.

Card match: whether the existing `pe1-cp:N` card in `qb-aamc-fl.js` teaches what the real question needs.

* ✓ = the card teaches the same idea and asks it the same way.
* Partial = the card's answer is right, but the real question needs a fact or step the card doesn't teach. The flashcards for that question must add the items listed.

Each question gets one flashcard per item in its "Needs" list.

* Q1 · 5C OCH S2 Easy · ✓
   * Needs: a polar stationary phase holds compounds that hydrogen-bond more strongly; those move less. Spot size depends on concentration, not on how far a compound moves.
* Q2 · 5C OCH S3 Moderate · ✓
   * Needs: the claim requires the starting materials to have existed under those conditions. Distinguish a needed assumption from statements that are true but irrelevant.
* Q3 · 5C OCH S4 Easy · ✓
   * Needs: Rf = spot distance ÷ solvent-front distance, both measured from the baseline. Rf is always between 0 and 1, so any answer above 1 is impossible.
* Q4 · 5C OCH S4 Difficult · Partial
   * Needs:
      * the reaction is E1 and goes through a carbocation;
      * tertiary alcohols dehydrate most easily;
      * one water molecule is lost;
      * because the carbocation is planar, both cis and trans alkenes form, so the reaction is not stereospecific.
* Q5 · 5C OCH S1 Moderate · ✓
   * Needs: a peptide bond is an amide, C(=O)–N.

* Q6 · 5D OCH S2 Moderate · ✓
   * Needs: SN2 slows with steric crowding at the carbon being attacked, not at the oxygen. The order is methyl > 1° > 2°, and 3° doesn't react by SN2.
* Q7 · 5D OCH S2 Moderate · ✓
   * Needs:
      * a hydride or methyl shift moves the + charge to a more substituted carbon;
      * products with X on the original carbon are "direct";
      * X on the neighboring, more substituted carbon means a rearrangement happened.
* Q8 · 5C OCH S2 Difficult · ✓
   * Needs:
      * the most volatile compound comes out first;
      * volatility is set by weak intermolecular forces and low mass;
      * an alkene beats an alkyl halide, and an alcohol (which hydrogen-bonds) comes out last.
* Q9 · 5B OCH S2 Difficult · ✓
   * Needs:
      * SN2 inverts the configuration;
      * re-check whether the R/S label flips, since the priorities can change when the new group goes on;
      * count the carbon chain length of the product.
* Q10 · 5D OCH S3 Expert · ✓
   * Needs:
      * label the alcohol oxygen with ¹⁸O;
      * if the label stays in the ester, the acid lost the OH;
      * labeling a hydrogen with D tells you nothing, because acidic H exchange.

Stand-alones Q11–13 (Q10 is listed above)

* Q11 · 4D PHY S1 Moderate · ✓
   * Needs:
      * 1/f = 1/o + 1/i, with distances in metres;
      * power in diopters = 1/f in metres;
      * the image distance is the lens-to-retina distance.
* Q12 · 5E BCH S1 Moderate · Partial
   * Needs:
      * an enzyme stabilizes the transition state, which lowers Ea;
      * it doesn't change ΔG or the equilibrium;
      * binding the substrate too tightly doesn't lower Ea.
* Q13 · 5A GCH S2 Difficult · ✓
   * Needs:
      * adding a strong acid adds H⁺ and shifts the equilibrium left (the common-ion effect);
      * dilution raises percent ionization;
      * an electron-withdrawing Cl makes the acid stronger;
      * a basic indicator drop has no real effect.

* Q14 · 4C PHY S2 Easy · ✓
   * Needs: V = IR, so V is proportional to I when R is fixed.
* Q15 · 4D PHY S2 Difficult · ✓
   * Needs: n = c/v, and n ≥ 1 always.
* Q16 · 4D PHY S1 Expert · ✓
   * Needs: at a fixed color, intensity is proportional to the number of photons per second. Speed, wavelength and polarization don't set it.
* Q17 · 4D PHY S2 Difficult · ✓
   * Needs: E = hf. THz = 10¹² Hz. Multiply the powers of ten carefully.

* Q18 · 4B PHY S1 Moderate · ✓
   * Needs: substitute one definition into the other, then isolate the variable. Multiply through by the fraction's denominator.
* Q19 · 4B GCH S1 Moderate · ✓
   * Needs:
      * a typical healthy adult is about 120/80 mmHg;
      * pulse pressure = systolic − diastolic;
      * 1 atm = 760 mmHg;
      * % = value ÷ 760 × 100.
* Q20 · 4E PHY S2 Moderate · ✓
   * Needs:
      * n = time ÷ half-life;
      * remaining = (1/2)ⁿ;
      * decayed = 1 − remaining.
* Q21 · 4A PHY S4 Expert · Partial
   * Needs:
      * turn the volume and time into a flow rate in the graph's units;
      * read the power at that flow from the graph;
      * W = P × t, with t in seconds.

* Q22 · 5D BCH S2 Expert · ✓
   * Needs:
      * oxidizing Cys thiols forms disulfide bonds, which are covalent;
      * bonds between different molecules are intermolecular;
      * a reducing agent breaks them.
* Q23 · 5D BCH S2 Expert · Partial
   * Needs:
      * charged side chains (Asp −, Glu −, Lys +, Arg +, His) can bind electrostatically;
      * Gly has no side chain;
      * Cys belongs to the cross-linking region, so match each residue to its labeled region.
* Q24 · 5D BCH S2 Difficult · Partial
   * Needs:
      * side-chain identities: Ser is a primary alcohol, Thr a secondary alcohol, Tyr a phenol, Ala a methyl;
      * phosphorylation goes on an –OH;
      * read the passage's description of the residue (a primary alcohol).
* Q25 · 5D BCH S3 Moderate · ✓
   * Needs:
      * side chains whose charge changes with pH;
      * charged chains repel each other, and neutral ones can pack together;
      * compare the pH with each side chain's pKa.

Stand-alones Q26–29

* Q26 · 4B BIO S1 Moderate · ✓
   * Needs: flow Q = A·v is the same at every level, and the capillaries have the largest total cross-sectional area, so v is smallest there.
* Q27 · 4E GCH S4 Moderate · ✓
   * Needs:
      * a horizontal boundary means the equilibrium doesn't depend on pH;
      * a vertical boundary means no electrons are transferred;
      * going higher on the diagram means more oxidized.
* Q28 · 5B GCH S1 Moderate · ✓
   * Needs: 6 bonding domains → d²sp³ (equivalently sp³d²). 4 → sp³, 5 → sp³d.
* Q29 · 4B GCH S1 Difficult · ✓
   * Needs:
      * particle volume is negligible and there are no intermolecular forces;
      * 22.4 L/mol holds at STP (0 °C), not 25 °C.

* Q30 · 4D OCH S2 Difficult · ✓
   * Needs: pigments with different absorption peaks let the brain compare their responses, which is how it detects different colors.
* Q31 · 5B GCH S2 Difficult · ✓
   * Needs:
      * a nonpolar ligand needs a hydrophobic pocket lined with Leu, Ile, Val and Phe;
      * charged or polar linings don't fit.
* Q32 · 5E BCH S1 Moderate · ✓
   * Needs:
      * the kinase transfers the γ (terminal) phosphate of ATP;
      * the kinase is the enzyme, not the source.
* Q33 · 5B GCH S1 Easy · ✓
   * Needs:
      * the C=C carbons are sp² and trigonal planar;
      * cis/trans isomers exist because a double bond can't rotate.

* Q34 · 5E BCH S1 Moderate · ✓
   * Needs:
      * lipases hydrolyze the ester bonds of triacylglycerols, giving fatty acids;
      * pancreatic lipase cuts at positions 1 and 3, leaving a 2-monoacylglycerol.
* Q35 · 5D BCH S2 Expert · ✓
   * Needs:
      * charge of each side chain at pH 7: Arg/Lys +1, Asp/Glu −1, His ~0, the others 0;
      * add up (new − old) over all the substitutions.
* Q36 · 5D BCH S4 Easy · ✓
   * Needs:
      * compare the activity each variant keeps with the wild type's;
      * reject claims the data don't show, such as "all activity is lost".
* Q37 · 5A GCH S2 Difficult · ✓
   * Needs: a change of Δ pH units is a factor of 10^Δ in [H⁺]. Lower pH means more H⁺.

* Q38 · 5D BCH S1 Difficult · Partial
   * Needs:
      * number the glucose ring: C1 is anomeric, C2–C4 are in the ring, C5 is bonded to the ring O, and C6 is the CH₂OH;
      * find a phosphate by its carbon number;
      * always use the positions the passage states, not the familiar C6.
* Q39 · 5D BCH S1 Difficult · Partial
   * Needs:
      * glycogen synthase makes α-1,4 links;
      * the branching enzyme makes α-1,6;
      * telling α from β: on a Haworth projection, see whether the C1 bond is on the same face as CH₂OH (β) or opposite it (α).
* Q40 · 5D BCH S1 Moderate · Partial
   * Needs:
      * UDP is uridine diphosphate, and uridine contains ribose;
      * deoxyribose is found in DNA nucleotides such as dTTP.
* Q41 · 5E BCH S3 Expert · ✓
   * Needs:
      * a phosphatase removes phosphate, so the ³²P signal drops;
      * the ¹⁴C in the sugar backbone stays.
* Q42 · 4E PHY S2 Difficult · ✓
   * Needs:
      * β⁻ decay keeps A the same and raises Z by 1;
      * ¹⁴C → ¹⁴N and ³²P → ³²S.
* Q43 · 5D BCH S1 Expert · ✓
   * Needs: branch points are α-1,6 bonds. Fewer branches means fewer α-1,6 bonds.

Stand-alones Q44–47

* Q44 · 5A GCH S2 Difficult · Partial
   * Needs:
      * HCl and H₂SO₄ (first proton) are strong acids;
      * each successive Ka of a polyprotic acid is much smaller, since it is harder to remove H⁺ from a more negative ion;
      * so HPO₄²⁻ is the weakest acid.
* Q45 · 4D PHY S2 Expert · ✓
   * Needs:
      * 1/f = 1/o + 1/i, then m = −i/o;
      * with the object at 3f, the image is at 1.5f, so |m| = 1/2 and the image is inverted.
* Q46 · 4E PHY S1 Moderate · ✓
   * Needs: a photon, with no change in A or Z. α is ⁴He, β⁻ is an electron, β⁺ is a positron.
* Q47 · 5E GCH S1 Moderate · ✓
   * Needs:
      * spontaneous means ΔG < 0;
      * a gas forming from a solid or solution means ΔS > 0;
      * check against ΔG = ΔH − TΔS.

* Q48 · 4E GCH S1 Moderate · Partial
   * Needs:
      * add the steps, then cancel species that appear on both sides (catalysts and intermediates);
      * check that atoms and charge balance;
      * a catalyst is used and then regenerated, while an intermediate is made and then used up.
* Q49 · 5E GCH S2 Moderate · ✓
   * Needs:
      * a converter is a heterogeneous solid catalyst;
      * it oxidizes CO → CO₂ and unburned hydrocarbons → CO₂ + H₂O;
      * it reduces NOₓ → N₂.
* Q50 · 5E GCH S3 Moderate · ✓
   * Needs: it's in the same phase as the product, so the product is contaminated. Catalysts don't shift equilibrium.
* Q51 · 5E GCH S3 Moderate · ✓
   * Needs:
      * more exposed surface area means a faster rate;
      * the mass is unchanged;
      * when a cube is split into smaller cubes, the surface area grows by the ratio of the edge lengths.

* Q52 · 4C PHY S3 Moderate · ✓
   * Needs:
      * I = V/R, so lower the resistance;
      * a thinner or longer wire, or a hotter metal, raises R;
      * lower ion concentrations lower the cell voltage.
* Q53 · 4C GCH S2 Difficult · ✓
   * Needs: if the metal is oxidized more easily than H₂ (E° < 0), it is oxidized and H⁺ is reduced to H₂.
* Q54 · 4E GCH S2 Difficult · ✓
   * Needs:
      * the metal with the lower E° is oxidized;
      * balance the electrons: Al gives 3e⁻ and Cu²⁺ takes 2e⁻, so the coefficients are 2 Al and 3 Cu²⁺.
* Q55 · 4C GCH S2 Expert · ✓
   * Needs:
      * E°cell = E°cathode − E°anode;
      * the cathode is the electrode with the higher reduction potential;
      * positive means spontaneous.
* Q56 · 4C PHY S2 Expert · ✓
   * Needs: I = V/R. Take R from the passage, and convert mΩ.

Stand-alones Q57–59

* Q57 · 5A GCH S2 Moderate · ✓
   * Needs:
      * adding the common ion raises Q above Ksp;
      * the equilibrium shifts left and the salt precipitates;
      * Ksp itself doesn't change.
* Q58 · 5A GCH S2 Difficult · ✓
   * Needs: V = n ÷ M, in litres. Convert to mL, and convert grams to moles first if needed.
* Q59 · 4A PHY S1 Expert · ✓
   * Needs:
      * W = J/s = kg·m²·s⁻³;
      * kg·m²·s⁻² is energy (J), not power;
      * force × distance ÷ time is power.

Summary

* Answers: all 59 PE1 cards have correct answers.
* Matches: 49 teach exactly what the real question needs.
* Partial: 10 (Q4, 12, 21, 23, 24, 38, 39, 40, 44, 48) have correct answers, but the real question needs a fact or step the card doesn't teach. Those facts are listed above, and the step-1 flashcards for these questions must include them.
* Card wording: no card needs its wording changed. The gaps are filled by the new flashcards.
