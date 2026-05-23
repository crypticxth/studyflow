// zinsrechnung.js – Zinsrechnung Generator
// Covers: simple interest, interest for months/days, compound interest, Textaufgaben

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

function parseAnswer(input) {
  const cleaned = input.toString().trim()
    .replace(/\s/g, '')
    .replace('€', '')
    .replace(',', '.');
  return parseFloat(cleaned);
}

function checkNumeric(userInput, correct, tolerance = 0.01) {
  const val = parseAnswer(userInput);
  if (isNaN(val)) return false;
  return Math.abs(val - round2(correct)) < tolerance;
}

function formatEuro(n) {
  return round2(n).toFixed(2).replace('.', ',') + ' €';
}

function formatNumber(n) {
  return round2(n).toString().replace('.', ',');
}

// ─── Leicht ──────────────────────────────────────────────
function generateLeicht() {
  const type = randInt(0, 2);

  if (type === 0) {
    // Simple interest for 1 year: Z = K * p / 100
    const K = pick([500, 1000, 1500, 2000, 2500, 3000, 5000]);
    const p = pick([1, 1.5, 2, 2.5, 3, 4, 5]);
    const Z = round2(K * p / 100);
    return {
      question: `Berechne die Zinsen für ein Kapital von ${K} € bei ${formatNumber(p)}% Zinssatz für 1 Jahr.`,
      questionHTML: `Berechne die Zinsen für ein Kapital von <strong>${K} €</strong> bei <strong>${formatNumber(p)}%</strong> Zinssatz für <strong>1 Jahr</strong>.`,
      answer: Z,
      hint: 'Zinsformel: Z = K · p / 100',
      steps: [
        `Z = K · p / 100`,
        `Z = ${K} · ${formatNumber(p)} / 100`,
        `Z = ${formatEuro(Z)}`
      ]
    };
  }

  if (type === 1) {
    // Simple interest - find K
    const p = pick([2, 3, 4, 5]);
    const Z = pick([20, 30, 40, 50, 60, 80, 100]);
    const K = round2(Z * 100 / p);
    return {
      question: `Bei ${p}% Zinssatz erhält man ${Z} € Zinsen pro Jahr. Wie hoch ist das Kapital?`,
      questionHTML: `Bei <strong>${p}%</strong> Zinssatz erhält man <strong>${Z} €</strong> Zinsen pro Jahr. Wie hoch ist das Kapital?`,
      answer: K,
      hint: 'K = Z · 100 / p',
      steps: [
        `K = Z · 100 / p`,
        `K = ${Z} · 100 / ${p}`,
        `K = ${formatEuro(K)}`
      ],
      isTextProblem: true
    };
  }

  // Simple interest - find p
  const K = pick([1000, 2000, 5000]);
  const Z = pick([20, 30, 50, 75, 100]);
  const p = round2(Z / K * 100);
  return {
    question: `Ein Kapital von ${K} € bringt ${Z} € Zinsen pro Jahr. Wie hoch ist der Zinssatz?`,
    questionHTML: `Ein Kapital von <strong>${K} €</strong> bringt <strong>${Z} €</strong> Zinsen pro Jahr. Wie hoch ist der Zinssatz?`,
    answer: p,
    unit: '%',
    hint: 'p = Z / K · 100',
    steps: [
      `p = Z / K · 100`,
      `p = ${Z} / ${K} · 100`,
      `p = ${formatNumber(p)}%`
    ],
    isTextProblem: true
  };
}

