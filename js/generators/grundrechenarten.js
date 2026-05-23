// grundrechenarten.js – Grundrechenarten & Terme Generator
// Covers: +, -, *, /, order of operations, brackets, negative numbers, complex expressions, Textaufgaben, Terme & Variablen (v4.1)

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

// ─── ALGEBRAIC PARSER & EQUIVALENCE CHECKERS ───────────────────────

function parseTerm(str) {
  // Normalize exponents and notation
  str = str.toString().toLowerCase();
  str = str.replace(/²/g, '^2').replace(/³/g, '^3');
  str = str.replace(/([a-z])([23])/g, '$1^$2'); // e.g. x2 -> x^2
  str = str.replace(/\s+/g, '');
  
  // Insert '+' before any '-' to easily split by '+'
  str = str.replace(/-/g, '+-');
  const parts = str.split('+');
  const coeffMap = {};
  
  for (const part of parts) {
    if (!part) continue;
    
    // Match variables like x, x^2, a, b, a^2
    const varMatch = part.match(/[a-z]+(?:\^[0-9]+)?/g);
    const variable = varMatch ? varMatch[0] : '';
    const coeffStr = part.replace(/[a-z]+(?:\^[0-9]+)?/g, '');
    
    let coeff = 1;
    if (coeffStr === '-') coeff = -1;
    else if (coeffStr === '+') coeff = 1;
    else if (coeffStr) coeff = parseFloat(coeffStr);
    
    coeffMap[variable] = (coeffMap[variable] || 0) + coeff;
  }
  return coeffMap;
}

function checkTermEquivalence(userInput, correctTerm) {
  try {
    const userMap = parseTerm(userInput);
    const correctMap = parseTerm(correctTerm);
    
    const keys = new Set([...Object.keys(userMap), ...Object.keys(correctMap)]);
    for (const key of keys) {
      const v1 = userMap[key] || 0;
      const v2 = correctMap[key] || 0;
      if (Math.abs(v1 - v2) > 0.0001) return false;
    }
    return true;
  } catch (e) {
    return false;
  }
}

