// lineare-gleichungen.js — Lineare Gleichungen Generator
// Realschulabschluss Hessen Externenprüfung

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    [a, b] = [b, a % b];
  }
  return a;
}

function formatNumber(n) {
  if (Number.isInteger(n)) return String(n);
  // Round to avoid floating point noise
  const rounded = Math.round(n * 10000) / 10000;
  if (Number.isInteger(rounded)) return String(rounded);
  return String(rounded).replace('.', ',');
}

function formatFraction(num, den) {
  if (den === 0) return 'undefiniert';
  if (num === 0) return '0';
  const sign = (num < 0) !== (den < 0) ? '-' : '';
  num = Math.abs(num);
  den = Math.abs(den);
  const g = gcd(num, den);
  num = num / g;
  den = den / g;
  if (den === 1) return sign + String(num);
  return sign + num + '/' + den;
}

function parseUserNumber(input) {
  const cleaned = input.replace(',', '.').replace(/\s/g, '');
  // Handle fractions like 3/4 or -3/4
  const fracMatch = cleaned.match(/^(-?\d+)\/(\d+)$/);
  if (fracMatch) {
    return parseFloat(fracMatch[1]) / parseFloat(fracMatch[2]);
  }
  return parseFloat(cleaned);
}

function numbersClose(a, b, eps = 0.01) {
  return Math.abs(a - b) < eps;
}

function generateLeicht() {
  // ax + b = c, solve for x
  const a = randInt(2, 12) * (Math.random() < 0.3 ? -1 : 1);
  const x = randInt(-10, 10);
  const b = randInt(-20, 20);
  const c = a * x + b;

  const bStr = b >= 0 ? `+ ${b}` : `− ${Math.abs(b)}`;
  const question = `Löse die Gleichung: ${a}x ${bStr} = ${c}`;
  const questionHTML = `Löse die Gleichung:<br><span class="math">${a}x ${bStr} = ${c}</span>`;

  return {
    question,
    questionHTML,
    checkAnswer(userInput) {
      const val = parseUserNumber(userInput.trim());
      return !isNaN(val) && numbersClose(val, x);
    },
    getCorrectAnswer() {
      return `x = ${formatNumber(x)}`;
    },
    hint: `Bringe erst ${b >= 0 ? b : '(' + b + ')'} auf die andere Seite, dann teile durch ${a}.`,
    solutionSteps: [
      `${a}x ${bStr} = ${c}`,
      `${a}x = ${c} ${b >= 0 ? '− ' + b : '+ ' + Math.abs(b)}`,
      `${a}x = ${c - b}`,
      `x = ${c - b} ÷ ${a}`,
      `x = ${formatNumber(x)}`
    ],
    difficulty: 'leicht',
    isTextProblem: false,
    inputPlaceholder: 'x = ?',
    unit: null
  };
}

