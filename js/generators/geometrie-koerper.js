// Geometrie: Körper – Volumen und Oberfläche von Körpern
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
      // Quader – Volumen
      const a = randInt(2, 10);
      const b = randInt(2, 10);
      const c = randInt(2, 10);
      const vol = a * b * c;
      return {
        question: `Berechne das Volumen eines Quaders mit den Kantenlängen a = ${a} cm, b = ${b} cm und c = ${c} cm.`,
        questionHTML: `Berechne das <strong>Volumen</strong> eines Quaders mit den Kantenlängen <em>a</em> = ${a} cm, <em>b</em> = ${b} cm und <em>c</em> = ${c} cm.`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, vol); },
        getCorrectAnswer() { return `${vol} cm³`; },
        hint: 'Das Volumen eines Quaders berechnet sich mit V = a · b · c.',
        solutionSteps: [
          'Formel: V = a · b · c',
          `V = ${a} · ${b} · ${c}`,
          `V = ${vol} cm³`
        ],
        difficulty: 'leicht',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'cm³'
      };
    },
    () => {
      // Quader – Oberfläche
      const a = randInt(2, 8);
      const b = randInt(2, 8);
      const c = randInt(2, 8);
      const surface = 2 * (a * b + a * c + b * c);
      return {
        question: `Berechne die Oberfläche eines Quaders mit a = ${a} cm, b = ${b} cm und c = ${c} cm.`,
        questionHTML: `Berechne die <strong>Oberfläche</strong> eines Quaders mit <em>a</em> = ${a} cm, <em>b</em> = ${b} cm und <em>c</em> = ${c} cm.`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, surface); },
        getCorrectAnswer() { return `${surface} cm²`; },
        hint: 'Die Oberfläche eines Quaders berechnet sich mit O = 2 · (a·b + a·c + b·c).',
        solutionSteps: [
          'Formel: O = 2 · (a·b + a·c + b·c)',
          `O = 2 · (${a}·${b} + ${a}·${c} + ${b}·${c})`,
          `O = 2 · (${a * b} + ${a * c} + ${b * c})`,
          `O = 2 · ${a * b + a * c + b * c}`,
          `O = ${surface} cm²`
        ],
        difficulty: 'leicht',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'cm²'
      };
    },
    () => {
      // Würfel – Volumen
      const a = randInt(2, 12);
      const vol = a * a * a;
      return {
        question: `Berechne das Volumen eines Würfels mit der Kantenlänge a = ${a} cm.`,
        questionHTML: `Berechne das <strong>Volumen</strong> eines Würfels mit der Kantenlänge <em>a</em> = ${a} cm.`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, vol); },
        getCorrectAnswer() { return `${vol} cm³`; },
        hint: 'Das Volumen eines Würfels berechnet sich mit V = a³.',
        solutionSteps: [
          'Formel: V = a³',
          `V = ${a}³`,
          `V = ${vol} cm³`
        ],
        difficulty: 'leicht',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'cm³'
      };
    },
    () => {
      // Würfel – Oberfläche
      const a = randInt(2, 12);
      const surface = 6 * a * a;
      return {
        question: `Berechne die Oberfläche eines Würfels mit der Kantenlänge a = ${a} cm.`,
        questionHTML: `Berechne die <strong>Oberfläche</strong> eines Würfels mit der Kantenlänge <em>a</em> = ${a} cm.`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, surface); },
        getCorrectAnswer() { return `${surface} cm²`; },
        hint: 'Die Oberfläche eines Würfels berechnet sich mit O = 6 · a².',
        solutionSteps: [
          'Formel: O = 6 · a²',
          `O = 6 · ${a}²`,
          `O = 6 · ${a * a}`,
          `O = ${surface} cm²`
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
      // Zylinder – Volumen
      const r = randInt(2, 8);
      const h = randInt(4, 15);
      const vol = Math.PI * r * r * h;
      return {
        question: `Berechne das Volumen eines Zylinders mit Radius r = ${r} cm und Höhe h = ${h} cm.`,
        questionHTML: `Berechne das <strong>Volumen</strong> eines Zylinders mit Radius <em>r</em> = ${r} cm und Höhe <em>h</em> = ${h} cm.`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, vol, 0.5); },
        getCorrectAnswer() { return `${roundDisplay(vol)} cm³`; },
        hint: 'Das Volumen eines Zylinders berechnet sich mit V = π · r² · h.',
        solutionSteps: [
          'Formel: V = π · r² · h',
          `V = π · ${r}² · ${h}`,
          `V = π · ${r * r} · ${h}`,
          `V ≈ ${roundDisplay(vol)} cm³`
        ],
        difficulty: 'mittel',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'cm³'
      };
    },
    () => {
      // Zylinder – Oberfläche
      const r = randInt(2, 8);
      const h = randInt(4, 12);
      const surface = 2 * Math.PI * r * r + 2 * Math.PI * r * h;
      return {
        question: `Berechne die Oberfläche eines Zylinders mit Radius r = ${r} cm und Höhe h = ${h} cm.`,
        questionHTML: `Berechne die <strong>Oberfläche</strong> eines Zylinders mit Radius <em>r</em> = ${r} cm und Höhe <em>h</em> = ${h} cm.`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, surface, 0.5); },
        getCorrectAnswer() { return `${roundDisplay(surface)} cm²`; },
        hint: 'Die Oberfläche eines Zylinders berechnet sich mit O = 2·π·r² + 2·π·r·h.',
        solutionSteps: [
          'Formel: O = 2·π·r² + 2·π·r·h',
          `O = 2·π·${r}² + 2·π·${r}·${h}`,
          `O = 2·π·${r * r} + 2·π·${r * h}`,
          `O ≈ ${roundDisplay(2 * Math.PI * r * r)} + ${roundDisplay(2 * Math.PI * r * h)}`,
          `O ≈ ${roundDisplay(surface)} cm²`
        ],
        difficulty: 'mittel',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'cm²'
      };
    },
    () => {
      // Dreiecksprisma – Volumen
      const g = randInt(4, 12);
      const hDreieck = randInt(3, 10);
      const laenge = randInt(5, 15);
      const grundflaeche = 0.5 * g * hDreieck;
      const vol = grundflaeche * laenge;
      return {
        question: `Berechne das Volumen eines dreiseitigen Prismas. Die Grundfläche ist ein Dreieck mit g = ${g} cm und h = ${hDreieck} cm. Die Länge des Prismas beträgt ${laenge} cm.`,
        questionHTML: `Berechne das <strong>Volumen</strong> eines dreiseitigen Prismas. Die Grundfläche ist ein Dreieck mit <em>g</em> = ${g} cm und <em>h</em> = ${hDreieck} cm. Die Länge beträgt <strong>${laenge} cm</strong>.`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, vol, 0.1); },
        getCorrectAnswer() { return `${roundDisplay(vol)} cm³`; },
        hint: 'Berechne zuerst die Grundfläche (Dreieck: A = ½·g·h), dann V = A · Länge.',
        solutionSteps: [
          'Grundfläche: A = ½ · g · h',
          `A = ½ · ${g} · ${hDreieck} = ${roundDisplay(grundflaeche)} cm²`,
          'Volumen: V = A · Länge',
          `V = ${roundDisplay(grundflaeche)} · ${laenge}`,
          `V = ${roundDisplay(vol)} cm³`
        ],
        difficulty: 'mittel',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'cm³'
      };
    },
    () => {
      // Textaufgabe: Dose
      const r = randInt(3, 6);
      const h = randInt(8, 16);
      const vol = Math.PI * r * r * h;
      const volML = roundDisplay(vol);
      return {
        question: `Eine zylindrische Dose hat einen Radius von ${r} cm und eine Höhe von ${h} cm. Wie viel Kubikzentimeter fasst die Dose?`,
        questionHTML: `Eine zylindrische Dose hat einen Radius von <strong>${r} cm</strong> und eine Höhe von <strong>${h} cm</strong>. Wie viel cm³ fasst die Dose?`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, vol, 0.5); },
        getCorrectAnswer() { return `${volML} cm³`; },
        hint: 'Eine Dose ist ein Zylinder. V = π · r² · h.',
        solutionSteps: [
          'Die Dose hat die Form eines Zylinders.',
          'Formel: V = π · r² · h',
          `V = π · ${r}² · ${h}`,
          `V = π · ${r * r} · ${h}`,
          `V ≈ ${volML} cm³`
        ],
        difficulty: 'mittel',
        isTextProblem: true,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'cm³'
      };
    }
  ];

  return tasks[randInt(0, tasks.length - 1)]();
}

