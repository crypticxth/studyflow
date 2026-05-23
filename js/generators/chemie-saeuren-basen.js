/**
 * Chemistry Acids & Bases (Säuren, Basen & pH-Wert) Task Generator
 * Covers: pH-Skala, Säure/Base-Formeln, Indikatoren, Neutralisationsreaktionen.
 */

const PH_SCALE = [
  { val: 2, cat: "sauer", explanation: "Ein pH-Wert unter 7 (hier 2) zeigt eine saure Lösung an. Je kleiner der Wert, desto saurer." },
  { val: 5, cat: "sauer", explanation: "Ein pH-Wert von 5 liegt unter 7 und ist somit sauer (schwach sauer)." },
  { val: 7, cat: "neutral", explanation: "Ein pH-Wert von genau 7 ist neutral. Reines Wasser hat diesen pH-Wert." },
  { val: 9, cat: "alkalisch (basisch)", explanation: "Ein pH-Wert über 7 (hier 9) zeigt eine alkalische (basische) Lösung an." },
  { val: 13, cat: "alkalisch (basisch)", explanation: "Ein pH-Wert von 13 liegt weit über 7, die Lösung ist also stark alkalisch (basisch)." }
];

const MITTEL_TEMPLATES = [
  {
    q: "Welche chemische Formel gehört zur 'Salzsäure'?",
    ans: "HCl",
    opt: ["HCl", "H₂SO₄", "HNO₃", "NaOH"],
    explanation: "Salzsäure ist die wässrige Lösung des Gases Chlorwasserstoff (HCl). Sie ist eine sehr starke Säure."
  },
  {
    q: "Welche chemische Formel gehört zur 'Natronlauge' (Natriumhydroxid-Lösung)?",
    ans: "NaOH",
    opt: ["NaOH", "KOH", "Ca(OH)₂", "HCl"],
    explanation: "Natronlauge ist die wässrige Lösung von Natriumhydroxid (NaOH). Sie ist eine starke Base (Lauge)."
  },
  {
    q: "Welche Farbe nimmt der Universalindikator in einer stark sauren Lösung (pH 1-3) an?",
    ans: "Rot",
    opt: ["Rot", "Blau", "Grün", "Gelb"],
    explanation: "Säuren färben Universalindikatoren rot. Neutrale Stoffe färben sie grün, Basen blau/violett."
  },
  {
    q: "Welche Farbe nimmt der Universalindikator in einer neutralen Lösung (wie reinem Wasser) an?",
    ans: "Grün",
    opt: ["Rot", "Blau", "Grün", "Gelb"],
    explanation: "Universalindikator zeigt bei einem neutralen pH-Wert von 7 eine grüne Farbe."
  }
];

const SCHWER_TEMPLATES = [
  {
    q: "Was entsteht bei der chemischen Neutralisation von Salzsäure (HCl) mit Natronlauge (NaOH)?",
    ans: "Kochsalz (NaCl) und Wasser (H₂O)",
    opt: [
      "Kochsalz (NaCl) und Wasser (H₂O)",
      "Wasserstoffgas (H₂) und Chlorgas (Cl₂)",
      "Natriumchlorid (NaCl) und Wasserstoff",
      "Kohlensäure und Natron"
    ],
    explanation: "Die Neutralisationsgleichung lautet: HCl (Säure) + NaOH (Base) → NaCl (Salz/Kochsalz) + H₂O (Wasser). Säure + Base neutralisieren sich zu Salz und Wasser."
  },
  {
    q: "Welche Ionen sind in wässrigen Lösungen für den sauren Charakter verantwortlich?",
    ans: "Oxonium-Ionen (H₃O⁺ bzw. H⁺-Ionen)",
    opt: [
      "Hydroxid-Ionen (OH⁻)",
      "Oxonium-Ionen (H₃O⁺ bzw. H⁺-Ionen)",
      "Chlorid-Ionen (Cl⁻)",
      "Natrium-Ionen (Na⁺)"
    ],
    explanation: "Säuren spalten in Wasser Wasserstoff-Ionen (H⁺) ab, welche sich an Wasser anlagern und Oxonium-Ionen (H₃O⁺) bilden. Basen bilden Hydroxid-Ionen (OH⁻)."
  },
  {
    q: "Welches Salz entsteht bei der Neutralisation von Schwefelsäure (H₂SO₄) mit Kalilauge (KOH)?",
    ans: "Kaliumsulfat (K₂SO₄)",
    opt: ["Kaliumchlorid (KCl)", "Kaliumsulfat (K₂SO₄)", "Calciumsulfat (CaSO₄)", "Natriumsulfat (Na₂SO₄)"],
    explanation: "Die Neutralisationsreaktion lautet: H₂SO₄ + 2 KOH → K₂SO₄ (Kaliumsulfat) + 2 H₂O. Das entstehende Salz setzt sich aus dem Kation der Base (K⁺) und dem Anion der Säure (SO₄²⁻) zusammen."
  }
];

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default {
  id: "chemie-saeuren-basen",
  name: "Säuren, Basen & pH-Wert",
  icon: "🧪",
  category: "Säuren, Basen & pH-Wert",
  description: "pH-Skala, Säure-Base-Gleichungen, Indikatoren und Neutralisationsreaktionen.",
  
  generateTask(difficulty) {
    if (difficulty === "leicht") {
      const target = PH_SCALE[randInt(0, PH_SCALE.length - 1)];
      const opt = ["sauer", "neutral", "alkalisch (basisch)"];
      
      const question = `Ein Stoff hat einen pH-Wert von ${target.val}. Wie reagiert dieser Stoff?`;
      const questionHTML = `
        <p style="font-size: 1.15rem; margin-bottom: 20px;">
          Ein Stoff hat einen pH-Wert von <strong style="font-size: 1.4rem; color: var(--subject-chemistry);">${target.val}</strong>.
        </p>
        <p style="font-size: 1.1rem; text-align: center;">Wie reagiert dieser Stoff chemisch?</p>
      `;

      return {
        question,
        questionHTML,
        checkAnswer(userInput) {
          return userInput.trim().toLowerCase() === target.cat.toLowerCase();
        },
        getCorrectAnswer() {
          return target.cat;
        },
        hint: "pH-Werte von 0 bis 6 sind sauer, 7 ist neutral, 8 bis 14 sind basisch bzw. alkalisch.",
        solutionSteps: [
          `Die richtige Antwort lautet: <strong>${target.cat}</strong>.`,
          target.explanation
        ],
        difficulty,
        isTextProblem: true,
        inputPlaceholder: "Eigenschaft wählen",
        unit: null,
        options: opt
      };
    } else if (difficulty === "mittel") {
      const template = MITTEL_TEMPLATES[randInt(0, MITTEL_TEMPLATES.length - 1)];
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
        hint: "Chlorwasserstoff ist HCl, Natriumhydroxid ist NaOH. Universalindikator zeigt ein Farbspektrum von rot (sauer) über grün (neutral) bis blau (basisch).",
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
      const template = SCHWER_TEMPLATES[randInt(0, SCHWER_TEMPLATES.length - 1)];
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
        hint: "Säuren bilden Oxonium-Ionen, Basen bilden Hydroxid-Ionen. Eine Neutralisation führt zur Vereinigung dieser Ionen zu H₂O, während die Reste ein Salz bilden.",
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