function generateMittel() {
  const type = randInt(1, 3);

  if (type === 1) {
    // ax + b = cx + d
    const x = randInt(-8, 8);
    let a = randInt(2, 9);
    let c = randInt(1, 8);
    while (c === a) c = randInt(1, 8);
    const b = randInt(-15, 15);
    const d = a * x + b - c * x;

    const bStr = b >= 0 ? `+ ${b}` : `− ${Math.abs(b)}`;
    const dStr = d >= 0 ? `+ ${d}` : `− ${Math.abs(d)}`;
    const question = `Löse: ${a}x ${bStr} = ${c}x ${dStr}`;
    const questionHTML = `Löse die Gleichung:<br><span class="math">${a}x ${bStr} = ${c}x ${dStr}</span>`;

    return {
      question,
      questionHTML,
      checkAnswer(userInput) {
        const val = parseUserNumber(userInput.trim());
        return !isNaN(val) && numbersClose(val, x);
      },
      getCorrectAnswer() {
        return `x = ${formatNumber(x)}`;
      },
      hint: `Bringe alle x-Terme auf eine Seite und alle Zahlen auf die andere.`,
      solutionSteps: [
        `${a}x ${bStr} = ${c}x ${dStr}`,
        `${a}x − ${c}x = ${d} ${b >= 0 ? '− ' + b : '+ ' + Math.abs(b)}`,
        `${a - c}x = ${d - b}`,
        `x = ${d - b} ÷ ${a - c}`,
        `x = ${formatNumber(x)}`
      ],
      difficulty: 'mittel',
      isTextProblem: false,
      inputPlaceholder: 'x = ?',
      unit: null
    };
  } else if (type === 2) {
    // Equation with Klammern: a(x + b) = c
    const x = randInt(-8, 8);
    const a = randInt(2, 7) * (Math.random() < 0.3 ? -1 : 1);
    const b = randInt(-10, 10);
    const c = a * (x + b);

    const bStr = b >= 0 ? `+ ${b}` : `− ${Math.abs(b)}`;
    const question = `Löse: ${a}(x ${bStr}) = ${c}`;
    const questionHTML = `Löse die Gleichung:<br><span class="math">${a}(x ${bStr}) = ${c}</span>`;

    return {
      question,
      questionHTML,
      checkAnswer(userInput) {
        const val = parseUserNumber(userInput.trim());
        return !isNaN(val) && numbersClose(val, x);
      },
      getCorrectAnswer() {
        return `x = ${formatNumber(x)}`;
      },
      hint: `Löse zuerst die Klammer auf (Distributivgesetz), dann löse nach x auf.`,
      solutionSteps: [
        `${a}(x ${bStr}) = ${c}`,
        `${a}x ${a * b >= 0 ? '+ ' + (a * b) : '− ' + Math.abs(a * b)} = ${c}`,
        `${a}x = ${c - a * b}`,
        `x = ${c - a * b} ÷ ${a}`,
        `x = ${formatNumber(x)}`
      ],
      difficulty: 'mittel',
      isTextProblem: false,
      inputPlaceholder: 'x = ?',
      unit: null
    };
  } else {
    // Equation with Klammern on both sides: a(x + b) + c = d(x + e)
    const x = randInt(-6, 6);
    const a = randInt(2, 5);
    let d = randInt(2, 5);
    while (d === a) d = randInt(2, 5);
    const b = randInt(-5, 5);
    const e = randInt(-5, 5);
    const cVal = d * (x + e) - a * (x + b);

    const bStr = b >= 0 ? `+ ${b}` : `− ${Math.abs(b)}`;
    const eStr = e >= 0 ? `+ ${e}` : `− ${Math.abs(e)}`;
    const cStr = cVal >= 0 ? `+ ${cVal}` : `− ${Math.abs(cVal)}`;
    const question = `Löse: ${a}(x ${bStr}) ${cStr} = ${d}(x ${eStr})`;
    const questionHTML = `Löse die Gleichung:<br><span class="math">${a}(x ${bStr}) ${cStr} = ${d}(x ${eStr})</span>`;

    return {
      question,
      questionHTML,
      checkAnswer(userInput) {
        const val = parseUserNumber(userInput.trim());
        return !isNaN(val) && numbersClose(val, x);
      },
      getCorrectAnswer() {
        return `x = ${formatNumber(x)}`;
      },
      hint: `Löse beide Klammern auf, fasse zusammen, dann bringe x auf eine Seite.`,
      solutionSteps: [
        `${a}(x ${bStr}) ${cStr} = ${d}(x ${eStr})`,
        `${a}x ${a * b >= 0 ? '+ ' + (a * b) : '− ' + Math.abs(a * b)} ${cStr} = ${d}x ${d * e >= 0 ? '+ ' + (d * e) : '− ' + Math.abs(d * e)}`,
        `${a}x ${(a * b + cVal) >= 0 ? '+ ' + (a * b + cVal) : '− ' + Math.abs(a * b + cVal)} = ${d}x ${d * e >= 0 ? '+ ' + (d * e) : '− ' + Math.abs(d * e)}`,
        `${a - d}x = ${d * e - a * b - cVal}`,
        `x = ${formatNumber(x)}`
      ],
      difficulty: 'mittel',
      isTextProblem: false,
      inputPlaceholder: 'x = ?',
      unit: null
    };
  }
}

