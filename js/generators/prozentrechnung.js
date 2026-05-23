// prozentrechnung.js – Prozentrechnung Generator
// Covers: Prozentwert, Grundwert, Prozentsatz, percent increase/decrease, Textaufgaben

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
    .replace('%', '')
    .replace(',', '.');
  return parseFloat(cleaned);
}

function checkNumeric(userInput, correct, tolerance = 0.01) {
  const val = parseAnswer(userInput);
  if (isNaN(val)) return false;
  return Math.abs(val - round2(correct)) < tolerance;
}

function formatNumber(n) {
  return round2(n).toString().replace('.', ',');
}

function formatEuro(n) {
  return round2(n).toFixed(2).replace('.', ',') + ' €';
}

// ─── Leicht ──────────────────────────────────────────────
function generateLeicht() {
  const type = randInt(0, 2);

  if (type === 0) {
    // Prozentwert: simple percentages of round numbers
    const p = pick([10, 20, 25, 50, 75]);
    const G = pick([100, 200, 400, 500, 800, 1000]);
    const P = G * p / 100;
    return {
      question: `Berechne ${p}% von ${G}.`,
      questionHTML: `Berechne <strong>${p}%</strong> von <strong>${G}</strong>.`,
      answer: P,
      unit: null,
      hint: `Prozentwert P = Grundwert · Prozentsatz / 100`,
      steps: [
        `P = G · p / 100`,
        `P = ${G} · ${p} / 100`,
        `P = ${G} · ${round2(p / 100)}`,
        `P = ${formatNumber(P)}`
      ]
    };
  }

  if (type === 1) {
    // What percentage is X of Y?
    const G = pick([50, 100, 200, 250, 500]);
    const p = pick([10, 20, 25, 40, 50]);
    const P = G * p / 100;
    return {
      question: `Wie viel Prozent sind ${P} von ${G}?`,
      questionHTML: `Wie viel Prozent sind <strong>${P}</strong> von <strong>${G}</strong>?`,
      answer: p,
      unit: '%',
      hint: 'Prozentsatz p = Prozentwert / Grundwert · 100',
      steps: [
        `p = P / G · 100`,
        `p = ${P} / ${G} · 100`,
        `p = ${round2(P / G)} · 100`,
        `p = ${p}%`
      ]
    };
  }

  // Simple Prozentwert with context
  const p = pick([10, 25, 50]);
  const G = pick([80, 120, 200, 300, 500]);
  const P = G * p / 100;
  return {
    question: `In einer Klasse mit ${G} Schülern sind ${p}% krank. Wie viele Schüler sind krank?`,
    questionHTML: `In einer Klasse mit <strong>${G} Schülern</strong> sind <strong>${p}%</strong> krank. Wie viele Schüler sind krank?`,
    answer: P,
    unit: null,
    isTextProblem: true,
    hint: 'Prozentwert = Grundwert · Prozentsatz / 100',
    steps: [
      `P = G · p / 100`,
      `P = ${G} · ${p} / 100`,
      `P = ${formatNumber(P)} Schüler`
    ]
  };
}

