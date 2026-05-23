// bruchrechnung.js – Bruchrechnung Generator
// Covers: fractions add/subtract/multiply/divide, simplification, mixed numbers, Textaufgaben

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    [a, b] = [b, a % b];
  }
  return a;
}

function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}

function simplify(num, den) {
  if (den < 0) {
    num = -num;
    den = -den;
  }
  const g = gcd(Math.abs(num), den);
  return { num: num / g, den: den / g };
}

function fractionToString(num, den) {
  const s = simplify(num, den);
  if (s.den === 1) return `${s.num}`;
  return `${s.num}/${s.den}`;
}

function fractionToDecimal(num, den) {
  return num / den;
}

function parseFractionInput(input) {
  const trimmed = input.toString().trim();

  // Try fraction format: a/b or -a/b
  const fractionMatch = trimmed.match(/^(-?\d+)\s*\/\s*(-?\d+)$/);
  if (fractionMatch) {
    const num = parseInt(fractionMatch[1]);
    const den = parseInt(fractionMatch[2]);
    if (den === 0) return NaN;
    return num / den;
  }

  // Try mixed number: 1 2/3
  const mixedMatch = trimmed.match(/^(-?\d+)\s+(\d+)\s*\/\s*(\d+)$/);
  if (mixedMatch) {
    const whole = parseInt(mixedMatch[1]);
    const num = parseInt(mixedMatch[2]);
    const den = parseInt(mixedMatch[3]);
    if (den === 0) return NaN;
    const sign = whole < 0 ? -1 : 1;
    return whole + sign * (num / den);
  }

  // Try decimal (German comma or dot)
  const decimal = parseFloat(trimmed.replace(',', '.'));
  return decimal;
}

function checkFraction(userInput, correctNum, correctDen, tolerance = 0.001) {
  const userVal = parseFractionInput(userInput);
  if (isNaN(userVal)) return false;
  const correctVal = correctNum / correctDen;
  return Math.abs(userVal - correctVal) < tolerance;
}

function formatNumber(n) {
  return n.toString().replace('.', ',');
}

// Generate a non-trivial fraction with small denominator
function randFraction(maxNum, maxDen) {
  const den = randInt(2, maxDen);
  const num = randInt(1, maxNum);
  return { num, den };
}

// ─── Leicht ──────────────────────────────────────────────
function generateLeicht() {
  const type = randInt(0, 2);

  if (type === 0) {
    // Add fractions with same denominator
    const den = pick([2, 3, 4, 5, 6, 8, 10]);
    let a = randInt(1, den - 1);
    let b = randInt(1, den - 1);
    const resNum = a + b;
    const resDen = den;
    const s = simplify(resNum, resDen);
    return {
      question: `Berechne: ${a}/${den} + ${b}/${den}`,
      questionHTML: `Berechne: <strong><sup>${a}</sup>&frasl;<sub>${den}</sub> + <sup>${b}</sup>&frasl;<sub>${den}</sub></strong>`,
      resNum: s.num,
      resDen: s.den,
      hint: 'Bei gleichnamigen Brüchen addierst du nur die Zähler. Der Nenner bleibt gleich. Kürze wenn möglich.',
      steps: [
        `${a}/${den} + ${b}/${den}`,
        `Zähler addieren: ${a} + ${b} = ${resNum}`,
        `= ${resNum}/${resDen}`,
        s.num !== resNum ? `Kürzen: = ${fractionToString(s.num, s.den)}` : 'Dieser Bruch ist bereits vollständig gekürzt.'
      ]
    };
  }

  if (type === 1) {
    // Subtract fractions with same denominator
    const den = pick([3, 4, 5, 6, 8]);
    const a = randInt(2, den);
    const b = randInt(1, a - 1);
    const resNum = a - b;
    const s = simplify(resNum, den);
    return {
      question: `Berechne: ${a}/${den} − ${b}/${den}`,
      questionHTML: `Berechne: <strong><sup>${a}</sup>&frasl;<sub>${den}</sub> − <sup>${b}</sup>&frasl;<sub>${den}</sub></strong>`,
      resNum: s.num,
      resDen: s.den,
      hint: 'Bei gleichnamigen Brüchen subtrahierst du nur die Zähler.',
      steps: [
        `${a}/${den} − ${b}/${den}`,
        `Zähler subtrahieren: ${a} − ${b} = ${resNum}`,
        `= ${resNum}/${den}`,
        s.num !== resNum ? `Kürzen: = ${fractionToString(s.num, s.den)}` : 'Dieser Bruch ist bereits vollständig gekürzt.'
      ]
    };
  }

  // Simplify a fraction
  const factor = randInt(2, 6);
  const sNum = randInt(1, 8);
  const sDen = randInt(sNum + 1, 12);
  const g = gcd(sNum, sDen);
  const num = (sNum / g) * factor;
  const den = (sDen / g) * factor;
  const simplified = simplify(num, den);
  return {
    question: `Kürze den Bruch: ${num}/${den}`,
    questionHTML: `Kürze den Bruch: <strong><sup>${num}</sup>&frasl;<sub>${den}</sub></strong>`,
    resNum: simplified.num,
    resDen: simplified.den,
    hint: `Finde den größten gemeinsamen Teiler (ggT) von ${num} und ${den}.`,
    steps: [
      `${num}/${den}`,
      `ggT(${num}, ${den}) = ${gcd(num, den)}`,
      `${num} ÷ ${gcd(num, den)} = ${simplified.num}`,
      `${den} ÷ ${gcd(num, den)} = ${simplified.den}`,
      `= ${fractionToString(simplified.num, simplified.den)}`
    ]
  };
}