// ─── Leicht ──────────────────────────────────────────────
function generateLeicht() {
  const type = randInt(0, 4);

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

  if (type === 2) {
    // Punkt vor Strich (order of operations)
    const a = randInt(2, 10);
    const b = randInt(2, 9);
    const c = randInt(2, 9);
    const useMultFirst = pick([true, false]);

    if (useMultFirst) {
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

  if (type === 3) {
    // Combining terms with one variable: e.g. 5x + 3x = 8x or 7x - 4x = 3x
    const variable = pick(['x', 'a', 'y', 'b']);
    const c1 = randInt(2, 12);
    const c2 = randInt(2, 12);
    const op = pick(['+', '-']);
    let answerCoeff;
    
    if (op === '+') {
      answerCoeff = c1 + c2;
    } else {
      answerCoeff = c1 - c2;
    }
    
    const expr = `${c1}${variable} ${op} ${c2}${variable}`;
    const answer = `${answerCoeff}${variable}`;
    
    return {
      question: `Vereinfache den Term: ${expr}`,
      questionHTML: `Vereinfache den Term: <strong>${expr}</strong>`,
      answer,
      hint: `Addiere oder subtrahiere die Zahlen vor dem "${variable}".`,
      steps: [
        `${c1}${variable} ${op} ${c2}${variable}`,
        `Rechne: ${c1} ${op} ${c2} = ${answerCoeff}`,
        `Ergebnis: ${answer}`
      ]
    };
  }

  // type === 4: Combining terms with two variables: e.g. 3x + 5y + 4x - 2y = 7x + 3y
  const v1 = 'x';
  const v2 = 'y';
  const c1 = randInt(2, 9);
  const c2 = randInt(2, 9);
  
  let c3 = randInt(2, 9);
  while (c1 === c3) c3 = randInt(2, 9);
  let c4 = randInt(2, 9);
  while (c2 === c4) c4 = randInt(2, 9);
  
  const op1 = pick(['+', '-']);
  const op2 = pick(['+', '-']);
  
  const xCoeff = op1 === '+' ? c1 + c3 : c1 - c3;
  const yCoeff = op2 === '+' ? c2 + c4 : c2 - c4;
  
  const expr = `${c1}${v1} ${op2 === '+' ? '+' : '-'} ${c2}${v2} ${op1 === '+' ? '+' : '-'} ${c3}${v1} ${op2 === '+' ? '-' : '+'} ${c4}${v2}`;
  
  const yPart = yCoeff >= 0 ? `+ ${yCoeff}${v2}` : `- ${Math.abs(yCoeff)}${v2}`;
  const answer = `${xCoeff}${v1}${yCoeff >= 0 ? '+' : ''}${yCoeff}${v2}`;
  
  return {
    question: `Vereinfache den Term: ${expr}`,
    questionHTML: `Vereinfache den Term: <strong>${expr}</strong>`,
    answer,
    hint: `Fasse die Terme mit ${v1} und die Terme mit ${v2} getrennt zusammen.`,
    steps: [
      `Sortiere die Variablen: ${c1}${v1} ${op1 === '+' ? '+' : '-'} ${c3}${v1} ${op2 === '+' ? '+' : '-'} ${c2}${v2} ${op2 === '+' ? '-' : '+'} ${c4}${v2}`,
      `Fasse ${v1} zusammen: ${c1} ${op1} ${c3} = ${xCoeff}`,
      `Fasse ${v2} zusammen: ${op2 === '+' ? '' : '-'}${c2} ${op2 === '+' ? '-' : '+'} ${c4} = ${yCoeff}`,
      `Ergebnis: ${xCoeff}${v1} ${yPart}`
    ]
  };
}

// ─── Mittel ──────────────────────────────────────────────
function generateMittel() {
  const type = randInt(0, 5);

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

  if (type === 3) {
    // Negative numbers addition/subtraction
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

  if (type === 4) {
    // Distributive law with number factor: e.g. 3 * (2x - 5)
    const v = pick(['x', 'a', 'y']);
    const factor = randInt(2, 7) * pick([1, -1]);
    const c1 = randInt(2, 8);
    const c2 = randInt(2, 9) * pick([1, -1]);
    
    const bracket = `${c1}${v} ${c2 >= 0 ? '+' : '-'} ${Math.abs(c2)}`;
    const expr = `${factor} · (${bracket})`;
    
    const r1 = factor * c1;
    const r2 = factor * c2;
    const answer = `${r1}${v}${r2 >= 0 ? '+' : ''}${r2}`;
    
    return {
      question: `Multipliziere aus: ${expr}`,
      questionHTML: `Multipliziere aus: <strong>${factor} · (${bracket})</strong>`,
      answer,
      hint: `Multipliziere den Faktor ${factor} mit jedem Glied in der Klammer.`,
      steps: [
        `${factor} · (${bracket})`,
        `= ${factor} · (${c1}${v}) + ${factor} · (${c2})`,
        `= ${r1}${v} ${r2 >= 0 ? '+' : '-'} ${Math.abs(r2)}`
      ]
    };
  }

  // type === 5: Distributive law with variable factor: e.g. x * (x + 5)
  const v = pick(['x', 'a', 'y']);
  const c = randInt(2, 9);
  const expr = `${v} · (${v} + ${c})`;
  const answer = `${v}^2+${c}${v}`;
  
  return {
    question: `Multipliziere aus: ${expr}`,
    questionHTML: `Multipliziere aus: <strong>${v} · (${v} + ${c})</strong>`,
    answer,
    hint: `Multipliziere ${v} mit ${v} (das ergibt ${v}²) und mit ${c}.`,
    steps: [
      `${v} · (${v} + ${c})`,
      `= ${v} · ${v} + ${v} · ${c}`,
      `= ${v}² + ${c}${v}`
    ]
  };
}

// ─── Schwer ──────────────────────────────────────────────
function generateSchwer() {
  const type = randInt(0, 5);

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

  if (type === 2) {
    // Textaufgabe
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

  if (type === 3) {
    // 1st Binomial Formula: (x + a)^2 = x^2 + 2ax + a^2
    const v = 'x';
    const a = randInt(2, 10);
    const expr = `(${v} + ${a})²`;
    const answer = `${v}^2+${2 * a}${v}+${a * a}`;
    
    return {
      question: `Wende die 1. Binomische Formel an: ${expr}`,
      questionHTML: `Wende die 1. Binomische Formel an: <strong>(${v} + ${a})²</strong>`,
      answer,
      hint: `Die Formel lautet: (a + b)² = a² + 2ab + b². Hier ist a = ${v} und b = ${a}.`,
      steps: [
        `(${v} + ${a})²`,
        `= ${v}² + 2 · ${v} · ${a} + ${a}²`,
        `= ${v}² + ${2 * a}${v} + ${a * a}`
      ]
    };
  }

  if (type === 4) {
    // 2nd Binomial Formula: (x - a)^2 = x^2 - 2ax + a^2
    const v = 'x';
    const a = randInt(2, 10);
    const expr = `(${v} - ${a})²`;
    const answer = `${v}^2-${2 * a}${v}+${a * a}`;
    
    return {
      question: `Wende die 2. Binomische Formel an: ${expr}`,
      questionHTML: `Wende die 2. Binomische Formel an: <strong>(${v} - ${a})²</strong>`,
      answer,
      hint: `Die Formel lautet: (a - b)² = a² - 2ab + b². Hier ist a = ${v} und b = ${a}.`,
      steps: [
        `(${v} - ${a})²`,
        `= ${v}² - 2 · ${v} · ${a} + ${a}²`,
        `= ${v}² - ${2 * a}${v} + ${a * a}`
      ]
    };
  }

  // type === 5: 3rd Binomial Formula: (x + a)(x - a) = x^2 - a^2
  const v = 'x';
  const a = randInt(2, 10);
  const expr = `(${v} + ${a}) · (${v} - ${a})`;
  const answer = `${v}^2-${a * a}`;
  
  return {
    question: `Wende die 3. Binomische Formel an: ${expr}`,
    questionHTML: `Wende die 3. Binomische Formel an: <strong>(${v} + ${a}) · (${v} - ${a})</strong>`,
    answer,
    hint: `Die Formel lautet: (a + b)(a - b) = a² - b². Hier ist a = ${v} und b = ${a}.`,
    steps: [
      `(${v} + ${a}) · (${v} - ${a})`,
      `= ${v}² - ${a}²`,
      `= ${v}² - ${a * a}`
    ]
  };
}

export default {
  id: 'grundrechenarten',
  name: 'Grundrechenarten & Terme',
  icon: '🔢',
  category: 'Arithmetik',
  description: 'Grundrechenarten, negative Zahlen, Klammern, Termvereinfachung und Binomische Formeln.',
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
    const isAlgebraic = /[a-z]/i.test(String(answer));

    return {
      question: data.question,
      questionHTML: data.questionHTML,
      checkAnswer(userInput) {
        if (isAlgebraic) {
          return checkTermEquivalence(userInput, answer);
        } else {
          return checkNumeric(userInput, answer);
        }
      },
      getCorrectAnswer() {
        if (isAlgebraic) {
          // Format algebraic term beautifully for display
          return String(answer)
            .replace(/\^2/g, '²')
            .replace(/\^3/g, '³')
            .replace(/\+/g, ' + ')
            .replace(/-/g, ' - ')
            .replace(/\s+/g, ' ')
            .trim();
        }
        return unit ? `${formatNumber(answer)} ${unit}` : formatNumber(answer);
      },
      hint: data.hint,
      solutionSteps: data.steps,
      difficulty,
      isTextProblem: isText,
      inputPlaceholder: isAlgebraic ? 'z.B. 5x + 3y oder x² - 9' : 'Ergebnis eingeben',
      unit
    };
  }
};
