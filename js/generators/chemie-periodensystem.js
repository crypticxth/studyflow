/**
 * Chemistry Periodic Table & Atom Structure (Periodensystem & Atombau) Task Generator
 * Covers: Elementsymbole, Atomaufbau (Protonen, Neutronen, Elektronen), Valenzelektronen.
 */

const ELEMENTS = [
  { symbol: "Na", name: "Natrium", group: "Alkalimetalle" },
  { symbol: "Fe", name: "Eisen", group: "Nebengruppenelemente" },
  { symbol: "O", name: "Sauerstoff", group: "Chalkogene" },
  { symbol: "H", name: "Wasserstoff", group: "Nichtmetalle" },
  { symbol: "He", name: "Helium", group: "Edelgase" },
  { symbol: "C", name: "Kohlenstoff", group: "Kohlenstoffgruppe" },
  { symbol: "N", name: "Stickstoff", group: "Stickstoffgruppe" },
  { symbol: "Cl", name: "Chlor", group: "Halogene" },
  { symbol: "Cu", name: "Kupfer", group: "Nebengruppenelemente" },
  { symbol: "Au", name: "Gold", group: "Nebengruppenelemente" }
];

const VALENCE_ELECTRONS = [
  { group: "1 (Alkalimetalle, z.B. Na)", e: 1 },
  { group: "2 (Erdalkalimetalle, z.B. Mg)", e: 2 },
  { group: "13 (Borgruppe, z.B. Al)", e: 3 },
  { group: "14 (Kohlenstoffgruppe, z.B. C)", e: 4 },
  { group: "15 (Stickstoffgruppe, z.B. N)", e: 5 },
  { group: "16 (Chalkogene, z.B. O)", e: 6 },
  { group: "17 (Halogene, z.B. Cl)", e: 7 },
  { group: "18 (Edelgase, z.B. Ne, außer Helium)", e: 8 }
];

