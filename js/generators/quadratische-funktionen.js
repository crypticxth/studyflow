// quadratische-funktionen.js — Quadratische Funktionen Generator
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

function formatQuadratic(a, b, c) {
  let parts = [];
  // ax²
  if (a === 1) parts.push('x²');
  else if (a === -1) parts.push('−x²');
  else parts.push(a + 'x²');

  // bx
  if (b !== 0) {
    if (b === 1) parts.push('+ x');
    else if (b === -1) parts.push('− x');
    else if (b > 0) parts.push('+ ' + b + 'x');
    else parts.push('− ' + Math.abs(b) + 'x');
  }

  // c
  if (c !== 0) {
    if (c > 0) parts.push('+ ' + c);
    else parts.push('− ' + Math.abs(c));
  }

  return 'f(x) = ' + parts.join(' ');
}

function formatQuadraticHTML(a, b, c) {
  let parts = [];
  if (a === 1) parts.push('x<sup>2</sup>');
  else if (a === -1) parts.push('−x<sup>2</sup>');
  else parts.push(a + 'x<sup>2</sup>');

  if (b !== 0) {
    if (b === 1) parts.push('+ x');
    else if (b === -1) parts.push('− x');
    else if (b > 0) parts.push('+ ' + b + 'x');
    else parts.push('− ' + Math.abs(b) + 'x');
  }

  if (c !== 0) {
    if (c > 0) parts.push('+ ' + c);
    else parts.push('− ' + Math.abs(c));
  }

  return 'f(x) = ' + parts.join(' ');
}

function formatScheitelpunktform(a, d, e) {
  let aPart = '';
  if (a === 1) aPart = '';
  else if (a === -1) aPart = '−';
  else aPart = formatNumber(a);

  const dStr = d > 0 ? `− ${formatNumber(d)}` : d < 0 ? `+ ${formatNumber(Math.abs(d))}` : '';
  const ePart = e > 0 ? ` + ${formatNumber(e)}` : e < 0 ? ` − ${formatNumber(Math.abs(e))}` : '';

  if (d === 0) {
    return `f(x) = ${aPart}x² ${ePart}`.replace(/  /g, ' ').trim();
  }
  return `f(x) = ${aPart}(x ${dStr})²${ePart}`.replace(/  /g, ' ').trim();
}

function formatScheitelpunktformHTML(a, d, e) {
  let aPart = '';
  if (a === 1) aPart = '';
  else if (a === -1) aPart = '−';
  else aPart = formatNumber(a);

  const dStr = d > 0 ? `− ${formatNumber(d)}` : d < 0 ? `+ ${formatNumber(Math.abs(d))}` : '';
  const ePart = e > 0 ? ` + ${formatNumber(e)}` : e < 0 ? ` − ${formatNumber(Math.abs(e))}` : '';

  if (d === 0) {
    return `f(x) = ${aPart}x<sup>2</sup>${ePart}`.replace(/  /g, ' ').trim();
  }
  return `f(x) = ${aPart}(x ${dStr})<sup>2</sup>${ePart}`.replace(/  /g, ' ').trim();
}

