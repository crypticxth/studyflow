// lineare-funktionen.js — Lineare Funktionen Generator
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
  const rounded = Math.round(n * 10000) / 10000;
  if (Number.isInteger(rounded)) return String(rounded);
  return String(rounded).replace('.', ',');
}

function formatFraction(num, den) {
  if (den === 0) return 'undefiniert';
  if (num === 0) return '0';
  const sign = (num < 0) !== (den < 0) ? -1 : 1;
  num = Math.abs(num);
  den = Math.abs(den);
  const g = gcd(num, den);
  num = num / g;
  den = den / g;
  if (den === 1) return String(sign * num);
  return (sign < 0 ? '−' : '') + num + '/' + den;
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

function formatSlope(m) {
  if (m === 1) return '';
  if (m === -1) return '−';
  return formatNumber(m);
}

function formatLinearFunction(m, b) {
  let mx = '';
  if (m === 0) return `y = ${formatNumber(b)}`;
  if (m === 1) mx = 'x';
  else if (m === -1) mx = '−x';
  else mx = formatNumber(m) + 'x';

  if (b === 0) return `y = ${mx}`;
  const bStr = b > 0 ? ` + ${formatNumber(b)}` : ` − ${formatNumber(Math.abs(b))}`;
  return `y = ${mx}${bStr}`;
}

function generateLeicht() {
  const type = randInt(1, 2);

  if (type === 1) {
    // Given y = mx + b, find y for given x
    const m = randInt(-5, 5);
    const b = randInt(-10, 10);
    const xVal = randInt(-5, 5);
    const yVal = m * xVal + b;

    const funcStr = formatLinearFunction(m, b);
    const question = `Gegeben ist ${funcStr}. Berechne y für x = ${xVal}.`;
    const questionHTML = `Gegeben ist <span class="math">${funcStr}</span>.<br>Berechne y für x = ${xVal}.`;

    return {
      question,
      questionHTML,
      checkAnswer(userInput) {
        const val = parseUserNumber(userInput.trim());
        return !isNaN(val) && numbersClose(val, yVal);
      },
      getCorrectAnswer() {
        return `y = ${formatNumber(yVal)}`;
      },
      hint: `Setze x = ${xVal} in die Gleichung ein: y = ${m} · (${xVal}) + (${b})`,
      solutionSteps: [
        funcStr,
        `x = ${xVal} einsetzen:`,
        `y = ${m} · (${xVal}) + (${b})`,
        `y = ${m * xVal} + (${b})`,
        `y = ${formatNumber(yVal)}`
      ],
      difficulty: 'leicht',
      isTextProblem: false,
      inputPlaceholder: 'y = ?',
      unit: null
    };
  } else {
    // Identify m and b
    const m = randInt(-5, 5);
    const b = randInt(-10, 10);
    const funcStr = formatLinearFunction(m, b);
    const askM = Math.random() < 0.5;

    if (askM) {
      const question = `Gegeben ist ${funcStr}. Wie groß ist die Steigung m?`;
      const questionHTML = `Gegeben ist <span class="math">${funcStr}</span>.<br>Wie groß ist die Steigung <strong>m</strong>?`;

      return {
        question,
        questionHTML,
        checkAnswer(userInput) {
          const val = parseUserNumber(userInput.trim());
          return !isNaN(val) && numbersClose(val, m);
        },
        getCorrectAnswer() {
          return `m = ${formatNumber(m)}`;
        },
        hint: `In y = mx + b ist m der Faktor vor x (die Steigung).`,
        solutionSteps: [
          funcStr,
          `Allgemeine Form: y = mx + b`,
          `Vergleich: m = ${formatNumber(m)}`
        ],
        difficulty: 'leicht',
        isTextProblem: false,
        inputPlaceholder: 'm = ?',
        unit: null
      };
    } else {
      const question = `Gegeben ist ${funcStr}. Wie groß ist der y-Achsenabschnitt b?`;
      const questionHTML = `Gegeben ist <span class="math">${funcStr}</span>.<br>Wie groß ist der y-Achsenabschnitt <strong>b</strong>?`;

      return {
        question,
        questionHTML,
        checkAnswer(userInput) {
          const val = parseUserNumber(userInput.trim());
          return !isNaN(val) && numbersClose(val, b);
        },
        getCorrectAnswer() {
          return `b = ${formatNumber(b)}`;
        },
        hint: `In y = mx + b ist b der y-Achsenabschnitt (der Wert ohne x).`,
        solutionSteps: [
          funcStr,
          `Allgemeine Form: y = mx + b`,
          `Vergleich: b = ${formatNumber(b)}`
        ],
        difficulty: 'leicht',
        isTextProblem: false,
        inputPlaceholder: 'b = ?',
        unit: null
      };
    }
  }
}

function generateMittel() {
  const type = randInt(1, 2);

  if (type === 1) {
    // Find equation from 2 points
    const x1 = randInt(-5, 5);
    let x2 = randInt(-5, 5);
    while (x2 === x1) x2 = randInt(-5, 5);
    const m = randInt(-4, 4);
    const b = randInt(-8, 8);
    const y1 = m * x1 + b;
    const y2 = m * x2 + b;

    const funcStr = formatLinearFunction(m, b);
    const question = `Bestimme die Gleichung der Geraden durch P(${x1}|${y1}) und Q(${x2}|${y2}).`;
    const questionHTML = `Bestimme die Gleichung der Geraden durch <strong>P(${x1}|${y1})</strong> und <strong>Q(${x2}|${y2})</strong>.`;

    return {
      question,
      questionHTML,
      checkAnswer(userInput) {
        const cleaned = userInput.trim().toLowerCase().replace(/\s/g, '');
        // Try to parse y = mx + b format
        const match = cleaned.match(/y=([+-]?\d*\.?\d*,?\d*)x([+-]\d*\.?\d*,?\d*)?$/);
        if (match) {
          let mUser = match[1];
          if (mUser === '' || mUser === '+') mUser = '1';
          if (mUser === '-') mUser = '-1';
          const mVal = parseUserNumber(mUser);
          const bVal = match[2] ? parseUserNumber(match[2]) : 0;
          return numbersClose(mVal, m) && numbersClose(bVal, b);
        }
        // Also handle y = b (m=0)
        if (m === 0) {
          const constMatch = cleaned.match(/y=([+-]?\d*\.?\d*,?\d*)$/);
          if (constMatch) {
            return numbersClose(parseUserNumber(constMatch[1]), b);
          }
        }
        // Handle y = mx (b=0)
        if (b === 0) {
          const noB = cleaned.match(/y=([+-]?\d*\.?\d*,?\d*)x$/);
          if (noB) {
            let mUser = noB[1];
            if (mUser === '' || mUser === '+') mUser = '1';
            if (mUser === '-') mUser = '-1';
            return numbersClose(parseUserNumber(mUser), m);
          }
        }
        return false;
      },
      getCorrectAnswer() {
        return funcStr;
      },
      hint: `Berechne erst m = (y₂ − y₁) / (x₂ − x₁), dann b = y₁ − m · x₁.`,
      solutionSteps: [
        `P(${x1}|${y1}), Q(${x2}|${y2})`,
        `m = (${y2} − (${y1})) / (${x2} − (${x1}))`,
        `m = ${y2 - y1} / ${x2 - x1}`,
        `m = ${formatNumber(m)}`,
        `b = ${y1} − ${m} · (${x1})`,
        `b = ${y1} − (${m * x1})`,
        `b = ${formatNumber(b)}`,
        funcStr
      ],
      difficulty: 'mittel',
      isTextProblem: false,
      inputPlaceholder: 'z.B. y = 2x + 3',
      unit: null
    };
  } else {
    // Find intersection with x-axis (Nullstelle)
    const m = randInt(1, 6) * (Math.random() < 0.5 ? -1 : 1);
    const b = randInt(-12, 12);
    while (b === 0) return generateMittel(); // trivial case
    const xNull = -b / m;

    const funcStr = formatLinearFunction(m, b);
    const question = `Bestimme die Nullstelle von ${funcStr}.`;
    const questionHTML = `Bestimme die Nullstelle der Funktion <span class="math">${funcStr}</span>.`;

    return {
      question,
      questionHTML,
      checkAnswer(userInput) {
        const val = parseUserNumber(userInput.trim());
        return !isNaN(val) && numbersClose(val, xNull);
      },
      getCorrectAnswer() {
        return `x = ${formatNumber(xNull)}`;
      },
      hint: `Setze y = 0 und löse nach x auf: 0 = ${m}x + (${b})`,
      solutionSteps: [
        funcStr,
        `Nullstelle: y = 0 setzen`,
        `0 = ${m}x + (${b})`,
        `${-b} = ${m}x`,
        `x = ${-b} ÷ ${m}`,
        `x = ${formatNumber(xNull)}`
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
    // Intersection of 2 lines
    const xS = randInt(-6, 6);
    const m1 = randInt(-4, 4);
    let m2 = randInt(-4, 4);
    while (m2 === m1) m2 = randInt(-4, 4); // ensure different slopes
    const b1 = randInt(-8, 8);
    const yS = m1 * xS + b1;
    const b2 = yS - m2 * xS;

    const f1 = formatLinearFunction(m1, b1);
    const f2 = formatLinearFunction(m2, b2);
    const question = `Berechne den Schnittpunkt von ${f1} und ${f2}.`;
    const questionHTML = `Berechne den Schnittpunkt von<br><span class="math">${f1}</span> und <span class="math">${f2}</span>.`;

    return {
      question,
      questionHTML,
      checkAnswer(userInput) {
        const cleaned = userInput.trim().replace(/\s/g, '');
        // Accept (x|y), (x,y), x|y formats
        const match = cleaned.match(/\(?(-?\d*[.,]?\d+)[|,](-?\d*[.,]?\d+)\)?/);
        if (match) {
          const xUser = parseUserNumber(match[1]);
          const yUser = parseUserNumber(match[2]);
          return numbersClose(xUser, xS) && numbersClose(yUser, yS);
        }
        return false;
      },
      getCorrectAnswer() {
        return `S(${formatNumber(xS)}|${formatNumber(yS)})`;
      },
      hint: `Setze die beiden Gleichungen gleich: ${m1}x + (${b1}) = ${m2}x + (${b2})`,
      solutionSteps: [
        `${f1} und ${f2} gleichsetzen:`,
        `${m1}x + (${b1}) = ${m2}x + (${b2})`,
        `${m1}x − ${m2}x = ${b2} − (${b1})`,
        `${m1 - m2}x = ${b2 - b1}`,
        `x = ${formatNumber(xS)}`,
        `y = ${m1} · (${xS}) + (${b1}) = ${formatNumber(yS)}`,
        `Schnittpunkt: S(${formatNumber(xS)}|${formatNumber(yS)})`
      ],
      difficulty: 'schwer',
      isTextProblem: false,
      inputPlaceholder: 'z.B. (3|5) oder 3|5',
      unit: null
    };
  } else if (type === 2) {
    // Parallel line through a point
    const m = randInt(-4, 4);
    const bOrig = randInt(-8, 8);
    const px = randInt(-5, 5);
    const py = randInt(-10, 10);
    const bNew = py - m * px;

    const origFunc = formatLinearFunction(m, bOrig);
    const newFunc = formatLinearFunction(m, bNew);
    const question = `Bestimme die Gleichung der Parallelen zu ${origFunc} durch den Punkt P(${px}|${py}).`;
    const questionHTML = `Bestimme die Gleichung der Parallelen zu <span class="math">${origFunc}</span> durch den Punkt <strong>P(${px}|${py})</strong>.`;

    return {
      question,
      questionHTML,
      checkAnswer(userInput) {
        const cleaned = userInput.trim().toLowerCase().replace(/\s/g, '');
        const match = cleaned.match(/y=([+-]?\d*\.?\d*,?\d*)x([+-]\d*\.?\d*,?\d*)?$/);
        if (match) {
          let mUser = match[1];
          if (mUser === '' || mUser === '+') mUser = '1';
          if (mUser === '-') mUser = '-1';
          const mVal = parseUserNumber(mUser);
          const bVal = match[2] ? parseUserNumber(match[2]) : 0;
          return numbersClose(mVal, m) && numbersClose(bVal, bNew);
        }
        if (m === 0) {
          const constMatch = cleaned.match(/y=([+-]?\d*\.?\d*,?\d*)$/);
          if (constMatch) {
            return numbersClose(parseUserNumber(constMatch[1]), bNew);
          }
        }
        if (bNew === 0) {
          const noB = cleaned.match(/y=([+-]?\d*\.?\d*,?\d*)x$/);
          if (noB) {
            let mUser = noB[1];
            if (mUser === '' || mUser === '+') mUser = '1';
            if (mUser === '-') mUser = '-1';
            return numbersClose(parseUserNumber(mUser), m);
          }
        }
        return false;
      },
      getCorrectAnswer() {
        return newFunc;
      },
      hint: `Parallele Geraden haben die gleiche Steigung m = ${m}. Setze den Punkt ein, um b zu berechnen.`,
      solutionSteps: [
        `Parallele Gerade hat gleiche Steigung: m = ${formatNumber(m)}`,
        `y = ${m}x + b`,
        `Punkt P(${px}|${py}) einsetzen:`,
        `${py} = ${m} · (${px}) + b`,
        `${py} = ${m * px} + b`,
        `b = ${py} − (${m * px}) = ${formatNumber(bNew)}`,
        newFunc
      ],
      difficulty: 'schwer',
      isTextProblem: false,
      inputPlaceholder: 'z.B. y = 2x + 3',
      unit: null
    };
  } else {
    // Textaufgabe: Taxi
    const grundgebuehr = randInt(2, 5);
    const preisProKm = [0.5, 1, 1.5, 2, 2.5][randInt(0, 4)];
    const km = randInt(5, 30);
    const gesamtpreis = grundgebuehr + preisProKm * km;

    const question = `Ein Taxi berechnet eine Grundgebühr von ${formatNumber(grundgebuehr)} € und ${formatNumber(preisProKm)} € pro km. Wie weit kann man für ${formatNumber(gesamtpreis)} € fahren?`;
    const questionHTML = `<strong>Textaufgabe:</strong><br>Ein Taxi berechnet eine Grundgebühr von ${formatNumber(grundgebuehr)} € und ${formatNumber(preisProKm)} € pro km. Wie weit kann man für ${formatNumber(gesamtpreis)} € fahren?`;

    return {
      question,
      questionHTML,
      checkAnswer(userInput) {
        const val = parseUserNumber(userInput.trim());
        return !isNaN(val) && numbersClose(val, km);
      },
      getCorrectAnswer() {
        return `${formatNumber(km)} km`;
      },
      hint: `Stelle die Gleichung auf: ${formatNumber(gesamtpreis)} = ${formatNumber(grundgebuehr)} + ${formatNumber(preisProKm)} · x`,
      solutionSteps: [
        `Kosten: f(x) = ${formatNumber(grundgebuehr)} + ${formatNumber(preisProKm)} · x`,
        `${formatNumber(gesamtpreis)} = ${formatNumber(grundgebuehr)} + ${formatNumber(preisProKm)} · x`,
        `${formatNumber(gesamtpreis - grundgebuehr)} = ${formatNumber(preisProKm)} · x`,
        `x = ${formatNumber(gesamtpreis - grundgebuehr)} ÷ ${formatNumber(preisProKm)}`,
        `x = ${formatNumber(km)}`,
        `Man kann ${formatNumber(km)} km weit fahren.`
      ],
      difficulty: 'schwer',
      isTextProblem: true,
      inputPlaceholder: 'Strecke in km',
      unit: 'km'
    };
  }
}

export default {
  id: 'lineare-funktionen',
  name: 'Lineare Funktionen',
  icon: '📈',
  category: 'Funktionen',
  description: 'Arbeite mit linearen Funktionen: Steigung, y-Achsenabschnitt, Geradengleichungen, Schnittpunkte und Textaufgaben.',
  generateTask(difficulty) {
    switch (difficulty) {
      case 'leicht': return generateLeicht();
      case 'mittel': return generateMittel();
      case 'schwer': return generateSchwer();
      default: return generateLeicht();
    }
  }
};
