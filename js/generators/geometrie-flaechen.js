// Geometrie: Flächen – Flächenberechnung und Umfang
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

function generateLeicht() {
  const tasks = [
    () => {
      // Rechteck – Fläche
      const a = randInt(3, 15);
      const b = randInt(3, 15);
      const area = a * b;
      return {
        question: `Berechne die Fläche eines Rechtecks mit den Seitenlängen a = ${a} cm und b = ${b} cm.`,
        questionHTML: `Berechne die <strong>Fläche</strong> eines Rechtecks mit den Seitenlängen <em>a</em> = ${a} cm und <em>b</em> = ${b} cm.`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, area); },
        getCorrectAnswer() { return `${area} cm²`; },
        hint: 'Die Fläche eines Rechtecks berechnet sich mit A = a · b.',
        solutionSteps: [
          'Formel: A = a · b',
          `A = ${a} · ${b}`,
          `A = ${area} cm²`
        ],
        difficulty: 'leicht',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'cm²'
      };
    },
    () => {
      // Rechteck – Umfang
      const a = randInt(3, 15);
      const b = randInt(3, 15);
      const perimeter = 2 * (a + b);
      return {
        question: `Berechne den Umfang eines Rechtecks mit den Seitenlängen a = ${a} cm und b = ${b} cm.`,
        questionHTML: `Berechne den <strong>Umfang</strong> eines Rechtecks mit den Seitenlängen <em>a</em> = ${a} cm und <em>b</em> = ${b} cm.`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, perimeter); },
        getCorrectAnswer() { return `${perimeter} cm`; },
        hint: 'Der Umfang eines Rechtecks berechnet sich mit U = 2 · (a + b).',
        solutionSteps: [
          'Formel: U = 2 · (a + b)',
          `U = 2 · (${a} + ${b})`,
          `U = 2 · ${a + b}`,
          `U = ${perimeter} cm`
        ],
        difficulty: 'leicht',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'cm'
      };
    },
    () => {
      // Quadrat – Fläche
      const a = randInt(2, 20);
      const area = a * a;
      return {
        question: `Berechne die Fläche eines Quadrats mit der Seitenlänge a = ${a} cm.`,
        questionHTML: `Berechne die <strong>Fläche</strong> eines Quadrats mit der Seitenlänge <em>a</em> = ${a} cm.`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, area); },
        getCorrectAnswer() { return `${area} cm²`; },
        hint: 'Die Fläche eines Quadrats berechnet sich mit A = a².',
        solutionSteps: [
          'Formel: A = a²',
          `A = ${a}²`,
          `A = ${area} cm²`
        ],
        difficulty: 'leicht',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'cm²'
      };
    },
    () => {
      // Quadrat – Umfang
      const a = randInt(2, 20);
      const perimeter = 4 * a;
      return {
        question: `Berechne den Umfang eines Quadrats mit der Seitenlänge a = ${a} cm.`,
        questionHTML: `Berechne den <strong>Umfang</strong> eines Quadrats mit der Seitenlänge <em>a</em> = ${a} cm.`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, perimeter); },
        getCorrectAnswer() { return `${perimeter} cm`; },
        hint: 'Der Umfang eines Quadrats berechnet sich mit U = 4 · a.',
        solutionSteps: [
          'Formel: U = 4 · a',
          `U = 4 · ${a}`,
          `U = ${perimeter} cm`
        ],
        difficulty: 'leicht',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'cm'
      };
    },
    () => {
      // Dreieck – Fläche
      const g = randInt(4, 16);
      const h = randInt(3, 12);
      const area = 0.5 * g * h;
      return {
        question: `Berechne die Fläche eines Dreiecks mit der Grundseite g = ${g} cm und der Höhe h = ${h} cm.`,
        questionHTML: `Berechne die <strong>Fläche</strong> eines Dreiecks mit der Grundseite <em>g</em> = ${g} cm und der Höhe <em>h</em> = ${h} cm.`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, area); },
        getCorrectAnswer() { return `${roundDisplay(area)} cm²`; },
        hint: 'Die Fläche eines Dreiecks berechnet sich mit A = ½ · g · h.',
        solutionSteps: [
          'Formel: A = ½ · g · h',
          `A = ½ · ${g} · ${h}`,
          `A = ${roundDisplay(area)} cm²`
        ],
        difficulty: 'leicht',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'cm²'
      };
    }
  ];

  return tasks[randInt(0, tasks.length - 1)]();
}

