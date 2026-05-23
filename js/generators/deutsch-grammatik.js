/**
 * German Grammar (Grammatik) Task Generator (v4.1)
 * Covers: Wortarten, Zeitformen (Tempora), Kasus (Fälle).
 */

const LEICHT_TEMPLATES = [
  { sentence: "Der *schnelle* Hund läuft durch den Garten.", word: "schnelle", ans: "Adjektiv", opt: ["Nomen", "Verb", "Adjektiv", "Pronomen"], explanation: "'schnelle' beschreibt, wie der Hund ist (Eigenschaftswort). Es steht vor dem Nomen Hund und passt sich diesem an. Daher ist es ein Adjektiv." },
  { sentence: "Morgen *fliegen* wir in den Urlaub nach Spanien.", word: "fliegen", ans: "Verb", opt: ["Nomen", "Verb", "Adjektiv", "Adverb"], explanation: "'fliegen' bezeichnet eine Handlung (Tätigkeitswort). Es wird konjugiert und steht an zweiter Stelle im Satz. Daher ist es ein Verb." },
  { sentence: "Die Kinder spielen fröhlich im *Garten*.", word: "Garten", ans: "Nomen", opt: ["Nomen", "Verb", "Adjektiv", "Präposition"], explanation: "'Garten' bezeichnet einen konkreten Gegenstand bzw. Ort (Hauptwort). Es hat einen Artikel ('den'/'dem'/'im' = in dem) und wird großgeschrieben. Daher ist es ein Nomen." },
  { sentence: "Sie hat *ihr* Buch auf dem Schreibtisch vergessen.", word: "ihr", ans: "Pronomen", opt: ["Verb", "Adjektiv", "Pronomen", "Konjunktion"], explanation: "'ihr' ist ein besitzanzeigendes Fürwort (Possessivpronomen), das das Nomen 'Buch' begleitet. Daher ist es ein Pronomen." },
  { sentence: "Er wohnt *dort* drüben am Ende der Straße.", word: "dort", ans: "Adverb", opt: ["Nomen", "Verb", "Adjektiv", "Adverb"], explanation: "'dort' beschreibt einen Ort näher (Lokaladverb/Umstandswort des Ortes) und kann nicht dekliniert werden. Daher ist es ein Adverb." },
  { sentence: "Sie geht *schnell* nach Hause.", word: "schnell", ans: "Adverb", opt: ["Adjektiv", "Verb", "Nomen", "Adverb"], explanation: "'schnell' beschreibt hier, WIE sie geht (eine Tätigkeit beschreibend). Da es das Verb modifiziert und unveränderlich ist, ist es ein Adverb." },
  { sentence: "Wir haben *unsere* Fahrräder repariert.", word: "unsere", ans: "Pronomen", opt: ["Nomen", "Verb", "Pronomen", "Präposition"], explanation: "'unsere' ist ein besitzanzeigendes Fürwort (Possessivpronomen), das das Nomen Fahrräder begleitet. Daher ist es ein Pronomen." },
  { sentence: "Das Buch liegt *auf* dem Tisch.", word: "auf", ans: "Präposition", opt: ["Nomen", "Verb", "Präposition", "Konjunktion"], explanation: "'auf' stellt ein räumliches Verhältnis dar (Verhältniswort). Daher ist es eine Präposition." },
  { sentence: "Sie lernt fleißig, *weil* sie die Prüfung bestehen möchte.", word: "weil", ans: "Konjunktion", opt: ["Pronomen", "Konjunktion", "Präposition", "Adverb"], explanation: "'weil' verbindet den Hauptsatz mit einem Nebensatz (Bindewort). Daher ist es eine Konjunktion." },
  { sentence: "Sie sang ein *schönes* Lied.", word: "schönes", ans: "Adjektiv", opt: ["Nomen", "Verb", "Adjektiv", "Pronomen"], explanation: "'schönes' beschreibt das Nomen 'Lied' näher. Daher ist es ein Adjektiv." }
];

