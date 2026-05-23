// potenzen-wurzeln.js – Potenzen & Wurzeln Generator
// Covers: powers, roots, power rules, negative exponents, fractional exponents, simplification, Textaufgaben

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
  return round2(n).toString().replace('.', ',');
}

// Perfect squares for clean root problems
const PERFECT_SQUARES = [
  { n: 1, root: 1 }, { n: 4, root: 2 }, { n: 9, root: 3 },
  { n: 16, root: 4 }, { n: 25, root: 5 }, { n: 36, root: 6 },
  { n: 49, root: 7 }, { n: 64, root: 8 }, { n: 81, root: 9 },
  { n: 100, root: 10 }, { n: 121, root: 11 }, { n: 144, root: 12 },
  { n: 169, root: 13 }, { n: 196, root: 14 }, { n: 225, root: 15 }
];

// ─── Leicht ──────────────────────────────────────────────
function generateLeicht() {
  const type = randInt(0, 2);

  if (type === 0) {
    // Simple powers: a^n
    const base = randInt(2, 10);
    const exp = pick([2, 3]);
    const answer = Math.pow(base, exp);
    const supText = exp === 2 ? '²' : '³';
    return {
      question: `Berechne: ${base}${supText}`,
      questionHTML: `Berechne: <strong>${base}<sup>${exp}</sup></strong>`,
      answer,
      hint: `${base}${supText} bedeutet: ${base} wird ${exp}-mal mit sich selbst multipliziert.`,
      steps: [
        `${base}${supText} = ${Array(exp).fill(base).join(' · ')}`,
        `= ${answer}`
      ]
    };
  }

  if (type === 1) {
    // Simple square roots
    const sq = pick(PERFECT_SQUARES.filter(s => s.n <= 144));
    return {
      question: `Berechne: √${sq.n}`,
      questionHTML: `Berechne: <strong>√${sq.n}</strong>`,
      answer: sq.root,
      hint: `Welche Zahl ergibt mit sich selbst multipliziert ${sq.n}?`,
      steps: [
        `√${sq.n} = ?`,
        `${sq.root} · ${sq.root} = ${sq.n}`,
        `√${sq.n} = ${sq.root}`
      ]
    };
  }

  // Powers of 10
  const exp = randInt(1, 6);
  const answer = Math.pow(10, exp);
  return {
    question: `Berechne: 10${superscript(exp)}`,
    questionHTML: `Berechne: <strong>10<sup>${exp}</sup></strong>`,
    answer,
    hint: `10${superscript(exp)} = 1 gefolgt von ${exp} Nullen.`,
    steps: [
      `10${superscript(exp)} = ${answer}`
    ]
  };
}

// ─── Mittel ──────────────────────────────────────────────
function generateMittel() {
  const type = randInt(0, 3);

  if (type === 0) {
    // Power rule: a^m * a^n = a^(m+n)
    const base = randInt(2, 7);
    const m = randInt(2, 4);
    const n = randInt(2, 4);
    const resultExp = m + n;
    const answer = Math.pow(base, resultExp);
    return {
      question: `Vereinfache und berechne: ${base}${superscript(m)} · ${base}${superscript(n)}`,
      questionHTML: `Vereinfache und berechne: <strong>${base}<sup>${m}</sup> · ${base}<sup>${n}</sup></strong>`,
      answer,
      hint: 'Potenzgesetz: a^m · a^n = a^(m+n). Gleiche Basis → Exponenten addieren.',
      steps: [
        `${base}${superscript(m)} · ${base}${superscript(n)}`,
        `= ${base}${superscript(m)}⁺${superscript(n)}  (Exponenten addieren)`,
        `= ${base}${superscript(resultExp)}`,
        `= ${answer}`
      ]
    };
  }

  if (type === 1) {
    // Power rule: a^m / a^n = a^(m-n)
    const base = randInt(2, 5);
    const m = randInt(4, 7);
    const n = randInt(1, m - 1);
    const resultExp = m - n;
    const answer = Math.pow(base, resultExp);
    return {
      question: `Vereinfache und berechne: ${base}${superscript(m)} ÷ ${base}${superscript(n)}`,
      questionHTML: `Vereinfache und berechne: <strong>${base}<sup>${m}</sup> ÷ ${base}<sup>${n}</sup></strong>`,
      answer,
      hint: 'Potenzgesetz: a^m ÷ a^n = a^(m−n). Gleiche Basis → Exponenten subtrahieren.',
      steps: [
        `${base}${superscript(m)} ÷ ${base}${superscript(n)}`,
        `= ${base}${superscript(m)}⁻${superscript(n)}  (Exponenten subtrahieren)`,
        `= ${base}${superscript(resultExp)}`,
        `= ${answer}`
      ]
    };
  }

  if (type === 2) {
    // Power of a power: (a^m)^n = a^(m*n)
    const base = randInt(2, 4);
    const m = randInt(2, 3);
    const n = randInt(2, 3);
    const resultExp = m * n;
    const answer = Math.pow(base, resultExp);
    return {
      question: `Vereinfache und berechne: (${base}${superscript(m)})${superscript(n)}`,
      questionHTML: `Vereinfache und berechne: <strong>(${base}<sup>${m}</sup>)<sup>${n}</sup></strong>`,
      answer,
      hint: 'Potenzgesetz: (a^m)^n = a^(m·n). Exponenten multiplizieren.',
      steps: [
        `(${base}${superscript(m)})${superscript(n)}`,
        `= ${base}${superscript(m)}·${superscript(n)}  (Exponenten multiplizieren)`,
        `= ${base}${superscript(resultExp)}`,
        `= ${answer}`
      ]
    };
  }

  // Cube root (perfect cubes)
  const cubeRoot = randInt(2, 6);
  const cube = cubeRoot * cubeRoot * cubeRoot;
  return {
    question: `Berechne: ∛${cube}`,
    questionHTML: `Berechne: <strong>∛${cube}</strong>`,
    answer: cubeRoot,
    hint: `Welche Zahl ergibt dreimal mit sich multipliziert ${cube}?`,
    steps: [
      `∛${cube} = ?`,
      `${cubeRoot} · ${cubeRoot} · ${cubeRoot} = ${cube}`,
      `∛${cube} = ${cubeRoot}`
    ]
  };
}

