// C/P weak-spot drill (the user, 2026-12-01): 30 questions, 3 for each question type missed on Chem/Phys Quiz 2.
// Stems follow the AAMC question patterns used in the site's quizzes; only names and numbers change.
// Exam mode: answer in any order, mark, review, highlight; feedback and topic scores after ending. Nothing is stored.
(function () {
'use strict';
var PT = [['1','2','13','14','15','16','17','18'],['H','','','','','','','He'],['Li','Be','B','C','N','O','F','Ne'],['Na','Mg','Al','Si','P','S','Cl','Ar'],['K','Ca','Ga','Ge','As','Se','Br','Kr'],['Rb','Sr','In','Sn','Sb','Te','I','Xe']];
document.getElementById('pt').innerHTML = PT.map(function (r, i) { return r.map(function (x) { return '<div' + (i === 0 ? ' class="h"' : '') + '>' + (x || '&nbsp;') + '</div>'; }).join(''); }).join('');

var P = [
{t: 'The Electrical Properties of Peripheral Nerves', h:
'<p>The peripheral nervous system carries signals between the central nervous system and the limbs. Each axon is bathed in extracellular fluid that contains dissolved Na<sup>+</sup> (145 mM), Cl<sup>−</sup> (110 mM), K<sup>+</sup> (5 mM), and trace amounts of Li<sup>+</sup> and I<sup>−</sup> from the diet. The inside of a resting axon is at −70 mV relative to the outside.</p>' +
'<p>Researchers found a narrow, always-open pore, Channel Y, in the axon membrane. Its selectivity filter excludes every dissolved substance except the smallest.</p>' +
'<p>Nerve damage is diagnosed with a nerve conduction velocity (NCV) test. A stimulating electrode delivers a brief 100 V pulse to the skin over a nerve, and a recording electrode farther along the arm detects the voltage change when the impulse arrives. The recording system can detect time delays no shorter than 0.5 ms. Typical results are shown in Table 1.</p>' +
'<div class="tw"><table><caption>Table 1 Conduction speeds of arm nerves</caption><tr><th>Nerve</th><th>Conduction speed (m/s)</th><th>Axon diameter (μm)</th></tr><tr><td>Ulnar, healthy</td><td>60</td><td>12</td></tr><tr><td>Median, healthy</td><td>50</td><td>10</td></tr><tr><td>Ulnar, damaged</td><td>20</td><td>12</td></tr></table></div>'},
{t: 'Blood Pressure in Three Patients', h:
'<p>Blood pressure is reported as the systolic pressure over the diastolic pressure (P<sub>s</sub>/P<sub>d</sub>). The systolic pressure is the peak pressure during ventricular contraction, and the diastolic pressure is the lowest pressure between beats. Pulse pressure is P<sub>p</sub> = P<sub>s</sub> − P<sub>d</sub>, and mean arterial pressure is P<sub>MAP</sub> = P<sub>d</sub> + P<sub>p</sub>/3.</p>' +
'<p>A clinic recorded the values in Table 1 during routine visits. Standard atmospheric pressure is 760 mmHg.</p>' +
'<div class="tw"><table><caption>Table 1 Patient measurements</caption><tr><th>Patient</th><th>Blood pressure (mmHg)</th><th>Heart rate (beats/min)</th></tr><tr><td>1</td><td>130/92</td><td>72</td></tr><tr><td>2</td><td>160/84</td><td>88</td></tr><tr><td>3</td><td>200/86</td><td>96</td></tr></table></div>'},
{t: 'Two Routes to Aryl Alcohols', h:
'<p>Compound A (Ar–CH(OH)–CH<sub>2</sub>CH<sub>3</sub>) and Compound B (Ar–CH<sub>2</sub>–CH(OH)–CH<sub>3</sub>), where Ar = 4-CH<sub>3</sub>OC<sub>6</sub>H<sub>4</sub>, may be prepared by the two methods described here.</p>' +
'<p>In the first method, the epoxide 4-methoxystyrene oxide (Compound C) reacts with methylmagnesium bromide. When Compound C is allowed to drip slowly into a solution of methylmagnesium bromide (“normal addition”), the major product is Compound A. However, when a solution of methylmagnesium bromide is allowed to drip slowly into a solution of Compound C (“inverse addition”), Compound B is the major product.</p>' +
'<p>In the second method, the appropriate ketone substrate is reduced by sodium borohydride. Compound D (Ar–CO–CH<sub>2</sub>CH<sub>3</sub>) yields Compound A, and Compound E (Ar–CH<sub>2</sub>–CO–CH<sub>3</sub>) yields Compound B.</p>' +
'<p>In two related experiments, inverse addition of ethylmagnesium bromide to styrene oxide (Compound F) gave Compound G, C<sub>6</sub>H<sub>5</sub>–CH<sub>2</sub>–CH(OH)–CH<sub>2</sub>CH<sub>3</sub>, and inverse addition of phenylmagnesium bromide to 4-chlorostyrene oxide (Compound H) gave Compound J, 4-ClC<sub>6</sub>H<sub>4</sub>–CH<sub>2</sub>–CH(OH)–C<sub>6</sub>H<sub>5</sub>.</p>'},
{t: 'Mismatches Made by a DNA Polymerase', h:
'<p>A DNA polymerase from a thermophilic bacterium copies DNA at 75°C. Its active site holds two divalent metal ions, normally Mg<sup>2+</sup>, which are held in place by the carboxylate side chains of Asp410 and Asp610. Other divalent ions such as Mn<sup>2+</sup> and Co<sup>2+</sup> can take the place of Mg<sup>2+</sup> with lower fidelity, but monovalent ions cannot support catalysis.</p>' +
'<p>Copying errors arise when a base adopts a rare tautomer. Guanine, thymine, uracil and hypoxanthine can each exist in a keto or an enol form, and adenine and cytosine can each exist in an amino or an imino form. Under physiological conditions one form of each base strongly predominates, and that form makes the normal Watson–Crick hydrogen bonds. When the rare enol form of thymine pairs with guanine, the mismatched pair has the shape of a Watson–Crick pair and escapes proofreading.</p>'},
{t: 'Photochemical Labeling of Trp Residues', h:
'<p>Under UV light, chloroform (CHCl<sub>3</sub>) forms trichloromethyl radicals that add to the indole ring of tryptophan. Only Trp residues that are exposed to the solvent react. Researchers irradiated the enzyme cellulase in CHCl<sub>3</sub>-saturated buffers and measured the percent of each Trp residue that was modified (Table 1). Buffer A is sodium phosphate, pH 7.0; Buffer B is ammonium acetate, pH 7.0; Buffer C is Tris-HCl, pH 8.0. Cellulase unfolds above 70°C.</p>' +
'<div class="tw"><table><caption>Table 1 Percent of each Trp residue modified</caption><tr><th>Residue</th><th>Buffer A, 25°C</th><th>Buffer B, 25°C</th><th>Buffer C, 25°C</th><th>Buffer A, 75°C</th></tr>' +
'<tr><td>W28</td><td>5</td><td>4</td><td>64</td><td>88</td></tr><tr><td>W62</td><td>62</td><td>8</td><td>9</td><td>90</td></tr><tr><td>W63</td><td>12</td><td>10</td><td>7</td><td>85</td></tr><tr><td>W108</td><td>0</td><td>0</td><td>0</td><td>80</td></tr><tr><td>W111</td><td>7</td><td>58</td><td>10</td><td>87</td></tr><tr><td>W123</td><td>9</td><td>11</td><td>6</td><td>92</td></tr></table></div>'}
];

var SIZE = 'Rule to reuse (read it off the periodic table): + ions are smaller than − ions; higher up = smaller; same row, more + charge = smaller.';
var DIST = 'Rule to reuse: distance = speed × time. The shortest detectable time gives the closest distance. Speed × ms, then ÷ 1000 (decimal 3 places left).';
var PULSE = 'Rule to reuse: Pp = top − bottom. 76 mmHg = 10% of 760; 38 = 5%; 152 = 20%.';
var IONS = 'Rule to reuse: ion concentration = salt molarity × how many of that ion are in the formula (the subscript; for a group in parentheses, the number outside).';
var BUF = 'Rule to reuse: pH = pKa when the acid and base forms are 1 : 1. pH too high → add more of the acid form. pH too low → add more of the base form. Water dilutes both forms equally, so the pH does not change.';
var IR = 'Rule to reuse: a broad band at 3000–4000 cm⁻¹ = O–H (alcohol). A strong, sharp band near 1700 cm⁻¹ = C=O.';
var GRIG = 'Rule to reuse: a Grignard (RMgBr) adds its R group to a C=O carbon, which becomes the C–OH carbon. To find the intermediate, take R off the OH carbon and turn C–OH back into C=O.';
var TAUT = 'Rule to reuse: the passage says the rare forms cause mismatches. The common forms are keto (C=O) for G, T, U and hypoxanthine, and amino (–NH₂) for A and C.';
var METAL = 'Rule to reuse: the passage says the pocket needs a divalent (2+) ion. Group 1 metals (Li, Na, K) only form 1+ ions, so they are out.';
var TRP = 'Rule to reuse: selectively modified = one big number in that column while every other number is small. If everything is high (unfolded protein), nothing is selective.';

var Q = [
[0,'Ion size','Channel Y transmits only the smallest substances dissolved in the extracellular fluid through the axon membrane. Which substance does Channel Y transmit?',['Chloride ions','Potassium ions','Lithium ions','Iodide ions'],2,'Cl⁻ and I⁻ are − ions → big → out.\nK⁺ and Li⁺: Li is higher on the table → smaller.\n'+SIZE],
[0,'Distance = speed × time','What is the closest distance the electrodes used in an NCV test can be placed on a patient\'s arm in order to measure the voltage change as a response to the stimulus in a healthy ulnar nerve?',['0.003 m','0.03 m','0.3 m','3 m'],1,'Speed 60 m/s; shortest time 0.5 ms.\n60 × 0.5 = 30 → ÷ 1000 = 0.03 m.\nDecoys: 100 V and the diameters.\n'+DIST],
[0,'Distance = speed × time','What is the closest distance the electrodes used in an NCV test can be placed on a patient\'s arm in order to measure the voltage change as a response to the stimulus in a healthy median nerve?',['0.025 m','0.25 m','2.5 m','100 m'],0,'50 × 0.5 = 25 → ÷ 1000 = 0.025 m.\n100 m is 50 ÷ 0.5 (divided instead of multiplied).\n'+DIST],
[0,'Distance = speed × time','What is the closest distance the electrodes used in an NCV test can be placed on a patient\'s arm in order to measure the voltage change as a response to the stimulus in a damaged ulnar nerve?',['0.001 m','0.004 m','0.01 m','0.1 m'],2,'20 × 0.5 = 10 → ÷ 1000 = 0.01 m.\n'+DIST],
[1,'Pulse pressure %','What percentage of standard atmospheric pressure is the pulse pressure of Patient 1?',['5%','12%','17%','50%'],0,'130 − 92 = 38 mmHg.\n38 is half of 76 (10%) → 5%.\n'+PULSE],
[1,'Pulse pressure %','What percentage of standard atmospheric pressure is the pulse pressure of Patient 2?',['6%','10%','21%','32%'],1,'160 − 84 = 76 mmHg → 10%.\n21% uses 160 alone.\n'+PULSE],
[1,'Pulse pressure %','What percentage of standard atmospheric pressure is the pulse pressure of Patient 3?',['11%','13%','15%','26%'],2,'200 − 86 = 114 mmHg = 76 + 38 → 10% + 5% = 15%.\n26% uses 200 alone; 11% uses 86 alone.\n'+PULSE],
[-1,'Ion size','Which of these ions has the smallest radius?',['F⁻','Na⁺','Mg²⁺','Al³⁺'],3,'F⁻ is a − ion → out.\nNa, Mg and Al are in the same row → the most + charge is smallest → Al³⁺.\n'+SIZE],
[-1,'Ion size','Which of these ions has the smallest radius?',['Cl⁻','K⁺','Na⁺','Br⁻'],2,'Cl⁻ and Br⁻ are − ions → out.\nNa is higher on the table than K → Na⁺.\n'+SIZE],
[-1,'Ion concentration','What is the concentration of Cl⁻ ions in a 0.3 M solution of calcium chloride?',['0.15 M','0.3 M','0.6 M','0.9 M'],2,'CaCl₂ has 2 Cl per formula.\n0.3 M × 2 = 0.6 M.\n'+IONS],
[-1,'Ion concentration','What is the concentration of Na⁺ ions in a 0.2 M solution of sodium sulfate?',['0.1 M','0.2 M','0.4 M','0.8 M'],2,'Na₂SO₄ has 2 Na per formula.\n0.2 M × 2 = 0.4 M.\n'+IONS],
[-1,'Ion concentration','What is the concentration of sulfate ions in a 0.15 M solution of Al₂(SO₄)₃?',['0.05 M','0.15 M','0.30 M','0.45 M'],3,'Al₂(SO₄)₃: the 3 outside the parentheses = 3 sulfates per formula.\n0.15 M × 3 = 0.45 M. (0.30 M counts the Al instead.)\n'+IONS],
[-1,'Buffer pH','The pH of a 2 L carbonate buffer solution was measured as 10.7, but the experimental procedure calls for a pH 10.3 buffer. Which method will adjust the solution to the proper pH? (Note: The pKa values for carbonic acid are 6.4 and 10.3.)',['Add 200 mL distilled, deionized water to dilute the basicity of the buffer.','Alter the ratio of sodium bicarbonate/sodium carbonate added to favor the sodium bicarbonate.','Alter the ratio of sodium bicarbonate/sodium carbonate added to favor the sodium carbonate.','Add a small amount of NaOH to the buffer.'],1,'Required 10.3 = pKa → bicarbonate and carbonate 1 : 1.\nMeasured 10.7 is too high → too much base form (carbonate) → favor the acid form, bicarbonate.\nNaOH would raise the pH further.\n'+BUF],
[-1,'Buffer pH','The pH of a 1 L phosphate buffer solution was measured as 7.6, but the experimental procedure calls for a pH 7.2 buffer. Which method will adjust the solution to the proper pH? (Note: The pKa values for phosphoric acid are 2.1, 7.2, and 12.3.)',['Alter the ratio of sodium dihydrogen phosphate/sodium hydrogen phosphate added to favor the sodium dihydrogen phosphate.','Alter the ratio of sodium dihydrogen phosphate/sodium hydrogen phosphate added to favor the sodium hydrogen phosphate.','Add 200 mL distilled, deionized water to dilute the basicity of the buffer.','Add a small amount of KOH to the buffer.'],0,'Required 7.2 = pKa → 1 : 1.\nMeasured 7.6 is too high → favor the acid form, dihydrogen phosphate (the one with more H).\n'+BUF],
[-1,'Buffer pH','The pH of a 500 mL acetate buffer solution was measured as 4.4, but the experimental procedure calls for a pH 4.8 buffer. Which method will adjust the solution to the proper pH? (Note: The pKa of acetic acid is 4.8.)',['Add 200 mL distilled, deionized water to dilute the acidity of the buffer.','Alter the ratio of acetic acid/sodium acetate added to favor the acetic acid.','Add a small amount of HCl to the buffer.','Alter the ratio of acetic acid/sodium acetate added to favor the sodium acetate.'],3,'Required 4.8 = pKa → 1 : 1.\nMeasured 4.4 is too LOW → too much acid → favor the base form, sodium acetate.\nThis one goes the other way from the carbonate and phosphate questions.\n'+BUF],
[2,'IR bands','The formation of Compound A from Compound D is evident by the appearance of a broad band in what spectral region of the IR spectrum?',['650–1000 cm⁻¹','1000–2000 cm⁻¹','2000–3000 cm⁻¹','3000–4000 cm⁻¹'],3,'D is a ketone; A is an alcohol. The new group is O–H → broad band near 3200–3550 cm⁻¹.\n1000–2000 holds the C=O that disappears, not a new broad band.\n'+IR],
[2,'IR bands','The formation of Compound B from Compound E is evident by the appearance of a broad band in what spectral region of the IR spectrum?',['650–1000 cm⁻¹','1000–2000 cm⁻¹','2000–3000 cm⁻¹','3000–4000 cm⁻¹'],3,'E is a ketone; B is an alcohol → new O–H → 3000–4000.\n'+IR],
[2,'IR bands','The formation of Compound A from Compound C is evident by the appearance of a broad band in what spectral region of the IR spectrum?',['650–1000 cm⁻¹','1000–2000 cm⁻¹','2000–3000 cm⁻¹','3000–4000 cm⁻¹'],3,'C is an epoxide (no O–H); A is an alcohol → new O–H → 3000–4000.\n'+IR],
[2,'Grignard intermediate','To account for the production of Compound B by inverse addition, researchers postulate that Compound C first undergoes a rearrangement into an intermediate. Which of the following structures can be the intermediate?',['Ar–CH(OH)–CH₂OH','Ar–CO–CH₃','Ar–CH₂–CHO','Ar–CH₂–CH₂OH'],2,'B = Ar–CH₂–CH(OH)–CH₃. The CH₃ came from CH₃MgBr.\nTake the CH₃ off the OH carbon and make it C=O → Ar–CH₂–CHO.\nAr–CO–CH₃ + CH₃MgBr would give Ar–C(OH)(CH₃)₂. The diol and the alcohol have no C=O for a Grignard to add to.\n'+GRIG],
[2,'Grignard intermediate','To account for the production of Compound G, researchers postulate that Compound F first undergoes a rearrangement into an intermediate. Which of the following structures can be the intermediate?',['C₆H₅–CH₂–CHO','C₆H₅–CO–CH₃','C₆H₅–CH(OH)–CH₂OH','C₆H₅–CH₂–CH₂OH'],0,'G = C₆H₅–CH₂–CH(OH)–CH₂CH₃. The ethyl came from the Grignard.\nTake it off the OH carbon and make C=O → C₆H₅–CH₂–CHO.\n'+GRIG],
[2,'Grignard intermediate','To account for the production of Compound J, researchers postulate that Compound H first undergoes a rearrangement into an intermediate. Which of the following structures can be the intermediate?',['4-ClC₆H₄–CH(OH)–CH₂OH','4-ClC₆H₄–CH₂–CHO','4-ClC₆H₄–CO–CH₃','4-ClC₆H₄–CH₂–CH₂OH'],1,'J = 4-ClC₆H₄–CH₂–CH(OH)–C₆H₅. The C₆H₅ came from PhMgBr.\nTake it off the OH carbon and make C=O → 4-ClC₆H₄–CH₂–CHO.\nThe ketone would give 4-ClC₆H₄–C(OH)(C₆H₅)–CH₃ instead.\n'+GRIG],
[3,'Tautomers','Which forms of guanine and thymine are favored under physiological conditions?',['The keto form of guanine and the enol form of thymine','The enol form of guanine and the keto form of thymine','The keto form of guanine and the keto form of thymine','The enol form of guanine and the enol form of thymine'],2,'The passage calls enol thymine the RARE form → keto thymine is favored. Guanine works the same way → keto.\n'+TAUT],
[3,'Tautomers','Which forms of adenine and cytosine are favored under physiological conditions?',['The amino form of adenine and the amino form of cytosine','The imino form of adenine and the amino form of cytosine','The amino form of adenine and the imino form of cytosine','The imino form of adenine and the imino form of cytosine'],0,'A and C come in amino or imino forms. The common, Watson–Crick form is amino for both.\n'+TAUT],
[3,'Tautomers','Which forms of hypoxanthine and cytosine are favored under physiological conditions?',['The enol form of hypoxanthine and the amino form of cytosine','The keto form of hypoxanthine and the imino form of cytosine','The enol form of hypoxanthine and the imino form of cytosine','The keto form of hypoxanthine and the amino form of cytosine'],3,'Hypoxanthine is a keto/enol base → keto. Cytosine is an amino/imino base → amino.\n'+TAUT],
[3,'Metal ions','The ionic form of which metal atom is NOT likely to be found in the pocket of a catalytically active thermophilic DNA polymerase?',['Mg','K','Mn','Co'],1,'The pocket needs 2+ ions. Mg²⁺, Mn²⁺ and Co²⁺ are 2+.\nK is in group 1 → only K⁺ (1+) → not found.\n'+METAL],
[3,'Metal ions','The ionic form of which metal atom is NOT likely to be found in the pocket of a catalytically active thermophilic DNA polymerase?',['Na','Mg','Mn','Co'],0,'Na is in group 1 → Na⁺ (1+) → cannot support catalysis.\n'+METAL],
[3,'Metal ions','The ionic form of which metal atom is NOT likely to be found in the pocket of a catalytically active thermophilic DNA polymerase?',['Co','Mn','Li','Mg'],2,'Li is in group 1 → Li⁺ (1+) → out. Co, Mn and Mg form 2+ ions.\n'+METAL],
[4,'Selective modification','Which Trp residue of cellulase can be selectively modified with CHCl₃ in Buffer A at 25°C?',['W28','W62','W108','W123'],1,'Buffer A, 25°C column: W62 = 62%; every other residue ≤ 12%.\n'+TRP],
[4,'Selective modification','Which Trp residue of cellulase can be selectively modified with CHCl₃ in Buffer B at 25°C?',['W62','W63','W111','W123'],2,'Buffer B, 25°C column: W111 = 58%; every other residue ≤ 11%.\n'+TRP],
[4,'Selective modification','Which Trp residue of cellulase can be selectively modified with CHCl₃ in Buffer C at 25°C?',['W28','W63','W108','W111'],0,'Buffer C, 25°C column: W28 = 64%; every other residue ≤ 10%.\nThe 75°C column is high for everything (unfolded), so it is never selective.\n'+TRP]
];

var L = 'ABCD', N = Q.length, LIMIT = 48 * 60, app = document.getElementById('app');
var range = {};
Q.forEach(function (q, i) { if (q[0] < 0) return; var r = range[q[0]] || (range[q[0]] = [i + 1, i + 1]); r[1] = i + 1; });
function ptitle(p) { return 'Passage ' + (p + 1) + ' (Questions ' + range[p][0] + '–' + range[p][1] + ')'; }
var cur = 0, ans = Q.map(function () { return null; }), mark = {}, view = 'q', armed = false, t0 = Date.now(), tEnd = null, hl = P.map(function (p) { return p.h; });
function $(id) { return document.getElementById(id); }
function answered() { return ans.filter(function (a) { return a !== null; }).length; }
function mmss(s) { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
setInterval(function () { var el = $('tm'); if (!el || tEnd) return; var left = LIMIT - (Date.now() - t0) / 1000; el.textContent = left >= 0 ? mmss(left) + ' left' : 'Over by ' + mmss(-left); }, 1000);
function render() { if (view === 'q') return renderQ(); if (view === 'review') return renderReview(); renderDone(); }
function renderQ() {
  var q = Q[cur], p = q[0];
  var left = p < 0 ? '<div class="card pcol" id="pcol"><h2>Question ' + (cur + 1) + '</h2><p>This question is not based on a descriptive passage.</p></div>'
    : '<div class="card pcol" id="pcol"><h2>' + ptitle(p) + '</h2><div class="tools"><button class="btn" id="hlb">Highlight</button><button class="btn" id="clb">Clear highlights</button></div><h3>' + P[p].t + '</h3><div id="pbox">' + hl[p] + '</div></div>';
  app.innerHTML = '<div class="lay">' + left + '<div class="card"><p class="meta" id="qm">Question ' + (cur + 1) + ' of ' + N + ' · ' + answered() + ' answered</p><p class="stem">' + q[2] + '</p>' +
    q[3].map(function (c, k) { return '<button class="c' + (ans[cur] === k ? ' on' : '') + '" data-k="' + k + '" aria-pressed="' + (ans[cur] === k) + '">' + L[k] + '. ' + c + '</button>'; }).join('') +
    '<div class="nav"><button class="btn" id="pv"' + (cur === 0 ? ' disabled' : '') + '>← Previous</button><button class="btn" id="mk" aria-pressed="' + !!mark[cur] + '">⚑ ' + (mark[cur] ? 'Marked' : 'Mark') + '</button><button class="btn" id="rvb">Review</button><button class="btn pri" id="nx">' + (cur + 1 === N ? 'Review and end →' : 'Next →') + '</button></div>' +
    '<p class="note">Select passage text, then tap Highlight. Feedback comes after you end.</p></div></div>';
  Array.prototype.forEach.call(app.querySelectorAll('.c'), function (b) { b.onclick = function () {
    ans[cur] = +b.dataset.k;
    Array.prototype.forEach.call(app.querySelectorAll('.c'), function (x, k) { x.classList.toggle('on', k === ans[cur]); x.setAttribute('aria-pressed', k === ans[cur]); });
    $('qm').textContent = 'Question ' + (cur + 1) + ' of ' + N + ' · ' + answered() + ' answered';
  }; });
  if (p >= 0) {
    var hb = $('hlb'); hb.onpointerdown = function (e) { e.preventDefault(); }; hb.onmousedown = function (e) { e.preventDefault(); };
    hb.onclick = function () {
      var s = window.getSelection(), box = $('pbox'); if (!s.rangeCount || s.isCollapsed) return;
      var r = s.getRangeAt(0); if (!box.contains(r.commonAncestorContainer)) return;
      try { r.surroundContents(document.createElement('mark')); } catch (e) { hlText(r); }
      s.removeAllRanges(); hl[p] = box.innerHTML;
    };
    $('clb').onclick = function () { hl[p] = P[p].h; $('pbox').innerHTML = hl[p]; };
  }
  $('pv').onclick = function () { go(cur - 1); };
  $('mk').onclick = function () { if (mark[cur]) delete mark[cur]; else mark[cur] = true; keep(renderQ); };
  $('rvb').onclick = function () { view = 'review'; armed = false; render(); };
  $('nx').onclick = function () { if (cur + 1 < N) go(cur + 1); else { view = 'review'; armed = false; render(); } };
}
function keep(fn) { var pc = $('pcol'), y = pc ? pc.scrollTop : 0; fn(); pc = $('pcol'); if (pc) pc.scrollTop = y; }
function hlText(r) {
  var w = document.createTreeWalker(r.commonAncestorContainer, NodeFilter.SHOW_TEXT), nodes = [];
  while (w.nextNode()) { var n = w.currentNode; if (r.intersectsNode(n) && n.textContent.trim()) nodes.push(n); }
  nodes.forEach(function (n) {
    var s = 0, e = n.textContent.length; if (n === r.startContainer) s = r.startOffset; if (n === r.endContainer) e = r.endOffset; if (e <= s) return;
    var mid = n.splitText(s); mid.splitText(e - s); var m = document.createElement('mark'); mid.parentNode.insertBefore(m, mid); m.appendChild(mid);
  });
}
function go(i) { if (i < 0 || i >= N) return; var same = view === 'q' && Q[i][0] === Q[cur][0] && Q[i][0] >= 0; cur = i; view = 'q'; if (same) keep(renderQ); else { renderQ(); window.scrollTo(0, 0); } }
function renderReview() {
  var un = N - answered();
  app.innerHTML = '<div class="card"><h2 class="h2">Review</h2><p>' + (N - un) + ' answered · <b>' + un + ' unanswered</b> · ' + Object.keys(mark).length + ' marked. Select a number to go to that question.</p><div class="grid">' +
    Q.map(function (_, i) { return '<button class="cell' + (ans[i] !== null ? ' a' : '') + (mark[i] ? ' m' : '') + '" data-i="' + i + '" aria-label="Question ' + (i + 1) + '">' + (i + 1) + '</button>'; }).join('') + '</div>' +
    '<p class="note">Blue = answered. Yellow outline = marked.</p><div class="nav"><button class="btn" id="bk">Return to question ' + (cur + 1) + '</button><button class="btn pri" id="end">End and see results</button></div></div>';
  Array.prototype.forEach.call(app.querySelectorAll('.cell'), function (b) { b.onclick = function () { go(+b.dataset.i); }; });
  $('bk').onclick = function () { go(cur); };
  $('end').onclick = function (e) { if (un && !armed) { armed = true; e.target.textContent = un + ' unanswered · tap again to end'; return; } tEnd = Date.now(); view = 'done'; render(); window.scrollTo(0, 0); };
}
function renderDone() {
  var score = 0, by = {}, order = [], miss = [];
  Q.forEach(function (q, i) { if (!by[q[1]]) { by[q[1]] = [0, 0]; order.push(q[1]); } by[q[1]][1]++; if (ans[i] === q[4]) { score++; by[q[1]][0]++; } else miss.push('Q' + (i + 1) + ' ' + q[1]); });
  var used = mmss((tEnd - t0) / 1000), tally = order.map(function (k) { return k + ' ' + by[k][0] + '/' + by[k][1]; });
  var msg = 'Weak-spot drill: ' + score + '/' + N + ' in ' + used + '. By topic: ' + tally.join(' · ') + '.' + (miss.length ? ' Missed: ' + miss.join(', ') : '');
  var h = '<div class="card"><p class="score">' + score + ' / ' + N + '</p><p class="meta">Time used ' + used + ' (target 48:00)</p><p class="topics">' + tally.join('<br>') + '</p>' +
    '<p class="note">Copy this to paste into your notes or chat:</p><textarea class="copy" id="msg" rows="4" readonly></textarea><div class="nav"><button class="btn pri" id="cp">Copy result</button><button class="btn" id="again">Retake</button></div></div>';
  var lastP = null;
  Q.forEach(function (q, i) {
    if (q[0] !== lastP) { if (lastP !== null) h += '</div>'; lastP = q[0]; h += '<div class="card gap">' + (q[0] >= 0 ? '<details><summary>' + ptitle(q[0]) + ': show passage</summary><div class="pcol open">' + P[q[0]].h + '</div></details>' : ''); }
    var mine = ans[i];
    h += '<div class="rv"><p class="meta">Q' + (i + 1) + ' · ' + q[1] + ' · ' + (mine === q[4] ? 'Correct' : mine === null ? 'Unanswered' : 'Missed') + '</p><p class="stem">' + q[2] + '</p>' +
      q[3].map(function (c, k) { return '<div class="c' + (k === q[4] ? ' ok' : k === mine ? ' bad' : '') + '">' + L[k] + '. ' + c + (k === mine ? ' (your answer)' : '') + '</div>'; }).join('') + '<p class="exp">' + q[5] + '</p></div>';
  });
  h += '</div>'; app.innerHTML = h; $('msg').value = msg;
  $('cp').onclick = function () { var t = $('msg'), b = $('cp'); (navigator.clipboard ? navigator.clipboard.writeText(msg) : Promise.reject()).then(function () { b.textContent = 'Copied'; }).catch(function () { t.focus(); t.select(); b.textContent = 'Selected, press copy'; }); };
  $('again').onclick = function () { cur = 0; ans = Q.map(function () { return null; }); mark = {}; armed = false; tEnd = null; t0 = Date.now(); hl = P.map(function (p) { return p.h; }); view = 'q'; render(); window.scrollTo(0, 0); };
  $('tm').textContent = 'Done · ' + used;
}
render();
})();