function generateLeicht() {
  const type = randInt(1, 2);

  if (type === 1) {
    // Calculate f(x) for given x
    const a = randInt(1, 3) * (Math.random() < 0.3 ? -1 : 1);
    const b = randInt(-5, 5);
    const c = randInt(-8, 8);
    const xVal = randInt(-4, 4);
    const yVal = a * xVal * xVal + b * xVal + c;

    const funcStr = formatQuadratic(a, b, c);
    const funcHTML = formatQuadraticHTML(a, b, c);

    const question = `Gegeben ist ${funcStr}. Berechne f(${xVal}).`;
    const questionHTML = `Gegeben ist <span class="math">${funcHTML}</span>.<br>Berechne f(${xVal}).`;

    return {
      question,
      questionHTML,
      checkAnswer(userInput) {
        const val = parseUserNumber(userInput.trim());
        return !isNaN(val) && numbersClose(val, yVal);
      },
      getCorrectAnswer() {
        return `f(${xVal}) = ${formatNumber(yVal)}`;
      },
      hint: `Setze x = ${xVal} ein: f(${xVal}) = ${a}·(${xVal})² + (${b})·(${xVal}) + (${c})`,
      solutionSteps: [
        funcStr,
        `x = ${xVal} einsetzen:`,
        `f(${xVal}) = ${a} · (${xVal})² + (${b}) · (${xVal}) + (${c})`,
        `f(${xVal}) = ${a} · ${xVal * xVal} + (${b * xVal}) + (${c})`,
        `f(${xVal}) = ${a * xVal * xVal} + (${b * xVal}) + (${c})`,
        `f(${xVal}) = ${formatNumber(yVal)}`
      ],
      difficulty: 'leicht',
      isTextProblem: false,
      inputPlaceholder: 'f(x) = ?',
      unit: null
    };
  } else {
    // Identify Scheitelpunkt from Scheitelpunktform
    const a = randInt(1, 3) * (Math.random() < 0.4 ? -1 : 1);
    const d = randInt(-6, 6);
    const e = randInt(-8, 8);

    const spf = formatScheitelpunktform(a, d, e);
    const spfHTML = formatScheitelpunktformHTML(a, d, e);

    const question = `Bestimme den Scheitelpunkt von ${spf}.`;
    const questionHTML = `Bestimme den Scheitelpunkt von<br><span class="math">${spfHTML}</span>`;

    return {
      question,
      questionHTML,
      checkAnswer(userInput) {
        const cleaned = userInput.trim().replace(/\s/g, '');
        // Accept S(d|e), (d|e), (d,e), d|e
        const match = cleaned.match(/[sS]?\(?(-?\d*[.,]?\d+)[|,](-?\d*[.,]?\d+)\)?/);
        if (match) {
          const xUser = parseUserNumber(match[1]);
          const yUser = parseUserNumber(match[2]);
          return numbersClose(xUser, d) && numbersClose(yUser, e);
        }
        return false;
      },
      getCorrectAnswer() {
        return `S(${formatNumber(d)}|${formatNumber(e)})`;
      },
      hint: `In f(x) = a(x − d)² + e ist der Scheitelpunkt S(d|e). Vorsicht mit dem Vorzeichen von d!`,
      solutionSteps: [
        spf,
        `Scheitelpunktform: f(x) = a(x − d)² + e`,
        `Vergleich: d = ${formatNumber(d)}, e = ${formatNumber(e)}`,
        `Scheitelpunkt: S(${formatNumber(d)}|${formatNumber(e)})`
      ],
      difficulty: 'leicht',
      isTextProblem: false,
      inputPlaceholder: 'z.B. S(3|−2) oder (3|−2)',
      unit: null
    };
  }
}

