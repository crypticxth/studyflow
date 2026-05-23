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
  },
  {
    q: "Wie heißen die geschmolzenen Gesteinsmassen im Erdinneren, bevor sie als Lava an die Erdoberfläche austreten?",
    ans: "Magma",
    opt: ["Magma", "Lava", "Basalt", "Granit"],
    explanation: "Als Magma bezeichnet man die Gesteinsschmelze, solange sie sich noch im Erdinneren befindet. Tritt sie an der Oberfläche aus, nennt man sie Lava."
  },
  {
    q: "Wie heißt der riesige, weltumspannende Ozean, der den Urkontinent Pangaea umgab?",
    ans: "Panthalassa",
    opt: ["Tethys", "Pazifik", "Atlantik", "Panthalassa"],
    explanation: "Panthalassa war der globale Urozean, der den Superkontinent Pangaea im Erdmittelalter vollständig umgab."
  },
  {
    q: "Wie nennt man die riesigen, sich bewegenden Abschnitte der Erdkruste und des oberen Erdmantels (Lithosphäre)?",
    ans: "Tektonische Platten (Lithosphärenplatten)",
    opt: ["Kontinentalschollen", "Tektonische Platten (Lithosphärenplatten)", "Mantelkonvektionen", "Erdkrustenstücke"],
    explanation: "Die äußere feste Hülle der Erde, die Lithosphäre, ist in mehrere große und kleinere Platten zerbrochen, die auf der darunterliegenden zähflüssigen Schicht driften."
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
  },
  {
    q: "Wie nennt man den Punkt auf der Erdoberfläche, der senkrecht über dem eigentlichen Erdbebenherd im Inneren der Erde liegt?",
    ans: "Epizentrum",
    opt: ["Hypozentrum", "Epizentrum", "Seismogramm", "Brennpunkt"],
    explanation: "Das Hypozentrum ist the eigentliche Erdbebenherd tief in der Erde. Das Epizentrum liegt direkt darüber auf der Erdoberfläche, wo meist die stärksten Erschütterungen gefühlt werden."
  },
  {
    q: "Welches gewaltige Faltengebirge entstand (und wächst heute noch weiter) durch den Zusammenstoß der Indischen mit der Eurasischen Platte?",
    ans: "Himalaya",
    opt: ["Anden", "Alpen", "Himalaya", "Rocky Mountains"],
    explanation: "Der Himalaya ist ein Kollisionsgebirge. Da beide kontinentalen Platten eine geringe Dichte haben, taucht keine ab, sondern sie falten sich zu extremen Höhen auf."
  },
  {
    q: "Wie nennt man Plattengrenzen, an denen Platten horizontal aneinander vorbeigleiten, ohne dass Kruste neu gebildet oder zerstört wird (z. B. San-Andreas-Graben)?",
    ans: "Transformstörungen (konservierende Grenzen)",
    opt: ["Subduktionszonen", "Divergierende Grenzen", "Konvergierende Grenzen", "Transformstörungen (konservierende Grenzen)"],
    explanation: "An Transformstörungen oder konservierenden Plattengrenzen verhaken sich die Platten oft, was zu enormen Spannungen führt, die sich ruckartig in starken Erdbeben entladen."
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
  },
  {
    q: "Wie heißt der seismisch und vulkanisch hochaktive Gürtel, der den Pazifischen Ozean umgibt und Heimat der meisten aktiven Vulkane ist?",
    ans: "Pazifischer Feuerring (Ring of Fire)",
    opt: ["Mittelozeanischer Rücken", "Pazifischer Feuerring (Ring of Fire)", "San-Andreas-Graben", "Tethys-Gürtel"],
    explanation: "Der Pazifische Feuerring ist eine Kette von Subduktionszonen und Tiefseerinnen. Hier sinken ozeanische Platten ab, was zu etwa 90% aller weltweiten Erdbeben führt."
  },
  {
    q: "Welche Erdbebenwellen breiten sich als Kompressions- bzw. Längswellen am schnellsten im Erdkörper aus und werden zuerst registriert?",
    ans: "Primärwellen (P-Wellen)",
    opt: ["Primärwellen (P-Wellen)", "Sekundärwellen (S-Wellen)", "Love-Wellen", "Rayleigh-Wellen"],
    explanation: "P-Wellen sind Longitudinalwellen (Druckwellen). Sie breiten sich am schnellsten aus (ca. 5-7 km/s in der Kruste) und können sich durch feste und flüssige Medien bewegen."
  },
  {
    q: "Welches physikalische Phänomen führt dazu, dass locker gelagerte, wassergesättigte Böden bei Erdbeben ihre Festigkeit verlieren und sich wie Flüssigkeit verhalten?",
    ans: "Bodenverflüssigung (Liquefaktion)",
    opt: ["Bodenverflüssigung (Liquefaktion)", "Subduktion", "Sedimentation", "Erosion"],
    explanation: "Durch die Erschütterung steigt der Wasserdruck im Porenraum zwischen den Sandkörnern. Die Körner verlieren den Kontakt zueinander, und der Boden verhält sich plötzlich wie Treibsand."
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
