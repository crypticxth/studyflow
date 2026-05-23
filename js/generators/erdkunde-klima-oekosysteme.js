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
  },
  {
    q: "Wie viel Prozent Sauerstoff (O₂) enthält unsere normale, trockene Atemluft ungefähr?",
    ans: "21%",
    opt: ["78%", "21%", "0,04%", "1%"],
    explanation: "Die Erdatmosphäre besteht zu ca. 78% aus Stickstoff und zu ca. 21% aus Sauerstoff. Die verbleibenden 1% sind hauptsächlich Argon und andere Spurengase."
  },
  {
    q: "Auf welchem Kontinent befindet sich das größte zusammenhängende tropische Regenwaldgebiet der Erde?",
    ans: "Südamerika",
    opt: ["Afrika", "Asien", "Südamerika", "Australien"],
    explanation: "Das Amazonasbecken in Südamerika beherbergt den größten tropischen Regenwald der Erde. Er erstreckt sich über mehrere Länder, vor allem Brasilien."
  },
  {
    q: "Wie nennt man den durchschnittlichen Zustand der Atmosphäre an einem Ort über einen sehr langen Zeitraum (meist mindestens 30 Jahre)?",
    ans: "Klima",
    opt: ["Wetter", "Witterung", "Klima", "Meteorologie"],
    explanation: "Im Gegensatz zum Wetter (aktueller Zustand) und der Witterung (einige Tage bis eine Jahreszeit) beschreibt das Klima den langfristigen statistischen Mittelwert über Jahrzehnte."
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
  },
  {
    q: "Wie nennt man den warmen, trockenen Fallwind, der häufig auf der Leeseite der Alpen (z. B. in Bayern oder Österreich) auftritt?",
    ans: "Föhn",
    opt: ["Mistral", "Bora", "Föhn", "Passat"],
    explanation: "Der Föhn entsteht, wenn feuchte Luft an der Luv-Seite des Gebirges aufsteigt und ausregnet. Beim anschließenden Absinken auf der Lee-Seite erwärmt sich die trockene Luft sehr schnell."
  },
  {
    q: "Welches starke Treibhausgas wird in großen Mengen in der Viehhaltung (Rinderzucht), im Reisanbau und beim Schmelzen von Permafrostböden freigesetzt?",
    ans: "Methan (CH₄)",
    opt: ["Lachgas (N₂O)", "Methan (CH₄)", "Stickstoff (N₂)", "Fluorchlorkohlenwasserstoffe (FCKW)"],
    explanation: "Methan (CH₄) is ein sehr wirksames Treibhausgas und trägt maßgeblich zur globalen Erwärmung bei. Seine Treibhauswirkung ist auf 100 Jahre gesehen ca. 28-mal stärker als die von CO₂."
  },
  {
    q: "Wie nennt man die Zone, in der das Kronendach des Regenwalds eine fast geschlossene Schicht bildet und die meiste Biomasse beherbergt?",
    ans: "Hauptkronendach",
    opt: ["Strauchschicht", "Krautschicht", "Hauptkronendach", "Urwaldriesen"],
    explanation: "Das Kronendach liegt in 30 bis 40 Metern Höhe. Es filtert bis zu 90% des Sonnenlichts und bietet Lebensraum für unzählige Tier- und Pflanzenarten."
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
  },
  {
    q: "Wie nennt man die Tiefdruckrinne in der Nähe des Äquators, in der die Passatwinde der Nord- und Südhalbkugel aufeinandertreffen?",
    ans: "Innertropische Konvergenzzone (ITC)",
    opt: ["Subtropischer Hochdruckgürtel", "Innertropische Konvergenzzone (ITC)", "Polare Ostwindzone", "Westwindzone"],
    explanation: "Die ITC (Intertropical Convergence Zone) verschiebt sich im Jahresverlauf mit dem Sonnenhöchststand und sorgt durch starke Konvektion für tropische Starkregen."
  },
  {
    q: "Welcher kalte, böige Fallwind weht regelmäßig aus dem Norden durch das französische Rhonetal und kühlt das Mittelmeerklima ab?",
    ans: "Mistral",
    opt: ["Mistral", "Scirocco", "Föhn", "Taifun"],
    explanation: "Der Mistral ist ein typischer Regionalwind in Frankreich. Er entsteht bei hohem Luftdruck über dem Atlantik/Nordfrankreich und tiefem Druck über dem Mittelmeer."
  },
  {
    q: "Welche Umweltfolge droht ariden und semiariden Agrarflächen, wenn sie falsch (z.B. durch zu viel salzhaltiges Grundwasser bei starker Verdunstung) künstlich bewässert werden?",
    ans: "Bodenversalzung",
    opt: ["Bodenversalzung", "Desertifikation", "Erosion", "Überdüngung"],
    explanation: "Bei starker Verdunstung in trockenen Gebieten steigt das Wasser im Boden kapillar auf und verdunstet an der Oberfläche. Die gelösten Salze bleiben zurück und reichern sich an, was den Boden unfruchtbar macht."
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
