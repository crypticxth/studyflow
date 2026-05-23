/**
 * Biology Ecology (Ökologie) Task Generator (v4.1)
 * Covers: Beziehungen (Symbiose/Parasitismus), Nahrungsketten, Ökologische Regeln (Bergmann/Allen), Biotop/Biozönose, Lotka-Volterra.
 */

const LEICHT_TEMPLATES = [
  {
    q: "Wie bezeichnet man das Zusammenleben zweier verschiedener Organismen, von dem BEIDE Partner profitieren?",
    ans: "Symbiose",
    opt: ["Parasitismus", "Symbiose", "Räuber-Beute-Beziehung", "Konkurrenz"],
    explanation: "Eine Symbiose ist das Zusammenleben zum gegenseitigen Nutzen (z.B. Biene und Blume). Beim Parasitismus profitiert nur ein Partner auf Kosten des anderen."
  },
  {
    q: "Welche Beziehung liegt vor, wenn ein Hund von Flöhen befallen ist, die sich von seinem Blut ernähren?",
    ans: "Parasitismus",
    opt: ["Symbiose", "Parasitismus", "Kommensalismus", "Kooperation"],
    explanation: "Der Floh schädigt den Hund (Wirt), um sich selbst zu ernähren. Das ist eine typische parasitische Beziehung (Schmarotzertum)."
  },
  {
    q: "Wie nennt man Pflanzen in einem Ökosystem, die mithilfe von Sonnenlicht organische Stoffe (Zucker) selbst herstellen?",
    ans: "Produzenten",
    opt: ["Konsumenten", "Destruenten", "Produzenten", "Parasiten"],
    explanation: "Pflanzen sind Produzenten (Erzeuger). Sie wandeln anorganische Stoffe durch Photosynthese in energiereiche organische Stoffe um."
  },
  {
    q: "Wie bezeichnet man den Lebensraum einer Lebensgemeinschaft in der Ökologie?",
    ans: "Biotop",
    opt: ["Biotop", "Biozönose", "Ökosphäre", "Nische"],
    explanation: "Das Biotop ist der unbelebte Lebensraum (z.B. ein See, eine Wiese). Die darin lebende Gemeinschaft der Organismen heißt Biozönose."
  },
  {
    q: "Wie nennt man die Gemeinschaft aller lebenden Organismen in einem bestimmten Lebensraum?",
    ans: "Biozönose",
    opt: ["Biotop", "Biozönose", "Ökologische Nische", "Population"],
    explanation: "Die Biozönose ist die Lebensgemeinschaft aller Tiere, Pflanzen und Mikroorganismen in einem Biotop."
  },
  {
    q: "Welcher Umweltfaktor ist ein typischer 'abiotischer' (unbelebter) Faktor?",
    ans: "Temperatur",
    opt: ["Beutetiere", "Konkurrenz", "Krankheitserreger", "Temperatur"],
    explanation: "Abiotische Faktoren sind physikalische und chemische Einflüsse der unbelebten Umwelt, wie Licht, Temperatur, Wasser und Bodenbeschaffenheit."
  }
];

