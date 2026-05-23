/**
 * Biology Genetics (Genetik) Task Generator (v4.1)
 * Covers: DNA-Basenpaarung, RNA-Unterschiede, Mitose vs. Meiose, Mendelsche Regeln, Erbkrankheiten.
 */

const BASE_PAIRS = {
  Adenin: "Thymin",
  Thymin: "Adenin",
  Cytosin: "Guanin",
  Guanin: "Cytosin"
};

const LEICHT_TEMPLATES = [
  {
    q: "Welche komplementäre DNA-Base bindet im Doppelstrang fest an Adenin?",
    ans: "Thymin",
    opt: ["Adenin", "Thymin", "Cytosin", "Guanin"],
    explanation: "Adenin paart sich in der DNA immer über zwei Wasserstoffbrückenbindungen mit Thymin (A-T)."
  },
  {
    q: "Welche komplementäre DNA-Base bindet im Doppelstrang fest an Cytosin?",
    ans: "Guanin",
    opt: ["Adenin", "Thymin", "Cytosin", "Guanin"],
    explanation: "Cytosin paart sich in der DNA immer über drei Wasserstoffbrückenbindungen mit Guanin (C-G)."
  },
  {
    q: "Welche komplementäre DNA-Base bindet im Doppelstrang fest an Thymin?",
    ans: "Adenin",
    opt: ["Adenin", "Thymin", "Cytosin", "Guanin"],
    explanation: "Thymin paart sich in der DNA immer mit Adenin (T-A)."
  },
  {
    q: "Welche komplementäre DNA-Base bindet im Doppelstrang fest an Guanin?",
    ans: "Cytosin",
    opt: ["Adenin", "Thymin", "Cytosin", "Guanin"],
    explanation: "Guanin paart sich in der DNA immer mit Cytosin (G-C)."
  },
  {
    q: "Welche Base kommt in der RNA vor, ersetzt dort aber das Thymin der DNA?",
    ans: "Uracil",
    opt: ["Uracil", "Adenin", "Cytosin", "Guanin"],
    explanation: "In der RNA (Ribonukleinsäure) ist die Base Thymin durch Uracil ersetzt. Uracil paart sich dort mit Adenin."
  },
  {
    q: "Aus welchen drei Bestandteilen setzt sich ein Nukleotid (Baustein der DNA) zusammen?",
    ans: "Phosphatrest, Desoxyribose (Zucker), organische Base",
    opt: [
      "Phosphatrest, Desoxyribose (Zucker), organische Base",
      "Proteine, Lipide, Aminosäuren",
      "Zellkern, Ribosom, Membran",
      "Glucose, Sauerstoff, Wasser"
    ],
    explanation: "Jedes Nukleotid der DNA besteht aus einem Phosphorsäurerest (Phosphat), dem Zucker Desoxyribose und einer der vier Basen (A, T, C, G)."
  }
];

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
  },
  {
    q: "Wie viele Kernteilungen finden insgesamt während der Meiose statt?",
    ans: "2 Kernteilungen",
    opt: ["1 Kernteilung", "2 Kernteilungen", "3 Kernteilungen", "4 Kernteilungen"],
    explanation: "Die Meiose verläuft in zwei großen Abschnitten: Meiose I (Reduktionsteilung) und Meiose II (Äquationsteilung). Insgesamt finden 2 Kernteilungen statt."
  },
  {
    q: "Welcher Zustand beschreibt eine Zelle mit zwei homologen (zusammenpassenden) Chromosomensätzen?",
    ans: "diploid",
    opt: ["haploid", "diploid", "polyploid", "monosom"],
    explanation: "Normale menschliche Körperzellen besitzen einen zweifachen (diploiden, 2n) Chromosomensatz. Das bedeutet, jedes Chromosom liegt doppelt vor."
  },
  {
    q: "Was geschieht beim sogenannten 'Crossing-over' während der Meiose?",
    ans: "Austausch von Genstücken zwischen homologen Chromosomen",
    opt: [
      "Austausch von Genstücken zwischen homologen Chromosomen",
      "Verdopplung der DNA vor der Teilung",
      "Auflösung der Kernhülle",
      "Zusammenziehen der Zellmembran"
    ],
    explanation: "Das Crossing-over findet in der Prophase I der Meiose statt. Homologe Chromosomen überkreuzen sich und tauschen Stücke aus, was die genetische Vielfalt der Keimzellen erhöht."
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
  },
  {
    q: "Welches Gesetz beschreibt Mendels 3. Regel (Unabhängigkeitsregel)?",
    ans: "Merkmale werden unabhängig voneinander vererbt",
    opt: [
      "Nachkommen von reinerbigen Eltern sind uniform",
      "Merkmale spalten sich im Verhältnis 3:1 auf",
      "Merkmale werden unabhängig voneinander vererbt",
      "Mischerbige Nachkommen spalten sich 1:2:1 auf"
    ],
    explanation: "Mendels 3. Regel besagt, dass verschiedene Merkmale (z.B. Erbsenform und Erbsenfarbe) unabhängig voneinander vererbt und bei der Keimzellenbildung frei kombiniert werden können."
  },
  {
    q: "Was versteht man unter dem Begriff 'Genotyp' in der Genetik?",
    ans: "Die Gesamtheit der Gene (Erbbild) eines Organismus",
    opt: [
      "Das äußere Erscheinungsbild",
      "Die Gesamtheit der Gene (Erbbild) eines Organismus",
      "Die Aminosäuresequenz von Proteinen",
      "Ein Chromosomenfehler"
    ],
    explanation: "Der Genotyp ist die Gesamtheit der Erbanlagen eines Organismus (z.B. RR, Rr, rr), unabhängig davon, ob sie im Erscheinungsbild (Phänotyp) sichtbar sind."
  },
  {
    q: "Welche Krankheit wird typischerweise gonosomal (geschlechtsgebunden) und rezessiv auf dem X-Chromosom vererbt?",
    ans: "Rot-Grün-Sehschwäche",
    opt: ["Rot-Grün-Sehschwäche", "Down-Syndrom (Trisomie 21)", "Mukoviszidose", "Albinismus"],
    explanation: "Die Rot-Grün-Sehschwäche und die Bluterkrankheit (Hämophilie) werden rezessiv auf dem X-Chromosom vererbt. Da Männer nur ein X-Chromosom besitzen, sind sie wesentlich häufiger betroffen."
  }
];

const MITTEL_TEMPLATES = MITOSIS_MEIOSIS_QUESTIONS;
const SCHWER_TEMPLATES = MENDEL_QUESTIONS;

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
      hint: difficulty === "leicht" ? "Es gibt feste Paarungsregeln: A-T und C-G. In der RNA ersetzt Uracil das Thymin." :
            difficulty === "mittel" ? "Mitose dient dem Körperzellen-Wachstum. Meiose ist die Reduktionsteilung zur Keimzellenbildung." :
            "Denke an homozygote Reinerbigkeit (RR, rr) vs. heterozygote Mischerbigkeit (Rr) und die dominanten Erbgänge.",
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
