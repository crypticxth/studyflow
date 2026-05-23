/**
 * Chemistry Chemical Reactions (Chemische Reaktionen) Task Generator (v4.1)
 * Covers: Exo-/Endotherm, Aktivierungsenergie, Massenerhaltung, Ausgleichen von Reaktionsgleichungen, Redoxreaktionen.
 */

const LEICHT_TEMPLATES = [
  {
    q: "Wie nennt man eine chemische Reaktion, bei der Energie (z.B. in Form von Wärme oder Licht) an die Umgebung FREIGESETZT wird?",
    ans: "Exotherme Reaktion",
    opt: ["Endotherme Reaktion", "Exotherme Reaktion", "Katalytische Reaktion", "Redoxreaktion"],
    explanation: "Eine Reaktion, die Energie freisetzt, heißt exotherm (z.B. Verbrennung von Holz). 'Exo' bedeutet nach außen, 'therm' bezieht sich auf Wärme."
  },
  {
    q: "Wie nennt man eine chemische Reaktion, der man kontinuierlich Energie ZUFÜHREN muss, damit sie überhaupt abläuft?",
    ans: "Endotherme Reaktion",
    opt: ["Endotherme Reaktion", "Exotherme Reaktion", "Spontane Reaktion", "Neutralisation"],
    explanation: "Eine Reaktion, die Energie verbraucht/aufnimmt, heißt endotherm (z.B. Photosynthese oder das Brennen von Kalk). 'Endo' bedeutet nach innen."
  },
  {
    q: "Welche Funktion hat ein 'Katalysator' in einer chemischen Reaktion?",
    ans: "Er erniedrigt die Aktivierungsenergie und beschleunigt die Reaktion",
    opt: [
      "Er wird bei der Reaktion vollständig verbraucht",
      "Er erniedrigt die Aktivierungsenergie und beschleunigt die Reaktion",
      "Er erhöht die Temperatur des Reaktionsgemisches",
      "Er verhindert, dass die Reaktion rückwärts abläuft"
    ],
    explanation: "Ein Katalysator beschleunigt eine Reaktion, indem er die nötige Aktivierungsenergie herabsetzt, ohne sich dabei selbst zu verbrauchen."
  },
  {
    q: "Wie nennt man die minimale Energie, die benötigt wird, um eine chemische Reaktion in Gang zu setzen?",
    ans: "Aktivierungsenergie",
    opt: ["Reaktionsenthalpie", "Aktivierungsenergie", "Katalysator-Energie", "Bindungsenergie"],
    explanation: "Die Aktivierungsenergie ist die Barriere, die überwunden werden muss, damit die Ausgangsstoffe miteinander reagieren können."
  },
  {
    q: "Was versteht man unter dem 'Gesetz der Massenerhaltung' bei chemischen Reaktionen?",
    ans: "Die Gesamtmasse der Produkte ist gleich der Gesamtmasse der Edukte",
    opt: [
      "Die Gesamtmasse nimmt im Laufe der Reaktion ab",
      "Die Gesamtmasse nimmt im Laufe der Reaktion zu",
      "Die Gesamtmasse der Produkte ist gleich der Gesamtmasse der Edukte",
      "Masse kann in reine Aktivierungsenergie umgewandelt werden"
    ],
    explanation: "Gesetz der Massenerhaltung: Bei einer chemischen Reaktion werden keine Atome vernichtet oder neu erschaffen, sondern nur neu geordnet. Die Gesamtmasse bleibt konstant."
  }
];