// ─── Mittel ──────────────────────────────────────────────
function generateMittel() {
  const type = randInt(0, 2);

  if (type === 0) {
    // Add fractions with different denominators
    const den1 = pick([2, 3, 4, 5, 6]);
    let den2 = pick([2, 3, 4, 5, 6]);
    while (den2 === den1) den2 = pick([2, 3, 4, 5, 6]);
    const num1 = randInt(1, den1 - 1);
    const num2 = randInt(1, den2 - 1);
    const commonDen = lcm(den1, den2);
    const newNum1 = num1 * (commonDen / den1);
    const newNum2 = num2 * (commonDen / den2);
    const resNum = newNum1 + newNum2;
    const s = simplify(resNum, commonDen);
    return {
      question: `Berechne: ${num1}/${den1} + ${num2}/${den2}`,
      questionHTML: `Berechne: <strong><sup>${num1}</sup>&frasl;<sub>${den1}</sub> + <sup>${num2}</sup>&frasl;<sub>${den2}</sub></strong>`,
      resNum: s.num,
      resDen: s.den,
      hint: 'Bringe die Brüche auf einen gemeinsamen Nenner (kgV), dann addiere die Zähler.',
      steps: [
        `${num1}/${den1} + ${num2}/${den2}`,
        `kgV(${den1}, ${den2}) = ${commonDen}`,
        `${num1}/${den1} = ${newNum1}/${commonDen}`,
        `${num2}/${den2} = ${newNum2}/${commonDen}`,
        `${newNum1}/${commonDen} + ${newNum2}/${commonDen} = ${resNum}/${commonDen}`,
        s.num !== resNum || s.den !== commonDen
          ? `Kürzen: = ${fractionToString(s.num, s.den)}`
          : 'Dieser Bruch ist bereits vollständig gekürzt.'
      ]
    };
  }

  if (type === 1) {
    // Subtract fractions with different denominators
    const den1 = pick([3, 4, 5, 6, 8]);
    let den2 = pick([2, 3, 4, 5, 6]);
    while (den2 === den1) den2 = pick([2, 3, 4, 5, 6]);
    const num1 = randInt(Math.ceil(den1 / 2), den1 - 1);
    const num2 = randInt(1, Math.floor(den2 / 2));
    const commonDen = lcm(den1, den2);
    const newNum1 = num1 * (commonDen / den1);
    const newNum2 = num2 * (commonDen / den2);
    const resNum = newNum1 - newNum2;
    const s = simplify(resNum, commonDen);
    return {
      question: `Berechne: ${num1}/${den1} − ${num2}/${den2}`,
      questionHTML: `Berechne: <strong><sup>${num1}</sup>&frasl;<sub>${den1}</sub> − <sup>${num2}</sup>&frasl;<sub>${den2}</sub></strong>`,
      resNum: s.num,
      resDen: s.den,
      hint: 'Bringe die Brüche auf einen gemeinsamen Nenner, dann subtrahiere die Zähler.',
      steps: [
        `${num1}/${den1} − ${num2}/${den2}`,
        `kgV(${den1}, ${den2}) = ${commonDen}`,
        `${num1}/${den1} = ${newNum1}/${commonDen}`,
        `${num2}/${den2} = ${newNum2}/${commonDen}`,
        `${newNum1}/${commonDen} − ${newNum2}/${commonDen} = ${resNum}/${commonDen}`,
        s.num !== resNum || s.den !== commonDen
          ? `Kürzen: = ${fractionToString(s.num, s.den)}`
          : 'Dieser Bruch ist bereits vollständig gekürzt.'
      ]
    };
  }

  // Multiply fractions
  const num1 = randInt(1, 7);
  const den1 = randInt(2, 8);
  const num2 = randInt(1, 7);
  const den2 = randInt(2, 8);
  const resNum = num1 * num2;
  const resDen = den1 * den2;
  const s = simplify(resNum, resDen);
  return {
    question: `Berechne: ${num1}/${den1} · ${num2}/${den2}`,
    questionHTML: `Berechne: <strong><sup>${num1}</sup>&frasl;<sub>${den1}</sub> · <sup>${num2}</sup>&frasl;<sub>${den2}</sub></strong>`,
    resNum: s.num,
    resDen: s.den,
    hint: 'Multipliziere Zähler mit Zähler und Nenner mit Nenner. Kürze das Ergebnis.',
    steps: [
      `${num1}/${den1} · ${num2}/${den2}`,
      `Zähler: ${num1} · ${num2} = ${resNum}`,
      `Nenner: ${den1} · ${den2} = ${resDen}`,
      `= ${resNum}/${resDen}`,
      s.num !== resNum || s.den !== resDen
        ? `Kürzen: = ${fractionToString(s.num, s.den)}`
        : 'Dieser Bruch ist bereits vollständig gekürzt.'
    ]
  };
}