function generateMittel() {
  const type = randInt(1, 2);

  if (type === 1) {
    // Convert Normalform → Scheitelpunktform via quadratische Ergänzung
    // f(x) = x² + bx + c  →  f(x) = (x + b/2)² - (b/2)² + c
    // Use even b to keep things clean
    const bHalf = randInt(-6, 6);
    const b = 2 * bHalf; // ensure even
    const c = randInt(-10, 10);
    const d = -bHalf; // Scheitelpunkt x-coordinate is -b/2
    const e = c - bHalf * bHalf; // Scheitelpunkt y-coordinate

    const funcStr = formatQuadratic(1, b, c);
    const funcHTML = formatQuadraticHTML(1, b, c);
    const spfStr = formatScheitelpunktform(1, d, e);

    const question = `Wandle in die Scheitelpunktform um: ${funcStr}`;
    const questionHTML = `Wandle in die Scheitelpunktform um:<br><span class="math">${funcHTML}</span>`;

    return {
      question,
      questionHTML,
      checkAnswer(userInput) {
        const cleaned = userInput.trim().replace(/\s/g, '');
        // Accept S(d|e) or coordinate format as the Scheitelpunkt
        const match = cleaned.match(/[sS]?\(?(-?\d*[.,]?\d+)[|,](-?\d*[.,]?\d+)\)?/);
        if (match) {
          const xUser = parseUserNumber(match[1]);
          const yUser = parseUserNumber(match[2]);
          return numbersClose(xUser, d) && numbersClose(yUser, e);
        }
        // Also accept the function form itself
        // Simple pattern matching for common formats
        return false;
      },
      getCorrectAnswer() {
        return `${spfStr}, Scheitelpunkt S(${formatNumber(d)}|${formatNumber(e)})`;
      },
      hint: `Quadratische Ergänzung: x² + ${b}x + ${c} = (x + ${bHalf})² − ${bHalf * bHalf} + ${c}`,
      solutionSteps: [
        funcStr,
        `Quadratische Ergänzung:`,
        `x² + ${b}x + ${c}`,
        `= (x² + ${b}x + ${bHalf * bHalf}) − ${bHalf * bHalf} + ${c}`,
        `= (x ${bHalf >= 0 ? '+ ' + bHalf : '− ' + Math.abs(bHalf)})² ${(c - bHalf * bHalf) >= 0 ? '+ ' + (c - bHalf * bHalf) : '− ' + Math.abs(c - bHalf * bHalf)}`,
        spfStr,
        `Scheitelpunkt: S(${formatNumber(d)}|${formatNumber(e)})`
      ],
      difficulty: 'mittel',
      isTextProblem: false,
      inputPlaceholder: 'Scheitelpunkt z.B. S(3|−2)',
      unit: null
    };
  } else {
    // Find Nullstellen of x² + px + q = 0
    const x1 = randInt(-8, 8);
    let x2 = randInt(-8, 8);
    const p = -(x1 + x2);
    const q = x1 * x2;

    const funcStr = formatQuadratic(1, p, q);
    const funcHTML = formatQuadraticHTML(1, p, q);

    const question = `Bestimme die Nullstellen von ${funcStr}.`;
    const questionHTML = `Bestimme die Nullstellen von<br><span class="math">${funcHTML}</span>`;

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
      hint: `Setze f(x) = 0 und verwende die p-q-Formel mit p = ${p} und q = ${q}.`,
      solutionSteps: [
        `${funcStr} = 0`,
        `p = ${p}, q = ${q}`,
        `x₁,₂ = −(${p})/2 ± √((${p}/2)² − (${q}))`,
        `x₁,₂ = ${formatNumber(-p / 2)} ± √(${formatNumber((p / 2) * (p / 2))} − (${q}))`,
        `x₁,₂ = ${formatNumber(-p / 2)} ± √${formatNumber((p / 2) * (p / 2) - q)}`,
        `x₁ = ${formatNumber(x1)}`,
        x1 !== x2 ? `x₂ = ${formatNumber(x2)}` : `Doppelte Nullstelle bei x = ${formatNumber(x1)}`
      ],
      difficulty: 'mittel',
      isTextProblem: false,
      inputPlaceholder: 'z.B. 3;-2 oder 5',
      unit: null
    };
  }
}