const EQUATIONS_TEMPLATES = [
  {
    eq: "2 H₂ + O₂ → X H₂O",
    ask: "Welche Zahl muss für 'X' stehen, damit die Gleichung ausgeglichen ist?",
    ans: "2",
    opt: ["1", "2", "3", "4"],
    explanation: "Auf der linken Seite stehen 4 Wasserstoff-Atome (2 * 2) und 2 Sauerstoff-Atome. Um rechts ebenfalls 4 Wasserstoff- und 2 Sauerstoff-Atome zu erhalten, muss die Zahl 2 vor H₂O stehen."
  },
  {
    eq: "X Fe + 3 O₂ → 2 Fe₂O₃",
    ask: "Welche Zahl muss für 'X' stehen, damit die Gleichung ausgeglichen ist?",
    ans: "4",
    opt: ["2", "3", "4", "6"],
    explanation: "Auf der rechten Seite stehen 4 Eisen-Atome (2 * 2) und 6 Sauerstoff-Atome (2 * 3). Auf der linken Seite stehen bereits 6 Sauerstoff-Atome (3 * 2). Um die Eisen-Atome auszugleichen, muss X = 4 sein."
  },
  {
    eq: "CH₄ + X O₂ → CO₂ + 2 H₂O",
    ask: "Welche Zahl muss für 'X' stehen, damit die Gleichung ausgeglichen ist?",
    ans: "2",
    opt: ["1", "2", "3", "4"],
    explanation: "Rechts stehen insgesamt 4 Sauerstoff-Atome (2 im CO₂ + 2 im H₂O). Um den Sauerstoff links auszugleichen, benötigen wir 2 O₂-Moleküle, also X = 2."
  },
  {
    eq: "2 C + O₂ → X CO",
    ask: "Welche Zahl muss für 'X' stehen, damit die Gleichung ausgeglichen ist?",
    ans: "2",
    opt: ["1", "2", "3", "4"],
    explanation: "Auf der linken Seite haben wir 2 Kohlenstoff-Atome und 2 Sauerstoff-Atome. Um rechts ebenfalls 2 Kohlenstoff- und 2 Sauerstoff-Atome zu haben, muss X = 2 sein."
  },
  {
    eq: "2 C₂H₆ + 7 O₂ → 4 CO₂ + X H₂O",
    ask: "Welche Zahl muss für 'X' stehen, damit die Gleichung ausgeglichen ist?",
    ans: "6",
    opt: ["3", "4", "6", "8"],
    explanation: "Links haben wir 12 H-Atome (2 * 6) in C₂H₆. Um rechts ebenfalls 12 H-Atome zu bekommen, benötigen wir 6 H₂O, also X = 6."
  },
  {
    eq: "N₂ + 3 H₂ → X NH₃",
    ask: "Welche Zahl muss für 'X' stehen, damit die Gleichung ausgeglichen ist?",
    ans: "2",
    opt: ["1", "2", "3", "4"],
    explanation: "Aus einem Stickstoffmolekül (N₂) und drei Wasserstoffmolekülen (H₂) entstehen zwei Ammoniakmoleküle (NH₃). Also X = 2."
  },
  {
    eq: "2 Al + 3 Cl₂ → X AlCl₃",
    ask: "Welche Zahl muss für 'X' stehen, damit die Gleichung ausgeglichen ist?",
    ans: "2",
    opt: ["1", "2", "3", "4"],
    explanation: "Links sind 2 Aluminium-Atome und 6 Chlor-Atome (3 * 2). Rechts benötigen wir ebenfalls 2 Al-Atome und 6 Cl-Atome, was durch 2 AlCl₃ erreicht wird (X = 2)."
  }
];

