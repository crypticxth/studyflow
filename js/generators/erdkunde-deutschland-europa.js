/**
 * Geography Deutschland & Europa Task Generator (v4.1)
 * Covers: Bundesländer & Hauptstädte, Nachbarstaaten, europäische Hauptstädte, wichtige Flüsse und Gebirge in Deutschland/Europa.
 */

const STATE_CAPITALS = [
  { state: "Bayern", cap: "München", options: ["München", "Nürnberg", "Augsburg", "Stuttgart"] },
  { state: "Hessen", cap: "Wiesbaden", options: ["Wiesbaden", "Frankfurt am Main", "Kassel", "Mainz"] },
  { state: "Nordrhein-Westfalen", cap: "Düsseldorf", options: ["Düsseldorf", "Köln", "Dortmund", "Bonn"] },
  { state: "Baden-Württemberg", cap: "Stuttgart", options: ["Stuttgart", "Karlsruhe", "Mannheim", "Freiburg"] },
  { state: "Sachsen", cap: "Dresden", options: ["Dresden", "Leipzig", "Chemnitz", "Erfurt"] },
  { state: "Schleswig-Holstein", cap: "Kiel", options: ["Kiel", "Lübeck", "Flensburg", "Hamburg"] },
  { state: "Niedersachsen", cap: "Hannover", options: ["Hannover", "Braunschweig", "Oldenburg", "Bremen"] },
  { state: "Rheinland-Pfalz", cap: "Mainz", options: ["Mainz", "Ludwigshafen", "Koblenz", "Trier"] },
  { state: "Thüringen", cap: "Erfurt", options: ["Erfurt", "Jena", "Weimar", "Gera"] },
  { state: "Sachsen-Anhalt", cap: "Magdeburg", options: ["Magdeburg", "Halle (Saale)", "Dessau", "Stendal"] },
  { state: "Brandenburg", cap: "Potsdam", options: ["Potsdam", "Cottbus", "Brandenburg an der Havel", "Berlin"] },
  { state: "Mecklenburg-Vorpommern", cap: "Schwerin", options: ["Schwerin", "Rostock", "Stralsund", "Greifswald"] },
  { state: "Saarland", cap: "Saarbrücken", options: ["Saarbrücken", "Homburg", "Neunkirchen", "Saarlouis"] },
  { state: "Berlin", cap: "Berlin", options: ["Berlin", "Potsdam", "Oranienburg", "Schönefeld"] },
  { state: "Hamburg", cap: "Hamburg", options: ["Hamburg", "Kiel", "Lübeck", "Bremen"] },
  { state: "Bremen", cap: "Bremen", options: ["Bremen", "Bremerhaven", "Oldenburg", "Hannover"] }
];

