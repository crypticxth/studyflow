// grundrechenarten.js – Grundrechenarten & Terme Generator
// Covers: +, -, *, /, order of operations, brackets, negative numbers, complex expressions, Textaufgaben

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
  const cleaned = input.toString().trim().replace(',', '.');
  return parseFloat(cleaned);
}

function checkNumeric(userInput, correct, tolerance = 0.01) {
  const val = parseAnswer(userInput);
  if (isNaN(val)) return false;
  return Math.abs(val - correct) < tolerance;
}

function formatNumber(n) {
  // Display with German comma for decimals
  const s = round2(n).toString();
  return s.replace('.', ',');
}

// ─── Leicht ──────────────────────────────────────────────
function generateLeicht() {
  const type = randInt(0, 2);

  if (type === 0) {
    // Simple two-operand expression
    const op = pick(['+', '-', '*']);
    let a, b, answer, questionText, questionHtml;
    if (op === '+') {
      a = randInt(10, 99);
      b = randInt(10, 99);
      answer = a + b;
    } else if (op === '-') {
      a = randInt(20, 99);
      b = randInt(1, a);
      answer = a - b;
    } else {
      a = randInt(2, 12);
      b = randInt(2, 12);
      answer = a * b;
    }
    questionText = `Berechne: ${a} ${op} ${b}`;
    questionHtml = `Berechne: <strong>${a} ${op} ${b}</strong>`;
    return {
      question: questionText,
      questionHTML: questionHtml,
      answer,
      hint: `Führe die Rechenoperation ${op} aus.`,
      steps: [
        `${a} ${op} ${b}`,
        `= ${answer}`
      ]
    };
  }

  if (type === 1) {
    // Division with integer result
    const b = randInt(2, 12);
    const answer = randInt(2, 12);
    const a = b * answer;
    return {
      question: `Berechne: ${a} ÷ ${b}`,
      questionHTML: `Berechne: <strong>${a} ÷ ${b}</strong>`,
      answer,
      hint: `Überlege: ${b} × ? = ${a}`,
      steps: [
        `${a} ÷ ${b}`,
        `= ${answer}`
      ]
    };
  }

  // type === 2: Punkt vor Strich (order of operations)
  const a = randInt(2, 10);
  const b = randInt(2, 9);
  const c = randInt(2, 9);
  const useMultFirst = pick([true, false]);

  if (useMultFirst) {
    // a + b * c
    const answer = a + b * c;
    return {
      question: `Berechne: ${a} + ${b} · ${c}`,
      questionHTML: `Berechne: <strong>${a} + ${b} · ${c}</strong>`,
      answer,
      hint: 'Denke an die Regel „Punkt vor Strich": Erst Multiplikation, dann Addition.',
      steps: [
        `${a} + ${b} · ${c}`,
        `Punkt vor Strich: ${b} · ${c} = ${b * c}`,
        `${a} + ${b * c} = ${answer}`
      ]
    };
  } else {
    // a * b + c
    const answer = a * b + c;
    return {
      question: `Berechne: ${a} · ${b} + ${c}`,
      questionHTML: `Berechne: <strong>${a} · ${b} + ${c}</strong>`,
      answer,
      hint: 'Punkt vor Strich: Zuerst multiplizieren, dann addieren.',
      steps: [
        `${a} · ${b} + ${c}`,
        `Punkt vor Strich: ${a} · ${b} = ${a * b}`,
        `${a * b} + ${c} = ${answer}`
      ]
    };
  }
}