function generateMittel() {
  const tasks = [
    () => {
      // Parallelogramm – Fläche
      const g = randInt(5, 18);
      const h = randInt(3, 12);
      const area = g * h;
      return {
        question: `Berechne die Fläche eines Parallelogramms mit der Grundseite g = ${g} cm und der Höhe h = ${h} cm.`,
        questionHTML: `Berechne die <strong>Fläche</strong> eines Parallelogramms mit der Grundseite <em>g</em> = ${g} cm und der Höhe <em>h</em> = ${h} cm.`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, area); },
        getCorrectAnswer() { return `${area} cm²`; },
        hint: 'Die Fläche eines Parallelogramms berechnet sich mit A = g · h.',
        solutionSteps: [
          'Formel: A = g · h',
          `A = ${g} · ${h}`,
          `A = ${area} cm²`
        ],
        difficulty: 'mittel',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'cm²'
      };
    },
    () => {
      // Trapez – Fläche
      const a = randInt(6, 16);
      const c = randInt(3, a - 1);
      const h = randInt(3, 10);
      const area = 0.5 * (a + c) * h;
      return {
        question: `Berechne die Fläche eines Trapezes mit a = ${a} cm, c = ${c} cm und h = ${h} cm.`,
        questionHTML: `Berechne die <strong>Fläche</strong> eines Trapezes mit <em>a</em> = ${a} cm, <em>c</em> = ${c} cm und <em>h</em> = ${h} cm.`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, area); },
        getCorrectAnswer() { return `${roundDisplay(area)} cm²`; },
        hint: 'Die Fläche eines Trapezes berechnet sich mit A = ½ · (a + c) · h.',
        solutionSteps: [
          'Formel: A = ½ · (a + c) · h',
          `A = ½ · (${a} + ${c}) · ${h}`,
          `A = ½ · ${a + c} · ${h}`,
          `A = ${roundDisplay(area)} cm²`
        ],
        difficulty: 'mittel',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'cm²'
      };
    },
    () => {
      // Kreis – Fläche
      const r = randInt(2, 12);
      const area = Math.PI * r * r;
      return {
        question: `Berechne die Fläche eines Kreises mit dem Radius r = ${r} cm.`,
        questionHTML: `Berechne die <strong>Fläche</strong> eines Kreises mit dem Radius <em>r</em> = ${r} cm.`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, area, 0.1); },
        getCorrectAnswer() { return `${roundDisplay(area)} cm²`; },
        hint: 'Die Fläche eines Kreises berechnet sich mit A = π · r².',
        solutionSteps: [
          'Formel: A = π · r²',
          `A = π · ${r}²`,
          `A = π · ${r * r}`,
          `A ≈ ${roundDisplay(area)} cm²`
        ],
        difficulty: 'mittel',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'cm²'
      };
    },
    () => {
      // Kreis – Umfang
      const r = randInt(2, 12);
      const circumference = 2 * Math.PI * r;
      return {
        question: `Berechne den Umfang eines Kreises mit dem Radius r = ${r} cm.`,
        questionHTML: `Berechne den <strong>Umfang</strong> eines Kreises mit dem Radius <em>r</em> = ${r} cm.`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, circumference, 0.1); },
        getCorrectAnswer() { return `${roundDisplay(circumference)} cm`; },
        hint: 'Der Umfang eines Kreises berechnet sich mit U = 2 · π · r.',
        solutionSteps: [
          'Formel: U = 2 · π · r',
          `U = 2 · π · ${r}`,
          `U ≈ ${roundDisplay(circumference)} cm`
        ],
        difficulty: 'mittel',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'cm'
      };
    },
    () => {
      // Kreis – Fläche aus Durchmesser
      const d = randInt(4, 20);
      const r = d / 2;
      const area = Math.PI * r * r;
      return {
        question: `Berechne die Fläche eines Kreises mit dem Durchmesser d = ${d} cm.`,
        questionHTML: `Berechne die <strong>Fläche</strong> eines Kreises mit dem Durchmesser <em>d</em> = ${d} cm.`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, area, 0.1); },
        getCorrectAnswer() { return `${roundDisplay(area)} cm²`; },
        hint: 'Bestimme zuerst den Radius: r = d ÷ 2. Dann A = π · r².',
        solutionSteps: [
          'Radius bestimmen: r = d ÷ 2',
          `r = ${d} ÷ 2 = ${r} cm`,
          'Formel: A = π · r²',
          `A = π · ${r}²`,
          `A ≈ ${roundDisplay(area)} cm²`
        ],
        difficulty: 'mittel',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'cm²'
      };
    }
  ];

  return tasks[randInt(0, tasks.length - 1)]();
}