// ─── Mittel ──────────────────────────────────────────────
function generateMittel() {
  const type = randInt(0, 2);

  if (type === 0) {
    // Interest for months: Z = K * p * m / (100 * 12)
    const K = pick([600, 1200, 2400, 3600, 4800, 6000]);
    const p = pick([2, 3, 4, 5, 6]);
    const m = pick([3, 4, 6, 8, 9]);
    const Z = round2(K * p * m / (100 * 12));
    return {
      question: `Berechne die Zinsen für ${K} € bei ${p}% Zinssatz für ${m} Monate.`,
      questionHTML: `Berechne die Zinsen für <strong>${K} €</strong> bei <strong>${p}%</strong> Zinssatz für <strong>${m} Monate</strong>.`,
      answer: Z,
      hint: 'Monatsformel: Z = K · p · m / (100 · 12)',
      steps: [
        `Z = K · p · m / (100 · 12)`,
        `Z = ${K} · ${p} · ${m} / 1200`,
        `Z = ${round2(K * p * m)} / 1200`,
        `Z = ${formatEuro(Z)}`
      ]
    };
  }

  if (type === 1) {
    // Interest for days: Z = K * p * t / (100 * 360) (German banking: 360 days)
    const K = pick([1000, 2000, 3000, 5000, 10000]);
    const p = pick([2, 3, 4, 5]);
    const t = pick([30, 60, 90, 120, 180, 270]);
    const Z = round2(K * p * t / (100 * 360));
    return {
      question: `Berechne die Zinsen für ${K} € bei ${p}% Zinssatz für ${t} Tage (kaufmännisch: 360 Tage/Jahr).`,
      questionHTML: `Berechne die Zinsen für <strong>${K} €</strong> bei <strong>${p}%</strong> Zinssatz für <strong>${t} Tage</strong> (kaufmännisch: 360 Tage/Jahr).`,
      answer: Z,
      hint: 'Tagesformel: Z = K · p · t / (100 · 360)',
      steps: [
        `Z = K · p · t / (100 · 360)`,
        `Z = ${K} · ${p} · ${t} / 36000`,
        `Z = ${round2(K * p * t)} / 36000`,
        `Z = ${formatEuro(Z)}`
      ]
    };
  }

  // Find capital from monthly interest
  const p = pick([3, 4, 5, 6]);
  const m = pick([3, 6, 9]);
  const Z = pick([15, 25, 30, 50, 75, 100]);
  const K = round2(Z * 100 * 12 / (p * m));
  return {
    question: `Bei ${p}% Zinssatz erhält man in ${m} Monaten ${Z} € Zinsen. Wie hoch ist das angelegte Kapital?`,
    questionHTML: `Bei <strong>${p}%</strong> Zinssatz erhält man in <strong>${m} Monaten</strong> <strong>${Z} €</strong> Zinsen. Wie hoch ist das angelegte Kapital?`,
    answer: K,
    hint: 'K = Z · 100 · 12 / (p · m)',
    steps: [
      `K = Z · 100 · 12 / (p · m)`,
      `K = ${Z} · 1200 / (${p} · ${m})`,
      `K = ${Z * 1200} / ${p * m}`,
      `K = ${formatEuro(K)}`
    ],
    isTextProblem: true
  };
}

