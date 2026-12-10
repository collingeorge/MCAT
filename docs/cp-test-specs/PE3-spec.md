PE3 Chem/Phys: what each question needs
What this is: the spec for the step-1 flashcards built from AAMC Practice Exam 3, Chem/Phys section.
How I checked it:

* I checked each of the 59 questions against the real AAMC question in the AAMC review on 2026-11-15, one by one.
* Everything below is in my own words. No AAMC wording, numbers or answer choices are copied.
* 10 Dec 2026: the per-question "Asked" summaries, passage topics and question-specific summary notes were removed, so this file no longer describes the AAMC questions. The flashcard test reads only the labels and the Needs lists.

Codes on each line:

* Category: the AAMC content category, e.g. 5D.
* Discipline: OCH organic chemistry, GCH general chemistry, BCH biochemistry, PHY physics, BIO biology.
* Skill: S1–S4 are the AAMC scientific-reasoning skills 1–4.
* Difficulty: AAMC's own label: Easy, Moderate, Difficult or Expert.

Card match: whether the existing `pe3-cp:N` card in `qb-aamc-fl.js` teaches what the real question needs.

* ✓ = the card teaches the same idea and asks it the same way.
* Partial = the card's answer is right, but the real question needs a fact or step the card doesn't teach. The flashcards for that question must add the items listed.

Each question gets one flashcard per item in its "Needs" list.

* Q1 · 5D OCH S2 Easy · Partial
   * Needs:
      * in an aldol, an α-carbon (the nucleophile, as its enolate) bonds to the other carbonyl carbon;
      * after dehydration, the C=C sits between the former α-carbon and the former carbonyl carbon, conjugated with C=O;
      * number the chain, then track each carbon by its neighbors, such as the carbon next to a quaternary carbon.
* Q2 · 5B OCH S2 Moderate · ✓
   * Needs: under equilibrium (thermodynamic) conditions, the major product is the more stable one. Under kinetic conditions, the major product is the one that forms faster.
* Q3 · 5D OCH S2 Difficult · ✓
   * Needs:
      * aldol addition gives a β-hydroxy carbonyl compound;
      * dehydration would give the α,β-unsaturated carbonyl instead.
* Q4 · 5D OCH S2 Difficult · Partial
   * Needs:
      * Michael addition puts the enolate onto the β-carbon of an α,β-unsaturated carbonyl;
      * an intramolecular aldol and dehydration then close a six-membered ring;
      * an added group that doesn't react rides along unchanged, so find where it ends up in the ring.

* Q5 · 4C PHY S2 Difficult · ✓
   * Needs:
      * Q = CV;
      * U = ½CV² = ½QV;
      * when fully charged, no current flows, so internal resistance doesn't matter;
      * mF = 10⁻³ F.
* Q6 · 4D PHY S1 Moderate · ✓
   * Needs: moving toward the source raises the heard frequency, and moving away lowers it.
* Q7 · 4A PHY S2 Expert · ✓
   * Needs:
      * at constant speed, the driving force equals the resistance;
      * P = F·v.
* Q8 · 4A PHY S4 Expert · ✓
   * Needs:
      * the braking force is proportional to speed, so the slowing is exponential: steep at first, then flattening;
      * a constant force would give a straight line.

Stand-alones Q9–12

* Q9 · 5B OCH S3 Expert · ✓
   * Needs:
      * heats of combustion: the isomer that releases less heat is more stable;
      * boiling points, UV spectra and mass-spec patterns don't measure stability.
* Q10 · 5D OCH S3 Expert · ✓
   * Needs:
      * H on N or O exchanges with solvent water;
      * H on carbon, such as an aromatic C–H, doesn't exchange, so it keeps the label.
* Q11 · 4B GCH S2 Moderate · ✓
   * Needs:
      * n = PV/RT;
      * particles = n × N_A;
      * T must be in kelvin.
* Q12 · 5A GCH S4 Moderate · ✓
   * Needs:
      * Kb = Kw/Ka of its conjugate acid;
      * compare the ion's Ka with its Kb: whichever is larger wins.

* Q13 · 4E GCH S1 Moderate · ✓
   * Needs:
      * convert each reactant to moles;
      * divide by its coefficient: the smallest value is limiting;
      * reactant left over at the end shows that it was in excess.
* Q14 · 5E GCH S1 Difficult · ✓
   * Needs:
      * Ea = energy of the transition state (activated complex) − energy of the reactants;
      * ΔH = products − reactants.
* Q15 · 4E GCH S2 Moderate · Partial
   * Needs:
      * Zn is [Ar]3d¹⁰4s²: filled 3d and filled 4s;
      * Zn²⁺ loses the 4s electrons first, giving [Ar]3d¹⁰;
      * "half-filled" would mean d⁵ or s¹.