const MITTEL_TEMPLATES = [
  { sentence: "Wir *sind* gestern nach Paris *geflogen*.", tense: "Perfekt", ans: "Perfekt", opt: ["Präsens", "Präteritum", "Perfekt", "Plusquamperfekt"], explanation: "Das Perfekt (vollendete Gegenwart) wird gebildet aus einer Form von 'sein'/'haben' im Präsens ('sind') und dem Partizip II des Verbs ('geflogen')." },
  { sentence: "Der Lehrer *las* ein spannendes Buch vor.", tense: "Präteritum", ans: "Präteritum", opt: ["Präsens", "Präteritum", "Perfekt", "Plusquamperfekt"], explanation: "'las' ist die einfache Vergangenheitsform (Präteritum/Imperfekt) von 'lesen'. Es beschreibt ein vergangenes Geschehen." },
  { sentence: "Er *wird* morgen seine Hausaufgaben *machen*.", tense: "Futur I", ans: "Futur I", opt: ["Präsens", "Perfekt", "Futur I", "Futur II"], explanation: "Das Futur I (Zukunft) wird gebildet aus dem Hilfsverb 'werden' im Präsens ('wird') und dem Infinitiv des Hauptverbs ('machen')." },
  { sentence: "Nachdem wir *gegessen hatten*, gingen wir spazieren.", tense: "Plusquamperfekt", ans: "Plusquamperfekt", opt: ["Präteritum", "Perfekt", "Plusquamperfekt", "Futur I"], explanation: "Das Plusquamperfekt (vollendete Vergangenheit / Vorvergangenheit) wird gebildet aus einer Präteritumsform von 'haben'/'sein' ('hatten') und dem Partizip II ('gegessen')." },
  { sentence: "Sie *schreibt* einen Brief an ihre Brieffreundin.", tense: "Präsens", ans: "Präsens", opt: ["Präsens", "Präteritum", "Perfekt", "Futur I"], explanation: "'schreibt' steht in der Gegenwartsform (Präsens) und drückt ein aktuelles Geschehen aus." },
  { sentence: "Er *hatte* das Auto bereits *verkauft*, als ich ankam.", tense: "Plusquamperfekt", ans: "Plusquamperfekt", opt: ["Präteritum", "Perfekt", "Plusquamperfekt", "Futur I"], explanation: "Das Plusquamperfekt (Vorvergangenheit) wird gebildet aus der Präteritumsform von haben/sein ('hatte') und dem Partizip II ('verkauft')." },
  { sentence: "Morgen um diese Zeit *werde* ich *angekommen sein*.", tense: "Futur II", ans: "Futur II", opt: ["Futur I", "Futur II", "Perfekt", "Plusquamperfekt"], explanation: "Das Futur II (vollendete Zukunft) drückt eine Handlung aus, die in der Zukunft abgeschlossen sein wird. Es wird gebildet aus 'werden' ('werde') + Partizip II ('angekommen') + Hilfsverb ('sein')." },
  { sentence: "Wir *gingen* schweigend durch den Park.", tense: "Präteritum", ans: "Präteritum", opt: ["Präsens", "Präteritum", "Perfekt", "Plusquamperfekt"], explanation: "'gingen' ist das Präteritum (Vergangenheit) von 'gehen'." },
  { sentence: "Ich *werde* dich am Bahnhof *abholen*.", tense: "Futur I", ans: "Futur I", opt: ["Präsens", "Perfekt", "Futur I", "Futur II"], explanation: "Zukunft (Futur I) gebildet aus 'werden' ('werde') + Infinitiv ('abholen')." }
];