// ─── Mittel ──────────────────────────────────────────────
function generateMittel() {
  const type = randInt(0, 3);

  if (type === 0) {
    // Klammern auflösen: (a + b) * c
    const a = randInt(2, 15);
    const b = randInt(2, 15);
    const c = randInt(2, 9);
    const answer = (a + b) * c;
    return {
      question: `Berechne: (${a} + ${b}) · ${c}`,
      questionHTML: `Berechne: <strong>(${a} + ${b}) · ${c}</strong>`,
      answer,
      hint: 'Berechne zuerst den Klammerausdruck, dann multipliziere.',
      steps: [
        `(${a} + ${b}) · ${c}`,
        `Klammer: ${a} + ${b} = ${a + b}`,
        `${a + b} · ${c} = ${answer}`
      ]
    };
  }

  if (type === 1) {
    // Negative Zahlen: a - b * c (where result may be negative)
    const a = randInt(1, 20);
    const b = randInt(2, 8);
    const c = randInt(3, 8);
    const answer = a - b * c;
    return {
      question: `Berechne: ${a} − ${b} · ${c}`,
      questionHTML: `Berechne: <strong>${a} − ${b} · ${c}</strong>`,
      answer,
      hint: 'Punkt vor Strich! Erst multiplizieren, dann subtrahieren. Das Ergebnis kann negativ sein.',
      steps: [
        `${a} − ${b} · ${c}`,
        `Punkt vor Strich: ${b} · ${c} = ${b * c}`,
        `${a} − ${b * c} = ${answer}`
      ]
    };
  }

  if (type === 2) {
    // Multi-step: a * b - c * d + e
    const a = randInt(2, 8);
    const b = randInt(2, 8);
    const c = randInt(2, 8);
    const d = randInt(2, 8);
    const e = randInt(1, 20);
    const answer = a * b - c * d + e;
    return {
      question: `Berechne: ${a} · ${b} − ${c} · ${d} + ${e}`,
      questionHTML: `Berechne: <strong>${a} · ${b} − ${c} · ${d} + ${e}</strong>`,
      answer,
      hint: 'Berechne zuerst alle Multiplikationen (Punkt vor Strich), dann addiere/subtrahiere von links nach rechts.',
      steps: [
        `${a} · ${b} − ${c} · ${d} + ${e}`,
        `${a} · ${b} = ${a * b}`,
        `${c} · ${d} = ${c * d}`,
        `${a * b} − ${c * d} + ${e}`,
        `= ${a * b - c * d} + ${e}`,
        `= ${answer}`
      ]
    };
  }

  // type === 3: negative numbers addition/subtraction
  const a = randInt(-20, -2);
  const b = randInt(-15, 15);
  const op = pick(['+', '-']);
  const answer = op === '+' ? a + b : a - b;
  const display = b < 0
    ? `(${a}) ${op} (${b})`
    : `(${a}) ${op} ${b}`;
  return {
    question: `Berechne: ${display}`,
    questionHTML: `Berechne: <strong>${display}</strong>`,
    answer,
    hint: 'Achte auf die Vorzeichen! Minus und Minus ergibt Plus.',
    steps: [
      display,
      `= ${answer}`
    ]
  };
}