const REDOX_TEMPLATES = [
  {
    q: "Was versteht man in der modernen Chemie unter einer 'Oxidation'?",
    ans: "Die Abgabe von Elektronen",
    opt: ["Die Aufnahme von Sauerstoff", "Die Abgabe von Elektronen", "Die Aufnahme von Elektronen", "Die Abgabe von Sauerstoff"],
    explanation: "Oxidation = Elektronenabgabe (Eselsbrücke: O-A = Oxidation ist Abgabe). Die Reduktion ist die Elektronenaufnahme."
  },
  {
    q: "Was versteht man unter einer 'Reduktion'?",
    ans: "Die Aufnahme von Elektronen",
    opt: ["Die Abgabe von Elektronen", "Die Aufnahme von Elektronen", "Die Verbindung mit Wasserstoff", "Die Zersetzung eines Stoffes"],
    explanation: "Reduktion = Elektronenaufnahme (Eselsbrücke: R-U = Reduktion ist Aufnahme)."
  },
  {
    q: "Bei der Reaktion von Kupferoxid mit Eisen entsteht Eisenoxid und Kupfer. Welche Rolle spielt das Eisen in dieser Reaktion?",
    ans: "Es dient als Reduktionsmittel (wird selbst oxidiert)",
    opt: [
      "Es dient als Oxidationsmittel (wird selbst reduziert)",
      "Es dient als Reduktionsmittel (wird selbst oxidiert)",
      "Es dient als Katalysator",
      "Es nimmt keine aktive Rolle ein"
    ],
    explanation: "Das Eisen entzieht dem Kupferoxid den Sauerstoff (es reduziert das Kupfer) und wird dabei selbst oxidiert. Ein Stoff, der andere reduziert und selbst oxidiert wird, heißt Reduktionsmittel."
  },
  {
    q: "Wie nennt man die gleichzeitig ablaufende Kombination aus Oxidation und Reduktion?",
    ans: "Redoxreaktion",
    opt: ["Säure-Base-Reaktion", "Redoxreaktion", "Neutralisation", "Fällungsreaktion"],
    explanation: "Da freie Elektronen nicht stabil existieren können, findet jede Elektronenabgabe (Oxidation) immer gekoppelt mit einer Elektronenaufnahme (Reduktion) statt. Dies nennt man Redoxreaktion."
  },
  {
    q: "Welcher Stoff dient als 'Oxidationsmittel'?",
    ans: "Der Stoff, der andere oxidiert und selbst reduziert wird (nimmt Elektronen auf)",
    opt: [
      "Der Stoff, der andere oxidiert und selbst reduziert wird (nimmt Elektronen auf)",
      "Der Stoff, der andere reduziert und selbst oxidiert wird (gibt Elektronen ab)",
      "Ein Stoff, der den pH-Wert erhöht",
      "Ein Stoff, der gasförmig entweicht"
    ],
    explanation: "Ein Oxidationsmittel oxidiert seinen Reaktionspartner (indem es ihm Elektronen entzieht). Da es selbst Elektronen aufnimmt, wird das Oxidationsmittel dabei reduziert."
  },
  {
    q: "Bei der Reaktion von Natrium mit Chlor zu Kochsalz (NaCl) gibt Natrium ein Elektron ab. Welcher Teilprozess findet bei Natrium statt?",
    ans: "Oxidation",
    opt: ["Oxidation", "Reduktion", "Neutralisation", "Fällung"],
    explanation: "Da Natrium ein Elektron abgibt (Na → Na+ + e-), wird es oxidiert (Oxidation = Elektronenabgabe)."
  }
];

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default {
  id: "chemie-reaktionen",
  name: "Chemische Reaktionen",
  icon: "💥",
  category: "Chemische Reaktionen",
  description: "Exotherme/endotherme Reaktionen, Ausgleichen von Reaktionsgleichungen und Redoxreaktionen.",
  
  generateTask(difficulty) {
    if (difficulty === "leicht") {
      const template = LEICHT_TEMPLATES[randInt(0, LEICHT_TEMPLATES.length - 1)];
      const question = template.q;
      const questionHTML = `<p style="font-size: 1.15rem; margin-bottom: 20px;">${escapeHtml(template.q)}</p>`;

      return {
        question,
        questionHTML,
        checkAnswer(userInput) {
          return userInput.trim() === template.ans;
        },
        getCorrectAnswer() {
          return template.ans;
        },
        hint: "Überlege, ob Wärme freigesetzt wird (exo) oder zugeführt werden muss (endo). Ein Reizstarter ist die Aktivierungsenergie.",
        solutionSteps: [
          `Die richtige Antwort lautet: <strong>${template.ans}</strong>.`,
          template.explanation
        ],
        difficulty,
        isTextProblem: true,
        inputPlaceholder: "Option wählen",
        unit: null,
        options: template.opt
      };
    } else if (difficulty === "mittel") {
      const template = EQUATIONS_TEMPLATES[randInt(0, EQUATIONS_TEMPLATES.length - 1)];
      const question = `Gleichung: ${template.eq.replace("X", "?")}\n\n${template.ask}`;
      const questionHTML = `
        <p style="font-size: 1.15rem; margin-bottom: 15px;">Gleiche die Reaktionsgleichung aus:</p>
        <div style="background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); padding: 15px; border-radius: var(--radius-md); font-family: monospace; font-size: 1.3rem; text-align: center; margin-bottom: 20px;">
          ${template.eq.replace("X", "<strong style='color: var(--warning); font-size: 1.5rem;'>X</strong>")}
        </div>
        <p style="text-align: center; font-size: 1.1rem;">${escapeHtml(template.ask)}</p>
      `;

      return {
        question,
        questionHTML,
        checkAnswer(userInput) {
          return userInput.trim() === template.ans;
        },
        getCorrectAnswer() {
          return template.ans;
        },
        hint: "Zähle die Anzahl der Atome jedes Elements auf der linken Seite (Edukte) und vergleiche sie mit der rechten Seite (Produkte). Sie müssen gleich sein!",
        solutionSteps: [
          `Die richtige Zahl für X ist: <strong>${template.ans}</strong>.`,
          `Die ausgeglichene Reaktionsgleichung lautet:<br><em style="color: var(--success); font-family: monospace; font-size: 1.2rem;">${template.eq.replace("X", template.ans)}</em>`,
          template.explanation
        ],
        difficulty,
        isTextProblem: true,
        inputPlaceholder: "Zahl wählen",
        unit: null,
        options: template.opt
      };
    } else {
      const template = REDOX_TEMPLATES[randInt(0, REDOX_TEMPLATES.length - 1)];
      const question = template.q;
      const questionHTML = `<p style="font-size: 1.15rem; margin-bottom: 20px;">${escapeHtml(template.q)}</p>`;

      return {
        question,
        questionHTML,
        checkAnswer(userInput) {
          return userInput.trim() === template.ans;
        },
        getCorrectAnswer() {
          return template.ans;
        },
        hint: "Denke an Elektronenabgabe (Oxidation) und Elektronenaufnahme (Reduktion). Ein Reduktionsmittel reduziert andere, indem es selbst Elektronen abgibt.",
        solutionSteps: [
          `Die richtige Antwort lautet: <strong>${template.ans}</strong>.`,
          template.explanation
        ],
        difficulty,
        isTextProblem: true,
        inputPlaceholder: "Option wählen",
        unit: null,
        options: template.opt
      };
    }
  }
};

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
