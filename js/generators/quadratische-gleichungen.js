// quadratische-gleichungen.js — Quadratische Gleichungen Generator
// Realschulabschluss Hessen Externenprüfung

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function formatNumber(n) {
  if (Number.isInteger(n)) return String(n);
  const rounded = Math.round(n * 10000) / 10000;
  if (Number.isInteger(rounded)) return String(rounded);
  return String(rounded).replace('.', ',');
}

function parseUserNumber(input) {
  const cleaned = input.replace(',', '.').replace(/\s/g, '');
  const fracMatch = cleaned.match(/^(-?\d+)\/(\d+)$/);
  if (fracMatch) {
    return parseFloat(fracMatch[1]) / parseFloat(fracMatch[2]);
  }
  return parseFloat(cleaned);
}

function numbersClose(a, b, eps = 0.01) {
  return Math.abs(a - b) < eps;
}

function formatCoeff(c, variable, first = false) {
  if (c === 0) return '';
  let str = '';
  if (first) {
    if (c === 1) str = variable;
    else if (c === -1) str = '−' + variable;
    else str = c + variable;
  } else {
    if (c === 1) str = ' + ' + variable;
    else if (c === -1) str = ' − ' + variable;
    else if (c > 0) str = ' + ' + c + variable;
    else str = ' − ' + Math.abs(c) + variable;
  }
  return str;
}

function generateLeicht() {
  const type = randInt(1, 2);

  if (type === 1) {
    // x² = a (a positive, perfect square or simple)
    const xVal = randInt(1, 12);
    const a = xVal * xVal;

    const question = `Löse die Gleichung: x² = ${a}`;
    const questionHTML = `Löse die Gleichung:<br><span class="math">x<sup>2</sup> = ${a}</span>`;

    return {
      question,
      questionHTML,
      checkAnswer(userInput) {
        const cleaned = userInput.trim().toLowerCase();
        // Accept: "3;-3", "-3;3", "3; -3", etc.
        const parts = cleaned.split(/[;,]/).map(s => s.trim()).filter(s => s.length > 0);
        if (parts.length === 2) {
          const v1 = parseUserNumber(parts[0]);
          const v2 = parseUserNumber(parts[1]);
          return (numbersClose(v1, xVal) && numbersClose(v2, -xVal)) ||
                 (numbersClose(v1, -xVal) && numbersClose(v2, xVal));
        }
        if (parts.length === 1) {
          const v = parseUserNumber(parts[0]);
          return numbersClose(v, xVal) || numbersClose(v, -xVal);
        }
        return false;
      },
      getCorrectAnswer() {
        return `x₁ = ${xVal}; x₂ = −${xVal}`;
      },
      hint: `Ziehe die Wurzel auf beiden Seiten. Vergiss die negative Lösung nicht!`,
      solutionSteps: [
        `x² = ${a}`,
        `x = ±√${a}`,
        `x₁ = ${xVal}`,
        `x₂ = −${xVal}`
      ],
      difficulty: 'leicht',
      isTextProblem: false,
      inputPlaceholder: 'z.B. 3;-3 oder 5',
      unit: null
    };
  } else {
    // (x + a)² = b
    const shift = randInt(-8, 8);
    while (shift === 0) return generateLeicht();
    const root = randInt(1, 8);
    const b = root * root;
    const x1 = -shift + root;
    const x2 = -shift - root;

    const shiftStr = shift >= 0 ? `+ ${shift}` : `− ${Math.abs(shift)}`;
    const question = `Löse: (x ${shiftStr})² = ${b}`;
    const questionHTML = `Löse die Gleichung:<br><span class="math">(x ${shiftStr})<sup>2</sup> = ${b}</span>`;

    return {
      question,
      questionHTML,
      checkAnswer(userInput) {
        const cleaned = userInput.trim().toLowerCase();
        const parts = cleaned.split(/[;,]/).map(s => s.trim()).filter(s => s.length > 0);
        if (parts.length === 2) {
          const v1 = parseUserNumber(parts[0]);
          const v2 = parseUserNumber(parts[1]);
          return (numbersClose(v1, x1) && numbersClose(v2, x2)) ||
                 (numbersClose(v1, x2) && numbersClose(v2, x1));
        }
        if (parts.length === 1 && x1 === x2) {
          return numbersClose(parseUserNumber(parts[0]), x1);
        }
        return false;
      },
      getCorrectAnswer() {
        if (x1 === x2) return `x = ${formatNumber(x1)}`;
        return `x₁ = ${formatNumber(x1)}; x₂ = ${formatNumber(x2)}`;
      },
      hint: `Ziehe die Wurzel: x ${shiftStr} = ±${root}. Löse dann nach x auf.`,
      solutionSteps: [
        `(x ${shiftStr})² = ${b}`,
        `x ${shiftStr} = ±√${b}`,
        `x ${shiftStr} = ±${root}`,
        `x₁ = −(${shift}) + ${root} = ${formatNumber(x1)}`,
        `x₂ = −(${shift}) − ${root} = ${formatNumber(x2)}`
      ],
      difficulty: 'leicht',
      isTextProblem: false,
      inputPlaceholder: 'z.B. 3;-2 oder 5',
      unit: null
    };
  }
}