// ─── Schwer ──────────────────────────────────────────────
function generateSchwer() {
  const type = randInt(0, 3);

  if (type === 0) {
    // Negative exponents: a^(-n) = 1/a^n
    const base = randInt(2, 5);
    const n = randInt(1, 3);
    const answer = round2(1 / Math.pow(base, n));
    const denominator = Math.pow(base, n);
    return {
      question: `Berechne: ${base}⁻${superscript(n)}`,
      questionHTML: `Berechne: <strong>${base}<sup>-${n}</sup></strong>`,
      answer,
      hint: 'Negativer Exponent: a⁻ⁿ = 1/aⁿ',
      steps: [
        `${base}⁻${superscript(n)} = 1 / ${base}${superscript(n)}`,
        `= 1 / ${denominator}`,
        `= ${formatNumber(answer)}`
      ],
      acceptFraction: { num: 1, den: denominator }
    };
  }

  if (type === 1) {
    // Simplify square root: √(a²·b) = a√b
    // Use known simplifiable roots
    const simplifications = [
      { input: 8, outer: 2, inner: 2 },    // √8 = 2√2
      { input: 12, outer: 2, inner: 3 },   // √12 = 2√3
      { input: 18, outer: 3, inner: 2 },   // √18 = 3√2
      { input: 20, outer: 2, inner: 5 },   // √20 = 2√5
      { input: 27, outer: 3, inner: 3 },   // √27 = 3√3
      { input: 32, outer: 4, inner: 2 },   // √32 = 4√2
      { input: 45, outer: 3, inner: 5 },   // √45 = 3√5
      { input: 48, outer: 4, inner: 3 },   // √48 = 4√3
      { input: 50, outer: 5, inner: 2 },   // √50 = 5√2
      { input: 75, outer: 5, inner: 3 },   // √75 = 5√3
      { input: 98, outer: 7, inner: 2 },   // √98 = 7√2
    ];
    const s = pick(simplifications);
    const answer = round2(Math.sqrt(s.input));
    return {
      question: `Vereinfache: √${s.input}`,
      questionHTML: `Vereinfache: <strong>√${s.input}</strong>`,
      answer,
      hint: `Zerlege ${s.input} in ein Produkt, bei dem ein Faktor eine Quadratzahl ist: ${s.input} = ${s.outer * s.outer} · ${s.inner}`,
      steps: [
        `√${s.input}`,
        `${s.input} = ${s.outer * s.outer} · ${s.inner}  (${s.outer}² · ${s.inner})`,
        `√${s.input} = √(${s.outer}² · ${s.inner})`,
        `= ${s.outer} · √${s.inner}`,
        `= ${s.outer}√${s.inner} ≈ ${formatNumber(answer)}`
      ],
      // Also accept "a√b" format as string
      checkSpecial(userInput) {
        const trimmed = userInput.trim();
        // Check "a√b" format
        const sqrtMatch = trimmed.match(/^(\d+)\s*[√]\s*(\d+)$/);
        if (sqrtMatch) {
          return parseInt(sqrtMatch[1]) === s.outer && parseInt(sqrtMatch[2]) === s.inner;
        }
        // Check decimal
        return checkNumeric(userInput, answer, 0.05);
      }
    };
  }

  if (type === 2) {
    // Combined power expression: (a^m · b^m) = (a·b)^m
    const a = randInt(2, 5);
    const b = randInt(2, 5);
    const m = randInt(2, 3);
    const answer = Math.pow(a * b, m);
    return {
      question: `Berechne: ${a}${superscript(m)} · ${b}${superscript(m)}`,
      questionHTML: `Berechne: <strong>${a}<sup>${m}</sup> · ${b}<sup>${m}</sup></strong>`,
      answer,
      hint: 'Potenzgesetz: a^m · b^m = (a·b)^m. Gleiche Exponenten → Basen multiplizieren.',
      steps: [
        `${a}${superscript(m)} · ${b}${superscript(m)}`,
        `= (${a} · ${b})${superscript(m)}  (gleiche Exponenten)`,
        `= ${a * b}${superscript(m)}`,
        `= ${answer}`
      ]
    };
  }

  // Textaufgabe
  const textType = randInt(0, 1);
  if (textType === 0) {
    // Bacteria doubling
    const start = pick([100, 200, 500, 1000]);
    const hours = randInt(3, 6);
    const answer = start * Math.pow(2, hours);
    return {
      question: `Eine Bakterienkultur verdoppelt sich jede Stunde. Zu Beginn sind ${start} Bakterien vorhanden. Wie viele sind es nach ${hours} Stunden?`,
      questionHTML: `Eine Bakterienkultur <strong>verdoppelt sich jede Stunde</strong>. Zu Beginn sind <strong>${start} Bakterien</strong> vorhanden. Wie viele sind es nach <strong>${hours} Stunden</strong>?`,
      answer,
      isTextProblem: true,
      hint: 'Bei Verdopplung: Anzahl = Startwert · 2ⁿ (n = Anzahl Stunden)',
      steps: [
        `Anzahl = ${start} · 2${superscript(hours)}`,
        `2${superscript(hours)} = ${Math.pow(2, hours)}`,
        `Anzahl = ${start} · ${Math.pow(2, hours)} = ${answer}`
      ]
    };
  }

  // Paper folding
  const folds = randInt(3, 7);
  const answer = Math.pow(2, folds);
  return {
    question: `Ein Blatt Papier wird ${folds}-mal gefaltet. In wie viele Schichten besteht das Papier dann?`,
    questionHTML: `Ein Blatt Papier wird <strong>${folds}-mal</strong> gefaltet. In wie viele Schichten besteht das Papier dann?`,
    answer,
    isTextProblem: true,
    hint: 'Bei jedem Falten verdoppelt sich die Anzahl der Schichten: 2ⁿ',
    steps: [
      `Schichten = 2${superscript(folds)}`,
      `= ${answer} Schichten`
    ]
  };
}