// ─── Schwer ──────────────────────────────────────────────
function generateSchwer() {
  const type = randInt(0, 3);

  if (type === 0) {
    // Divide fractions: a/b ÷ c/d = a/b * d/c
    const num1 = randInt(1, 7);
    const den1 = randInt(2, 8);
    const num2 = randInt(1, 7);
    const den2 = randInt(2, 8);
    const resNum = num1 * den2;
    const resDen = den1 * num2;
    const s = simplify(resNum, resDen);
    return {
      question: `Berechne: ${num1}/${den1} ÷ ${num2}/${den2}`,
      questionHTML: `Berechne: <strong><sup>${num1}</sup>&frasl;<sub>${den1}</sub> ÷ <sup>${num2}</sup>&frasl;<sub>${den2}</sub></strong>`,
      resNum: s.num,
      resDen: s.den,
      hint: 'Division durch einen Bruch = Multiplikation mit dem Kehrwert! Drehe den zweiten Bruch um und multipliziere.',
      steps: [
        `${num1}/${den1} ÷ ${num2}/${den2}`,
        `= ${num1}/${den1} · ${den2}/${num2}  (Kehrwert)`,
        `Zähler: ${num1} · ${den2} = ${resNum}`,
        `Nenner: ${den1} · ${num2} = ${resDen}`,
        `= ${resNum}/${resDen}`,
        s.num !== resNum || s.den !== resDen
          ? `Kürzen: = ${fractionToString(s.num, s.den)}`
          : 'Dieser Bruch ist bereits vollständig gekürzt.'
      ]
    };
  }

  if (type === 1) {
    // Mixed operation: a/b + c/d * e/f
    const num1 = randInt(1, 5);
    const den1 = randInt(2, 6);
    const num2 = randInt(1, 5);
    const den2 = randInt(2, 6);
    const num3 = randInt(1, 5);
    const den3 = randInt(2, 6);
    // Punkt vor Strich: first multiply c/d * e/f, then add a/b
    const multNum = num2 * num3;
    const multDen = den2 * den3;
    const sM = simplify(multNum, multDen);
    // Add a/b + sM.num/sM.den
    const commonDen = lcm(den1, sM.den);
    const addNum1 = num1 * (commonDen / den1);
    const addNum2 = sM.num * (commonDen / sM.den);
    const resNum = addNum1 + addNum2;
    const s = simplify(resNum, commonDen);
    return {
      question: `Berechne: ${num1}/${den1} + ${num2}/${den2} · ${num3}/${den3}`,
      questionHTML: `Berechne: <strong><sup>${num1}</sup>&frasl;<sub>${den1}</sub> + <sup>${num2}</sup>&frasl;<sub>${den2}</sub> · <sup>${num3}</sup>&frasl;<sub>${den3}</sub></strong>`,
      resNum: s.num,
      resDen: s.den,
      hint: 'Punkt vor Strich gilt auch bei Brüchen! Zuerst multiplizieren, dann addieren.',
      steps: [
        `${num1}/${den1} + ${num2}/${den2} · ${num3}/${den3}`,
        `Punkt vor Strich: ${num2}/${den2} · ${num3}/${den3} = ${multNum}/${multDen}`,
        sM.num !== multNum || sM.den !== multDen
          ? `Kürzen: = ${fractionToString(sM.num, sM.den)}`
          : `= ${fractionToString(sM.num, sM.den)}`,
        `Jetzt addieren: ${num1}/${den1} + ${fractionToString(sM.num, sM.den)}`,
        `kgV(${den1}, ${sM.den}) = ${commonDen}`,
        `= ${addNum1}/${commonDen} + ${addNum2}/${commonDen} = ${resNum}/${commonDen}`,
        `= ${fractionToString(s.num, s.den)}`
      ]
    };
  }

  if (type === 2) {
    // Mixed numbers: convert and calculate
    const whole1 = randInt(1, 4);
    const num1 = randInt(1, 3);
    const den1 = randInt(num1 + 1, 6);
    const whole2 = randInt(1, 3);
    const num2 = randInt(1, 3);
    const den2 = randInt(num2 + 1, 6);

    const impNum1 = whole1 * den1 + num1;
    const impNum2 = whole2 * den2 + num2;

    const commonDen = lcm(den1, den2);
    const newNum1 = impNum1 * (commonDen / den1);
    const newNum2 = impNum2 * (commonDen / den2);
    const resNum = newNum1 + newNum2;
    const s = simplify(resNum, commonDen);

    return {
      question: `Berechne: ${whole1} ${num1}/${den1} + ${whole2} ${num2}/${den2}`,
      questionHTML: `Berechne: <strong>${whole1}<sup>${num1}</sup>&frasl;<sub>${den1}</sub> + ${whole2}<sup>${num2}</sup>&frasl;<sub>${den2}</sub></strong>`,
      resNum: s.num,
      resDen: s.den,
      hint: 'Wandle die gemischten Zahlen in unechte Brüche um, dann bringe sie auf einen gemeinsamen Nenner.',
      steps: [
        `${whole1} ${num1}/${den1} + ${whole2} ${num2}/${den2}`,
        `In unechte Brüche: ${whole1} ${num1}/${den1} = ${impNum1}/${den1}`,
        `${whole2} ${num2}/${den2} = ${impNum2}/${den2}`,
        `kgV(${den1}, ${den2}) = ${commonDen}`,
        `${newNum1}/${commonDen} + ${newNum2}/${commonDen} = ${resNum}/${commonDen}`,
        `= ${fractionToString(s.num, s.den)}`
      ]
    };
  }

  // Textaufgabe
  const textType = randInt(0, 1);
  if (textType === 0) {
    const den = pick([4, 6, 8]);
    const gegessen = randInt(1, Math.floor(den / 2));
    const restNum = den - gegessen;
    const s = simplify(restNum, den);
    return {
      question: `Eine Pizza wird in ${den} gleiche Stücke geschnitten. ${gegessen} Stücke werden gegessen. Welcher Bruchteil der Pizza ist übrig?`,
      questionHTML: `Eine Pizza wird in <strong>${den} gleiche Stücke</strong> geschnitten. <strong>${gegessen} Stücke</strong> werden gegessen. Welcher Bruchteil der Pizza ist übrig?`,
      resNum: s.num,
      resDen: s.den,
      hint: 'Übrige Stücke / Gesamtstücke = Bruchteil. Kürze wenn möglich.',
      steps: [
        `Übrig: ${den} − ${gegessen} = ${restNum} Stücke`,
        `Bruchteil: ${restNum}/${den}`,
        s.num !== restNum ? `Kürzen: = ${fractionToString(s.num, s.den)}` : `= ${fractionToString(s.num, s.den)}`
      ],
      isTextProblem: true
    };
  }

  // Textaufgabe: Rezept
  const originalPortionen = pick([4, 6, 8]);
  const neuePortionen = pick([2, 3, 5, 10, 12]);
  const zutatMenge = randInt(2, 8);
  const faktorNum = neuePortionen;
  const faktorDen = originalPortionen;
  const ergebnisNum = zutatMenge * faktorNum;
  const ergebnisDen = faktorDen;
  const s = simplify(ergebnisNum, ergebnisDen);
  const zutat = pick(['Mehl', 'Zucker', 'Butter', 'Milch']);
  const einheit = zutat === 'Milch' ? 'Liter' : 'Tassen';

  return {
    question: `Ein Rezept für ${originalPortionen} Portionen benötigt ${zutatMenge} ${einheit} ${zutat}. Wie viel ${zutat} brauchst du für ${neuePortionen} Portionen?`,
    questionHTML: `Ein Rezept für <strong>${originalPortionen} Portionen</strong> benötigt <strong>${zutatMenge} ${einheit} ${zutat}</strong>. Wie viel ${zutat} brauchst du für <strong>${neuePortionen} Portionen</strong>?`,
    resNum: s.num,
    resDen: s.den,
    hint: `Berechne den Faktor: ${neuePortionen}/${originalPortionen}. Multipliziere die Menge damit.`,
    steps: [
      `Faktor: ${neuePortionen}/${originalPortionen} = ${fractionToString(faktorNum, faktorDen)}`,
      `${zutatMenge} · ${fractionToString(faktorNum, faktorDen)}`,
      `= ${ergebnisNum}/${ergebnisDen}`,
      `= ${fractionToString(s.num, s.den)} ${einheit}`
    ],
    isTextProblem: true
  };
}

export default {
  id: 'bruchrechnung',
  name: 'Bruchrechnung',
  icon: '➗',
  category: 'Arithmetik',
  description: 'Brüche addieren, subtrahieren, multiplizieren, dividieren, kürzen und erweitern. Gemischte Zahlen und Textaufgaben.',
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

    const { resNum, resDen } = data;
    const isText = data.isTextProblem || false;

    return {
      question: data.question,
      questionHTML: data.questionHTML,
      checkAnswer(userInput) {
        return checkFraction(userInput, resNum, resDen);
      },
      getCorrectAnswer() {
        return fractionToString(resNum, resDen);
      },
      hint: data.hint,
      solutionSteps: data.steps,
      difficulty,
      isTextProblem: isText,
      inputPlaceholder: 'z.B. 3/4 oder 0,75',
      unit: null
    };
  }
};