// ─── Mittel ──────────────────────────────────────────────
function generateMittel() {
  const type = randInt(0, 2);

  if (type === 0) {
    // Calculate Grundwert from Prozentwert and Prozentsatz
    const p = randInt(5, 40);
    const G = randInt(10, 50) * 10;
    const P = round2(G * p / 100);
    return {
      question: `${formatNumber(P)} sind ${p}% eines Wertes. Wie groß ist der Grundwert?`,
      questionHTML: `<strong>${formatNumber(P)}</strong> sind <strong>${p}%</strong> eines Wertes. Wie groß ist der Grundwert?`,
      answer: G,
      unit: null,
      hint: 'Grundwert G = Prozentwert · 100 / Prozentsatz',
      steps: [
        `G = P · 100 / p`,
        `G = ${formatNumber(P)} · 100 / ${p}`,
        `G = ${formatNumber(P * 100)} / ${p}`,
        `G = ${formatNumber(G)}`
      ]
    };
  }

  if (type === 1) {
    // Prozentwert with arbitrary values
    const p = randInt(3, 45);
    const G = randInt(50, 500);
    const P = round2(G * p / 100);
    return {
      question: `Berechne ${p}% von ${G}.`,
      questionHTML: `Berechne <strong>${p}%</strong> von <strong>${G}</strong>.`,
      answer: P,
      unit: null,
      hint: 'P = G · p / 100',
      steps: [
        `P = G · p / 100`,
        `P = ${G} · ${p} / 100`,
        `P = ${formatNumber(P)}`
      ]
    };
  }

  // Prozentsatz from two values
  const G = randInt(20, 200);
  const P = randInt(1, G - 1);
  const p = round2(P / G * 100);
  return {
    question: `Wie viel Prozent sind ${P} von ${G}?`,
    questionHTML: `Wie viel Prozent sind <strong>${P}</strong> von <strong>${G}</strong>?`,
    answer: p,
    unit: '%',
    hint: 'p = P / G · 100',
    steps: [
      `p = P / G · 100`,
      `p = ${P} / ${G} · 100`,
      `p = ${formatNumber(p)}%`
    ]
  };
}