* Q16 · 4E GCH S1 Difficult · ✓
   * Needs: the oxidation states change (Zn 0 → +2, I 0 → −1), so it is redox.

* Q17 · 4B GCH S1 Easy · ✓
   * Needs:
      * K = °C + 273;
      * °F → °C: subtract 32, then × 5/9.
* Q18 · 4A PHY S4 Difficult · ✓
   * Needs:
      * one period = one full repeat, the on time plus the off time;
      * f = 1/T.
* Q19 · 4D PHY S2 Expert · ✓
   * Needs:
      * E = hc/λ;
      * the shortest λ gives the largest E;
      * nm = 10⁻⁹ m.
* Q20 · 4C PHY S1 Moderate · ✓
   * Needs:
      * field lines are parallel and evenly spaced everywhere between the plates;
      * they point from + to −.

* Q21 · 5A GCH S2 Moderate · ✓
   * Needs:
      * mass = concentration (g/L) × volume (L);
      * μL = 10⁻⁶ L;
      * if the concentration is in M, convert through the molar mass.
* Q22 · 5E BCH S1 Easy · Partial
   * Needs:
      * glucose oxidase oxidizes glucose, so it is an oxidoreductase;
      * the six enzyme classes, and what each one does (oxidoreductase, transferase, hydrolase, lyase, isomerase, ligase).
* Q23 · 4C GCH S2 Difficult · ✓
   * Needs:
      * mol glucose = mol e⁻ ÷ 2 (2 e⁻ per glucose);
      * × molar mass;
      * if charge is given, mol e⁻ = Q/F first.
* Q24 · 5E BCH S1 Difficult · ✓
   * Needs:
      * glucose oxidase uses bound FAD;
      * FAD accepts 2 H and becomes FADH₂.

Stand-alones Q25–28

* Q25 · 5D BCH S1 Moderate · ✓
   * Needs:
      * steroids have four fused rings (three six-membered and one five-membered);
      * pick out that skeleton among the drawn structures.
* Q26 · 5A GCH S3 Expert · ✓
   * Needs:
      * pH = pKa + log([base]/[acid]);
      * to lower the pH, raise the share of the acid form (H₂PO₄⁻, the monosodium salt);
      * the buffer is best at pH = pKa.
* Q27 · 5D OCH S2 Difficult · Partial
   * Needs:
      * forming a peptide bond releases one H₂O (condensation), 18 amu;
      * the dipeptide's mass = the sum of the amino acids − 18;
      * the new bond links the carbonyl C of one amino acid to the N of the next.
* Q28 · 5E BCH S3 Difficult · Partial
   * Needs:
      * measure initial rates under steady state;
      * keep the pH constant;
      * keep [E] much less than [S];
      * letting the reaction reach equilibrium is not wanted, because rates must be initial.

* Q29 · 5E BCH S2 Difficult · ✓
   * Needs:
      * add the steps;
      * cancel the enzyme-bound FAD/FADH₂, which is regenerated;
      * check atoms and charge.
* Q30 · 5D OCH S2 Expert · ✓
   * Needs: R–C(=O)–N(OH)–R′, an amide whose N carries an OH.
* Q31 · 5E BCH S2 Difficult · ✓
   * Needs: with equal availability, the ratio of rates = the ratio of rate constants at that pH.
* Q32 · 4E GCH S1 Expert · ✓
   * Needs:
      * the species that gains electrons is reduced;
      * O₂ → H₂O₂ or H₂O lowers O's oxidation state from 0 to −1 or −2;
      * cofactors that are regenerated are not net changed.

(Q33–34 continue passage 6.)

* Q33 · 5D OCH S1 Moderate · Partial
   * Needs:
      * Lys, Arg and His are basic and hydrophilic;
      * Asp and Glu are acidic;
      * Leu, Ile, Val and Phe are nonpolar;
      * Arg's side chain is +1 at pH 7.4.
* Q34 · 5A GCH S2 Difficult · ✓
   * Needs: pOH = 14 − pH, and [OH⁻] = 10^−pOH.

* Q35 · 5E BCH S2 Difficult · ✓
   * Needs: removing H• (H⁺ + e⁻) from Ar–OH gives a phenoxyl radical, Ar–O•.
* Q36 · 5D OCH S1 Moderate · Partial
   * Needs:
      * a peroxidase acts on phenols;
      * Tyr has a phenol side chain;
      * Lys is an amine, Leu an alkyl, Gln an amide.
* Q37 · 5D BCH S2 Difficult · ✓
   * Needs: Ca²⁺ binds the oxygen atoms of carboxylates (Asp, Glu) and of carbonyls.
* Q38 · 5D BCH S1 Moderate · Partial
   * Needs:
      * HRP's cofactor is heme, whose porphyrin ring is built from four pyrrole rings (five-membered, with one N each);
      * imidazole (two N) is His's side chain, which binds the heme iron;
      * tell pyrrole, imidazole and pyridine apart by ring size and N count.