// ─── Schwer ──────────────────────────────────────────────
function generateSchwer() {
  const type = randInt(0, 2);

  if (type === 0) {
    // Nested parentheses: a * (b + c * (d - e))
    const a = randInt(2, 5);
    const b = randInt(1, 10);
    const c = randInt(2, 5);
    const d = randInt(6, 15);
    const e = randInt(1, d - 1);
    const inner = d - e;
    const mid = b + c * inner;
    const answer = a * mid;
    return {
      question: `Berechne: ${a} · (${b} + ${c} · (${d} − ${e}))`,
      questionHTML: `Berechne: <strong>${a} · (${b} + ${c} · (${d} − ${e}))</strong>`,
      answer,
      hint: 'Löse von innen nach außen auf: Zuerst die innerste Klammer, dann Punkt vor Strich, dann die äußere Klammer.',
      steps: [
        `${a} · (${b} + ${c} · (${d} − ${e}))`,
        `Innerste Klammer: ${d} − ${e} = ${inner}`,
        `${a} · (${b} + ${c} · ${inner})`,
        `Punkt vor Strich: ${c} · ${inner} = ${c * inner}`,
        `${a} · (${b} + ${c * inner})`,
        `Klammer: ${b} + ${c * inner} = ${mid}`,
        `${a} · ${mid} = ${answer}`
      ]
    };
  }

  if (type === 1) {
    // Complex expression with division: (a + b) * c - d ÷ e
    const e = randInt(2, 8);
    const dDiv = randInt(2, 8);
    const d = e * dDiv; // ensures clean division
    const a = randInt(3, 12);
    const b = randInt(3, 12);
    const c = randInt(2, 6);
    const answer = (a + b) * c - d / e;
    return {
      question: `Berechne: (${a} + ${b}) · ${c} − ${d} ÷ ${e}`,
      questionHTML: `Berechne: <strong>(${a} + ${b}) · ${c} − ${d} ÷ ${e}</strong>`,
      answer,
      hint: 'Klammern zuerst, dann Punkt vor Strich (Multiplikation und Division), dann Strichrechnung.',
      steps: [
        `(${a} + ${b}) · ${c} − ${d} ÷ ${e}`,
        `Klammer: ${a} + ${b} = ${a + b}`,
        `${a + b} · ${c} = ${(a + b) * c}`,
        `${d} ÷ ${e} = ${d / e}`,
        `${(a + b) * c} − ${d / e} = ${answer}`
      ]
    };
  }

  // type === 2: Textaufgabe
  const textType = randInt(0, 2);

  if (textType === 0) {
    const preis = randInt(3, 15);
    const anzahl = randInt(3, 8);
    const rabatt = randInt(2, 5);
    const gesamt = preis * anzahl - rabatt;
    return {
      question: `Ein Schüler kauft ${anzahl} Hefte zu je ${preis} € und bekommt ${rabatt} € Rabatt. Wie viel bezahlt er?`,
      questionHTML: `Ein Schüler kauft <strong>${anzahl} Hefte</strong> zu je <strong>${preis} €</strong> und bekommt <strong>${rabatt} € Rabatt</strong>. Wie viel bezahlt er?`,
      answer: gesamt,
      hint: 'Berechne zuerst den Gesamtpreis ohne Rabatt, dann ziehe den Rabatt ab.',
      steps: [
        `Gesamtpreis: ${anzahl} · ${preis} € = ${anzahl * preis} €`,
        `Abzüglich Rabatt: ${anzahl * preis} € − ${rabatt} € = ${gesamt} €`
      ],
      isTextProblem: true,
      unit: '€'
    };
  }

  if (textType === 1) {
    const personen = randInt(3, 8);
    const proPerson = randInt(5, 20);
    const extra = randInt(10, 30);
    const gesamt = personen * proPerson + extra;
    return {
      question: `Für ein Klassenfest zahlt jede der ${personen} Personen ${proPerson} € Eintritt. Zusätzlich fallen ${extra} € für Getränke an. Wie hoch sind die Gesamtkosten?`,
      questionHTML: `Für ein Klassenfest zahlt jede der <strong>${personen} Personen</strong> je <strong>${proPerson} € Eintritt</strong>. Zusätzlich fallen <strong>${extra} € für Getränke</strong> an. Wie hoch sind die Gesamtkosten?`,
      answer: gesamt,
      hint: 'Eintritt = Personen × Preis pro Person, dann Getränke addieren.',
      steps: [
        `Eintritt: ${personen} · ${proPerson} € = ${personen * proPerson} €`,
        `Gesamtkosten: ${personen * proPerson} € + ${extra} € = ${gesamt} €`
      ],
      isTextProblem: true,
      unit: '€'
    };
  }

  const kmHin = randInt(15, 50);
  const kmRueck = randInt(15, 50);
  const tage = randInt(2, 5);
  const gesamt = (kmHin + kmRueck) * tage;
  return {
    question: `Lisa fährt täglich ${kmHin} km zur Arbeit und ${kmRueck} km zurück. Wie viele Kilometer legt sie in ${tage} Tagen zurück?`,
    questionHTML: `Lisa fährt täglich <strong>${kmHin} km</strong> zur Arbeit und <strong>${kmRueck} km</strong> zurück. Wie viele Kilometer legt sie in <strong>${tage} Tagen</strong> zurück?`,
    answer: gesamt,
    hint: 'Berechne zuerst die tägliche Strecke (Hin + Rück), dann multipliziere mit der Anzahl der Tage.',
    steps: [
      `Tägliche Strecke: ${kmHin} km + ${kmRueck} km = ${kmHin + kmRueck} km`,
      `In ${tage} Tagen: ${kmHin + kmRueck} km · ${tage} = ${gesamt} km`
    ],
    isTextProblem: true,
    unit: 'km'
  };
}

export default {
  id: 'grundrechenarten',
  name: 'Grundrechenarten & Terme',
  icon: '🔢',
  category: 'Arithmetik',
  description: 'Addition, Subtraktion, Multiplikation, Division, Punkt-vor-Strich, Klammerausdrücke und Terme mit negativen Zahlen.',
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
    const isText = data.isTextProblem || false;
    const unit = data.unit || null;

    return {
      question: data.question,
      questionHTML: data.questionHTML,
      checkAnswer(userInput) {
        return checkNumeric(userInput, answer);
      },
      getCorrectAnswer() {
        return unit ? `${formatNumber(answer)} ${unit}` : formatNumber(answer);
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
