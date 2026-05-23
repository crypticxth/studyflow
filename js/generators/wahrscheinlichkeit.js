// Wahrscheinlichkeitsrechnung
// Realschulabschluss Hessen Externenprüfung

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function roundDisplay(val) {
  return parseFloat(val.toFixed(2));
}

function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    [a, b] = [b, a % b];
  }
  return a;
}

function simplifyFraction(num, den) {
  const d = gcd(num, den);
  return [num / d, den / d];
}

/**
 * Flexible probability checker:
 * Accepts fractions (1/6, 3/6), decimals (0.167, 0,167), percentages (16.67%, 16,67%)
 */
function checkProbability(userInput, correctNum, correctDen) {
  const input = userInput.trim();
  const correctValue = correctNum / correctDen;

  // Try fraction format: "a/b"
  if (input.includes('/')) {
    const parts = input.split('/');
    if (parts.length === 2) {
      const num = parseFloat(parts[0].trim());
      const den = parseFloat(parts[1].trim());
      if (!isNaN(num) && !isNaN(den) && den !== 0) {
        return Math.abs(num / den - correctValue) < 0.001;
      }
    }
  }

  // Try percentage format: "50%" or "50 %"
  if (input.includes('%')) {
    const numStr = input.replace('%', '').replace(',', '.').trim();
    const val = parseFloat(numStr);
    if (!isNaN(val)) {
      return Math.abs(val / 100 - correctValue) < 0.005;
    }
  }

  // Try decimal format (comma or dot)
  const val = parseFloat(input.replace(',', '.'));
  if (!isNaN(val)) {
    // Could be a percentage entered without % sign (e.g., "50" for 50%)
    if (val > 1 && correctValue <= 1) {
      // Maybe they entered percentage without %
      return Math.abs(val / 100 - correctValue) < 0.005;
    }
    return Math.abs(val - correctValue) < 0.005;
  }

  return false;
}

function formatProbability(num, den) {
  const [sNum, sDen] = simplifyFraction(num, den);
  const decimal = roundDisplay(num / den);
  const percent = roundDisplay((num / den) * 100);
  return `${sNum}/${sDen} (≈ ${decimal} bzw. ${percent}%)`;
}

