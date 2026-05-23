/**
 * Geography Plattentektonik & Naturkatastrophen Task Generator
 * Covers: Schalenbau der Erde, Plattengrenzen, Vulkanismus, Erdbeben & Tsunamis.
 */

const LEICHT_TEMPLATES = [
  {
    q: "Wie heißt die äußerste, feste Schale der Erde, auf der wir leben?",
    ans: "Erdkruste",
    opt: ["Erdkruste", "Erdmantel", "Äußerer Erdkern", "Innerer Erdkern"],
    explanation: "Die Erdkruste ist die äußerste, feste Gesteinsschicht der Erde. Sie ist im Vergleich zum Erdradius extrem dünn (kontinental ca. 30-50 km, ozeanisch ca. 5-10 km)."
  },
  {
    q: "In welcher Schicht im Inneren der Erde herrschen die höchsten Temperaturen und Drücke?",
    ans: "Innerer Erdkern",
    opt: ["Erdmantel", "Äußerer Erdkern", "Innerer Erdkern", "Erdkruste"],
    explanation: "Der innere Erdkern bildet das Zentrum der Erde (ab ca. 5100 km Tiefe). Trotz Temperaturen von über 5000 °C ist er aufgrund des extremen Drucks fest."
  },
  {
    q: "Aus welchen zwei Elementen besteht der Erdkern hauptsächlich?",
    ans: "Eisen und Nickel",
    opt: ["Eisen und Nickel", "Sauerstoff und Silicium", "Magnesium und Aluminium", "Kupfer und Zinn"],
    explanation: "Der Erdkern (sowohl der flüssige äußere als auch der feste innere Kern) besteht vorwiegend aus den schweren Metallen Eisen (Fe) und Nickel (Ni)."
  }
];

const MITTEL_TEMPLATES = [
  {
    q: "Wie nennt man die Plattengrenzen, an denen sich zwei tektonische Platten voneinander WEGBEWEGEN (z.B. am Mittelozeanischen Rücken)?",
    ans: "Divergierende Plattengrenzen",
    opt: ["Divergierende Plattengrenzen", "Konvergierende Plattengrenzen", "Konservierende Plattengrenzen (Transformstörungen)", "Subduktionszonen"],
    explanation: "Divergieren bedeutet auseinanderdriften. An diesen Grenzen steigt Magma auf und bildet neue Erdkruste (Spreizung des Ozeanbodens)."
  },
  {
    q: "Was passiert an einer 'Subduktionszone'?",
    ans: "Eine schwerere ozeanische Platte taucht unter eine leichtere kontinentale Platte",
    opt: [
      "Zwei Platten gleiten horizontal aneinander vorbei",
      "Eine schwerere ozeanische Platte taucht unter eine leichtere kontinentale Platte",
      "Zwei Platten driften auseinander und bilden ein neues Meer",
      "Es entsteht ein riesiges Flachland ohne jegliche Gebirge"
    ],
    explanation: "Subduktion bedeutet Abgleiten. Die schwerere ozeanische Platte sinkt in den Erdmantel ab und schmilzt, was häufig zu Vulkanismus und Erdbeben führt."
  },
  {
    q: "Welcher Typ von Vulkan ist flach gewölbt, entsteht durch dünnflüssige, kieselsäurearme Lava und bricht meist ruhig aus (z.B. Hawaii)?",
    ans: "Schildvulkan",
    opt: ["Schichtvulkan (Stratovulkan)", "Schildvulkan", "Schlackenhegel", "Kaldera"],
    explanation: "Da die basische Lava sehr dünnflüssig ist, fließt sie weit ab, bevor sie erstarrt. Dadurch entsteht ein flacher, schildförmiger Vulkan mit ruhigen Eruptionen."
  }
];

const SCHWER_TEMPLATES = [
  {
    q: "Welchen Namen gab Alfred Wegener dem riesigen Urkontinent, der vor ca. 250 Millionen Jahren existierte, bevor er zerbrach?",
    ans: "Pangaea",
    opt: ["Gondwana", "Laurasia", "Pangaea", "Tethys"],
    explanation: "Pangaea war der letzte globale Superkontinent der Erdgeschichte, der alle Landmassen vereinte, bevor die Kontinentalverschiebung einsetzte."
  },
  {
    q: "Wie unterscheidet sich die 'Richterskala' von der 'Mercalliskala' bei der Messung von Erdbeben?",
    ans: "Die Richterskala misst die physikalische Energie (Magnitude), die Mercalliskala misst die sichtbaren Schäden (Intensität)",
    opt: [
      "Die Richterskala misst die sichtbaren Schäden, die Mercalliskala misst die physikalische Energie",
      "Die Richterskala misst die physikalische Energie (Magnitude), die Mercalliskala misst die sichtbaren Schäden (Intensität)",
      "Die Richterskala misst nur Vulkanausbrüche, die Mercalliskala nur Tsunamis",
      "Es gibt keinen Unterschied, beide messen exakt denselben Wert"
    ],
    explanation: "Richterskala = Magnitude (objektive Energie am Erdbebenherd, nach oben offen); Mercalliskala = Intensität (subjektive Zerstörung und Wahrnehmung an einem bestimmten Ort, Skala von I bis XII)."
  },
  {
    q: "Welche geologische Bedingung ist die Hauptursache für die Entstehung eines zerstörerischen Tsunamis im Ozean?",
    ans: "Ein vertikaler Versatz des Meeresbodens durch ein starkes Seebeben",
    opt: [
      "Ein horizontaler Vorbeigleitprozess zweier Platten am Meeresboden",
      "Ein starker Hurrikan, der das Meerwasser aufpeitscht",
      "Ein vertikaler Versatz des Meeresbodens durch ein starkes Seebeben",
      "Der Einfluss der Gezeitenkräfte (Ebbe und Flut) bei Vollmond"
    ],
    explanation: "Ein Tsunami entsteht, wenn durch eine ruckartige vertikale Hebung oder Senkung des Meeresbodens bei einem Erdbeben die gesamte darüberliegende Wassersäule in Schwingung versetzt wird."
  }
];

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default {
  id: "erdkunde-plattentektonik",
  name: "Plattentektonik",
  icon: "🌋",
  category: "Plattentektonik & Naturkatastrophen",
  description: "Der Schalenbau der Erde, Kontinentalverschiebung, Vulkane und Erdbeben.",
  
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
      hint: difficulty === "leicht" ? "Es geht um feste Hüllen, flüssige Schichten oder die Kernbestandteile der Erde." :
            difficulty === "mittel" ? "Achte auf Bewegungsrichtungen (auseinander = divergieren) oder Vulkantypen (flach vs. steil geschichtet)." :
            "Denke an die Kontinentalverschiebung oder den Unterschied von physikalisch gemessener Energie und Zerstörungskraft.",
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
