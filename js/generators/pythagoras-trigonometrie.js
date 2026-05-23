// Pythagoras & Trigonometrie
// Realschulabschluss Hessen Externenprüfung

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function parseAnswer(input) {
  return parseFloat(input.replace(',', '.').trim());
}

function checkWithTolerance(userInput, correct, tolerance = 0.01) {
  const parsed = parseAnswer(userInput);
  if (isNaN(parsed)) return false;
  return Math.abs(parsed - correct) <= tolerance;
}

function roundDisplay(val) {
  return parseFloat(val.toFixed(2));
}

function degToRad(deg) {
  return deg * Math.PI / 180;
}

function radToDeg(rad) {
  return rad * 180 / Math.PI;
}

// Pythagorean triples and multiples
function getRandomTriple() {
  const baseTriples = [
    [3, 4, 5],
    [5, 12, 13],
    [8, 15, 17],
    [7, 24, 25],
    [6, 8, 10],
    [9, 12, 15],
    [12, 16, 20],
    [15, 20, 25],
    [10, 24, 26],
    [20, 21, 29]
  ];
  return baseTriples[randInt(0, baseTriples.length - 1)];
}

function generateLeicht() {
  const tasks = [
    () => {
      // Hypotenuse berechnen
      const [a, b, c] = getRandomTriple();
      return {
        question: `In einem rechtwinkligen Dreieck sind die Katheten a = ${a} cm und b = ${b} cm gegeben. Berechne die Hypotenuse c.`,
        questionHTML: `In einem rechtwinkligen Dreieck sind die Katheten <em>a</em> = ${a} cm und <em>b</em> = ${b} cm gegeben. Berechne die <strong>Hypotenuse c</strong>.`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, c, 0.01); },
        getCorrectAnswer() { return `${c} cm`; },
        hint: 'Satz des Pythagoras: a² + b² = c². Löse nach c auf: c = √(a² + b²).',
        solutionSteps: [
          'Satz des Pythagoras: a² + b² = c²',
          `c² = ${a}² + ${b}²`,
          `c² = ${a * a} + ${b * b}`,
          `c² = ${a * a + b * b}`,
          `c = √${a * a + b * b}`,
          `c = ${c} cm`
        ],
        difficulty: 'leicht',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'cm'
      };
    },
    () => {
      // Kathete berechnen
      const [a, b, c] = getRandomTriple();
      const findA = randInt(0, 1) === 0;
      if (findA) {
        return {
          question: `In einem rechtwinkligen Dreieck sind die Kathete b = ${b} cm und die Hypotenuse c = ${c} cm gegeben. Berechne die Kathete a.`,
          questionHTML: `In einem rechtwinkligen Dreieck sind die Kathete <em>b</em> = ${b} cm und die Hypotenuse <em>c</em> = ${c} cm gegeben. Berechne die <strong>Kathete a</strong>.`,
          checkAnswer(userInput) { return checkWithTolerance(userInput, a, 0.01); },
          getCorrectAnswer() { return `${a} cm`; },
          hint: 'Satz des Pythagoras: a² + b² = c². Umgestellt: a = √(c² − b²).',
          solutionSteps: [
            'Satz des Pythagoras: a² + b² = c²',
            'Umstellen: a² = c² − b²',
            `a² = ${c}² − ${b}²`,
            `a² = ${c * c} − ${b * b}`,
            `a² = ${c * c - b * b}`,
            `a = √${c * c - b * b}`,
            `a = ${a} cm`
          ],
          difficulty: 'leicht',
          isTextProblem: false,
          inputPlaceholder: 'Ergebnis eingeben',
          unit: 'cm'
        };
      } else {
        return {
          question: `In einem rechtwinkligen Dreieck sind die Kathete a = ${a} cm und die Hypotenuse c = ${c} cm gegeben. Berechne die Kathete b.`,
          questionHTML: `In einem rechtwinkligen Dreieck sind die Kathete <em>a</em> = ${a} cm und die Hypotenuse <em>c</em> = ${c} cm gegeben. Berechne die <strong>Kathete b</strong>.`,
          checkAnswer(userInput) { return checkWithTolerance(userInput, b, 0.01); },
          getCorrectAnswer() { return `${b} cm`; },
          hint: 'Satz des Pythagoras: a² + b² = c². Umgestellt: b = √(c² − a²).',
          solutionSteps: [
            'Satz des Pythagoras: a² + b² = c²',
            'Umstellen: b² = c² − a²',
            `b² = ${c}² − ${a}²`,
            `b² = ${c * c} − ${a * a}`,
            `b² = ${c * c - a * a}`,
            `b = √${c * c - a * a}`,
            `b = ${b} cm`
          ],
          difficulty: 'leicht',
          isTextProblem: false,
          inputPlaceholder: 'Ergebnis eingeben',
          unit: 'cm'
        };
      }
    }
  ];

  return tasks[randInt(0, tasks.length - 1)]();
}

