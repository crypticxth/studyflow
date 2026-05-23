/**
 * Biology Cell Biology (Zellbiologie) Task Generator (v4.1)
 * Covers: Organellen, Tier- vs. Pflanzenzelle, Photosynthese & Zellatmung, Mitose.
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
  },
  {
    q: "Wie heißt das gallertartige Fluid, das das Innere der Zelle ausfüllt und in dem die Organellen schwimmen?",
    ans: "Zytoplasma (Zellplasma)",
    opt: ["Zellsaft", "Zytoplasma (Zellplasma)", "Zellkern", "Chlorophyll"],
    explanation: "Das Zytoplasma füllt das Innere einer Zelle aus und besteht hauptsächlich aus Wasser, Proteinen und gelösten Nährstoffen."
  },
  {
    q: "Welches Molekül liefert den grünen Farbstoff in Pflanzenblättern und nimmt Sonnenlicht auf?",
    ans: "Chlorophyll",
    opt: ["Mitochondrium", "Glucose", "Chlorophyll", "Zellsaft"],
    explanation: "Chlorophyll (Blattgrün) ist ein Pigment in den Chloroplasten, das rotes und blaues Licht absorbiert, um Photosynthese zu ermöglichen."
  },
  {
    q: "Welche Membran regelt den Stoffaustausch einer tierischen Zelle nach außen?",
    ans: "Zellmembran",
    opt: ["Zellwand", "Kernmembran", "Zellmembran", "Vakuolenwand"],
    explanation: "Die Zellmembran umschließt die Zelle, schützt sie und kontrolliert selektiv, welche Stoffe hinein- und herausgelassen werden."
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
  },
  {
    q: "Welches Transportsystem aus Membrankanälen durchzieht das Zytoplasma und ist am Transport von Proteinen und Fetten beteiligt?",
    ans: "Endoplasmatisches Retikulum (ER)",
    opt: ["Golgi-Apparat", "Endoplasmatisches Retikulum (ER)", "Mitochondrien", "Zellkern"],
    explanation: "Das Endoplasmatische Retikulum ist ein weit verzweigtes Kanalsystem, das Proteine faltet und transportiert. Das raue ER besitzt Ribosomen auf der Oberfläche."
  },
  {
    q: "Welche Organellen verdauen zelleigene Abfälle und eingedrungene Fremdkörper?",
    ans: "Lysosomen",
    opt: ["Ribosomen", "Lysosomen", "Vakuolen", "Plastiden"],
    explanation: "Lysosomen enthalten saure Verdauungsenzyme, die beschädigte Zellteile oder Fremdstoffe zersetzen (Verdauungsorganellen)."
  },
  {
    q: "Was versteht man unter 'Turgor' in der Pflanzenphysiologie?",
    ans: "Zellinnendruck durch die Vakuole",
    opt: ["Zellinnendruck durch die Vakuole", "Energiegewinnung in den Mitochondrien", "Wachstum der Zellwand", "Sauerstoffabgabe"],
    explanation: "Der Turgor ist der Flüssigkeitsdruck der Vakuole gegen die Zellwand, der Pflanzenzellen und krautige Pflanzen aufrecht und stabil hält."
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
  },
  {
    q: "Welche Phasen der Mitose (Zellteilung) ordnet man chronologisch richtig?",
    ans: "Prophase, Metaphase, Anaphase, Telophase",
    opt: [
      "Prophase, Metaphase, Anaphase, Telophase",
      "Metaphase, Prophase, Telophase, Anaphase",
      "Anaphase, Telophase, Prophase, Metaphase",
      "Telophase, Anaphase, Metaphase, Prophase"
    ],
    explanation: "Die Mitose gliedert sich in: Prophase (Kondensation), Metaphase (Anordnung), Anaphase (Trennung der Chromatiden) und Telophase (Kernhüllenbildung)."
  },
  {
    q: "Was passiert während der Anaphase der Mitose?",
    ans: "Die Chromatiden werden zu den entgegengesetzten Polen gezogen",
    opt: [
      "Die Kernhülle löst sich auf",
      "Die Chromosomen ordnen sich in der Äquatorialebene an",
      "Die Chromatiden werden zu den entgegengesetzten Polen gezogen",
      "Zwei neue Zellkerne bilden sich"
    ],
    explanation: "In der Anaphase trennen sich die Schwesterchromatiden am Zentromer und werden durch die Spindelfasern zu den entgegengesetzten Polen der Zelle bewegt."
  },
  {
    q: "Was beschreibt die Endosymbiontentheorie?",
    ans: "Mitochondrien und Chloroplasten stammen von urzeitlichen Prokaryoten ab",
    opt: [
      "Mitochondrien und Chloroplasten stammen von urzeitlichen Prokaryoten ab",
      "Tierzellen haben sich direkt aus Pflanzenzellen entwickelt",
      "Zellkerne sind durch Teilung von Ribosomen entstanden",
      "Vakuolen entstehen durch Verschmelzung von Lysosomen"
    ],
    explanation: "Die Endosymbiontentheorie besagt, dass Mitochondrien und Chloroplasten sich aus frei lebenden Bakterien entwickelten, die von einer Urzelle verschlungen wurden (Endosymbiose)."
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