function generateMittel() {
  // x² + px + q = 0 with integer solutions via p-q-Formel
  const x1 = randInt(-10, 10);
  let x2 = randInt(-10, 10);
  // Ensure we get interesting problems
  if (x1 === 0 && x2 === 0) x2 = randInt(1, 8);

  const p = -(x1 + x2);
  const q = x1 * x2;

  const pStr = p >= 0 ? `+ ${p}` : `− ${Math.abs(p)}`;
  const qStr = q >= 0 ? `+ ${q}` : `− ${Math.abs(q)}`;

  const question = `Löse mit der p-q-Formel: x² ${pStr}x ${qStr} = 0`;
  const questionHTML = `Löse mit der p-q-Formel:<br><span class="math">x<sup>2</sup> ${pStr}x ${qStr} = 0</span>`;

  const pHalf = p / 2;
  const diskriminant = pHalf * pHalf - q;

  return {
    question,
    questionHTML,
    checkAnswer(userInput) {
      const cleaned = userInput.trim().toLowerCase();
      const parts = cleaned.split(/[;,]/).map(s => s.trim()).filter(s => s.length > 0);
      if (x1 === x2) {
        if (parts.length >= 1) {
          return numbersClose(parseUserNumber(parts[0]), x1);
        }
        return false;
      }
      if (parts.length === 2) {
        const v1 = parseUserNumber(parts[0]);
        const v2 = parseUserNumber(parts[1]);
        return (numbersClose(v1, x1) && numbersClose(v2, x2)) ||
               (numbersClose(v1, x2) && numbersClose(v2, x1));
      }
      return false;
    },
    getCorrectAnswer() {
      if (x1 === x2) return `x = ${formatNumber(x1)} (doppelte Nullstelle)`;
      return `x₁ = ${formatNumber(x1)}; x₂ = ${formatNumber(x2)}`;
    },
    hint: `p-q-Formel: x₁,₂ = −p/2 ± √((p/2)² − q). Hier: p = ${p}, q = ${q}`,
    solutionSteps: [
      `x² ${pStr}x ${qStr} = 0`,
      `p = ${p}, q = ${q}`,
      `x₁,₂ = −(${p})/2 ± √((${p}/2)² − (${q}))`,
      `x₁,₂ = ${formatNumber(-pHalf)} ± √(${formatNumber(pHalf * pHalf)} − (${q}))`,
      `x₁,₂ = ${formatNumber(-pHalf)} ± √${formatNumber(diskriminant)}`,
      `x₁,₂ = ${formatNumber(-pHalf)} ± ${formatNumber(Math.sqrt(diskriminant))}`,
      `x₁ = ${formatNumber(x1)}`,
      x1 !== x2 ? `x₂ = ${formatNumber(x2)}` : `Doppelte Nullstelle bei x = ${formatNumber(x1)}`
    ],
    difficulty: 'mittel',
    isTextProblem: false,
    inputPlaceholder: 'z.B. 3;-2 oder 5',
    unit: null
  };
}