const MITTEL_TEMPLATES = [
  {
    q: "Welche Funktion haben 'Destruenten' (Zersetzer) wie Pilze oder Regenwürmer im Ökosystem?",
    ans: "Abbau von totem organischen Material",
    opt: [
      "Herstellung von Sauerstoff",
      "Abbau von totem organischen Material",
      "Jagd auf lebende Beutetiere",
      "Direkte Nahrungsaufnahme von Pflanzen"
    ],
    explanation: "Destruenten zersetzen totes organisches Material (Laub, Kot, Tierleichen) und wandeln es wieder in einfache anorganische Mineralstoffe für die Pflanzen um."
  },
  {
    q: "Ein Kaninchen frisst Gras. Welcher Trophiestufe (Ernährungsstufe) gehört das Kaninchen an?",
    ans: "Primärkonsument (Erstverbraucher)",
    opt: ["Produzent", "Primärkonsument (Erstverbraucher)", "Sekundärkonsument", "Destruent"],
    explanation: "Pflanzenfresser (Herbivoren), die sich direkt von den Produzenten ernähren, bilden die Stufe der Primärkonsumenten."
  },
  {
    q: "Was passiert mit der nutzbaren Energie entlang einer Nahrungskette von einer Stufe zur nächsten?",
    ans: "Sie nimmt um ca. 90% ab",
    opt: [
      "Sie bleibt vollkommen konstant",
      "Sie nimmt um ca. 90% ab",
      "Sie verdoppelt sich auf jeder Stufe",
      "Sie wird in reine Materie umgewandelt"
    ],
    explanation: "Auf jeder Stufe einer Nahrungskette geht etwa 90% der Energie durch Atmung, Wärmeabgabe und unvollständige Verdauung verloren. Nur ca. 10% werden an die nächste Stufe weitergegeben."
  },
  {
    q: "Welcher Umweltfaktor ist ein typischer 'biotischer' (belebter) Faktor?",
    ans: "Feinde (Räuber)",
    opt: ["Lichtstärke", "Feinde (Räuber)", "Boden-pH-Wert", "Luftfeuchtigkeit"],
    explanation: "Biotische Faktoren gehen von anderen Lebewesen aus, wie Räuber-Beute-Beziehungen, Nahrungskonkurrenz oder Krankheitserreger."
  },
  {
    q: "Wie verändern sich die Populationen von Räuber und Beute im zeitlichen Verlauf laut den Lotka-Volterra-Regeln?",
    ans: "Sie schwanken periodisch, wobei die Räuberwerte den Beutewerten hinterherhinken",
    opt: [
      "Sie bleiben völlig konstant",
      "Sie schwanken periodisch, wobei die Räuberwerte den Beutewerten hinterherhinken",
      "Die Beutepopulation stirbt nach kurzer Zeit aus",
      "Die Räuberpopulation wächst unendlich"
    ],
    explanation: "Lotka-Volterra-Regel 1: Die Populationsdichten schwanken periodisch. Dabei folgen die Maxima der Räuber zeitlich verzögert denen der Beute."
  },
  {
    q: "Was beschreibt die 'biologische Schädlingsbekämpfung'?",
    ans: "Der gezielte Einsatz von natürlichen Feinden eines Schädlings",
    opt: [
      "Der Einsatz von chemischen Spritzmitteln",
      "Das Entfernen von befallenen Pflanzen per Hand",
      "Der gezielte Einsatz von natürlichen Feinden eines Schädlings",
      "Die Züchtung resistenter Pflanzenarten"
    ],
    explanation: "Bei der biologischen Schädlingsbekämpfung werden gezielt natürliche Feinde eingesetzt, z.B. Schlupfwespen gegen Motten oder Marienkäfer gegen Blattläuse."
  }
];