function generateLeicht() {
  const tasks = [
    () => {
      // Würfel – einfache Wahrscheinlichkeit
      const target = randInt(1, 6);
      return {
        question: `Ein fairer Würfel wird einmal geworfen. Wie groß ist die Wahrscheinlichkeit, eine ${target} zu würfeln?`,
        questionHTML: `Ein fairer Würfel wird einmal geworfen. Wie groß ist die Wahrscheinlichkeit, eine <strong>${target}</strong> zu würfeln?`,
        checkAnswer(userInput) { return checkProbability(userInput, 1, 6); },
        getCorrectAnswer() { return formatProbability(1, 6); },
        hint: 'Laplace-Wahrscheinlichkeit: P = Anzahl günstige Ergebnisse / Anzahl mögliche Ergebnisse.',
        solutionSteps: [
          'Es gibt 6 mögliche Ergebnisse (1, 2, 3, 4, 5, 6).',
          `Davon ist 1 Ergebnis günstig (die ${target}).`,
          'P = 1/6 ≈ 0,17'
        ],
        difficulty: 'leicht',
        isTextProblem: false,
        inputPlaceholder: 'z.B. 1/6 oder 0,17',
        unit: null
      };
    },
    () => {
      // Würfel – gerade/ungerade Zahl
      const type = randInt(0, 1) === 0 ? 'gerade' : 'ungerade';
      return {
        question: `Ein fairer Würfel wird einmal geworfen. Wie groß ist die Wahrscheinlichkeit, eine ${type} Zahl zu würfeln?`,
        questionHTML: `Ein fairer Würfel wird einmal geworfen. Wie groß ist die Wahrscheinlichkeit, eine <strong>${type} Zahl</strong> zu würfeln?`,
        checkAnswer(userInput) { return checkProbability(userInput, 3, 6); },
        getCorrectAnswer() { return formatProbability(3, 6); },
        hint: `Wie viele ${type} Zahlen gibt es auf einem Würfel?`,
        solutionSteps: [
          `${type === 'gerade' ? 'Gerade Zahlen: 2, 4, 6 → 3 günstige' : 'Ungerade Zahlen: 1, 3, 5 → 3 günstige'}`,
          '6 mögliche Ergebnisse insgesamt.',
          'P = 3/6 = 1/2 = 0,5'
        ],
        difficulty: 'leicht',
        isTextProblem: false,
        inputPlaceholder: 'z.B. 1/6 oder 0,17',
        unit: null
      };
    },
    () => {
      // Münze
      const side = randInt(0, 1) === 0 ? 'Kopf' : 'Zahl';
      return {
        question: `Eine faire Münze wird einmal geworfen. Wie groß ist die Wahrscheinlichkeit für ${side}?`,
        questionHTML: `Eine faire Münze wird einmal geworfen. Wie groß ist die Wahrscheinlichkeit für <strong>${side}</strong>?`,
        checkAnswer(userInput) { return checkProbability(userInput, 1, 2); },
        getCorrectAnswer() { return formatProbability(1, 2); },
        hint: 'Eine Münze hat genau 2 Seiten: Kopf und Zahl.',
        solutionSteps: [
          '2 mögliche Ergebnisse: Kopf und Zahl.',
          `1 günstiges Ergebnis: ${side}.`,
          'P = 1/2 = 0,5'
        ],
        difficulty: 'leicht',
        isTextProblem: false,
        inputPlaceholder: 'z.B. 1/6 oder 0,17',
        unit: null
      };
    },
    () => {
      // Urne mit farbigen Kugeln
      const rot = randInt(2, 6);
      const blau = randInt(2, 6);
      const gruen = randInt(1, 4);
      const gesamt = rot + blau + gruen;
      const farben = ['rote', 'blaue', 'grüne'];
      const anzahlen = [rot, blau, gruen];
      const idx = randInt(0, 2);
      const gewaehlte = farben[idx];
      const guenstige = anzahlen[idx];
      return {
        question: `In einer Urne sind ${rot} rote, ${blau} blaue und ${gruen} grüne Kugeln. Eine Kugel wird zufällig gezogen. Wie groß ist die Wahrscheinlichkeit, eine ${gewaehlte} Kugel zu ziehen?`,
        questionHTML: `In einer Urne sind <strong>${rot} rote</strong>, <strong>${blau} blaue</strong> und <strong>${gruen} grüne</strong> Kugeln. Wie groß ist die Wahrscheinlichkeit, eine <strong>${gewaehlte}</strong> Kugel zu ziehen?`,
        checkAnswer(userInput) { return checkProbability(userInput, guenstige, gesamt); },
        getCorrectAnswer() { return formatProbability(guenstige, gesamt); },
        hint: `Laplace: P = Anzahl ${gewaehlte} Kugeln / Gesamtanzahl Kugeln.`,
        solutionSteps: [
          `Gesamtanzahl: ${rot} + ${blau} + ${gruen} = ${gesamt}`,
          `Günstige (${gewaehlte}): ${guenstige}`,
          `P = ${guenstige}/${gesamt}${guenstige !== simplifyFraction(guenstige, gesamt)[0] ? ` = ${simplifyFraction(guenstige, gesamt).join('/')}` : ''}`,
          `P ≈ ${roundDisplay(guenstige / gesamt)}`
        ],
        difficulty: 'leicht',
        isTextProblem: false,
        inputPlaceholder: 'z.B. 1/6 oder 0,17',
        unit: null
      };
    },
    () => {
      // Würfel – Zahl größer als x
      const threshold = randInt(2, 5);
      const guenstige = 6 - threshold;
      return {
        question: `Ein fairer Würfel wird einmal geworfen. Wie groß ist die Wahrscheinlichkeit, eine Zahl größer als ${threshold} zu würfeln?`,
        questionHTML: `Ein fairer Würfel wird einmal geworfen. Wie groß ist die Wahrscheinlichkeit, eine Zahl <strong>größer als ${threshold}</strong> zu würfeln?`,
        checkAnswer(userInput) { return checkProbability(userInput, guenstige, 6); },
        getCorrectAnswer() { return formatProbability(guenstige, 6); },
        hint: `Zähle, wie viele Zahlen auf dem Würfel größer als ${threshold} sind.`,
        solutionSteps: [
          `Zahlen größer als ${threshold}: ${Array.from({ length: guenstige }, (_, i) => threshold + 1 + i).join(', ')}`,
          `Günstige Ergebnisse: ${guenstige}`,
          `P = ${guenstige}/6`,
          `P ≈ ${roundDisplay(guenstige / 6)}`
        ],
        difficulty: 'leicht',
        isTextProblem: false,
        inputPlaceholder: 'z.B. 1/6 oder 0,17',
        unit: null
      };
    }
  ];

  return tasks[randInt(0, tasks.length - 1)]();
}