* Q39 · 4C PHY S2 Expert · ✓
   * Needs: ρ = 1/σ, with units Ω·cm ↔ (Ω·cm)⁻¹. Pick the right value from the passage.

* Q40 · 5E BCH S1 Difficult · ✓
   * Needs:
      * moving a methyl group onto a molecule is a transferase;
      * oxidizing CH₃ → CH₂OH with O₂ is an oxidoreductase.
* Q41 · 5D BCH S2 Moderate · ✓
   * Needs:
      * K = [unfolded]/[native] for native → unfolded;
      * ΔG°′ = −RT ln K;
      * use ln, not e.
* Q42 · 5D BCH S4 Difficult · ✓
   * Needs:
      * a steeper, narrower transition means more cooperative;
      * read each curve's steepness and match it to that molecule's pK.
* Q43 · 5D BCH S4 Difficult · ✓
   * Needs: a lower pKa means the cytosine is protonated less readily, so the structure is less stable at a given pH. Read which modification lowered the pK.
* Q44 · 5D BIO S1 Moderate · ✓
   * Needs:
      * pair each base (A↔T, G↔C);
      * a base absent from the template means its partner is absent from the complement.

Stand-alones Q45–48

* Q45 · 5C BCH S3 Difficult · ✓
   * Needs:
      * a protein is positive when pH < pI and negative when pH > pI;
      * a cation exchanger (negative beads) binds the positive proteins;
      * an anion exchanger binds the negative ones.
* Q46 · 5C BCH S2 Moderate · ✓
   * Needs: a polysaccharide is full of –OH groups, so the interaction is hydrogen bonding.
* Q47 · 4E GCH S1 Easy · ✓
   * Needs: ionization energy rises up a group and across a period; F is highest, because it is the smallest atom.
* Q48 · 4A PHY S4 Moderate · ✓
   * Needs:
      * from rest with constant acceleration, d = ½at², so d ∝ t² (a parabola);
      * a constant velocity gives a straight line.

* Q49 · 4D PHY S1 Expert · ✓
   * Needs: frequency is fixed by the source and doesn't change. Speed, wavelength and amplitude can change.
* Q50 · 4B PHY S2 Difficult · ✓
   * Needs:
      * Q = A × v;
      * get the area from the passage (πr² if the diameter is given);
      * convert mm/s to μm/s.
* Q51 · 4D PHY S2 Expert · ✓
   * Needs: λ = v/f, using the frequency from the passage. MHz = 10⁶ Hz.
* Q52 · 4B PHY S2 Difficult · ✓
   * Needs:
      * Av = n·a·u, so u = Av/(na);
      * the total area is larger, so the speed is smaller.

* Q53 · 5A GCH S2 Moderate · ✓
   * Needs:
      * Ksp = [Ca²⁺][CO₃²⁻];
      * solids are left out;
      * each concentration is raised to the power of its coefficient (1 here).
* Q54 · 4E GCH S1 Easy · Partial
   * Needs:
      * the group names: alkali metals (group 1), alkaline earth metals (group 2), halogens (17), noble gases (18), metalloids;
      * group 2 forms 2+ ions, and its big jump in ionization energy comes after the 2nd electron.
* Q55 · 5E GCH S1 Moderate · ✓
   * Needs: ΔG° = −RT ln K; ΔG° < 0 means K > 1.
* Q56 · 5E GCH S2 Easy · ✓
   * Needs:
      * Le Châtelier: adding a product (Na⁺) shifts the equilibrium left;
      * solids such as the resin don't shift it.

Stand-alones Q57–59

* Q57 · 5B GCH S1 Easy · Partial
   * Needs:
      * count the electron domains on the central atom;
      * 6 bonds and 0 lone pairs is octahedral (SF₆);
      * 4 bonds + 2 lone pairs is square planar (XeF₄);
      * 3 bonds + 2 lone pairs is T-shaped (BrF₃);
      * 4 bonds is tetrahedral (CBr₄).
* Q58 · 4B PHY S2 Difficult · ✓
   * Needs: P = ρgh, so h = P/(ρg), about 10 m for water at 1 atm.
* Q59 · 4E GCH S1 Moderate · ✓
   * Needs:
      * carbon (diamond, graphite) bonds covalently to several neighbors in a network;
      * N₂ and O₂ are molecules;
      * P and I are not in period 2.

Summary

* Answers: all 59 PE3 cards have correct answers.
* Matches: 48 teach exactly what the real question needs.
* Partial: 11 (Q1, 4, 15, 22, 27, 28, 33, 36, 38, 54, 57) have correct answers, but the real question needs a fact or step the card doesn't teach. Those facts are listed above, and the step-1 flashcards for these questions must include them.