// ─── Schwer ──────────────────────────────────────────────
function generateSchwer() {
  const type = randInt(0, 4);

  if (type === 0) {
    // Increase by percentage
    const G = randInt(50, 300);
    const p = randInt(5, 30);
    const increase = round2(G * p / 100);
    const result = round2(G + increase);
    return {
      question: `Ein Preis von ${G} € wird um ${p}% erhöht. Wie hoch ist der neue Preis?`,
      questionHTML: `Ein Preis von <strong>${G} €</strong> wird um <strong>${p}%</strong> erhöht. Wie hoch ist der neue Preis?`,
      answer: result,
      unit: '€',
      isTextProblem: true,
      hint: 'Neuer Preis = Alter Preis · (1 + p/100), oder: Alter Preis + Zuschlag',
      steps: [
        `Zuschlag: ${G} · ${p}/100 = ${formatNumber(increase)} €`,
        `Neuer Preis: ${G} + ${formatNumber(increase)} = ${formatNumber(result)} €`,
        `Oder: ${G} · ${round2(1 + p / 100)} = ${formatNumber(result)} €`
      ]
    };
  }

  if (type === 1) {
    // Rabatt (discount)
    const originalPreis = randInt(30, 200);
    const rabattProzent = pick([10, 15, 20, 25, 30, 40, 50]);
    const rabatt = round2(originalPreis * rabattProzent / 100);
    const neuerPreis = round2(originalPreis - rabatt);
    return {
      question: `Ein Artikel kostet ${originalPreis} €. Er ist um ${rabattProzent}% reduziert. Wie viel kostet er jetzt?`,
      questionHTML: `Ein Artikel kostet <strong>${originalPreis} €</strong>. Er ist um <strong>${rabattProzent}% reduziert</strong>. Wie viel kostet er jetzt?`,
      answer: neuerPreis,
      unit: '€',
      isTextProblem: true,
      hint: 'Reduzierter Preis = Originalpreis · (1 − Rabatt/100)',
      steps: [
        `Rabatt: ${originalPreis} · ${rabattProzent}/100 = ${formatNumber(rabatt)} €`,
        `Neuer Preis: ${originalPreis} − ${formatNumber(rabatt)} = ${formatNumber(neuerPreis)} €`
      ]
    };
  }

  if (type === 2) {
    // Mehrwertsteuer (VAT)
    const netto = randInt(20, 200);
    const mwst = 19;
    const steuer = round2(netto * mwst / 100);
    const brutto = round2(netto + steuer);
    return {
      question: `Ein Produkt kostet netto ${netto} €. Berechne den Bruttopreis mit ${mwst}% Mehrwertsteuer.`,
      questionHTML: `Ein Produkt kostet netto <strong>${netto} €</strong>. Berechne den Bruttopreis mit <strong>${mwst}% Mehrwertsteuer</strong>.`,
      answer: brutto,
      unit: '€',
      isTextProblem: true,
      hint: 'Brutto = Netto · (1 + MwSt/100)',
      steps: [
        `MwSt: ${netto} · ${mwst}/100 = ${formatNumber(steuer)} €`,
        `Brutto: ${netto} + ${formatNumber(steuer)} = ${formatNumber(brutto)} €`
      ]
    };
  }

  if (type === 3) {
    // Back-calculation: find original price before discount
    const originalPreis = randInt(50, 300);
    const rabatt = pick([10, 20, 25, 30]);
    const neuerPreis = round2(originalPreis * (1 - rabatt / 100));
    return {
      question: `Nach einem Rabatt von ${rabatt}% kostet ein Artikel ${formatNumber(neuerPreis)} €. Wie viel hat er vorher gekostet?`,
      questionHTML: `Nach einem Rabatt von <strong>${rabatt}%</strong> kostet ein Artikel <strong>${formatNumber(neuerPreis)} €</strong>. Wie viel hat er vorher gekostet?`,
      answer: originalPreis,
      unit: '€',
      isTextProblem: true,
      hint: 'Der reduzierte Preis entspricht (100% − Rabatt%) des Originalpreises. Also: Originalpreis = Reduzierter Preis / (1 − p/100)',
      steps: [
        `${formatNumber(neuerPreis)} € entspricht ${100 - rabatt}% des Originalpreises`,
        `Originalpreis = ${formatNumber(neuerPreis)} / ${round2((100 - rabatt) / 100)}`,
        `Originalpreis = ${formatNumber(originalPreis)} €`
      ]
    };
  }

  // Gewinn (profit)
  const einkauf = randInt(20, 100);
  const gewinnProzent = randInt(15, 50);
  const gewinn = round2(einkauf * gewinnProzent / 100);
  const verkauf = round2(einkauf + gewinn);
  return {
    question: `Ein Händler kauft Ware für ${einkauf} € ein und möchte ${gewinnProzent}% Gewinn erzielen. Zu welchem Preis muss er die Ware verkaufen?`,
    questionHTML: `Ein Händler kauft Ware für <strong>${einkauf} €</strong> ein und möchte <strong>${gewinnProzent}% Gewinn</strong> erzielen. Zu welchem Preis muss er die Ware verkaufen?`,
    answer: verkauf,
    unit: '€',
    isTextProblem: true,
    hint: 'Verkaufspreis = Einkaufspreis · (1 + Gewinn/100)',
    steps: [
      `Gewinn: ${einkauf} · ${gewinnProzent}/100 = ${formatNumber(gewinn)} €`,
      `Verkaufspreis: ${einkauf} + ${formatNumber(gewinn)} = ${formatNumber(verkauf)} €`
    ]
  };
}

export default {
  id: 'prozentrechnung',
  name: 'Prozentrechnung',
  icon: '📊',
  category: 'Arithmetik',
  description: 'Prozentwert, Grundwert und Prozentsatz berechnen. Rabatt, Mehrwertsteuer, Gewinn und weitere Textaufgaben.',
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
    const unit = data.unit || null;
    const isText = data.isTextProblem || false;

    return {
      question: data.question,
      questionHTML: data.questionHTML,
      checkAnswer(userInput) {
        return checkNumeric(userInput, answer);
      },
      getCorrectAnswer() {
        if (unit === '€') return formatEuro(answer);
        if (unit === '%') return `${formatNumber(answer)}%`;
        return formatNumber(answer);
      },
      hint: data.hint,
      solutionSteps: data.steps,
      difficulty,
      isTextProblem: isText,
      inputPlaceholder: 'Ergebnis eingeben',
      unit
    };
  }
};