function generateMittel() {
  const tasks = [
    () => {
      // Gegenereignis
      const rot = randInt(3, 8);
      const gesamt = randInt(rot + 3, rot + 12);
      const pRot = rot / gesamt;
      const pNichtRot = 1 - pRot;
      const nichtRotNum = gesamt - rot;
      return {
        question: `In einer Urne sind ${rot} rote und ${gesamt - rot} blaue Kugeln (insgesamt ${gesamt}). Wie groß ist die Wahrscheinlichkeit, KEINE rote Kugel zu ziehen?`,
        questionHTML: `In einer Urne sind <strong>${rot} rote</strong> und <strong>${gesamt - rot} blaue</strong> Kugeln (insgesamt ${gesamt}). Wie groß ist die Wahrscheinlichkeit, <strong>KEINE rote</strong> Kugel zu ziehen?`,
        checkAnswer(userInput) { return checkProbability(userInput, nichtRotNum, gesamt); },
        getCorrectAnswer() { return formatProbability(nichtRotNum, gesamt); },
        hint: 'P(nicht rot) = 1 − P(rot) oder direkt: P(nicht rot) = Anzahl nicht-rote / Gesamtanzahl.',
        solutionSteps: [
          `P(rot) = ${rot}/${gesamt}`,
          `P(nicht rot) = 1 − ${rot}/${gesamt}`,
          `P(nicht rot) = ${nichtRotNum}/${gesamt}`,
          `P(nicht rot) ≈ ${roundDisplay(pNichtRot)}`
        ],
        difficulty: 'mittel',
        isTextProblem: false,
        inputPlaceholder: 'z.B. 1/6 oder 0,17',
        unit: null
      };
    },
    () => {
      // Zwei Würfel – Summe
      const targetSum = randInt(4, 10);
      // Count favorable outcomes for two dice
      let guenstige = 0;
      const combos = [];
      for (let d1 = 1; d1 <= 6; d1++) {
        for (let d2 = 1; d2 <= 6; d2++) {
          if (d1 + d2 === targetSum) {
            guenstige++;
            combos.push(`(${d1},${d2})`);
          }
        }
      }
      return {
        question: `Zwei faire Würfel werden geworfen. Wie groß ist die Wahrscheinlichkeit, dass die Augensumme ${targetSum} beträgt?`,
        questionHTML: `Zwei faire Würfel werden geworfen. Wie groß ist die Wahrscheinlichkeit, dass die <strong>Augensumme ${targetSum}</strong> beträgt?`,
        checkAnswer(userInput) { return checkProbability(userInput, guenstige, 36); },
        getCorrectAnswer() { return formatProbability(guenstige, 36); },
        hint: 'Bei zwei Würfeln gibt es 6 × 6 = 36 mögliche Ergebnisse. Zähle alle Kombinationen mit der gewünschten Summe.',
        solutionSteps: [
          'Mögliche Ergebnisse: 6 × 6 = 36',
          `Kombinationen mit Summe ${targetSum}: ${combos.join(', ')}`,
          `Günstige Ergebnisse: ${guenstige}`,
          `P = ${guenstige}/36${guenstige !== simplifyFraction(guenstige, 36)[0] ? ` = ${simplifyFraction(guenstige, 36).join('/')}` : ''}`,
          `P ≈ ${roundDisplay(guenstige / 36)}`
        ],
        difficulty: 'mittel',
        isTextProblem: false,
        inputPlaceholder: 'z.B. 1/6 oder 0,17',
        unit: null
      };
    },
    () => {
      // Ziehen ohne Zurücklegen (2 Kugeln)
      const rot = randInt(3, 6);
      const blau = randInt(3, 6);
      const gesamt = rot + blau;
      // P(beide rot) = (rot/gesamt) * ((rot-1)/(gesamt-1))
      const pNum = rot * (rot - 1);
      const pDen = gesamt * (gesamt - 1);
      return {
        question: `In einer Urne sind ${rot} rote und ${blau} blaue Kugeln. Es werden 2 Kugeln OHNE Zurücklegen gezogen. Wie groß ist die Wahrscheinlichkeit, dass beide Kugeln rot sind?`,
        questionHTML: `In einer Urne sind <strong>${rot} rote</strong> und <strong>${blau} blaue</strong> Kugeln. Es werden 2 Kugeln <strong>OHNE Zurücklegen</strong> gezogen. Wie groß ist P(beide rot)?`,
        checkAnswer(userInput) { return checkProbability(userInput, pNum, pDen); },
        getCorrectAnswer() { return formatProbability(pNum, pDen); },
        hint: 'Ohne Zurücklegen: P = (rot/gesamt) · ((rot−1)/(gesamt−1)).',
        solutionSteps: [
          `1. Zug: P(rot) = ${rot}/${gesamt}`,
          `2. Zug: P(rot) = ${rot - 1}/${gesamt - 1}`,
          `P(beide rot) = ${rot}/${gesamt} · ${rot - 1}/${gesamt - 1}`,
          `P = ${pNum}/${pDen}${pNum !== simplifyFraction(pNum, pDen)[0] ? ` = ${simplifyFraction(pNum, pDen).join('/')}` : ''}`,
          `P ≈ ${roundDisplay(pNum / pDen)}`
        ],
        difficulty: 'mittel',
        isTextProblem: false,
        inputPlaceholder: 'z.B. 1/6 oder 0,17',
        unit: null
      };
    },
    () => {
      // Ziehen mit Zurücklegen (2 Kugeln)
      const rot = randInt(2, 5);
      const blau = randInt(3, 6);
      const gesamt = rot + blau;
      // P(beide rot) = (rot/gesamt)²
      const pNum = rot * rot;
      const pDen = gesamt * gesamt;
      return {
        question: `In einer Urne sind ${rot} rote und ${blau} blaue Kugeln. Es werden 2 Kugeln MIT Zurücklegen gezogen. Wie groß ist die Wahrscheinlichkeit, dass beide Kugeln rot sind?`,
        questionHTML: `In einer Urne sind <strong>${rot} rote</strong> und <strong>${blau} blaue</strong> Kugeln. Es werden 2 Kugeln <strong>MIT Zurücklegen</strong> gezogen. Wie groß ist P(beide rot)?`,
        checkAnswer(userInput) { return checkProbability(userInput, pNum, pDen); },
        getCorrectAnswer() { return formatProbability(pNum, pDen); },
        hint: 'Mit Zurücklegen: P = (rot/gesamt) · (rot/gesamt) = (rot/gesamt)².',
        solutionSteps: [
          `1. Zug: P(rot) = ${rot}/${gesamt}`,
          `2. Zug: P(rot) = ${rot}/${gesamt} (mit Zurücklegen!)`,
          `P(beide rot) = (${rot}/${gesamt})²`,
          `P = ${pNum}/${pDen}${pNum !== simplifyFraction(pNum, pDen)[0] ? ` = ${simplifyFraction(pNum, pDen).join('/')}` : ''}`,
          `P ≈ ${roundDisplay(pNum / pDen)}`
        ],
        difficulty: 'mittel',
        isTextProblem: false,
        inputPlaceholder: 'z.B. 1/6 oder 0,17',
        unit: null
      };
    }
  ];

  return tasks[randInt(0, tasks.length - 1)]();
}