function generateSchwer() {
  const type = randInt(1, 3);

  if (type === 1) {
    // Full analysis: Scheitelpunkt, Nullstellen, y-Achsenabschnitt, Öffnung
    // Ask for Scheitelpunkt
    const x1 = randInt(-5, 5);
    let x2 = randInt(-5, 5);
    const a = randInt(1, 3) * (Math.random() < 0.4 ? -1 : 1);
    const bCoeff = -a * (x1 + x2);
    const cCoeff = a * x1 * x2;

    // Scheitelpunkt
    const sx = (x1 + x2) / 2;
    const sy = a * sx * sx + bCoeff * sx + cCoeff;
    const oeffnung = a > 0 ? 'nach oben' : 'nach unten';

    const funcStr = formatQuadratic(a, bCoeff, cCoeff);
    const funcHTML = formatQuadraticHTML(a, bCoeff, cCoeff);

    const question = `Führe eine vollständige Kurvenuntersuchung durch für ${funcStr}. Gib den Scheitelpunkt an.`;
    const questionHTML = `Führe eine vollständige Kurvenuntersuchung durch für<br><span class="math">${funcHTML}</span><br>Gib den <strong>Scheitelpunkt</strong> an.`;

    return {
      question,
      questionHTML,
      checkAnswer(userInput) {
        const cleaned = userInput.trim().replace(/\s/g, '');
        const match = cleaned.match(/[sS]?\(?(-?\d*[.,]?\d+)[|,](-?\d*[.,]?\d+)\)?/);
        if (match) {
          const xUser = parseUserNumber(match[1]);
          const yUser = parseUserNumber(match[2]);
          return numbersClose(xUser, sx) && numbersClose(yUser, sy);
        }
        return false;
      },
      getCorrectAnswer() {
        return `S(${formatNumber(sx)}|${formatNumber(sy)})`;
      },
      hint: `Scheitelpunkt über quadratische Ergänzung oder xs = −b/(2a). Die Parabel öffnet ${oeffnung}.`,
      solutionSteps: [
        funcStr,
        `Öffnung: a = ${a} → ${oeffnung}`,
        `y-Achsenabschnitt: f(0) = ${formatNumber(cCoeff)}`,
        `Scheitelpunkt: xs = −(${bCoeff}) / (2·${a}) = ${formatNumber(sx)}`,
        `ys = f(${formatNumber(sx)}) = ${formatNumber(sy)}`,
        `Scheitelpunkt: S(${formatNumber(sx)}|${formatNumber(sy)})`,
        `Nullstellen: x₁ = ${formatNumber(x1)}, x₂ = ${formatNumber(x2)}`
      ],
      difficulty: 'schwer',
      isTextProblem: false,
      inputPlaceholder: 'Scheitelpunkt z.B. S(3|−2)',
      unit: null
    };
  } else if (type === 2) {
    // Scheitelpunktform → Normalform + Nullstellen
    const a = randInt(1, 2) * (Math.random() < 0.4 ? -1 : 1);
    const d = randInt(-5, 5);
    const e = randInt(-8, 8);

    // Normalform: a(x-d)² + e = ax² - 2adx + ad² + e
    const bCoeff = -2 * a * d;
    const cCoeff = a * d * d + e;

    // Nullstellen: a(x-d)² + e = 0  →  (x-d)² = -e/a
    const diskValue = -e / a;
    let x1 = null, x2 = null, noSolution = false;
    if (diskValue < 0) {
      noSolution = true;
    } else if (diskValue === 0) {
      x1 = d;
      x2 = d;
    } else {
      const sqrtDisk = Math.sqrt(diskValue);
      x1 = d + sqrtDisk;
      x2 = d - sqrtDisk;
    }

    const spfStr = formatScheitelpunktform(a, d, e);
    const spfHTML = formatScheitelpunktformHTML(a, d, e);
    const funcStr = formatQuadratic(a, bCoeff, cCoeff);

    const question = `Gegeben: ${spfStr}. Bestimme die Nullstellen.`;
    const questionHTML = `Gegeben:<br><span class="math">${spfHTML}</span><br>Bestimme die <strong>Nullstellen</strong>.`;

    return {
      question,
      questionHTML,
      checkAnswer(userInput) {
        const cleaned = userInput.trim().toLowerCase().replace(/\s/g, '');

        if (noSolution) {
          return cleaned.includes('keine');
        }

        const parts = cleaned.split(/[;,]/).map(s => s.trim()).filter(s => s.length > 0);
        if (x1 === x2) {
          if (parts.length >= 1) return numbersClose(parseUserNumber(parts[0]), x1);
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
        if (noSolution) return 'Keine Nullstellen';
        if (numbersClose(x1, x2)) return `x = ${formatNumber(x1)} (doppelte Nullstelle)`;
        return `x₁ = ${formatNumber(x1)}; x₂ = ${formatNumber(x2)}`;
      },
      hint: `Setze f(x) = 0: ${a}(x − (${d}))² + (${e}) = 0. Löse nach (x − ${d})² auf.`,
      solutionSteps: [
        spfStr,
        `Nullstellen: f(x) = 0`,
        `${a}(x − (${d}))² + (${e}) = 0`,
        `(x − (${d}))² = ${formatNumber(-e)} / ${a} = ${formatNumber(diskValue)}`,
        noSolution
          ? `${formatNumber(diskValue)} < 0 → Keine reelle Lösung`
          : diskValue === 0
            ? `x − (${d}) = 0 → x = ${formatNumber(d)} (doppelte Nullstelle)`
            : `x − (${d}) = ±√${formatNumber(diskValue)} = ±${formatNumber(Math.sqrt(diskValue))}`,
        ...(noSolution ? [] : [
          `x₁ = ${formatNumber(x1)}`,
          numbersClose(x1, x2) ? '' : `x₂ = ${formatNumber(x2)}`
        ].filter(s => s))
      ],
      difficulty: 'schwer',
      isTextProblem: false,
      inputPlaceholder: 'z.B. 3;-2 oder keine Lösung',
      unit: null
    };
  } else {
    // Textaufgabe: Wurfparabel
    const h0 = randInt(1, 3); // Abwurfhöhe in Metern
    const maxH = randInt(8, 20); // max Höhe
    const tMax = randInt(1, 3); // Zeit zum Maximalwert
    // h(t) = a*t² + v0*t + h0, mit h'(tMax)=0 → v0 = -2a*tMax, h(tMax) = maxH
    // maxH = a*tMax² + v0*tMax + h0
    // maxH = a*tMax² - 2a*tMax*tMax + h0
    // maxH = -a*tMax² + h0
    // a = (h0 - maxH) / tMax²
    const a = (h0 - maxH) / (tMax * tMax);
    const v0 = -2 * a * tMax;

    // Time when it hits ground: h(t) = 0
    // a*t² + v0*t + h0 = 0
    // t² + (v0/a)*t + (h0/a) = 0
    const pCoeff = v0 / a;
    const qCoeff = h0 / a;
    const diskriminant = (pCoeff / 2) * (pCoeff / 2) - qCoeff;
    const tGround = -pCoeff / 2 + Math.sqrt(diskriminant); // positive root

    const question = `Ein Ball wird aus ${h0} m Höhe senkrecht nach oben geworfen. Nach ${tMax} s erreicht er die maximale Höhe von ${maxH} m. Nach wie vielen Sekunden trifft er auf dem Boden auf? (auf 1 Dezimalstelle runden)`;
    const questionHTML = `<strong>Wurfparabel:</strong><br>Ein Ball wird aus ${h0} m Höhe senkrecht nach oben geworfen. Nach ${tMax} s erreicht er die maximale Höhe von ${maxH} m.<br>Nach wie vielen Sekunden trifft er auf dem Boden auf?<br><em>(auf 1 Dezimalstelle runden)</em>`;

    const tRounded = Math.round(tGround * 10) / 10;

    return {
      question,
      questionHTML,
      checkAnswer(userInput) {
        const val = parseUserNumber(userInput.trim());
        return !isNaN(val) && numbersClose(val, tRounded, 0.15);
      },
      getCorrectAnswer() {
        return `${formatNumber(tRounded)} s`;
      },
      hint: `Die Höhenfunktion ist h(t) = ${formatNumber(a)}t² + ${formatNumber(v0)}t + ${h0}. Setze h(t) = 0 und löse nach t.`,
      solutionSteps: [
        `Scheitelpunktform: h(t) = ${formatNumber(a)}(t − ${tMax})² + ${maxH}`,
        `Normalform: h(t) = ${formatNumber(a)}t² + ${formatNumber(v0)}t + ${h0}`,
        `Aufprall: h(t) = 0`,
        `${formatNumber(a)}t² + ${formatNumber(v0)}t + ${h0} = 0`,
        `Durch (${formatNumber(a)}) teilen:`,
        `t² + ${formatNumber(pCoeff)}t + ${formatNumber(qCoeff)} = 0`,
        `p-q-Formel: t = ${formatNumber(-pCoeff / 2)} ± √${formatNumber(diskriminant)}`,
        `t = ${formatNumber(tRounded)} s (positiver Wert)`
      ],
      difficulty: 'schwer',
      isTextProblem: true,
      inputPlaceholder: 'Zeit in Sekunden',
      unit: 's'
    };
  }
}

export default {
  id: 'quadratische-funktionen',
  name: 'Quadratische Funktionen',
  icon: '🎯',
  category: 'Funktionen',
  description: 'Analysiere quadratische Funktionen: Scheitelpunkt, Nullstellen, Scheitelpunktform, Normalform und Wurfparabeln.',
  generateTask(difficulty) {
    switch (difficulty) {
      case 'leicht': return generateLeicht();
      case 'mittel': return generateMittel();
      case 'schwer': return generateSchwer();
      default: return generateLeicht();
    }
  }
};