function generateMittel() {
  const tasks = [
    () => {
      // Pythagoras mit nicht-ganzzahligem Ergebnis
      const a = randInt(3, 12);
      const b = randInt(3, 12);
      const c = Math.sqrt(a * a + b * b);
      return {
        question: `Berechne die Hypotenuse eines rechtwinkligen Dreiecks mit a = ${a} cm und b = ${b} cm. Runde auf zwei Dezimalstellen.`,
        questionHTML: `Berechne die <strong>Hypotenuse</strong> eines rechtwinkligen Dreiecks mit <em>a</em> = ${a} cm und <em>b</em> = ${b} cm. <em>Runde auf zwei Dezimalstellen.</em>`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, c, 0.02); },
        getCorrectAnswer() { return `${roundDisplay(c)} cm`; },
        hint: 'Satz des Pythagoras: c = √(a² + b²). Runde das Ergebnis auf 2 Dezimalstellen.',
        solutionSteps: [
          'c = √(a² + b²)',
          `c = √(${a}² + ${b}²)`,
          `c = √(${a * a} + ${b * b})`,
          `c = √${a * a + b * b}`,
          `c ≈ ${roundDisplay(c)} cm`
        ],
        difficulty: 'mittel',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'cm'
      };
    },
    () => {
      // Trigonometrie: Gegenkathete mit Sinus
      const angles = [25, 30, 35, 40, 45, 50, 55, 60, 65];
      const alpha = angles[randInt(0, angles.length - 1)];
      const hyp = randInt(8, 20);
      const gegenkathete = hyp * Math.sin(degToRad(alpha));
      return {
        question: `In einem rechtwinkligen Dreieck ist der Winkel α = ${alpha}° und die Hypotenuse c = ${hyp} cm. Berechne die Gegenkathete a. Runde auf zwei Dezimalstellen.`,
        questionHTML: `In einem rechtwinkligen Dreieck ist der Winkel <em>α</em> = ${alpha}° und die Hypotenuse <em>c</em> = ${hyp} cm. Berechne die <strong>Gegenkathete a</strong>. <em>Runde auf zwei Dezimalstellen.</em>`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, gegenkathete, 0.02); },
        getCorrectAnswer() { return `${roundDisplay(gegenkathete)} cm`; },
        hint: 'sin(α) = Gegenkathete / Hypotenuse → Gegenkathete = Hypotenuse · sin(α).',
        solutionSteps: [
          'sin(α) = Gegenkathete / Hypotenuse',
          'Gegenkathete = Hypotenuse · sin(α)',
          `a = ${hyp} · sin(${alpha}°)`,
          `a = ${hyp} · ${roundDisplay(Math.sin(degToRad(alpha)))}`,
          `a ≈ ${roundDisplay(gegenkathete)} cm`
        ],
        difficulty: 'mittel',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'cm'
      };
    },
    () => {
      // Trigonometrie: Ankathete mit Kosinus
      const angles = [25, 30, 35, 40, 45, 50, 55, 60, 65];
      const alpha = angles[randInt(0, angles.length - 1)];
      const hyp = randInt(8, 20);
      const ankathete = hyp * Math.cos(degToRad(alpha));
      return {
        question: `In einem rechtwinkligen Dreieck ist der Winkel α = ${alpha}° und die Hypotenuse c = ${hyp} cm. Berechne die Ankathete b. Runde auf zwei Dezimalstellen.`,
        questionHTML: `In einem rechtwinkligen Dreieck ist der Winkel <em>α</em> = ${alpha}° und die Hypotenuse <em>c</em> = ${hyp} cm. Berechne die <strong>Ankathete b</strong>. <em>Runde auf zwei Dezimalstellen.</em>`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, ankathete, 0.02); },
        getCorrectAnswer() { return `${roundDisplay(ankathete)} cm`; },
        hint: 'cos(α) = Ankathete / Hypotenuse → Ankathete = Hypotenuse · cos(α).',
        solutionSteps: [
          'cos(α) = Ankathete / Hypotenuse',
          'Ankathete = Hypotenuse · cos(α)',
          `b = ${hyp} · cos(${alpha}°)`,
          `b = ${hyp} · ${roundDisplay(Math.cos(degToRad(alpha)))}`,
          `b ≈ ${roundDisplay(ankathete)} cm`
        ],
        difficulty: 'mittel',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'cm'
      };
    },
    () => {
      // Trigonometrie: Seite mit Tangens
      const angles = [25, 30, 35, 40, 45, 50, 55, 60, 65];
      const alpha = angles[randInt(0, angles.length - 1)];
      const ankathete = randInt(5, 15);
      const gegenkathete = ankathete * Math.tan(degToRad(alpha));
      return {
        question: `In einem rechtwinkligen Dreieck ist der Winkel α = ${alpha}° und die Ankathete b = ${ankathete} cm. Berechne die Gegenkathete a. Runde auf zwei Dezimalstellen.`,
        questionHTML: `In einem rechtwinkligen Dreieck ist der Winkel <em>α</em> = ${alpha}° und die Ankathete <em>b</em> = ${ankathete} cm. Berechne die <strong>Gegenkathete a</strong>. <em>Runde auf zwei Dezimalstellen.</em>`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, gegenkathete, 0.02); },
        getCorrectAnswer() { return `${roundDisplay(gegenkathete)} cm`; },
        hint: 'tan(α) = Gegenkathete / Ankathete → Gegenkathete = Ankathete · tan(α).',
        solutionSteps: [
          'tan(α) = Gegenkathete / Ankathete',
          'Gegenkathete = Ankathete · tan(α)',
          `a = ${ankathete} · tan(${alpha}°)`,
          `a = ${ankathete} · ${roundDisplay(Math.tan(degToRad(alpha)))}`,
          `a ≈ ${roundDisplay(gegenkathete)} cm`
        ],
        difficulty: 'mittel',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'cm'
      };
    }
  ];

  return tasks[randInt(0, tasks.length - 1)]();
}

