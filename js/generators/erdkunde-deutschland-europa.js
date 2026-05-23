/**
 * Geography Deutschland & Europa Task Generator
 * Covers: Bundesländer & Hauptstädte, Nachbarstaaten, wichtige Flüsse und Gebirge in Deutschland/Europa.
 */

const STATE_CAPITALS = [
  { state: "Bayern", cap: "München", options: ["München", "Nürnberg", "Augsburg", "Stuttgart"] },
  { state: "Hessen", cap: "Wiesbaden", options: ["Wiesbaden", "Frankfurt am Main", "Kassel", "Mainz"] },
  { state: "Nordrhein-Westfalen", cap: "Düsseldorf", options: ["Düsseldorf", "Köln", "Dortmund", "Bonn"] },
  { state: "Baden-Württemberg", cap: "Stuttgart", options: ["Stuttgart", "Karlsruhe", "Mannheim", "Freiburg"] },
  { state: "Sachsen", cap: "Dresden", options: ["Dresden", "Leipzig", "Chemnitz", "Erfurt"] },
  { state: "Schleswig-Holstein", cap: "Kiel", options: ["Kiel", "Lübeck", "Flensburg", "Hamburg"] }
];

const EUROPE_QUESTIONS = [
  {
    q: "Welches der folgenden Länder ist KEIN direkter Nachbarstaat von Deutschland?",
    ans: "Schweden",
    opt: ["Polen", "Dänemark", "Luxemburg", "Schweden"],
    explanation: "Deutschland hat 9 Nachbarstaaten: Dänemark, Polen, Tschechien, Österreich, Schweiz, Frankreich, Luxemburg, Belgien und die Niederlande. Schweden liegt nördlich der Ostsee und grenzt nicht direkt an Deutschland."
  },
  {
    q: "Was ist die Hauptstadt von Spanien?",
    ans: "Madrid",
    opt: ["Barcelona", "Madrid", "Sevilla", "Lissabon"],
    explanation: "Spanien hat als konstitutionelle Monarchie die Hauptstadt Madrid, die im geographischen Zentrum des Landes liegt."
  },
  {
    q: "Wie viele Bundesländer hat die Bundesrepublik Deutschland?",
    ans: "16",
    opt: ["12", "14", "16", "18"],
    explanation: "Deutschland besteht seit der Wiedervereinigung 1990 aus 16 Bundesländern (davon sind 3 Stadtstaaten: Berlin, Hamburg und Bremen)."
  }
];

const LANDSCAPES_QUESTIONS = [
  {
    q: "Welcher Fluss ist der längste Fluss, der komplett oder teilweise durch Deutschland fließt?",
    ans: "Rhein",
    opt: ["Rhein", "Donau", "Elbe", "Weser"],
    explanation: "Der Rhein hat eine Gesamtlänge von 1.233 km (davon 865 km in Deutschland) und ist der wasserreichste und verkehrsreichste Fluss Deutschlands."
  },
  {
    q: "Durch welche deutsche Großstadt fließt die Elbe und mündet später bei Cuxhaven in die Nordsee?",
    ans: "Hamburg",
    opt: ["Hamburg", "Bremen", "Berlin", "Köln"],
    explanation: "Die Elbe fließt durch Hamburg und bildet dort den zweitgrößten Seehafen Europas, bevor sie ca. 100 km weiter bei Cuxhaven in die Nordsee mündet."
  },
  {
    q: "Wie heißt der höchste Berg Deutschlands?",
    ans: "Zugspitze",
    opt: ["Zugspitze", "Watzmann", "Feldberg", "Brocken"],
    explanation: "Die Zugspitze ist mit 2.962 Metern der höchste Berg Deutschlands und liegt im Wettersteingebirge in den Alpen an der Grenze zu Österreich."
  }
];

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default {
  id: "erdkunde-deutschland-europa",
  name: "Deutschland & Europa",
  icon: "🗺️",
  category: "Deutschland & Europa",
  description: "Hauptstädte der Bundesländer, Nachbarstaaten, wichtige Flüsse und Gebirge.",
  
  generateTask(difficulty) {
    if (difficulty === "leicht") {
      const target = STATE_CAPITALS[randInt(0, STATE_CAPITALS.length - 1)];
      const question = `Was ist die Hauptstadt des Bundeslandes "${target.state}"?`;
      const questionHTML = `
        <p style="font-size: 1.15rem; margin-bottom: 20px;">
          Was ist die Hauptstadt des Bundeslandes <strong>"${target.state}"</strong>?
        </p>
      `;

      return {
        question,
        questionHTML,
        checkAnswer(userInput) {
          return userInput.trim() === target.cap;
        },
        getCorrectAnswer() {
          return target.cap;
        },
        hint: "Es handelt sich um eine bekannte Großstadt in diesem Bundesland. Pass auf, dass du nicht die größte Stadt mit der Hauptstadt verwechselst (z.B. in Hessen oder NRW).",
        solutionSteps: [
          `Die richtige Antwort lautet: <strong>${target.cap}</strong>.`,
          `Die Hauptstadt von <em>${target.state}</em> ist <strong>${target.cap}</strong>.`
        ],
        difficulty,
        isTextProblem: true,
        inputPlaceholder: "Stadt wählen",
        unit: null,
        options: target.options
      };
    } else if (difficulty === "mittel") {
      const template = EUROPE_QUESTIONS[randInt(0, EUROPE_QUESTIONS.length - 1)];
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
        hint: "Denke an die Landkarte von Mitteleuropa oder die Hauptstädte der großen Mittelmeerländer.",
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
      const template = LANDSCAPES_QUESTIONS[randInt(0, LANDSCAPES_QUESTIONS.length - 1)];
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
        hint: "Der längste Fluss ist ein bedeutender Handelsweg im Westen. Der höchste Berg liegt ganz im Süden an der Grenze.",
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