const SCHWER_TEMPLATES = [
  {
    q: "Welche Aussage beschreibt die 'Bergmannsche Regel' (Klimaregel für gleichwarme Tiere) korrekt?",
    ans: "Tiere in kalten Regionen sind meist größer als nahe Verwandte in warmen Regionen",
    opt: [
      "Tiere in kalten Regionen haben kleinere Körperanhänge wie Ohren",
      "Tiere in kalten Regionen sind meist größer als nahe Verwandte in warmen Regionen",
      "Kaltblütige Tiere wachsen in warmen Gewässern schneller",
      "Raubtiere sind in eisigen Klimazonen immer weiß gefärbt"
    ],
    explanation: "Bergmannsche Regel: Große Körper haben im Verhältnis zu ihrem Volumen eine kleinere Oberfläche. Dadurch verlieren sie in kalten Klimazonen weniger Wärme (z.B. Pinguine in der Antarktis sind größer als Pinguine am Äquator)."
  },
  {
    q: "Welche biologische Regel erklärt, warum der Wüstenfuchs (Fennek) riesige Ohren hat und der Polarfuchs extrem kleine Ohren besitzt?",
    ans: "Allensche Regel",
    opt: ["Bergmannsche Regel", "Allensche Regel", "Mendelsche Regel", "Konkurrenzausschlussprinzip"],
    explanation: "Allensche Regel: Gleichwarme Tiere in kalten Klimazonen haben kleinere Körperanhänge (Ohren, Schwänze, Gliedmaßen) als nahe Verwandte in warmen Gebieten. Große Ohren dienen in der Wüste zur Wärmeabgabe (Kühlung)."
  },
  {
    q: "Was versteht man unter dem Begriff 'Ökologische Nische'?",
    ans: "Die Gesamtheit aller Ansprüche einer Art an ihre Umwelt",
    opt: [
      "Der geschützte Nistplatz eines Vogels",
      "Ein abgegrenzter Lebensraum im Wald",
      "Die Gesamtheit aller Ansprüche einer Art an ihre Umwelt",
      "Die Anzahl aller Raubtiere in einem See"
    ],
    explanation: "Die ökologische Nische ist kein physikalischer Ort, sondern das komplexe System aller biotischen und abiotischen Umweltfaktoren und Ansprüche, die eine bestimmte Art zum Überleben benötigt (ihr 'Beruf' im Ökosystem)."
  },
  {
    q: "Was besagt das 'Konkurrenzausschlussprinzip' in der Ökologie?",
    ans: "Zwei Arten mit identischen ökologischen Ansprüchen können nicht dauerhaft koexistieren",
    opt: [
      "Zwei Arten mit identischen ökologischen Ansprüchen können nicht dauerhaft koexistieren",
      "Die größere Tierart vertreibt immer die kleinere Tierart",
      "Pflanzenfresser verdrängen Fleischfresser aus dem Biotop",
      "Symbiosen brechen bei Nahrungsmangel zusammen"
    ],
    explanation: "Konkurrenzausschlussprinzip: Nutzen zwei Arten dieselbe ökologische Nische, steht eine in direkter Konkurrenz zur anderen und wird diese verdrängen oder zum Ausweichen zwingen."
  },
  {
    q: "Wie bezeichnet man den Prozess, bei dem sich Schadstoffe (z.B. Schwermetalle) entlang einer Nahrungskette anreichern?",
    ans: "Bioakkumulation",
    opt: ["Eutrophierung", "Fotosynthese", "Bioakkumulation", "Sukzession"],
    explanation: "Bioakkumulation beschreibt die Anreicherung von schwer abbaubaren Stoffen (wie Quecksilber oder DDT) im Gewebe von Lebewesen, da sie mit jeder Stufe der Nahrungskette konzentrierter aufgenommen werden."
  },
  {
    q: "Was versteht man unter 'Sukzession' in einem Ökosystem?",
    ans: "Die zeitliche Abfolge von Lebensgemeinschaften nach einer Störung",
    opt: [
      "Die zeitliche Abfolge von Lebensgemeinschaften nach einer Störung",
      "Die Zersetzung von totem Holz durch Pilze",
      "Das Einwandern einer fremden Tierart (Neozoen)",
      "Die Zunahme des Salzgehalts im Meerwasser"
    ],
    explanation: "Sukzession ist die natürliche Rückkehr und Abfolge von Pflanzen- und Tiergesellschaften in einem Lebensraum nach einer Störung (z.B. Waldbrand oder Kahlschlag) bis hin zum stabilen Klimaxstadium (z.B. Mischwald)."
  }
];

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default {
  id: "bio-oekologie",
  name: "Ökologie & Umweltschutz",
  icon: "🌿",
  category: "Ökologie & Umweltschutz",
  description: "Symbiose, Parasitismus, Nahrungsketten, biologische Regeln und ökologische Nischen.",
  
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
      hint: difficulty === "leicht" ? "Lies dir die Optionen durch. Wenn beide profitieren, ist es eine positive Lebensgemeinschaft." :
            difficulty === "mittel" ? "Denke an den Kreislauf der Natur: Wer baut Blätter ab, wer frisst wen?" :
            "Denke an Anpassungen an das Klima (Wärmeverlust über Körperanhänge oder Volumen) oder die 'Rolle' einer Art.",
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