// ─── Schwer ──────────────────────────────────────────────
function generateSchwer() {
  const type = randInt(0, 3);

  if (type === 0) {
    // Compound interest: Kn = K0 * (1 + p/100)^n
    const K0 = pick([1000, 2000, 3000, 5000]);
    const p = pick([2, 3, 4, 5]);
    const n = pick([2, 3, 4, 5]);
    const factor = Math.pow(1 + p / 100, n);
    const Kn = round2(K0 * factor);
    return {
      question: `Berechne das Endkapital, wenn ${K0} € für ${n} Jahre zu ${p}% Zinseszins angelegt werden.`,
      questionHTML: `Berechne das Endkapital, wenn <strong>${K0} €</strong> für <strong>${n} Jahre</strong> zu <strong>${p}% Zinseszins</strong> angelegt werden.`,
      answer: Kn,
      hint: 'Zinseszinsformel: Kn = K₀ · (1 + p/100)ⁿ',
      steps: [
        `Kn = K₀ · (1 + p/100)ⁿ`,
        `Kn = ${K0} · (1 + ${formatNumber(p)}/100)${superscript(n)}`,
        `Kn = ${K0} · ${formatNumber(1 + p / 100)}${superscript(n)}`,
        `Kn = ${K0} · ${formatNumber(round2(factor))}`,
        `Kn = ${formatEuro(Kn)}`
      ]
    };
  }

  if (type === 1) {
    // Compound interest: find total interest earned
    const K0 = pick([2000, 3000, 5000, 8000, 10000]);
    const p = pick([1.5, 2, 2.5, 3, 4]);
    const n = pick([3, 4, 5]);
    const factor = Math.pow(1 + p / 100, n);
    const Kn = round2(K0 * factor);
    const totalZ = round2(Kn - K0);
    return {
      question: `${K0} € werden für ${n} Jahre zu ${formatNumber(p)}% Zinseszins angelegt. Wie viel Zinsen erhält man insgesamt?`,
      questionHTML: `<strong>${K0} €</strong> werden für <strong>${n} Jahre</strong> zu <strong>${formatNumber(p)}%</strong> Zinseszins angelegt. Wie viel Zinsen erhält man insgesamt?`,
      answer: totalZ,
      hint: 'Berechne zuerst das Endkapital mit der Zinseszinsformel, dann ziehe das Anfangskapital ab.',
      steps: [
        `Kn = ${K0} · (1 + ${formatNumber(p)}/100)${superscript(n)}`,
        `Kn = ${K0} · ${formatNumber(round2(1 + p / 100))}${superscript(n)}`,
        `Kn = ${K0} · ${formatNumber(round2(factor))}`,
        `Kn = ${formatEuro(Kn)}`,
        `Zinsen = Kn − K₀ = ${formatEuro(Kn)} − ${formatEuro(K0)}`,
        `Zinsen = ${formatEuro(totalZ)}`
      ],
      isTextProblem: true
    };
  }

  if (type === 2) {
    // Textaufgabe: Sparbuch
    const K0 = pick([500, 1000, 2000, 3000]);
    const p = pick([1.5, 2, 2.5, 3]);
    const n = randInt(2, 5);
    const factor = Math.pow(1 + p / 100, n);
    const Kn = round2(K0 * factor);
    return {
      question: `Max legt ${K0} € auf ein Sparbuch mit ${formatNumber(p)}% Zinseszins. Wie viel Geld hat er nach ${n} Jahren?`,
      questionHTML: `Max legt <strong>${K0} €</strong> auf ein Sparbuch mit <strong>${formatNumber(p)}% Zinseszins</strong>. Wie viel Geld hat er nach <strong>${n} Jahren</strong>?`,
      answer: Kn,
      isTextProblem: true,
      hint: 'Verwende die Zinseszinsformel: Kn = K₀ · (1 + p/100)ⁿ',
      steps: [
        `Kn = K₀ · (1 + p/100)ⁿ`,
        `Kn = ${K0} · (1 + ${formatNumber(p)}/100)${superscript(n)}`,
        `Kn = ${K0} · ${formatNumber(round2(1 + p / 100))}${superscript(n)}`,
        `Kn = ${K0} · ${formatNumber(round2(factor))}`,
        `Kn = ${formatEuro(Kn)}`
      ]
    };
  }

  // Textaufgabe: Kredit
  const kredit = pick([5000, 10000, 15000, 20000]);
  const p = pick([3, 4, 5, 6, 7]);
  const m = pick([6, 9, 12, 18]);
  const Z = round2(kredit * p * m / (100 * 12));
  const total = round2(kredit + Z);
  return {
    question: `Frau Müller nimmt einen Kredit über ${kredit} € zu ${p}% Jahreszins auf. Wie viel Zinsen zahlt sie nach ${m} Monaten?`,
    questionHTML: `Frau Müller nimmt einen Kredit über <strong>${kredit} €</strong> zu <strong>${p}%</strong> Jahreszins auf. Wie viel Zinsen zahlt sie nach <strong>${m} Monaten</strong>?`,
    answer: Z,
    isTextProblem: true,
    hint: 'Zinsen für Monate: Z = K · p · m / (100 · 12)',
    steps: [
      `Z = K · p · m / (100 · 12)`,
      `Z = ${kredit} · ${p} · ${m} / 1200`,
      `Z = ${round2(kredit * p * m)} / 1200`,
      `Z = ${formatEuro(Z)}`
    ]
  };
}

function superscript(n) {
  const superscripts = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  return n.toString().split('').map(c => superscripts[c] || c).join('');
}

export default {
  id: 'zinsrechnung',
  name: 'Zinsrechnung',
  icon: '🏦',
  category: 'Arithmetik',
  description: 'Einfache Zinsen, Monatszinsen, Tageszinsen und Zinseszins berechnen. Textaufgaben zu Sparbuch und Kredit.',
  generateTask(difficulty) {
    let data;
    switch (difficulty) {
      case 'leicht':
        data = generateLeicht();
        break;
      case 'mittel':
        data = generateMittel();
        break;
      case 'schwer':
        data = generateSchwer();
        break;
      default:
        data = generateLeicht();
    }

    const answer = data.answer;
    const unit = data.unit || '€';
    const isText = data.isTextProblem || false;

    return {
      question: data.question,
      questionHTML: data.questionHTML,
      checkAnswer(userInput) {
        return checkNumeric(userInput, answer);
      },
      getCorrectAnswer() {
        if (unit === '%') return `${formatNumber(answer)}%`;
        return formatEuro(answer);
      },
      hint: data.hint,
      solutionSteps: data.steps,
      difficulty,
      isTextProblem: isText,
      inputPlaceholder: 'Betrag in €',
      unit
    };
  }
};