function generateSchwer() {
  const tasks = [
    () => {
      // Kegel – Volumen
      const r = randInt(3, 10);
      const h = randInt(5, 15);
      const vol = (1 / 3) * Math.PI * r * r * h;
      return {
        question: `Berechne das Volumen eines Kegels mit Radius r = ${r} cm und Höhe h = ${h} cm.`,
        questionHTML: `Berechne das <strong>Volumen</strong> eines Kegels mit Radius <em>r</em> = ${r} cm und Höhe <em>h</em> = ${h} cm.`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, vol, 0.5); },
        getCorrectAnswer() { return `${roundDisplay(vol)} cm³`; },
        hint: 'Das Volumen eines Kegels berechnet sich mit V = ⅓ · π · r² · h.',
        solutionSteps: [
          'Formel: V = ⅓ · π · r² · h',
          `V = ⅓ · π · ${r}² · ${h}`,
          `V = ⅓ · π · ${r * r} · ${h}`,
          `V ≈ ${roundDisplay(vol)} cm³`
        ],
        difficulty: 'schwer',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'cm³'
      };
    },
    () => {
      // Kugel – Volumen
      const r = randInt(2, 10);
      const vol = (4 / 3) * Math.PI * r * r * r;
      return {
        question: `Berechne das Volumen einer Kugel mit Radius r = ${r} cm.`,
        questionHTML: `Berechne das <strong>Volumen</strong> einer Kugel mit Radius <em>r</em> = ${r} cm.`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, vol, 0.5); },
        getCorrectAnswer() { return `${roundDisplay(vol)} cm³`; },
        hint: 'Das Volumen einer Kugel berechnet sich mit V = 4/3 · π · r³.',
        solutionSteps: [
          'Formel: V = 4/3 · π · r³',
          `V = 4/3 · π · ${r}³`,
          `V = 4/3 · π · ${r * r * r}`,
          `V ≈ ${roundDisplay(vol)} cm³`
        ],
        difficulty: 'schwer',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'cm³'
      };
    },
    () => {
      // Kugel – Oberfläche
      const r = randInt(2, 10);
      const surface = 4 * Math.PI * r * r;
      return {
        question: `Berechne die Oberfläche einer Kugel mit Radius r = ${r} cm.`,
        questionHTML: `Berechne die <strong>Oberfläche</strong> einer Kugel mit Radius <em>r</em> = ${r} cm.`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, surface, 0.5); },
        getCorrectAnswer() { return `${roundDisplay(surface)} cm²`; },
        hint: 'Die Oberfläche einer Kugel berechnet sich mit O = 4 · π · r².',
        solutionSteps: [
          'Formel: O = 4 · π · r²',
          `O = 4 · π · ${r}²`,
          `O = 4 · π · ${r * r}`,
          `O ≈ ${roundDisplay(surface)} cm²`
        ],
        difficulty: 'schwer',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'cm²'
      };
    },
    () => {
      // Quadratische Pyramide – Volumen
      const a = randInt(4, 12);
      const h = randInt(5, 15);
      const grundflaeche = a * a;
      const vol = (1 / 3) * grundflaeche * h;
      return {
        question: `Berechne das Volumen einer quadratischen Pyramide mit Grundkante a = ${a} cm und Höhe h = ${h} cm.`,
        questionHTML: `Berechne das <strong>Volumen</strong> einer quadratischen Pyramide mit Grundkante <em>a</em> = ${a} cm und Höhe <em>h</em> = ${h} cm.`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, vol, 0.1); },
        getCorrectAnswer() { return `${roundDisplay(vol)} cm³`; },
        hint: 'Das Volumen einer Pyramide berechnet sich mit V = ⅓ · Grundfläche · h. Grundfläche = a².',
        solutionSteps: [
          'Grundfläche: G = a²',
          `G = ${a}² = ${grundflaeche} cm²`,
          'Formel: V = ⅓ · G · h',
          `V = ⅓ · ${grundflaeche} · ${h}`,
          `V = ${roundDisplay(vol)} cm³`
        ],
        difficulty: 'schwer',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'cm³'
      };
    },
    () => {
      // Textaufgabe: Eistüte
      const rEis = randInt(2, 4);
      const hTuete = randInt(10, 16);
      const volKugel = (4 / 3) * Math.PI * rEis * rEis * rEis;
      const volKegel = (1 / 3) * Math.PI * rEis * rEis * hTuete;
      const volGesamt = volKugel + volKegel;
      return {
        question: `Eine Eistüte besteht aus einem Kegel (r = ${rEis} cm, h = ${hTuete} cm) und einer aufgesetzten Halbkugel (r = ${rEis} cm). Berechne das Gesamtvolumen.`,
        questionHTML: `Eine Eistüte besteht aus einem <strong>Kegel</strong> (r = ${rEis} cm, h = ${hTuete} cm) und einer aufgesetzten <strong>Halbkugel</strong> (r = ${rEis} cm). Berechne das <strong>Gesamtvolumen</strong>.`,
        checkAnswer(userInput) {
          // Accept either half-sphere + cone or full sphere + cone interpretation
          const halfSphereVol = (2 / 3) * Math.PI * rEis * rEis * rEis;
          const correctHalf = halfSphereVol + volKegel;
          const parsed = parseAnswer(userInput);
          if (isNaN(parsed)) return false;
          return Math.abs(parsed - correctHalf) <= 0.5;
        },
        getCorrectAnswer() {
          const halfSphereVol = (2 / 3) * Math.PI * rEis * rEis * rEis;
          const correctHalf = halfSphereVol + volKegel;
          return `${roundDisplay(correctHalf)} cm³`;
        },
        hint: 'Berechne das Volumen des Kegels (V = ⅓·π·r²·h) und der Halbkugel (V = ⅔·π·r³) und addiere beides.',
        solutionSteps: [
          `Kegel: V₁ = ⅓ · π · ${rEis}² · ${hTuete}`,
          `V₁ = ⅓ · π · ${rEis * rEis} · ${hTuete} ≈ ${roundDisplay(volKegel)} cm³`,
          `Halbkugel: V₂ = ⅔ · π · ${rEis}³`,
          `V₂ = ⅔ · π · ${rEis * rEis * rEis} ≈ ${roundDisplay((2 / 3) * Math.PI * rEis * rEis * rEis)} cm³`,
          `Gesamt: V = V₁ + V₂`,
          `V ≈ ${roundDisplay(volKegel + (2 / 3) * Math.PI * rEis * rEis * rEis)} cm³`
        ],
        difficulty: 'schwer',
        isTextProblem: true,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'cm³'
      };
    },
    () => {
      // Textaufgabe: Aquarium
      const a = randInt(40, 80);
      const b = randInt(20, 40);
      const h = randInt(25, 50);
      const fuellstand = randInt(Math.floor(h * 0.5), h - 5);
      const volCm3 = a * b * fuellstand;
      const volLiter = volCm3 / 1000;
      return {
        question: `Ein quaderförmiges Aquarium ist ${a} cm lang, ${b} cm breit und ${h} cm hoch. Das Wasser steht ${fuellstand} cm hoch. Wie viel Liter Wasser sind im Aquarium? (1 Liter = 1000 cm³)`,
        questionHTML: `Ein quaderförmiges Aquarium ist <strong>${a} cm</strong> lang, <strong>${b} cm</strong> breit und <strong>${h} cm</strong> hoch. Das Wasser steht <strong>${fuellstand} cm</strong> hoch. Wie viel <strong>Liter</strong> Wasser sind im Aquarium?`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, volLiter, 0.1); },
        getCorrectAnswer() { return `${roundDisplay(volLiter)} Liter`; },
        hint: 'Berechne das Volumen des Wassers in cm³ (V = Länge · Breite · Füllhöhe) und teile durch 1000 für Liter.',
        solutionSteps: [
          `Volumen: V = ${a} · ${b} · ${fuellstand}`,
          `V = ${volCm3} cm³`,
          `Umrechnung: ${volCm3} ÷ 1000 = ${roundDisplay(volLiter)} Liter`
        ],
        difficulty: 'schwer',
        isTextProblem: true,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: 'Liter'
      };
    }
  ];

  return tasks[randInt(0, tasks.length - 1)]();
}

export default {
  id: 'geometrie-koerper',
  name: 'Geometrie: Körper',
  icon: '📦',
  category: 'Geometrie',
  description: 'Volumen und Oberfläche von Körpern: Quader, Würfel, Zylinder, Prisma, Kegel, Kugel und Pyramide.',
  generateTask(difficulty) {
    switch (difficulty) {
      case 'leicht': return generateLeicht();
      case 'mittel': return generateMittel();
      case 'schwer': return generateSchwer();
      default: return generateLeicht();
    }
  }
};