function superscript(n) {
  const superscripts = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  return n.toString().split('').map(c => superscripts[c] || c).join('');
}

export default {
  id: 'potenzen-wurzeln',
  name: 'Potenzen & Wurzeln',
  icon: '√',
  category: 'Arithmetik',
  description: 'Potenzen berechnen, Potenzgesetze anwenden, Quadrat- und Kubikwurzeln, Wurzeln vereinfachen und negative Exponenten.',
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
    const hasSpecialCheck = typeof data.checkSpecial === 'function';
    const acceptFraction = data.acceptFraction || null;

    return {
      question: data.question,
      questionHTML: data.questionHTML,
      checkAnswer(userInput) {
        if (hasSpecialCheck) {
          return data.checkSpecial(userInput);
        }
        if (acceptFraction) {
          // Also accept fraction form like 1/8
          const trimmed = userInput.toString().trim();
          const fractionMatch = trimmed.match(/^(-?\d+)\s*\/\s*(-?\d+)$/);
          if (fractionMatch) {
            const num = parseInt(fractionMatch[1]);
            const den = parseInt(fractionMatch[2]);
            if (den === 0) return false;
            return Math.abs(num / den - answer) < 0.001;
          }
        }
        return checkNumeric(userInput, answer, 0.05);
      },
      getCorrectAnswer() {
        if (acceptFraction) {
          return `${acceptFraction.num}/${acceptFraction.den}`;
        }
        return formatNumber(answer);
      },
      hint: data.hint,
      solutionSteps: data.steps,
      difficulty,
      isTextProblem: isText,
      inputPlaceholder: 'Ergebnis eingeben',
      unit: null
    };
  }
};