function generateSchwer() {
  const tasks = [
    () => {
      // Kreissektor – Fläche
      const r = randInt(4, 15);
      const alpha = randInt(30, 330);
      const area = (alpha / 360) * Math.PI * r * r;
      return {
        question: `Berechne die Fläche eines Kreissektors mit Radius r = ${r} cm und Mittelpunktswinkel α = ${alpha}°.`,
        questionHTML: `Berechne die <strong>Fläche</strong> eines Kreissektors mit Radius <em>r</em> = ${r} cm und Mittelpunktswinkel <em>α</em> = ${alpha}°.`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, area, 0.1); },
        getCorrectAnswer() { return `${roundDisplay(area)} cm²`; },
        hint: 'Die Fläche eines Kreissektors berechnet sich mit A = (α/360) · π · r².',
        solutionSteps: [
          'Formel: A = (α/360) · π · r²',
          `A = (${alpha}/360) · π · ${r}²`,
          `A = ${roundDisplay(alpha / 360)} · π · ${r * r}`,
          `A ≈ ${roundDisplay(area)} cm²`
        ],
        difficulty: 'schwer',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'cm²'
      };
    },
    () => {
      // Kreisbogen – Länge
      const r = randInt(4, 15);
      const alpha = randInt(30, 330);
      const bogen = (alpha / 360) * 2 * Math.PI * r;
      return {
        question: `Berechne die Länge des Kreisbogens mit Radius r = ${r} cm und Mittelpunktswinkel α = ${alpha}°.`,
        questionHTML: `Berechne die <strong>Länge des Kreisbogens</strong> mit Radius <em>r</em> = ${r} cm und Mittelpunktswinkel <em>α</em> = ${alpha}°.`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, bogen, 0.1); },
        getCorrectAnswer() { return `${roundDisplay(bogen)} cm`; },
        hint: 'Die Bogenlänge berechnet sich mit b = (α/360) · 2 · π · r.',
        solutionSteps: [
          'Formel: b = (α/360) · 2 · π · r',
          `b = (${alpha}/360) · 2 · π · ${r}`,
          `b ≈ ${roundDisplay(bogen)} cm`
        ],
        difficulty: 'schwer',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'cm'
      };
    },
    () => {
      // Zusammengesetzte Fläche: Rechteck mit Halbkreis
      const a = randInt(6, 14);
      const b = randInt(4, 10);
      const rectArea = a * b;
      const halfCircleArea = 0.5 * Math.PI * (b / 2) * (b / 2);
      const total = rectArea + halfCircleArea;
      return {
        question: `Ein Rechteck (${a} cm × ${b} cm) hat an einer der kürzeren Seiten einen Halbkreis angesetzt. Berechne die Gesamtfläche.`,
        questionHTML: `Ein Rechteck (${a} cm × ${b} cm) hat an einer der kürzeren Seiten einen <strong>Halbkreis</strong> angesetzt. Berechne die <strong>Gesamtfläche</strong>.`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, total, 0.1); },
        getCorrectAnswer() { return `${roundDisplay(total)} cm²`; },
        hint: 'Berechne zuerst die Fläche des Rechtecks, dann die Fläche des Halbkreises (A = ½ · π · r²) und addiere beides.',
        solutionSteps: [
          `Rechteckfläche: A₁ = ${a} · ${b} = ${rectArea} cm²`,
          `Halbkreis-Radius: r = ${b} ÷ 2 = ${b / 2} cm`,
          `Halbkreisfläche: A₂ = ½ · π · ${b / 2}² = ½ · π · ${(b / 2) * (b / 2)}`,
          `A₂ ≈ ${roundDisplay(halfCircleArea)} cm²`,
          `Gesamtfläche: A = A₁ + A₂ = ${rectArea} + ${roundDisplay(halfCircleArea)}`,
          `A ≈ ${roundDisplay(total)} cm²`
        ],
        difficulty: 'schwer',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'cm²'
      };
    },
    () => {
      // Textaufgabe: Rasen mähen
      const length = randInt(10, 25);
      const width = randInt(8, 18);
      const r = randInt(2, 4);
      const gardenArea = length * width;
      const poolArea = Math.PI * r * r;
      const rasen = gardenArea - poolArea;
      return {
        question: `Ein rechteckiger Garten ist ${length} m lang und ${width} m breit. In der Mitte befindet sich ein kreisrundes Schwimmbecken mit einem Radius von ${r} m. Wie viel Quadratmeter Rasenfläche müssen gemäht werden?`,
        questionHTML: `Ein rechteckiger Garten ist <strong>${length} m</strong> lang und <strong>${width} m</strong> breit. In der Mitte befindet sich ein kreisrundes Schwimmbecken mit einem Radius von <strong>${r} m</strong>. Wie viel Quadratmeter Rasenfläche müssen gemäht werden?`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, rasen, 0.1); },
        getCorrectAnswer() { return `${roundDisplay(rasen)} m²`; },
        hint: 'Berechne die Fläche des Gartens (Rechteck), ziehe die Fläche des Schwimmbeckens (Kreis) ab.',
        solutionSteps: [
          `Gartenfläche: A_Garten = ${length} · ${width} = ${gardenArea} m²`,
          `Beckenfläche: A_Becken = π · ${r}² = π · ${r * r} ≈ ${roundDisplay(poolArea)} m²`,
          `Rasenfläche: A_Rasen = ${gardenArea} − ${roundDisplay(poolArea)}`,
          `A_Rasen ≈ ${roundDisplay(rasen)} m²`
        ],
        difficulty: 'schwer',
        isTextProblem: true,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'm²'
      };
    },
    () => {
      // Textaufgabe: Anstreichen einer Wand
      const wandBreite = randInt(4, 8);
      const wandHoehe = randInt(2, 4);
      const fensterBreite = randInt(1, 2);
      const fensterHoehe = randInt(1, 2);
      const anzahlFenster = randInt(1, 3);
      const wandFlaeche = wandBreite * wandHoehe;
      const fensterFlaeche = anzahlFenster * fensterBreite * fensterHoehe;
      const streichFlaeche = wandFlaeche - fensterFlaeche;
      const fensterText = anzahlFenster === 1 ? 'ein Fenster' : `${anzahlFenster} Fenster`;
      return {
        question: `Eine Wand ist ${wandBreite} m breit und ${wandHoehe} m hoch. Sie hat ${fensterText} mit je ${fensterBreite} m Breite und ${fensterHoehe} m Höhe. Wie viel Quadratmeter müssen gestrichen werden?`,
        questionHTML: `Eine Wand ist <strong>${wandBreite} m</strong> breit und <strong>${wandHoehe} m</strong> hoch. Sie hat <strong>${fensterText}</strong> mit je <strong>${fensterBreite} m</strong> Breite und <strong>${fensterHoehe} m</strong> Höhe. Wie viel m² müssen gestrichen werden?`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, streichFlaeche, 0.1); },
        getCorrectAnswer() { return `${roundDisplay(streichFlaeche)} m²`; },
        hint: 'Berechne die Wandfläche, ziehe die Fensterfläche(n) ab.',
        solutionSteps: [
          `Wandfläche: ${wandBreite} · ${wandHoehe} = ${wandFlaeche} m²`,
          `Fensterfläche: ${anzahlFenster} · ${fensterBreite} · ${fensterHoehe} = ${fensterFlaeche} m²`,
          `Streichfläche: ${wandFlaeche} − ${fensterFlaeche} = ${streichFlaeche} m²`
        ],
        difficulty: 'schwer',
        isTextProblem: true,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'm²'
      };
    }
  ];

  return tasks[randInt(0, tasks.length - 1)]();
}

export default {
  id: 'geometrie-flaechen',
  name: 'Geometrie: Flächen',
  icon: '📏',
  category: 'Geometrie',
  description: 'Flächenberechnung und Umfang von ebenen Figuren: Rechteck, Quadrat, Dreieck, Parallelogramm, Trapez, Kreis, Kreissektor und zusammengesetzte Flächen.',
  generateTask(difficulty) {
    switch (difficulty) {
      case 'leicht': return generateLeicht();
      case 'mittel': return generateMittel();
      case 'schwer': return generateSchwer();
      default: return generateLeicht();
    }
  }
};