function generateSchwer() {
  const tasks = [
    () => {
      // Winkel berechnen mit Arkussinus
      const a = randInt(3, 12);
      const c = randInt(a + 2, a + 15);
      const alpha = radToDeg(Math.asin(a / c));
      return {
        question: `In einem rechtwinkligen Dreieck ist die Gegenkathete a = ${a} cm und die Hypotenuse c = ${c} cm. Berechne den Winkel α in Grad. Runde auf zwei Dezimalstellen.`,
        questionHTML: `In einem rechtwinkligen Dreieck ist die Gegenkathete <em>a</em> = ${a} cm und die Hypotenuse <em>c</em> = ${c} cm. Berechne den <strong>Winkel α</strong> in Grad. <em>Runde auf zwei Dezimalstellen.</em>`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, alpha, 0.1); },
        getCorrectAnswer() { return `${roundDisplay(alpha)}°`; },
        hint: 'sin(α) = Gegenkathete / Hypotenuse → α = arcsin(a/c). Ergebnis in Grad!',
        solutionSteps: [
          'sin(α) = Gegenkathete / Hypotenuse',
          `sin(α) = ${a} / ${c}`,
          `sin(α) = ${roundDisplay(a / c)}`,
          `α = arcsin(${roundDisplay(a / c)})`,
          `α ≈ ${roundDisplay(alpha)}°`
        ],
        difficulty: 'schwer',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: '°'
      };
    },
    () => {
      // Winkel berechnen mit Arkustangens
      const a = randInt(3, 15);
      const b = randInt(3, 15);
      const alpha = radToDeg(Math.atan(a / b));
      return {
        question: `In einem rechtwinkligen Dreieck ist die Gegenkathete a = ${a} cm und die Ankathete b = ${b} cm. Berechne den Winkel α in Grad. Runde auf zwei Dezimalstellen.`,
        questionHTML: `In einem rechtwinkligen Dreieck ist die Gegenkathete <em>a</em> = ${a} cm und die Ankathete <em>b</em> = ${b} cm. Berechne den <strong>Winkel α</strong> in Grad. <em>Runde auf zwei Dezimalstellen.</em>`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, alpha, 0.1); },
        getCorrectAnswer() { return `${roundDisplay(alpha)}°`; },
        hint: 'tan(α) = Gegenkathete / Ankathete → α = arctan(a/b). Ergebnis in Grad!',
        solutionSteps: [
          'tan(α) = Gegenkathete / Ankathete',
          `tan(α) = ${a} / ${b}`,
          `tan(α) = ${roundDisplay(a / b)}`,
          `α = arctan(${roundDisplay(a / b)})`,
          `α ≈ ${roundDisplay(alpha)}°`
        ],
        difficulty: 'schwer',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: '°'
      };
    },
    () => {
      // 3D Pythagoras: Raumdiagonale im Quader
      const a = randInt(3, 8);
      const b = randInt(3, 8);
      const c = randInt(3, 8);
      const diag = Math.sqrt(a * a + b * b + c * c);
      return {
        question: `Berechne die Raumdiagonale eines Quaders mit a = ${a} cm, b = ${b} cm und c = ${c} cm. Runde auf zwei Dezimalstellen.`,
        questionHTML: `Berechne die <strong>Raumdiagonale</strong> eines Quaders mit <em>a</em> = ${a} cm, <em>b</em> = ${b} cm und <em>c</em> = ${c} cm. <em>Runde auf zwei Dezimalstellen.</em>`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, diag, 0.02); },
        getCorrectAnswer() { return `${roundDisplay(diag)} cm`; },
        hint: 'Die Raumdiagonale berechnet sich mit d = √(a² + b² + c²).',
        solutionSteps: [
          'Formel: d = √(a² + b² + c²)',
          `d = √(${a}² + ${b}² + ${c}²)`,
          `d = √(${a * a} + ${b * b} + ${c * c})`,
          `d = √${a * a + b * b + c * c}`,
          `d ≈ ${roundDisplay(diag)} cm`
        ],
        difficulty: 'schwer',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'cm'
      };
    },
    () => {
      // Textaufgabe: Leiter an der Wand
      const leiter = randInt(4, 8);
      const abstand = randInt(1, leiter - 2);
      const hoehe = Math.sqrt(leiter * leiter - abstand * abstand);
      return {
        question: `Eine Leiter ist ${leiter} m lang und steht ${abstand} m von der Wand entfernt. Wie hoch reicht die Leiter an der Wand? Runde auf zwei Dezimalstellen.`,
        questionHTML: `Eine Leiter ist <strong>${leiter} m</strong> lang und steht <strong>${abstand} m</strong> von der Wand entfernt. Wie <strong>hoch</strong> reicht die Leiter an der Wand? <em>Runde auf zwei Dezimalstellen.</em>`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, hoehe, 0.02); },
        getCorrectAnswer() { return `${roundDisplay(hoehe)} m`; },
        hint: 'Die Leiter, die Wand und der Boden bilden ein rechtwinkliges Dreieck. Die Leiter ist die Hypotenuse.',
        solutionSteps: [
          'Rechtwinkliges Dreieck: Leiter = Hypotenuse, Abstand = Kathete',
          'Gesucht: Höhe (andere Kathete)',
          `h² = Leiter² − Abstand²`,
          `h² = ${leiter}² − ${abstand}²`,
          `h² = ${leiter * leiter} − ${abstand * abstand}`,
          `h² = ${leiter * leiter - abstand * abstand}`,
          `h = √${leiter * leiter - abstand * abstand}`,
          `h ≈ ${roundDisplay(hoehe)} m`
        ],
        difficulty: 'schwer',
        isTextProblem: true,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'm'
      };
    },
    () => {
      // Textaufgabe: Berghöhe / Steigung
      const entfernung = randInt(50, 200) * 10; // 500-2000m
      const winkel = randInt(15, 45);
      const hoehe = entfernung * Math.tan(degToRad(winkel));
      return {
        question: `Von einem Punkt aus sieht man die Spitze eines Berges unter einem Winkel von ${winkel}°. Die horizontale Entfernung zum Berg beträgt ${entfernung} m. Wie hoch ist der Berg? Runde auf zwei Dezimalstellen.`,
        questionHTML: `Von einem Punkt aus sieht man die Spitze eines Berges unter einem Winkel von <strong>${winkel}°</strong>. Die horizontale Entfernung zum Berg beträgt <strong>${entfernung} m</strong>. Wie <strong>hoch</strong> ist der Berg? <em>Runde auf zwei Dezimalstellen.</em>`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, hoehe, 1); },
        getCorrectAnswer() { return `${roundDisplay(hoehe)} m`; },
        hint: 'tan(Winkel) = Gegenkathete / Ankathete = Höhe / Entfernung → Höhe = Entfernung · tan(Winkel).',
        solutionSteps: [
          'tan(α) = Höhe / Entfernung',
          'Höhe = Entfernung · tan(α)',
          `Höhe = ${entfernung} · tan(${winkel}°)`,
          `Höhe = ${entfernung} · ${roundDisplay(Math.tan(degToRad(winkel)))}`,
          `Höhe ≈ ${roundDisplay(hoehe)} m`
        ],
        difficulty: 'schwer',
        isTextProblem: true,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'm'
      };
    },
    () => {
      // Textaufgabe: Dachneigung
      const breite = randInt(8, 14); // Gesamtbreite des Hauses
      const halbBreite = breite / 2;
      const dachHoehe = randInt(2, 5);
      const neigung = radToDeg(Math.atan(dachHoehe / halbBreite));
      return {
        question: `Ein Satteldach hat eine Gesamtbreite von ${breite} m. Die Dachhöhe (vom Dachboden bis zum First) beträgt ${dachHoehe} m. Berechne den Neigungswinkel des Dachs in Grad. Runde auf zwei Dezimalstellen.`,
        questionHTML: `Ein Satteldach hat eine Gesamtbreite von <strong>${breite} m</strong>. Die Dachhöhe beträgt <strong>${dachHoehe} m</strong>. Berechne den <strong>Neigungswinkel</strong> des Dachs in Grad. <em>Runde auf zwei Dezimalstellen.</em>`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, neigung, 0.1); },
        getCorrectAnswer() { return `${roundDisplay(neigung)}°`; },
        hint: 'Halbiere die Breite für das rechtwinklige Dreieck. tan(α) = Dachhöhe / halbe Breite → α = arctan(...).',
        solutionSteps: [
          `Halbe Breite: ${breite} ÷ 2 = ${halbBreite} m`,
          'tan(α) = Dachhöhe / halbe Breite',
          `tan(α) = ${dachHoehe} / ${halbBreite}`,
          `tan(α) = ${roundDisplay(dachHoehe / halbBreite)}`,
          `α = arctan(${roundDisplay(dachHoehe / halbBreite)})`,
          `α ≈ ${roundDisplay(neigung)}°`
        ],
        difficulty: 'schwer',
        isTextProblem: true,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: '°'
      };
    }
  ];

  return tasks[randInt(0, tasks.length - 1)]();
}

export default {
  id: 'pythagoras-trigonometrie',
  name: 'Pythagoras & Trigonometrie',
  icon: '📐',
  category: 'Geometrie',
  description: 'Satz des Pythagoras und trigonometrische Berechnungen: Hypotenuse, Katheten, Winkelberechnung, 3D-Pythagoras und Anwendungsaufgaben.',
  generateTask(difficulty) {
    switch (difficulty) {
      case 'leicht': return generateLeicht();
      case 'mittel': return generateMittel();
      case 'schwer': return generateSchwer();
      default: return generateLeicht();
    }
  }
};