function generateSchwer() {
  const tasks = [
    () => {
      // Baumdiagramm: Münze und Würfel
      const targetWuerfel = randInt(1, 6);
      const targetSeite = randInt(0, 1) === 0 ? 'Kopf' : 'Zahl';
      // P = 1/2 · 1/6 = 1/12
      return {
        question: `Eine Münze wird geworfen und ein Würfel gewürfelt. Wie groß ist die Wahrscheinlichkeit für ${targetSeite} und eine ${targetWuerfel}?`,
        questionHTML: `Eine Münze wird geworfen und ein Würfel gewürfelt. Wie groß ist die Wahrscheinlichkeit für <strong>${targetSeite}</strong> und eine <strong>${targetWuerfel}</strong>?`,
        checkAnswer(userInput) { return checkProbability(userInput, 1, 12); },
        getCorrectAnswer() { return formatProbability(1, 12); },
        hint: 'Unabhängige Ereignisse: P(A und B) = P(A) · P(B). Zeichne ein Baumdiagramm!',
        solutionSteps: [
          `P(${targetSeite}) = 1/2`,
          `P(${targetWuerfel}) = 1/6`,
          `P(${targetSeite} und ${targetWuerfel}) = 1/2 · 1/6`,
          'P = 1/12 ≈ 0,083'
        ],
        difficulty: 'schwer',
        isTextProblem: false,
        inputPlaceholder: 'z.B. 1/6 oder 0,17',
        unit: null
      };
    },
    () => {
      // Baumdiagramm: Zweimal ziehen, mindestens eine rote
      const rot = randInt(2, 4);
      const blau = randInt(3, 5);
      const gesamt = rot + blau;
      // P(mindestens 1 rot) = 1 - P(keine rot)
      // MIT Zurücklegen
      const pKeineRot = (blau / gesamt) * (blau / gesamt);
      const pMindEineRot = 1 - pKeineRot;
      const pKeineNum = blau * blau;
      const pKeineDen = gesamt * gesamt;
      const pMindNum = pKeineDen - pKeineNum;
      return {
        question: `In einer Urne sind ${rot} rote und ${blau} blaue Kugeln. Es wird zweimal MIT Zurücklegen gezogen. Wie groß ist die Wahrscheinlichkeit, mindestens eine rote Kugel zu ziehen?`,
        questionHTML: `In einer Urne sind <strong>${rot} rote</strong> und <strong>${blau} blaue</strong> Kugeln. Es wird zweimal <strong>MIT Zurücklegen</strong> gezogen. Wie groß ist P(<strong>mindestens 1 rote</strong>)?`,
        checkAnswer(userInput) { return checkProbability(userInput, pMindNum, pKeineDen); },
        getCorrectAnswer() { return formatProbability(pMindNum, pKeineDen); },
        hint: 'Gegenereignis: P(mind. 1 rot) = 1 − P(keine rot). P(keine rot) = P(blau) · P(blau).',
        solutionSteps: [
          'Gegenereignis nutzen: P(mind. 1 rot) = 1 − P(keine rot)',
          `P(blau) = ${blau}/${gesamt}`,
          `P(keine rot) = (${blau}/${gesamt})² = ${pKeineNum}/${pKeineDen}`,
          `P(mind. 1 rot) = 1 − ${pKeineNum}/${pKeineDen}`,
          `P(mind. 1 rot) = ${pMindNum}/${pKeineDen}`,
          `P ≈ ${roundDisplay(pMindEineRot)}`
        ],
        difficulty: 'schwer',
        isTextProblem: false,
        inputPlaceholder: 'z.B. 1/6 oder 0,17',
        unit: null
      };
    },
    () => {
      // Textaufgabe: Qualitätskontrolle
      const fehlerRate = randInt(2, 8); // Prozent
      const pFehler = fehlerRate / 100;
      const pGut = 1 - pFehler;
      // P(beide gut) bei 2 Produkten
      const pBeideGut = pGut * pGut;
      const pBeideGutNum = (100 - fehlerRate) * (100 - fehlerRate);
      const pBeideGutDen = 10000;
      return {
        question: `In einer Fabrik sind ${fehlerRate}% der Produkte fehlerhaft. Zwei Produkte werden zufällig ausgewählt. Wie groß ist die Wahrscheinlichkeit, dass beide Produkte einwandfrei sind?`,
        questionHTML: `In einer Fabrik sind <strong>${fehlerRate}%</strong> der Produkte fehlerhaft. Zwei Produkte werden zufällig ausgewählt. Wie groß ist die Wahrscheinlichkeit, dass <strong>beide einwandfrei</strong> sind?`,
        checkAnswer(userInput) { return checkProbability(userInput, pBeideGutNum, pBeideGutDen); },
        getCorrectAnswer() { return formatProbability(pBeideGutNum, pBeideGutDen); },
        hint: 'P(einwandfrei) = 1 − P(fehlerhaft). P(beide einwandfrei) = P(einwandfrei) · P(einwandfrei).',
        solutionSteps: [
          `P(fehlerhaft) = ${fehlerRate}% = ${roundDisplay(pFehler)}`,
          `P(einwandfrei) = 1 − ${roundDisplay(pFehler)} = ${roundDisplay(pGut)}`,
          `P(beide einwandfrei) = ${roundDisplay(pGut)} · ${roundDisplay(pGut)}`,
          `P ≈ ${roundDisplay(pBeideGut)} (${roundDisplay(pBeideGut * 100)}%)`
        ],
        difficulty: 'schwer',
        isTextProblem: true,
        inputPlaceholder: 'z.B. 1/6 oder 0,17',
        unit: null
      };
    },
    () => {
      // Textaufgabe: Wetterbaumdiagramm
      const pRegenHeute = randInt(3, 7) * 10; // 30-70%
      const pRegenNachRegen = randInt(5, 8) * 10; // 50-80%
      const pRegenNachSonne = randInt(1, 3) * 10; // 10-30%

      // P(beide Tage Regen)
      const pHeute = pRegenHeute / 100;
      const pMorgenGegeben = pRegenNachRegen / 100;
      const pBeideTageRegen = pHeute * pMorgenGegeben;

      return {
        question: `Heute regnet es mit ${pRegenHeute}% Wahrscheinlichkeit. Falls es heute regnet, regnet es morgen mit ${pRegenNachRegen}%. Falls es heute nicht regnet, regnet es morgen mit ${pRegenNachSonne}%. Wie groß ist die Wahrscheinlichkeit, dass es an BEIDEN Tagen regnet?`,
        questionHTML: `Heute regnet es mit <strong>${pRegenHeute}%</strong>. Falls heute Regen → morgen Regen: <strong>${pRegenNachRegen}%</strong>. Falls heute kein Regen → morgen Regen: <strong>${pRegenNachSonne}%</strong>. Wie groß ist P(<strong>beide Tage Regen</strong>)?`,
        checkAnswer(userInput) {
          return checkProbability(userInput, pRegenHeute * pRegenNachRegen, 10000);
        },
        getCorrectAnswer() {
          return `${roundDisplay(pBeideTageRegen)} (${roundDisplay(pBeideTageRegen * 100)}%)`;
        },
        hint: 'Baumdiagramm: P(beide Regen) = P(heute Regen) · P(morgen Regen | heute Regen).',
        solutionSteps: [
          `P(heute Regen) = ${pRegenHeute}% = ${roundDisplay(pHeute)}`,
          `P(morgen Regen | heute Regen) = ${pRegenNachRegen}% = ${roundDisplay(pMorgenGegeben)}`,
          `P(beide Regen) = ${roundDisplay(pHeute)} · ${roundDisplay(pMorgenGegeben)}`,
          `P = ${roundDisplay(pBeideTageRegen)} = ${roundDisplay(pBeideTageRegen * 100)}%`
        ],
        difficulty: 'schwer',
        isTextProblem: true,
        inputPlaceholder: 'z.B. 1/6 oder 0,17',
        unit: null
      };
    },
    () => {
      // Textaufgabe: Glücksrad
      const sektoren = randInt(6, 12);
      const gewinnSektoren = randInt(1, 3);
      const drehungen = 2;
      // P(mindestens 1 Gewinn) bei 2 Drehungen
      const pVerlust = (sektoren - gewinnSektoren) / sektoren;
      const pBeideVerlust = pVerlust * pVerlust;
      const pMindEinGewinn = 1 - pBeideVerlust;

      const verlustNum = (sektoren - gewinnSektoren) * (sektoren - gewinnSektoren);
      const gesamtNum = sektoren * sektoren;
      const gewinnNum = gesamtNum - verlustNum;

      return {
        question: `Ein Glücksrad hat ${sektoren} gleich große Sektoren. ${gewinnSektoren} davon sind Gewinnsektoren. Das Rad wird zweimal gedreht. Wie groß ist die Wahrscheinlichkeit, mindestens einmal zu gewinnen?`,
        questionHTML: `Ein Glücksrad hat <strong>${sektoren}</strong> gleich große Sektoren. <strong>${gewinnSektoren}</strong> davon sind Gewinnsektoren. Das Rad wird <strong>zweimal</strong> gedreht. Wie groß ist P(<strong>mind. 1 Gewinn</strong>)?`,
        checkAnswer(userInput) { return checkProbability(userInput, gewinnNum, gesamtNum); },
        getCorrectAnswer() { return formatProbability(gewinnNum, gesamtNum); },
        hint: 'Gegenereignis: P(mind. 1 Gewinn) = 1 − P(kein Gewinn). P(kein Gewinn) = P(Verlust)².',
        solutionSteps: [
          `P(Verlust) = ${sektoren - gewinnSektoren}/${sektoren}`,
          `P(kein Gewinn bei 2 Drehungen) = (${sektoren - gewinnSektoren}/${sektoren})²`,
          `P(kein Gewinn) = ${verlustNum}/${gesamtNum} ≈ ${roundDisplay(pBeideVerlust)}`,
          `P(mind. 1 Gewinn) = 1 − ${roundDisplay(pBeideVerlust)}`,
          `P ≈ ${roundDisplay(pMindEinGewinn)} (${roundDisplay(pMindEinGewinn * 100)}%)`
        ],
        difficulty: 'schwer',
        isTextProblem: true,
        inputPlaceholder: 'z.B. 1/6 oder 0,17',
        unit: null
      };
    }
  ];

  return tasks[randInt(0, tasks.length - 1)]();
}

export default {
  id: 'wahrscheinlichkeit',
  name: 'Wahrscheinlichkeitsrechnung',
  icon: '🎲',
  category: 'Stochastik',
  description: 'Wahrscheinlichkeitsrechnung: Laplace-Experimente, zusammengesetzte Ereignisse, Baumdiagramme, bedingte Wahrscheinlichkeit und Textaufgaben.',
  generateTask(difficulty) {
    switch (difficulty) {
      case 'leicht': return generateLeicht();
      case 'mittel': return generateMittel();
      case 'schwer': return generateSchwer();
      default: return generateLeicht();
    }
  }
};