function generateSchwer() {
  const type = randInt(1, 3);

  if (type === 1) {
    // ax² + bx + c = 0 with a != 1, may have no solution
    const noSolution = Math.random() < 0.25;

    if (noSolution) {
      // Ensure discriminant < 0
      const a = randInt(1, 4);
      const p = randInt(1, 6);
      const q = randInt(Math.ceil(p * p / 4) + 1, Math.ceil(p * p / 4) + 10);
      // a*x² + a*p*x + a*q = 0  →  x² + px + q = 0, D = p²/4 - q < 0

      const bCoeff = a * p;
      const cCoeff = a * q;

      const bStr = bCoeff >= 0 ? `+ ${bCoeff}` : `− ${Math.abs(bCoeff)}`;
      const cStr = cCoeff >= 0 ? `+ ${cCoeff}` : `− ${Math.abs(cCoeff)}`;

      const question = `Löse: ${a}x² ${bStr}x ${cStr} = 0`;
      const questionHTML = `Löse die Gleichung:<br><span class="math">${a}x<sup>2</sup> ${bStr}x ${cStr} = 0</span>`;

      const disk = (p / 2) * (p / 2) - q;

      return {
        question,
        questionHTML,
        checkAnswer(userInput) {
          const cleaned = userInput.trim().toLowerCase().replace(/\s/g, '');
          return cleaned.includes('keine');
        },
        getCorrectAnswer() {
          return 'Keine Lösung';
        },
        hint: `Teile erst durch ${a}, dann p-q-Formel. Prüfe die Diskriminante (p/2)² − q.`,
        solutionSteps: [
          `${a}x² ${bStr}x ${cStr} = 0`,
          `Durch ${a} teilen: x² ${p >= 0 ? '+ ' + p : '− ' + Math.abs(p)}x ${q >= 0 ? '+ ' + q : '− ' + Math.abs(q)} = 0`,
          `p = ${p}, q = ${q}`,
          `Diskriminante: (${p}/2)² − ${q} = ${formatNumber(disk)}`,
          `Diskriminante < 0 → Keine reelle Lösung`
        ],
        difficulty: 'schwer',
        isTextProblem: false,
        inputPlaceholder: 'z.B. 3;-2 oder keine Lösung',
        unit: null
      };
    }

    // With solution(s)
    const a = randInt(2, 5);
    const x1 = randInt(-8, 8);
    let x2 = randInt(-8, 8);
    // a(x - x1)(x - x2) = 0  →  ax² - a(x1+x2)x + a*x1*x2 = 0
    const bCoeff = -a * (x1 + x2);
    const cCoeff = a * x1 * x2;

    const aStr = a === 1 ? '' : String(a);
    const bStr = bCoeff >= 0 ? `+ ${bCoeff}` : `− ${Math.abs(bCoeff)}`;
    const cStr = cCoeff >= 0 ? `+ ${cCoeff}` : `− ${Math.abs(cCoeff)}`;

    const question = `Löse: ${a}x² ${bStr}x ${cStr} = 0`;
    const questionHTML = `Löse die Gleichung:<br><span class="math">${a}x<sup>2</sup> ${bStr}x ${cStr} = 0</span>`;

    const p = -(x1 + x2);
    const q = x1 * x2;
    const pHalf = p / 2;
    const disk = pHalf * pHalf - q;

    return {
      question,
      questionHTML,
      checkAnswer(userInput) {
        const cleaned = userInput.trim().toLowerCase();
        const parts = cleaned.split(/[;,]/).map(s => s.trim()).filter(s => s.length > 0);
        if (x1 === x2) {
          if (parts.length >= 1) {
            return numbersClose(parseUserNumber(parts[0]), x1);
          }
          return false;
        }
        if (parts.length === 2) {
          const v1 = parseUserNumber(parts[0]);
          const v2 = parseUserNumber(parts[1]);
          return (numbersClose(v1, x1) && numbersClose(v2, x2)) ||
                 (numbersClose(v1, x2) && numbersClose(v2, x1));
        }
        return false;
      },
      getCorrectAnswer() {
        if (x1 === x2) return `x = ${formatNumber(x1)} (doppelte Nullstelle)`;
        return `x₁ = ${formatNumber(x1)}; x₂ = ${formatNumber(x2)}`;
      },
      hint: `Teile zuerst durch ${a}, dann wende die p-q-Formel an.`,
      solutionSteps: [
        `${a}x² ${bStr}x ${cStr} = 0`,
        `Durch ${a} teilen: x² ${p >= 0 ? '+ ' + p : '− ' + Math.abs(p)}x ${q >= 0 ? '+ ' + q : '− ' + Math.abs(q)} = 0`,
        `p = ${p}, q = ${q}`,
        `x₁,₂ = ${formatNumber(-pHalf)} ± √(${formatNumber(pHalf * pHalf)} − (${q}))`,
        `x₁,₂ = ${formatNumber(-pHalf)} ± √${formatNumber(disk)}`,
        `x₁ = ${formatNumber(x1)}`,
        x1 !== x2 ? `x₂ = ${formatNumber(x2)}` : `Doppelte Nullstelle`
      ],
      difficulty: 'schwer',
      isTextProblem: false,
      inputPlaceholder: 'z.B. 3;-2 oder keine Lösung',
      unit: null
    };
  } else if (type === 2) {
    // Textaufgabe: Flächenberechnung
    // Rechteck: Länge = x + a, Breite = x, Fläche = F
    const x = randInt(3, 12);
    const a = randInt(2, 8);
    const flaeche = x * (x + a);

    const question = `Ein Rechteck hat eine Fläche von ${flaeche} cm². Die Länge ist ${a} cm größer als die Breite. Berechne die Breite.`;
    const questionHTML = `<strong>Textaufgabe:</strong><br>Ein Rechteck hat eine Fläche von ${flaeche} cm². Die Länge ist ${a} cm größer als die Breite. Berechne die Breite.`;

    return {
      question,
      questionHTML,
      checkAnswer(userInput) {
        const val = parseUserNumber(userInput.trim());
        return !isNaN(val) && numbersClose(val, x);
      },
      getCorrectAnswer() {
        return `${formatNumber(x)} cm`;
      },
      hint: `Sei x die Breite. Dann: x · (x + ${a}) = ${flaeche}. Forme um und nutze die p-q-Formel.`,
      solutionSteps: [
        `Sei x = Breite des Rechtecks.`,
        `Länge = x + ${a}`,
        `Fläche: x · (x + ${a}) = ${flaeche}`,
        `x² + ${a}x = ${flaeche}`,
        `x² + ${a}x − ${flaeche} = 0`,
        `p = ${a}, q = ${-flaeche}`,
        `x₁,₂ = ${formatNumber(-a / 2)} ± √(${formatNumber((a / 2) * (a / 2))} + ${flaeche})`,
        `x₁ = ${formatNumber(x)} (positiv, also gültig)`,
        `x₂ = ${formatNumber(-x - a)} (negativ, entfällt)`,
        `Die Breite beträgt ${formatNumber(x)} cm.`
      ],
      difficulty: 'schwer',
      isTextProblem: true,
      inputPlaceholder: 'Breite in cm',
      unit: 'cm'
    };
  } else {
    // Textaufgabe: Wurfparabel / Zahlenrätsel
    // "Die Summe der Quadrate zweier aufeinanderfolgender Zahlen ist S"
    const n = randInt(3, 15);
    const summe = n * n + (n + 1) * (n + 1);

    const question = `Die Summe der Quadrate zweier aufeinanderfolgender natürlicher Zahlen beträgt ${summe}. Bestimme die kleinere Zahl.`;
    const questionHTML = `<strong>Zahlenrätsel:</strong><br>Die Summe der Quadrate zweier aufeinanderfolgender natürlicher Zahlen beträgt ${summe}. Bestimme die kleinere Zahl.`;

    return {
      question,
      questionHTML,
      checkAnswer(userInput) {
        const val = parseUserNumber(userInput.trim());
        return !isNaN(val) && numbersClose(val, n);
      },
      getCorrectAnswer() {
        return `${n}`;
      },
      hint: `Sei x die kleinere Zahl. Dann: x² + (x+1)² = ${summe}. Ausmultiplizieren und p-q-Formel anwenden.`,
      solutionSteps: [
        `Sei x die kleinere Zahl, x + 1 die größere.`,
        `x² + (x + 1)² = ${summe}`,
        `x² + x² + 2x + 1 = ${summe}`,
        `2x² + 2x + 1 = ${summe}`,
        `2x² + 2x − ${summe - 1} = 0`,
        `x² + x − ${(summe - 1) / 2} = 0`,
        `p = 1, q = −${(summe - 1) / 2}`,
        `x₁ = ${n} (positiv, gültig)`,
        `x₂ = ${-(n + 1)} (negativ, entfällt da natürliche Zahl)`,
        `Die kleinere Zahl ist ${n}.`
      ],
      difficulty: 'schwer',
      isTextProblem: true,
      inputPlaceholder: 'Kleinere Zahl',
      unit: null
    };
  }
}

export default {
  id: 'quadratische-gleichungen',
  name: 'Quadratische Gleichungen',
  icon: '📐',
  category: 'Algebra',
  description: 'Löse quadratische Gleichungen mit der p-q-Formel, Wurzelziehen und in Textaufgaben.',
  generateTask(difficulty) {
    switch (difficulty) {
      case 'leicht': return generateLeicht();
      case 'mittel': return generateMittel();
      case 'schwer': return generateSchwer();
      default: return generateLeicht();
    }
  }
};
