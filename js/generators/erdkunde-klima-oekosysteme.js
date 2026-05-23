/**
 * Geography Klima & Ökosysteme Task Generator
 * Covers: Schichten der Atmosphäre, Stockwerkbau des Regenwalds, Treibhauseffekt, Passatkreislauf.
 */

const LEICHT_TEMPLATES = [
  {
    q: "In welcher Schicht der Atmosphäre spielt sich das gesamte Wettergeschehen (Wolken, Regen, Wind) ab?",
    ans: "Troposphäre",
    opt: ["Troposphäre", "Stratosphäre", "Mesosphäre", "Thermosphäre"],
    explanation: "Die Troposphäre ist die unterste Schicht der Atmosphäre (bis ca. 8-18 km Höhe). Hier befinden sich etwa 80% der gesamten Luftmasse und fast das gesamte Wasserdampfvorkommen."
  },
  {
    q: "In welcher Schicht der Atmosphäre befindet sich die lebenswichtige Ozonschicht, die uns vor UV-Strahlung schützt?",
    ans: "Stratosphäre",
    opt: ["Troposphäre", "Stratosphäre", "Mesosphäre", "Exosphäre"],
    explanation: "Die Ozonschicht liegt in der Stratosphäre (in ca. 15-35 km Höhe) und filtert die schädliche ultraviolette Strahlung (UV-B) der Sonne heraus."
  },
  {
    q: "Welches Gas macht mit etwa 78% den größten Teil unserer Atemluft aus?",
    ans: "Stickstoff",
    opt: ["Sauerstoff", "Stickstoff", "Kohlenstoffdioxid", "Argon"],
    explanation: "Unsere Luft besteht zu ca. 78% aus Stickstoff (N₂), zu ca. 21% aus Sauerstoff (O₂) und zu ca. 1% aus Edelgasen sowie Spurengasen wie CO₂."
  }
];

const MITTEL_TEMPLATES = [
  {
    q: "Wie nennt man die Vegetationsschichten im tropischen Regenwald, die einem Hochhaus ähneln?",
    ans: "Stockwerkbau",
    opt: ["Stockwerkbau", "Etagenwuchs", "Dschungelschichten", "Bodenvegetation"],
    explanation: "Der tropische Regenwald ist durch den Stockwerkbau gekennzeichnet: Strauchschicht, Unterholz, Kronendach und die herausragenden Baumriesen ('Urwaldriesen')."
  },
  {
    q: "Welches der folgenden Gase ist der Hauptverursacher des anthropogenen (vom Menschen gemachten) Treibhauseffekts?",
    ans: "Kohlenstoffdioxid (CO₂)",
    opt: ["Kohlenstoffdioxid (CO₂)", "Stickstoff (N₂)", "Sauerstoff (O₂)", "Helium (He)"],
    explanation: "Durch die Verbrennung fossiler Energieträger (Kohle, Öl, Gas) und Brandrodung steigt der CO₂-Gehalt in der Atmosphäre an, was die globale Erwärmung antreibt."
  },
  {
    q: "Wie würde sich die globale Durchschnittstemperatur der Erde ohne den NATÜRLICHEN Treibhauseffekt verändern?",
    ans: "Sie würde von ca. +15 °C auf -18 °C sinken",
    opt: [
      "Sie würde sich überhaupt nicht verändern",
      "Sie würde von ca. +15 °C auf -18 °C sinken",
      "Sie würde auf über +100 °C ansteigen",
      "Die Erde würde vollständig schmelzen"
    ],
    explanation: "Der natürliche Treibhauseffekt (hauptsächlich durch Wasserdampf und natürliches CO₂) hält einen Teil der Wärmestrahlung zurück. Ohne ihn läge die globale Durchschnittstemperatur bei eisigen -18 °C statt bei lebensfreundlichen +15 °C."
  }
];

const SCHWER_TEMPLATES = [
  {
    q: "Wie heißen die stetigen Winde, die im Passatkreislauf ganzjährig aus den subtropischen Hochdruckgürteln zur äquatorialen Tiefdruckrinne (ITC) wehen?",
    ans: "Passatwinde",
    opt: ["Westwinde", "Polarwinde", "Passatwinde", "Monsunwinde"],
    explanation: "Passatwinde wehen aufgrund der Corioliskraft als Nordost-Passat (Nordhalbkugel) bzw. Südost-Passat (Südhalbkugel) in Richtung Äquator."
  },
  {
    q: "Was versteht man unter dem Begriff 'Desertifikation'?",
    ans: "Die vom Menschen verursachte Ausbreitung von Wüsten in semiariden Gebieten",
    opt: [
      "Die natürliche Entstehung von Oasen in Wüsten",
      "Die vom Menschen verursachte Ausbreitung von Wüsten in semiariden Gebieten",
      "Der Anbau von Nutzpflanzen in trockenen Steppen",
      "Die Wanderung von Sanddünen durch den Wind"
    ],
    explanation: "Desertifikation (Wüstenbildung) beschreibt die Zerstörung von fruchtbarem Boden in trockenen Regionen durch Überweidung, Übernutzung und Klimawandel, wodurch Wüsten wachsen."
  },
  {
    q: "Welche Meeresströmung wirkt wie eine riesige Warmwasserheizung für West- und Nordeuropa und sorgt dort für ein mildes Klima?",
    ans: "Golfstrom",
    opt: ["Humboldtfstrom", "Golfstrom", "Labradorstrom", "Kalifornienstrom"],
    explanation: "Der Golfstrom transportiert warmes Oberflächenwasser aus dem Golf von Mexiko über den Atlantik nach Europa. Ohne ihn wäre das Klima in England oder Skandinavien deutlich kälter."
  }
];

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default {
  id: "erdkunde-klima-oekosysteme",
  name: "Klima & Ökosysteme",
  icon: "🌍",
  category: "Ökologie & Umweltschutz",
  description: "Schichten der Atmosphäre, Stockwerkbau des Regenwalds, Treibhauseffekt und Windsysteme.",
  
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
      hint: difficulty === "leicht" ? "Es geht um die Wetterküche der Erde, den Filter der UV-Strahlen oder die Zusammensetzung der Luft." :
            difficulty === "mittel" ? "Denke an Hochhäuser im Dschungel, die Treibhausgase durch Verbrennung oder den Unterschied ohne Treibhauseffekt." :
            "Denke an die globalen Windsysteme am Äquator, das Entstehen von Wüstenböden oder die Heizung Europas im Ozean.",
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
};

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