const SCHWER_TEMPLATES = [
  { sentence: "Er gibt *dem Jungen* ein Stück Schokolade.", phrase: "dem Jungen", ans: "Dativ", opt: ["Nominativ", "Genitiv", "Dativ", "Akkusativ"], explanation: "Frageprobe: 'Wem' gibt er Schokolade? -> Dem Jungen. Das ist der 3. Fall (Dativ/Wem-Fall)." },
  { sentence: "Wir gedenken *der Opfer* des schweren Unglücks.", phrase: "der Opfer", ans: "Genitiv", opt: ["Nominativ", "Genitiv", "Dativ", "Akkusativ"], explanation: "Frageprobe: 'Wessen' gedenken wir? -> Der Opfer. Das Verb 'gedenken' fordert den 2. Fall (Genitiv/Wessen-Fall)." },
  { sentence: "Der Hund jagt *den schnellen Ball* über die Wiese.", phrase: "den schnellen Ball", ans: "Akkusativ", opt: ["Nominativ", "Genitiv", "Dativ", "Akkusativ"], explanation: "Frageprobe: 'Wen oder was' jagt der Hund? -> Den schnellen Ball. Das ist das direkte Objekt im 4. Fall (Akkusativ/Wen-Fall)." },
  { sentence: "*Ein lauter Knall* erschreckte alle Vögel im Wald.", phrase: "Ein lauter Knall", ans: "Nominativ", opt: ["Nominativ", "Genitiv", "Dativ", "Akkusativ"], explanation: "Frageprobe: 'Wer oder was' erschreckte alle Vögel? -> Ein lauter Knall. Es ist das Subjekt des Satzes im 1. Fall (Nominativ/Wer-Fall)." },
  { sentence: "Das Auto *meines Vaters* steht in der Garage.", phrase: "meines Vaters", ans: "Genitiv", opt: ["Nominativ", "Genitiv", "Dativ", "Akkusativ"], explanation: "Frageprobe: 'Wessen' Auto steht in der Garage? -> Meines Vaters. Es drückt einen Besitz/Zugehörigkeit aus (2. Fall, Genitiv)." },
  { sentence: "Die Tasche *der Lehrerin* war verschwunden.", phrase: "der Lehrerin", ans: "Genitiv", opt: ["Nominativ", "Genitiv", "Dativ", "Akkusativ"], explanation: "Frageprobe: Wessen Tasche war verschwunden? -> Der Lehrerin. Das ist der 2. Fall (Genitiv)." },
  { sentence: "Wir danken *unserem Lehrer* für seine Hilfe.", phrase: "unserem Lehrer", ans: "Dativ", opt: ["Nominativ", "Genitiv", "Dativ", "Akkusativ"], explanation: "Frageprobe: Wem danken wir? -> Unserem Lehrer. Das Verb 'danken' regiert den Dativ." },
  { sentence: "Sie sucht *ihren Schlüssel* in der ganzen Wohnung.", phrase: "ihren Schlüssel", ans: "Akkusativ", opt: ["Nominativ", "Genitiv", "Dativ", "Akkusativ"], explanation: "Frageprobe: Wen oder was sucht sie? -> Ihren Schlüssel. Das ist der Akkusativ." },
  { sentence: "Sie ging trotz *des schlechten Wetters* spazieren.", phrase: "des schlechten Wetters", ans: "Genitiv", opt: ["Nominativ", "Genitiv", "Dativ", "Akkusativ"], explanation: "Die Präposition 'trotz' fordert den Genitiv. Frageprobe: Trotz wessen ging sie spazieren? -> Trotz des schlechten Wetters." }
];

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default {
  id: "deutsch-grammatik",
  name: "Grammatik",
  icon: "📝",
  category: "Grammatik",
  description: "Wortarten bestimmen, Zeitformen (Tempora) und die vier Fälle (Kasus).",
  
  generateTask(difficulty) {
    let template;
    let question;
    let questionHTML;

    if (difficulty === "leicht") {
      template = LEICHT_TEMPLATES[randInt(0, LEICHT_TEMPLATES.length - 1)];
      question = `Bestimme die Wortart des hervorgehobenen Wortes im Satz:\n\n"${template.sentence.replace(/\*/g, "")}" -> Welche Wortart ist "${template.word}"?`;
      questionHTML = `
        <p style="font-size: 1.15rem; margin-bottom: 15px;">Bestimme die Wortart des hervorgehobenen Wortes:</p>
        <div style="background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); padding: 15px; border-radius: var(--radius-md); font-size: 1.15rem; text-align: center; margin-bottom: 20px;">
          "${template.sentence.replace(/\*(.*?)\*/g, "<strong style='color: var(--warning); text-decoration: underline;'>$1</strong>")}"
        </div>
        <p style="text-align: center; font-size: 1.1rem;">Welche Wortart ist das Wort <strong>"${template.word}"</strong>?</p>
      `;
    } else if (difficulty === "mittel") {
      template = MITTEL_TEMPLATES[randInt(0, MITTEL_TEMPLATES.length - 1)];
      question = `Bestimme die Zeitform (Tempus) der hervorgehobenen Verben im Satz:\n\n"${template.sentence.replace(/\*/g, "")}"`;
      questionHTML = `
        <p style="font-size: 1.15rem; margin-bottom: 15px;">Bestimme die Zeitform (Tempus) der hervorgehobenen Verben:</p>
        <div style="background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); padding: 15px; border-radius: var(--radius-md); font-size: 1.15rem; text-align: center; margin-bottom: 20px;">
          "${template.sentence.replace(/\*(.*?)\*/g, "<strong style='color: var(--accent-violet); text-decoration: underline;'>$1</strong>")}"
        </div>
        <p style="text-align: center; font-size: 1.1rem;">In welcher Zeitform steht der Satz?</p>
      `;
    } else {
      template = SCHWER_TEMPLATES[randInt(0, SCHWER_TEMPLATES.length - 1)];
      question = `Bestimme den Fall (Kasus) des hervorgehobenen Satzglieds im Satz:\n\n"${template.sentence.replace(/\*/g, "")}" -> Welcher Fall ist "${template.phrase}"?`;
      questionHTML = `
        <p style="font-size: 1.15rem; margin-bottom: 15px;">Bestimme den Fall (Kasus) des hervorgehobenen Satzglieds:</p>
        <div style="background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); padding: 15px; border-radius: var(--radius-md); font-size: 1.15rem; text-align: center; margin-bottom: 20px;">
          "${template.sentence.replace(/\*(.*?)\*/g, "<strong style='color: var(--success); text-decoration: underline;'>$1</strong>")}"
        </div>
        <p style="text-align: center; font-size: 1.1rem;">In welchem Fall steht das Satzglied <strong>"${template.phrase}"</strong>?</p>
      `;
    }

    return {
      question,
      questionHTML,
      checkAnswer(userInput) {
        return userInput.trim().toLowerCase() === template.ans.toLowerCase();
      },
      getCorrectAnswer() {
        return template.ans;
      },
      hint: difficulty === "leicht" ? "Adjektive beschreiben Eigenschaften, Nomen bezeichnen Dinge/Personen, Verben bezeichnen Tätigkeiten." :
            difficulty === "mittel" ? "Achte auf Hilfsverben (haben/sein/werden) und die Verbform am Ende des Satzes." :
            "Mache die Frageprobe: Wer/Was (Nom.), Wessen (Gen.), Wem (Dat.), Wen/Was (Akk.).",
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
