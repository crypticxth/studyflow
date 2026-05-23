/**
 * Biology Cell Biology (Zellbiologie) Task Generator
 * Covers: Organellen, Tier- vs. Pflanzenzelle, Photosynthese & Zellatmung.
 */

const LEICHT_TEMPLATES = [
  {
    q: "Welche der folgenden Strukturen kommt NUR in Pflanzenzellen, aber NICHT in Tierzellen vor?",
    ans: "Zellwand",
    opt: ["Zellwand", "Zellkern", "Mitochondrium", "Zellmembran"],
    explanation: "Pflanzenzellen besitzen eine starre Zellwand aus Cellulose zur Stabilität. Tierzellen haben nur eine flexible Zellmembran."
  },
  {
    q: "In welchem Organell der Pflanzenzelle findet die Photosynthese statt?",
    ans: "Chloroplasten",
    opt: ["Vakuole", "Mitochondrien", "Zellkern", "Chloroplasten"],
    explanation: "Die Photosynthese findet in den Chloroplasten statt. Sie enthalten den grünen Blattfarbstoff Chlorophyll."
  },
  {
    q: "Welche Struktur dient der Pflanzenzelle als großer Speicher für Wasser, Nährstoffe und Abfallstoffe?",
    ans: "Vakuole",
    opt: ["Zellwand", "Zellmembran", "Vakuole", "Ribosom"],
    explanation: "Die Vakuole (Zellsaftraum) speichert Wasser und Nährstoffe und sorgt für den Zellinnendruck (Turgor)."
  }
];

const MITTEL_TEMPLATES = [
  {
    q: "Welche Hauptfunktion haben die Mitochondrien in einer Zelle?",
    ans: "Energieerzeugung (Zellatmung)",
    opt: ["Proteinsynthese", "Energieerzeugung (Zellatmung)", "Steuerung der Zelle", "Verdauung von Abfall"],
    explanation: "Mitochondrien werden als 'Kraftwerke der Zelle' bezeichnet, weil in ihnen die Zellatmung stattfindet, bei der Energie (ATP) erzeugt wird."
  },
  {
    q: "Welche Organellen sind direkt für die Herstellung (Synthese) von Proteinen zuständig?",
    ans: "Ribosomen",
    opt: ["Ribosomen", "Golgi-Apparat", "Vakuolen", "Zellkern"],
    explanation: "An den winzigen Ribosomen (die oft auf dem rauen Endoplasmatischen Retikulum sitzen) werden Aminosäuren zu Proteinen verknüpft."
  },
  {
    q: "Wo befindet sich die Erbinformation (DNA) einer eukaryotischen Zelle hauptsächlich?",
    ans: "Im Zellkern",
    opt: ["Im Zytoplasma", "In den Ribosomen", "Im Zellkern", "Im Golgi-Apparat"],
    explanation: "Der Zellkern (Nucleus) schützt die DNA und steuert alle lebenswichtigen Prozesse in der Zelle."
  }
];

const SCHWER_TEMPLATES = [
  {
    q: "Was sind die Ausgangsstoffe (Edukte) der Photosynthese in einer Pflanzenzelle?",
    ans: "Wasser, Kohlenstoffdioxid und Licht",
    opt: [
      "Wasser, Kohlenstoffdioxid und Licht",
      "Sauerstoff, Glucose und Wasser",
      "Kohlenstoffdioxid, Stickstoff und Licht",
      "Glucose und Sauerstoff"
    ],
    explanation: "Die Photosynthese-Gleichung lautet: 6 CO₂ (Kohlenstoffdioxid) + 6 H₂O (Wasser) + Lichtenergie → C₆H₁₂O₆ (Glucose) + 6 O₂ (Sauerstoff)."
  },
  {
    q: "Welcher Prozess findet in tierischen Zellen statt, um aus Nahrung nutzbare Energie zu gewinnen?",
    ans: "Zellatmung",
    opt: ["Photosynthese", "Zellatmung", "Milchsäuregärung", "Zellteilung"],
    explanation: "Bei der Zellatmung wird Glucose mithilfe von Sauerstoff zu Wasser und Kohlenstoffdioxid abgebaut, um ATP-Energie zu gewinnen."
  },
  {
    q: "Welches Organell sortiert, verpackt und verschickt Proteine, die in der Zelle hergestellt wurden?",
    ans: "Golgi-Apparat (Dictyosomen)",
    opt: ["Endoplasmatisches Retikulum", "Golgi-Apparat (Dictyosomen)", "Mitochondrium", "Zellwand"],
    explanation: "Der Golgi-Apparat (bestehend aus Dictyosomen) empfängt Proteine vom ER, modifiziert sie und verpackt sie in Vesikel zum Weitertransport."
  }
];

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default {
  id: "bio-zellbiologie",
  name: "Zellbiologie",
  icon: "🔬",
  category: "Zellbiologie",
  description: "Zellstrukturen, Organellen, Unterschiede von Pflanzen/Tier-Zellen und Energieprozesse.",
  
  generateTask(difficulty) {
    let template;
    if (difficulty === "leicht") {
      template = LEICHT_TEMPLATES[randInt(0, LEICHT_TEMPLATES.length - 1)];
    } else if (difficulty === "mittel") {
      template = MITTEL_TEMPLATES[randInt(0, MITTEL_TEMPLATES.length - 1)];
    } else {
      template = SCHWER_TEMPLATES[randInt(0, SCHWER_TEMPLATES.length - 1)];
    }

    const question = template.q;
    const questionHTML = `
      <p style="font-size: 1.15rem; margin-bottom: 20px;">${escapeHtml(template.q)}</p>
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
      hint: difficulty === "leicht" ? "Pflanzen können sich nicht bewegen und machen Photosynthese – dafür brauchen sie spezielle Hüllen und Speicher." :
            difficulty === "mittel" ? "Denke an Kraftwerke, Baustellen und das Steuerzentrum der Zelle." :
            "Denke an die chemischen Gleichungen des Lebens: Wie gewinnen Organismen Energie aus Zucker oder Sonnenlicht?",
      solutionSteps: [
        `Die richtige Antwort ist: <strong>${template.ans}</strong>.`,
        template.explanation
      ],
      difficulty,
      isTextProblem: true,
      inputPlaceholder: "Option wählen",
      unit: null,
      options: template.opt
    };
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