function generateSchwer() {
  const type = randInt(1, 3);

  if (type === 1) {
    // Altersrätsel
    const currentAge = randInt(25, 45);
    const childAge = randInt(5, 15);
    const yearsAgo = randInt(2, Math.min(childAge - 1, 10));
    const factor = Math.floor((currentAge - yearsAgo) / (childAge - yearsAgo));
    // Reconstruct so it works exactly
    const parentAgeBack = factor * (childAge - yearsAgo);
    const parentNow = parentAgeBack + yearsAgo;
    const childNow = childAge;

    const question = `Ein Vater ist ${parentNow} Jahre alt, sein Sohn ist ${childNow} Jahre alt. Vor wie vielen Jahren war der Vater genau ${factor}-mal so alt wie sein Sohn?`;
    const questionHTML = `<strong>Altersrätsel:</strong><br>Ein Vater ist ${parentNow} Jahre alt, sein Sohn ist ${childNow} Jahre alt. Vor wie vielen Jahren war der Vater genau ${factor}-mal so alt wie sein Sohn?`;

    return {
      question,
      questionHTML,
      checkAnswer(userInput) {
        const val = parseUserNumber(userInput.trim());
        return !isNaN(val) && numbersClose(val, yearsAgo);
      },
      getCorrectAnswer() {
        return `Vor ${yearsAgo} Jahren`;
      },
      hint: `Setze x = Anzahl der Jahre. Dann: ${parentNow} − x = ${factor} · (${childNow} − x)`,
      solutionSteps: [
        `Sei x die Anzahl der Jahre.`,
        `Vor x Jahren: Vater = ${parentNow} − x, Sohn = ${childNow} − x`,
        `Gleichung: ${parentNow} − x = ${factor} · (${childNow} − x)`,
        `${parentNow} − x = ${factor * childNow} − ${factor}x`,
        `${factor}x − x = ${factor * childNow} − ${parentNow}`,
        `${factor - 1}x = ${factor * childNow - parentNow}`,
        `x = ${formatNumber(yearsAgo)}`,
        `Vor ${yearsAgo} Jahren war der Vater ${factor}-mal so alt wie sein Sohn.`
      ],
      difficulty: 'schwer',
      isTextProblem: true,
      inputPlaceholder: 'Anzahl der Jahre',
      unit: null
    };
  } else if (type === 2) {
    // Verteilungsaufgabe
    const total = randInt(50, 200) * 5;
    const factor = randInt(2, 4);
    const extra = randInt(10, 50);
    // Person A gets x, Person B gets factor*x + extra, total = x + factor*x + extra
    const x = (total - extra) / (1 + factor);
    const bAmount = factor * x + extra;

    if (!Number.isInteger(x) || x <= 0) {
      // Fallback to clean numbers
      return generateSchwer();
    }

    const question = `${total} € sollen auf zwei Personen verteilt werden. Person B erhält ${factor}-mal so viel wie Person A, plus ${extra} € extra. Wie viel erhält Person A?`;
    const questionHTML = `<strong>Verteilungsaufgabe:</strong><br>${total} € sollen auf zwei Personen verteilt werden. Person B erhält ${factor}-mal so viel wie Person A, plus ${extra} € extra. Wie viel erhält Person A?`;

    return {
      question,
      questionHTML,
      checkAnswer(userInput) {
        const val = parseUserNumber(userInput.trim());
        return !isNaN(val) && numbersClose(val, x);
      },
      getCorrectAnswer() {
        return `${formatNumber(x)} €`;
      },
      hint: `Setze x = Betrag von Person A. Dann: x + ${factor}x + ${extra} = ${total}`,
      solutionSteps: [
        `Sei x = Betrag von Person A.`,
        `Person B erhält: ${factor}x + ${extra}`,
        `Gleichung: x + ${factor}x + ${extra} = ${total}`,
        `${1 + factor}x + ${extra} = ${total}`,
        `${1 + factor}x = ${total - extra}`,
        `x = ${total - extra} ÷ ${1 + factor}`,
        `x = ${formatNumber(x)}`,
        `Person A erhält ${formatNumber(x)} €, Person B erhält ${formatNumber(bAmount)} €.`
      ],
      difficulty: 'schwer',
      isTextProblem: true,
      inputPlaceholder: 'Betrag in €',
      unit: '€'
    };
  } else {
    // Complex multi-step: a(bx + c) - d(ex + f) = g
    const x = randInt(-5, 5);
    const a = randInt(2, 5);
    const b = randInt(1, 4);
    const c = randInt(-8, 8);
    const d = randInt(2, 5);
    const e = randInt(1, 4);
    const f = randInt(-8, 8);
    const g = a * (b * x + c) - d * (e * x + f);

    const cStr = c >= 0 ? `+ ${c}` : `− ${Math.abs(c)}`;
    const fStr = f >= 0 ? `+ ${f}` : `− ${Math.abs(f)}`;
    const question = `Löse: ${a}(${b}x ${cStr}) − ${d}(${e}x ${fStr}) = ${g}`;
    const questionHTML = `Löse die Gleichung:<br><span class="math">${a}(${b}x ${cStr}) − ${d}(${e}x ${fStr}) = ${g}</span>`;

    const coeff = a * b - d * e;
    const constant = a * c - d * f;

    if (coeff === 0) {
      return generateSchwer();
    }

    return {
      question,
      questionHTML,
      checkAnswer(userInput) {
        const val = parseUserNumber(userInput.trim());
        return !isNaN(val) && numbersClose(val, x);
      },
      getCorrectAnswer() {
        return `x = ${formatNumber(x)}`;
      },
      hint: `Löse beide Klammern auf, fasse die x-Terme und die Zahlen zusammen.`,
      solutionSteps: [
        `${a}(${b}x ${cStr}) − ${d}(${e}x ${fStr}) = ${g}`,
        `${a * b}x ${a * c >= 0 ? '+ ' + (a * c) : '− ' + Math.abs(a * c)} − ${d * e}x ${(-d * f) >= 0 ? '+ ' + (-d * f) : '− ' + Math.abs(d * f)} = ${g}`,
        `${coeff}x ${constant >= 0 ? '+ ' + constant : '− ' + Math.abs(constant)} = ${g}`,
        `${coeff}x = ${g - constant}`,
        `x = ${g - constant} ÷ ${coeff}`,
        `x = ${formatNumber(x)}`
      ],
      difficulty: 'schwer',
      isTextProblem: false,
      inputPlaceholder: 'x = ?',
      unit: null
    };
  }
}

export default {
  id: 'lineare-gleichungen',
  name: 'Lineare Gleichungen',
  icon: '⚖️',
  category: 'Algebra',
  description: 'Löse lineare Gleichungen mit einer Unbekannten – von einfachen bis hin zu Textaufgaben mit Klammern und Brüchen.',
  generateTask(difficulty) {
    switch (difficulty) {
      case 'leicht': return generateLeicht();
      case 'mittel': return generateMittel();
      case 'schwer': return generateSchwer();
      default: return generateLeicht();
    }
  }
};
