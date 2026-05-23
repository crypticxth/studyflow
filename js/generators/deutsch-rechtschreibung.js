/**
 * German Orthography (Rechtschreibung) Task Generator
 * Covers: das/dass, s-Laute (s/ss/ß), Groß- und Kleinschreibung.
 */

const LEICHT_TEMPLATES = [
  { text: "Ich finde, ___ Deutsch ein tolles Fach ist.", ans: "dass", opt: ["das", "dass"], explanation: "Nebensätze, die mit einer Konjunktion eingeleitet werden, schreibt man mit 'dass' (Verbindungswort). Probe: Kann man 'dieses', 'jenes' oder 'welches' einsetzen? Nein." },
  { text: "___ Buch, welches auf dem Tisch liegt, gehört mir.", ans: "Das", opt: ["Das", "Dass"], explanation: "Hier ist 'Das' ein bestimmter Artikel, der sich auf das Nomen 'Buch' bezieht. Artikel werden mit einem 's' geschrieben." },
  { text: "Das Haus, ___ ich gestern gesehen habe, ist sehr alt.", ans: "das", opt: ["das", "dass"], explanation: "Hier ist 'das' ein Relativpronomen, das sich auf 'Haus' bezieht. Probe: Ersetzbar durch 'welches' ('Das Haus, welches ich gestern...'). Daher einfaches 's'." },
  { text: "Es ist wichtig, ___ man in der Schule gut aufpasst.", ans: "dass", opt: ["das", "dass"], explanation: "Es handelt sich um eine Konjunktion, die einen Nebensatz einleitet. Nicht durch 'welches' ersetzbar. Daher mit Doppel-s." },
  { text: "Ich hoffe, ___ das Wetter morgen schön wird.", ans: "dass", opt: ["das", "dass"], explanation: "Konjunktion zur Einleitung des Objektsatzes. Nicht ersetzbar durch 'dieses' oder 'welches'. Daher 'dass'." }
];

const MITTEL_TEMPLATES = [
  { text: "Er mu___ dringend für die Klassenarbeit lernen.", ans: "ss", opt: ["s", "ss", "ß"], explanation: "Nach einem kurzen Vokal (hier das 'u' in 'muss') schreibt man 'ss'." },
  { text: "Die Straße ist breit, aber die Gasse ist sehr gro___.", ans: "ß", opt: ["s", "ss", "ß"], explanation: "Nach einem langen Vokal oder Diphthong (hier das 'o' in 'groß') schreibt man 'ß'." },
  { text: "Der Bach flie___t sehr schnell durch den Wald.", ans: "ßt", opt: ["st", "sst", "ßt"], explanation: "Das Verb kommt von 'fließen'. Nach dem Diphthong 'ie' steht ein 'ß', konjugiert in der 3. Person also 'fließt' (mit 'ßt')." },
  { text: "Wir haben den ganzen Weg zu Fu___ zurückgelegt.", ans: "ß", opt: ["s", "ss", "ß"], explanation: "Nach dem lang gesprochenen 'u' in 'Fuß' schreibt man ein 'ß'." },
  { text: "Ich trinke am liebsten wa___er ohne Kohlensäure.", ans: "ss", opt: ["s", "ss", "ß"], explanation: "Nach dem kurz gesprochenen 'a' in 'Wasser' folgt ein Doppel-s ('ss')." }
];

const SCHWER_TEMPLATES = [
  { text: "Wir gehen heute Nachmittag gemeinsam zum ___ (schwimmen/Schwimmen).", ans: "Schwimmen", opt: ["schwimmen", "Schwimmen"], explanation: "Nominalisierung: Nach der Präposition 'zum' (Verschmelzung aus 'zu dem') wird das Verb substantiviert und großgeschrieben." },
  { text: "Das ist das ___ (beste/Beste), was mir je passiert ist.", ans: "Beste", opt: ["beste", "Beste"], explanation: "Nominalisierung: Adjektive nach einem bestimmten Artikel im Neutrum ('das Beste') werden großgeschrieben." },
  { text: "Er lernt seit drei Jahren ___ (deutsch/Deutsch) in der Schule.", ans: "Deutsch", opt: ["deutsch", "Deutsch"], explanation: "Sprachbezeichnungen werden nach Präpositionen oder als eigenständige Nomen großgeschrieben ('Deutsch lernen')." },
  { text: "Sie läuft heute besonders ___ (schnell/Schnell) nach Hause.", ans: "schnell", opt: ["schnell", "Schnell"], explanation: "Hier wird 'schnell' als Adverb (wie gelaufen wird) verwendet. Adverbien werden kleingeschrieben." },
  { text: "Ich wünsche dir für deine Prüfung alles ___ (gute/Gute)!", ans: "Gute", opt: ["gute", "Gute"], explanation: "Nominalisierung: Adjektive nach unbestimmten Mengenangaben wie 'alles', 'etwas', 'viel', 'wenig' werden großgeschrieben." }
];

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default {
  id: "deutsch-rechtschreibung",
  name: "Rechtschreibung",
  icon: "✍️",
  category: "Rechtschreibung",
  description: "das/dass-Regeln, s-Laute (s/ss/ß) und Groß-/Kleinschreibung.",
  
  generateTask(difficulty) {
    let template;
    if (difficulty === "leicht") {
      template = LEICHT_TEMPLATES[randInt(0, LEICHT_TEMPLATES.length - 1)];
    } else if (difficulty === "mittel") {
      template = MITTEL_TEMPLATES[randInt(0, MITTEL_TEMPLATES.length - 1)];
    } else {
      template = SCHWER_TEMPLATES[randInt(0, SCHWER_TEMPLATES.length - 1)];
    }

    const question = `Welches Wort setzt man in die Lücke ein?\n\n"${template.text}"`;
    const questionHTML = `
      <p style="font-size: 1.15rem; margin-bottom: 20px;">Welches Wort setzt man in die Lücke ein?</p>
      <div style="background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); padding: 20px; border-radius: var(--radius-md); font-family: monospace; font-size: 1.2rem; text-align: center; margin-bottom: 20px;">
        "${template.text.replace("___", "<strong style='color: var(--accent-blue); text-decoration: underline;'>_____</strong>")}"
      </div>
    `;

    return {
      question,
      questionHTML,
      checkAnswer(userInput) {
        return userInput.trim().toLowerCase() === template.ans.toLowerCase();
      },
      getCorrectAnswer() {
        return template.ans;
      },
      hint: "Lies dir den Satz genau durch. Achte auf Artikelbezüge, Vokallängen oder Präpositionen vor Wörtern.",
      solutionSteps: [
        `Die richtige Antwort ist: <strong>${template.ans}</strong>.`,
        template.explanation,
        `Der vollständige Satz lautet: <br><em style="color: var(--success); font-family: monospace; font-size: 1.1rem;">"${template.text.replace("___", template.ans)}"</em>`
      ],
      difficulty,
      isTextProblem: true,
      inputPlaceholder: "Option wählen",
      unit: null,
      options: template.opt
    };
  }
};
