/**
 * Biology Genetics (Genetik) Task Generator
 * Covers: DNA-Basenpaarung, Mitose vs. Meiose, Mendelsche Regeln.
 */

const BASE_PAIRS = {
  Adenin: "Thymin",
  Thymin: "Adenin",
  Cytosin: "Guanin",
  Guanin: "Cytosin"
};

const MITOSIS_MEIOSIS_QUESTIONS = [
  {
    q: "Wie viele Chromosomen hat eine menschliche Körperzelle nach einer normalen Mitose?",
    ans: "46 (diploid)",
    opt: ["23 (haploid)", "46 (diploid)", "92 (tetraploid)", "12 (haploid)"],
    explanation: "Die Mitose dient der Zellvermehrung. Es entstehen zwei genetisch identische Tochterzellen mit einem vollständigen, doppelten (diploiden) Chromosomensatz von 46 Chromosomen."
  },
  {
    q: "Welchem Zweck dient die Meiose im menschlichen Körper?",
    ans: "Bildung von Keimzellen (Spermien/Eizellen)",
    opt: [
      "Wachstum und Gewebereparatur",
      "Bildung von Keimzellen (Spermien/Eizellen)",
      "Vermehrung von Hautzellen",
      "Klonen von Körperzellen"
    ],
    explanation: "Die Meiose (Reifeteilung) halbiert den Chromosomensatz, um haploide Keimzellen (Eizellen und Spermien mit je 23 Chromosomen) für die geschlechtliche Fortpflanzung zu bilden."
  },
  {
    q: "In welcher Phase der Mitose ordnen sich die Chromosomen in der Mitte der Zelle (Äquatorialebene) an?",
    ans: "Metaphase",
    opt: ["Prophase", "Metaphase", "Anaphase", "Telophase"],
    explanation: "Die Mitose-Phasen verlaufen in der Reihenfolge: Prophase, Metaphase (Anordnung in der Mitte), Anaphase (Trennung der Chromatiden), Telophase (Kernteilung)."
  }
];

const MENDEL_QUESTIONS = [
  {
    q: "Ein homozygot rot blühendes Elternteil (RR, dominant) wird mit einem homozygot weiß blühenden Elternteil (rr, rezessiv) gekreuzt. Welches Aussehen (Phänotyp) haben alle Nachkommen der F1-Generation laut der Uniformitätsregel?",
    ans: "Alle sind rot",
    opt: ["Alle sind rot", "Alle sind weiß", "50% rot, 50% weiß", "Alle sind rosa (intermediär)"],
    explanation: "Mendels 1. Regel (Uniformitätsregel): Kreuzt man zwei homozygote Elternteile, die sich in einem Merkmal unterscheiden, sind alle Nachkommen gleich (uniform). Da Rot (R) dominant über Weiß (r) ist, besitzen alle Nachkommen den Genotyp Rr und sehen rot aus."
  },
  {
    q: "Wenn zwei heterozygote rote Blumen (Rr) gekreuzt werden, in welchem zahlenmäßigen Verhältnis spalten sich die Blütenfarben in der F2-Generation auf (Phänotyp-Verhältnis)?",
    ans: "3 rot : 1 weiß",
    opt: ["1 rot : 1 weiß", "3 rot : 1 weiß", "9 rot : 3 weiß : 1 rosa", "Alle sind rot"],
    explanation: "Mendels 2. Regel (Spaltungsregel): Kreuzt man die heterozygote F1-Generation (Rr x Rr) untereinander, spalten sich die Phänotypen im Verhältnis 3:1 auf (75% rot blühend [RR, Rr, rR] und 25% weiß blühend [rr])."
  },
  {
    q: "Was versteht man unter dem Begriff 'Phänotyp' in der Genetik?",
    ans: "Das äußere Erscheinungsbild eines Organismus",
    opt: [
      "Die genetische Ausstattung (Erbbild)",
      "Das äußere Erscheinungsbild eines Organismus",
      "Ein Abschnitt auf der DNA",
      "Die Gesamtheit aller Chromosomen"
    ],
    explanation: "Der Genotyp ist die zugrundeliegende genetische Ausstattung (die Gene). Der Phänotyp ist das tatsächliche, sichtbare Erscheinungsbild eines Organismus (z.B. blaue Augen, rote Blüte)."
  }
];

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default {
  id: "bio-genetik",
  name: "Genetik",
  icon: "🧬",
  category: "Genetik",
  description: "DNA-Basenpaarung, Mitose, Meiose und die Mendelschen Vererbungsregeln.",
  
  generateTask(difficulty) {
    if (difficulty === "leicht") {
      // DNA base pairing
      const bases = Object.keys(BASE_PAIRS);
      const chosenBase = bases[randInt(0, bases.length - 1)];
      const correctPartner = BASE_PAIRS[chosenBase];
      const opt = [...new Set([correctPartner, ...bases])].slice(0, 4);
      
      const question = `Welche komplementäre DNA-Base bindet im Doppelstrang fest an ${chosenBase}?`;
      const questionHTML = `
        <p style="font-size: 1.15rem; margin-bottom: 20px;">Welche komplementäre DNA-Base bindet im Doppelstrang fest an <strong>${chosenBase}</strong>?</p>
      `;

      return {
        question,
        questionHTML,
        checkAnswer(userInput) {
          return userInput.trim() === correctPartner;
        },
        getCorrectAnswer() {
          return correctPartner;
        },
        hint: "Es gibt vier Basen in der DNA. Adenin paart sich immer mit Thymin, Cytosin paart sich immer mit Guanin.",
        solutionSteps: [
          `Die richtige Antwort ist: <strong>${correctPartner}</strong>.`,
          `Die feste Paarungsregel lautet: <br>- A (Adenin) ↔ T (Thymin)<br>- C (Cytosin) ↔ G (Guanin).`
        ],
        difficulty,
        isTextProblem: true,
        inputPlaceholder: "Option wählen",
        unit: null,
        options: opt
      };
    } else if (difficulty === "mittel") {
      // Mitosis & Meiosis
      const template = MITOSIS_MEIOSIS_QUESTIONS[randInt(0, MITOSIS_MEIOSIS_QUESTIONS.length - 1)];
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
        hint: "Mitose erzeugt identische Körperzellen (Zellteilung für Wachstum), Meiose halbiert die Chromosomenanzahl für Fortpflanzungszellen.",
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
    } else {
      // Mendel inheritance rules
      const template = MENDEL_QUESTIONS[randInt(0, MENDEL_QUESTIONS.length - 1)];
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
        hint: "Homozygot bedeutet reinerbig (RR oder rr), heterozygot bedeutet mischerbig (Rr). Dominante Merkmale setzen sich im Phänotyp immer durch.",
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