const ATOM_CALCULATIONS = [
  { element: "Kohlenstoff-12 (C)", atomicNum: 6, massNum: 12, ask: "Neutronen", ans: 6, explanation: "Neutronen = Massenzahl (12) - Ordnungszahl (6) = 6." },
  { element: "Helium-4 (He)", atomicNum: 2, massNum: 4, ask: "Protonen", ans: 2, explanation: "Die Anzahl der Protonen entspricht immer exakt der Ordnungszahl (hier 2)." },
  { element: "Natrium-23 (Na)", atomicNum: 11, massNum: 23, ask: "Neutronen", ans: 12, explanation: "Neutronen = Massenzahl (23) - Ordnungszahl (11) = 12." },
  { element: "Sauerstoff-16 (O)", atomicNum: 8, massNum: 16, ask: "Neutronen", ans: 8, explanation: "Neutronen = Massenzahl (16) - Ordnungszahl (8) = 8." },
  { element: "Eisen-56 (Fe)", atomicNum: 26, massNum: 56, ask: "Elektronen (in einem neutralen Atom)", ans: 26, explanation: "In einem neutralen Atom ist die Anzahl der Elektronen gleich der Anzahl der Protonen (Ordnungszahl, hier 26)." },
  { element: "Chlor-35 (Cl)", atomicNum: 17, massNum: 35, ask: "Neutronen", ans: 18, explanation: "Neutronen = Massenzahl (35) - Ordnungszahl (17) = 18." }
];

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default {
  id: "chemie-periodensystem",
  name: "Periodensystem & Atombau",
  icon: "⚛️",
  category: "Periodensystem & Atombau",
  description: "Elementsymbole, Valenzelektronen und Berechnung von Protonen, Neutronen und Elektronen.",
  
  generateTask(difficulty) {
    if (difficulty === "leicht") {
      // Symbol lookup
      const target = ELEMENTS[randInt(0, ELEMENTS.length - 1)];
      const names = ELEMENTS.map(e => e.name);
      const opt = [...new Set([target.name, ...names.sort(() => Math.random() - 0.5)])].slice(0, 4);

      const question = `Für welches chemische Element steht das Symbol "${target.symbol}"?`;
      const questionHTML = `
        <p style="font-size: 1.15rem; margin-bottom: 20px;">Für welches chemische Element steht das Symbol <strong style="font-size: 1.5rem; color: var(--subject-chemistry); font-family: monospace;">"${target.symbol}"</strong>?</p>
      `;

      return {
        question,
        questionHTML,
        checkAnswer(userInput) {
          return userInput.trim().toLowerCase() === target.name.toLowerCase();
        },
        getCorrectAnswer() {
          return target.name;
        },
        hint: "Achte auf die Groß- und Kleinschreibung. Oft leitet sich das Symbol vom lateinischen Namen ab (z.B. Natrium = Natrium, Fe = Ferrum).",
        solutionSteps: [
          `Das Symbol <strong>${target.symbol}</strong> steht für das Element <strong>${target.name}</strong>.`,
          `Es gehört zur Elementgruppe der <em>${target.group}</em>.`
        ],
        difficulty,
        isTextProblem: true,
        inputPlaceholder: "Option wählen",
        unit: null,
        options: opt
      };
    } else if (difficulty === "mittel") {
      // Valence electrons
      const target = VALENCE_ELECTRONS[randInt(0, VALENCE_ELECTRONS.length - 1)];
      const opt = [1, 2, 4, 6, 7, 8].map(n => `${n} Valenzelektron(en)`);
      const ansString = `${target.e} Valenzelektron(en)`;
      
      // Shuffle options and ensure correct answer is included
      const shuffledOpt = [...new Set([ansString, ...opt])].slice(0, 4);

      const question = `Wie viele Valenzelektronen (Außenelektronen) besitzen Elemente der Hauptgruppe ${target.group}?`;
      const questionHTML = `
        <p style="font-size: 1.15rem; margin-bottom: 20px;">Wie viele Valenzelektronen (Außenelektronen) besitzen Elemente der Hauptgruppe <strong>${target.group}</strong>?</p>
      `;

      return {
        question,
        questionHTML,
        checkAnswer(userInput) {
          return userInput.trim() === ansString;
        },
        getCorrectAnswer() {
          return ansString;
        },
        hint: "Die Hauptgruppennummer im Periodensystem (nach der alten Zählweise I-VIII) gibt direkt die Anzahl der Valenzelektronen an.",
        solutionSteps: [
          `Die richtige Antwort lautet: <strong>${ansString}</strong>.`,
          `Die Einerstelle der Hauptgruppennummer (1, 2, 13, 14, 15, 16, 17, 18) entspricht der Anzahl der Außenelektronen (z.B. Gruppe 16 hat 6 Außenelektronen).`
        ],
        difficulty,
        isTextProblem: true,
        inputPlaceholder: "Option wählen",
        unit: null,
        options: shuffledOpt
      };
    } else {
      // Atombau calculations
      const target = ATOM_CALCULATIONS[randInt(0, ATOM_CALCULATIONS.length - 1)];
      const options = [
        `${target.ans} Teilchen`,
        `${target.ans + 6} Teilchen`,
        `${Math.abs(target.ans - 4)} Teilchen`,
        `${target.massNum} Teilchen`
      ];
      const ansString = `${target.ans} Teilchen`;
      const shuffledOpt = [...new Set([ansString, ...options])].slice(0, 4);

      const question = `Ein Atom des Isotops ${target.element} hat die Ordnungszahl ${target.atomicNum} und die Massenzahl ${target.massNum}. Wie viele ${target.ask} hat dieses Atom?`;
      const questionHTML = `
        <p style="font-size: 1.1rem; line-height: 1.5; margin-bottom: 15px;">
          Ein Atom des Isotops <strong>${target.element}</strong> hat die Ordnungszahl <strong>${target.atomicNum}</strong> und die Massenzahl <strong>${target.massNum}</strong>.
        </p>
        <p style="text-align: center; font-size: 1.15rem; margin-bottom: 20px;">
          Wie viele <strong>${target.ask}</strong> besitzt dieses Atom?
        </p>
      `;

      return {
        question,
        questionHTML,
        checkAnswer(userInput) {
          return userInput.trim() === ansString;
        },
        getCorrectAnswer() {
          return ansString;
        },
        hint: "Die Ordnungszahl gibt die Protonen- (und Elektronen-) Anzahl an. Die Massenzahl ist die Summe aus Protonen und Neutronen.",
        solutionSteps: [
          `Die richtige Antwort ist: <strong>${ansString}</strong>.`,
          target.explanation,
          `Zusammenfassung:<br>- Ordnungszahl = Protonenanzahl = Elektronenanzahl (im neutralen Atom)<br>- Massenzahl = Protonen + Neutronen`
        ],
        difficulty,
        isTextProblem: true,
        inputPlaceholder: "Option wählen",
        unit: null,
        options: shuffledOpt
      };
    }
  }
};