const EUROPE_QUESTIONS = [
  {
    q: "Welches der folgenden Länder ist KEIN direkter Nachbarstaat von Deutschland?",
    ans: "Schweden",
    opt: ["Polen", "Dänemark", "Luxemburg", "Schweden"],
    explanation: "Deutschland hat 9 Nachbarstaaten: Dänemark, Polen, Tschechien, Österreich, Schweiz, Frankreich, Luxemburg, Belgien und die Niederlande. Schweden grenzt nicht direkt an Deutschland."
  },
  {
    q: "Was ist die Hauptstadt von Spanien?",
    ans: "Madrid",
    opt: ["Barcelona", "Madrid", "Sevilla", "Lissabon"],
    explanation: "Spanien hat die Hauptstadt Madrid, die im geographischen Zentrum des Landes liegt."
  },
  {
    q: "Wie viele Bundesländer hat die Bundesrepublik Deutschland?",
    ans: "16",
    opt: ["12", "14", "16", "18"],
    explanation: "Deutschland besteht aus 16 Bundesländern, wovon Berlin, Hamburg und Bremen Stadtstaaten sind."
  },
  {
    q: "Was ist die Hauptstadt von Frankreich?",
    ans: "Paris",
    opt: ["Marseille", "Lyon", "Paris", "Nizza"],
    explanation: "Paris ist die Hauptstadt und bevölkerungsreichste Stadt der Französischen Republik."
  },
  {
    q: "Welche Stadt ist die Hauptstadt der Italienischen Republik?",
    ans: "Rom",
    opt: ["Mailand", "Florenz", "Venedig", "Rom"],
    explanation: "Rom, die 'Ewige Stadt', ist die Hauptstadt Italiens und war einst das Zentrum des Römischen Reiches."
  },
  {
    q: "Wie heißt die Hauptstadt von Polen?",
    ans: "Warschau",
    opt: ["Krakau", "Warschau", "Danzig", "Breslau"],
    explanation: "Warschau (polnisch: Warszawa) ist seit 1596 die Hauptstadt Polens."
  },
  {
    q: "Was ist die Hauptstadt von Österreich?",
    ans: "Wien",
    opt: ["Salzburg", "Graz", "Innsbruck", "Wien"],
    explanation: "Wien ist die Bundeshauptstadt der Republik Österreich und zugleich eines der neun österreichischen Bundesländer."
  },
  {
    q: "Welche Stadt gilt als Bundesstadt und de-facto-Hauptstadt der Schweiz?",
    ans: "Bern",
    opt: ["Zürich", "Genf", "Bern", "Basel"],
    explanation: "Die Schweiz hat offiziell keine Hauptstadt, jedoch fungiert Bern als Bundesstadt und Sitz der Regierung."
  },
  {
    q: "Was ist die Hauptstadt der Niederlande?",
    ans: "Amsterdam",
    opt: ["Rotterdam", "Den Haag", "Amsterdam", "Utrecht"],
    explanation: "Obwohl Den Haag der Regierungssitz ist, ist Amsterdam laut Verfassung die Hauptstadt der Niederlande."
  },
  {
    q: "Wie heißt die Hauptstadt von Belgien, in der sich auch wichtige EU-Institutionen befinden?",
    ans: "Brüssel",
    opt: ["Antwerpen", "Gent", "Brüssel", "Brügge"],
    explanation: "Brüssel ist die Hauptstadt des Königreichs Belgien und Hauptsitz der Europäischen Union."
  },
  {
    q: "Welche Stadt ist die Hauptstadt von Griechenland?",
    ans: "Athen",
    opt: ["Thessaloniki", "Athen", "Patras", "Heraklion"],
    explanation: "Athen ist die Hauptstadt Griechenlands und eine der ältesten Städte Europas mit der berühmten Akropolis."
  },
  {
    q: "Was ist die Hauptstadt von Portugal?",
    ans: "Lissabon",
    opt: ["Porto", "Faro", "Lissabon", "Madrid"],
    explanation: "Lissabon ist die Hauptstadt und größte Stadt Portugals und liegt an der Atlantikküste."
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
  },
  {
    q: "Welcher Fluss ist der zweitlängste Fluss Europas, entspringt im Schwarzwald und mündet im Schwarzen Meer?",
    ans: "Donau",
    opt: ["Rhein", "Wolga", "Donau", "Dnepr"],
    explanation: "Die Donau entspringt im Schwarzwald und fließt ostwärts durch 10 europäische Länder, bevor sie im riesigen Donaudelta in das Schwarze Meer mündet."
  },
  {
    q: "Wie heißt das höchste und größte Gebirge im Inneren Europas, das sich in einem Bogen über acht Staaten erstreckt?",
    ans: "Alpen",
    opt: ["Pyrenäen", "Karpaten", "Alpen", "Ural"],
    explanation: "Die Alpen erstrecken sich über 1.200 km durch Frankreich, Monaco, Italien, Schweiz, Liechtenstein, Deutschland, Österreich und Slowenien."
  },
  {
    q: "Wie heißt das größte Mittelgebirge im Südwesten Deutschlands, das für seine dichten Wälder bekannt ist?",
    ans: "Schwarzwald",
    opt: ["Schwarzwald", "Harz", "Eifel", "Erzgebirge"],
    explanation: "Der Schwarzwald ist Deutschlands höchstes und größtes zusammenhängendes Mittelgebirge und liegt im Südwesten von Baden-Württemberg."
  },
  {
    q: "Wie heißt der größte See Deutschlands, der im Alpenvorland liegt und an Österreich und die Schweiz grenzt?",
    ans: "Bodensee",
    opt: ["Chiemsee", "Müritz", "Bodensee", "Starnberger See"],
    explanation: "Der Bodensee ist der flächenmäßig größte See Deutschlands (536 km²) und wird vom Rhein durchflossen."
  },
  {
    q: "Wie heißt das nördlichste deutsche Mittelgebirge, in dem sich der sagenumwobene Brocken befindet?",
    ans: "Harz",
    opt: ["Harz", "Eifel", "Thüringer Wald", "Spessart"],
    explanation: "Der Harz liegt am Schnittpunkt von Niedersachsen, Sachsen-Anhalt und Thüringen. Der Brocken ist mit 1.141 m sein höchster Gipfel."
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
        hint: "Denke an die Landkarte von Mitteleuropa oder die Hauptstädte der großen europäischen Länder.",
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
        hint: "Achte auf Fließrichtungen (Nordsee vs. Schwarzes Meer) oder geographische Lagen von Gebirgen (Süddeutschland, Mittelgebirge oder Grenzen).",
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
