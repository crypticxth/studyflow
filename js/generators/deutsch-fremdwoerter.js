/**
 * German Foreign Words (Fremdwörter) Task Generator (v4.1)
 * Covers: Common foreign words, academic terms, and complex vocabulary for text comprehension.
 */

const LEICHT_TEMPLATES = [
  { word: "tolerieren", ans: "dulden / hinnehmen", opt: ["dulden / hinnehmen", "verbieten", "ignorieren", "unterstützen"], explanation: "Tolerieren kommt vom lateinischen 'tolerare' und bedeutet, etwas zu erdulden, gelten zu lassen oder hinzunehmen." },
  { word: "kooperieren", ans: "zusammenarbeiten", opt: ["zusammenarbeiten", "konkurrieren", "verhandeln", "streiten"], explanation: "Kooperieren bedeutet, gemeinschaftlich zusammenzuarbeiten, um ein gemeinsames Ziel zu erreichen." },
  { word: "korrigieren", ans: "verbessern", opt: ["verbessern", "zerstören", "kopieren", "aufgeben"], explanation: "Korrigieren bedeutet, Fehler in einem Text oder einer Arbeit zu finden und zu verbessern." },
  { word: "integrieren", ans: "einbinden / eingliedern", opt: ["einbinden / eingliedern", "ausschließen", "beobachten", "teilen"], explanation: "Integrieren bedeutet, jemanden oder etwas in ein bestehendes Ganzes oder eine Gruppe einzugliedern." },
  { word: "präsentieren", ans: "vorstellen / darbieten", opt: ["vorstellen / darbieten", "verstecken", "kritisieren", "vergessen"], explanation: "Präsentieren bedeutet, eine Information, ein Produkt oder ein Referat anschaulich vorzustellen." },
  { word: "existieren", ans: "vorhanden sein / leben", opt: ["vorhanden sein / leben", "erlöschen", "träumen", "planen"], explanation: "Existieren bedeutet, dass etwas real da ist, also besteht oder lebt." },
  { word: "produzieren", ans: "herstellen / erzeugen", opt: ["herstellen / erzeugen", "verbrauchen", "zerstören", "verkaufen"], explanation: "Produzieren bedeutet, Güter oder Produkte gewerblich oder industriell herzustellen." },
  { word: "optimieren", ans: "verbessern / das Beste herausholen", opt: ["verbessern / das Beste herausholen", "verschlechtern", "verkleinern", "kopieren"], explanation: "Optimieren bedeutet, Vorgänge oder Zustände so zu verbessern, dass sie das bestmögliche Ergebnis liefern." },
  { word: "reagieren", ans: "antworten / auf etwas wirken", opt: ["antworten / auf etwas wirken", "ignorieren", "vorbeigehen", "schlafen"], explanation: "Reagieren bedeutet, ein bestimmtes Verhalten als Antwort auf einen Reiz oder eine Aktion zu zeigen." },
  { word: "kombinieren", ans: "verbinden / zusammenstellen", opt: ["verbinden / zusammenstellen", "trennen", "wählen", "ausschließen"], explanation: "Kombinieren bedeutet, verschiedene Dinge sinnvoll miteinander zu verbinden oder zu verknüpfen." },
  { word: "demonstrieren", ans: "veranschaulichen / zeigen", opt: ["veranschaulichen / zeigen", "verheimlichen", "lügen", "zweifeln"], explanation: "Demonstrieren bedeutet, einen Sachverhalt praktisch zu zeigen und zu erklären, oder öffentlich für eine Meinung einzutreten." },
  { word: "ignorieren", ans: "unbeachtet lassen / übersehen", opt: ["unbeachtet lassen / übersehen", "beachten", "hinterfragen", "unterstützen"], explanation: "Ignorieren bedeutet, absichtlich an etwas vorbeizusehen oder jemanden/etwas keines Blickes oder Wortes zu würdigen." },
  { word: "analysieren", ans: "untersuchen / zerlegen", opt: ["untersuchen / zerlegen", "zusammenkleben", "schätzen", "ignorieren"], explanation: "Analysieren bedeutet, ein Ganzes systematisch in seine Einzelteile zu zerlegen und gründlich zu untersuchen." },
  { word: "dokumentieren", ans: "aufzeichnen / belegen", opt: ["aufzeichnen / belegen", "erfinden", "verheimlichen", "löschen"], explanation: "Dokumentieren bedeutet, Ereignisse oder Informationen durch Aufzeichnungen, Fotos oder Berichte nachweisbar festzuhalten." },
  { word: "aktivieren", ans: "einschalten / in Gang setzen", opt: ["einschalten / in Gang setzen", "ausschalten", "beobachten", "bremsen"], explanation: "Aktivieren bedeutet, etwas in Aktion zu versetzen oder eine Funktion in Betrieb zu nehmen." }
];

const MITTEL_TEMPLATES = [
  { word: "redundant", ans: "überflüssig / mehrfach vorhanden", opt: ["überflüssig / mehrfach vorhanden", "wichtig", "fehlerhaft", "selten"], explanation: "Redundant bezeichnet Informationen, die im Überfluss vorhanden sind oder sich wiederholen und somit weggelassen werden können." },
  { word: "äquivalent", ans: "gleichwertig", opt: ["gleichwertig", "gegensätzlich", "unwichtig", "selten"], explanation: "Äquivalent bedeutet, dass zwei Dinge in ihrem Wert, ihrer Bedeutung oder ihrer Wirkung völlig gleichwertig sind." },
  { word: "chronologisch", ans: "in zeitlicher Reihenfolge", opt: ["in zeitlicher Reihenfolge", "nach Wichtigkeit geordnet", "zufällig verteilt", "rückwärts erzählt"], explanation: "Chronologisch bedeutet, dass Ereignisse in der genauen zeitlichen Reihenfolge ihres Ablaufs dargestellt oder geordnet werden." },
  { word: "kompatibel", ans: "zueinander passend", opt: ["zueinander passend", "widersprüchlich", "defekt", "modern"], explanation: "Kompatibel bedeutet, dass verschiedene Geräte, Programme oder auch Menschen gut zueinander passen oder harmonieren." },
  { word: "komplex", ans: "vielschichtig / verflochten", opt: ["vielschichtig / verflochten", "einfach", "langweilig", "unwichtig"], explanation: "Komplex beschreibt Systeme oder Sachverhalte, die aus vielen miteinander verflochtenen Teilen bestehen und schwer durchschaubar sind." },
  { word: "effizient", ans: "wirkungsvoll / wirtschaftlich", opt: ["wirkungsvoll / wirtschaftlich", "aufwendig", "ergebnislos", "teuer"], explanation: "Effizient bedeutet, ein Ziel mit dem geringstmöglichen Aufwand oder den besten Mitteln wirtschaftlich zu erreichen." },
  { word: "präzise", ans: "genau / exakt", opt: ["genau / exakt", "ungefähr", "schön", "langsam"], explanation: "Präzise bedeutet, dass Angaben, Maße oder Formulierungen äußerst exakt und treffend sind." },
  { word: "subjektiv", ans: "persönlich / parteiisch", opt: ["persönlich / parteiisch", "sachlich", "allgemeingültig", "wissenschaftlich"], explanation: "Subjektiv beschreibt eine Sichtweise, die von persönlichen Gefühlen, Interessen oder Meinungen geprägt ist (Gegenteil: objektiv)." },
  { word: "objektiv", ans: "sachlich / unvoreingenommen", opt: ["sachlich / unvoreingenommen", "persönlich", "fantasievoll", "ungerecht"], explanation: "Objektiv bedeutet, eine Sache ohne Vorurteile, Gefühle oder persönliche Meinungen rein sachlich zu beurteilen." },
  { word: "temporär", ans: "vorübergehend / zeitweise", opt: ["vorübergehend / zeitweise", "dauerhaft", "schnell", "plötzlich"], explanation: "Temporär bedeutet, dass ein Zustand nur für eine begrenzte Zeit existiert und nicht von Dauer ist." },
  { word: "kontinuierlich", ans: "stetig / ununterbrochen", opt: ["stetig / ununterbrochen", "gelegentlich", "chaotisch", "rückwärts"], explanation: "Kontinuierlich beschreibt einen Prozess, der ohne Unterbrechungen gleichmäßig und stetig fortschreitet." },
  { word: "konstruktiv", ans: "aufbauend / förderlich", opt: ["aufbauend / förderlich", "zerstörend", "lustig", "kompliziert"], explanation: "Konstruktiv bedeutet, dass Kritik oder Ratschläge helfend, positiv und lösungsorientiert formuliert sind." },
  { word: "rational", ans: "vernünftig / logisch", opt: ["vernünftig / logisch", "emotional", "überstürzt", "unverständlich"], explanation: "Rational bedeutet, Entscheidungen oder Handlungen ausschließlich auf Logik und klaren Verstand zu stützen." },
  { word: "flexibel", ans: "anpassungsfähig / biegsam", opt: ["anpassungsfähig / biegsam", "starr", "zerbrechlich", "schwer"], explanation: "Flexibel beschreibt die Fähigkeit, sich leicht auf neue Situationen einzustellen oder nachzugeben." },
  { word: "adäquat", ans: "angemessen / passend", opt: ["angemessen / passend", "unpassend", "übertrieben", "gering"], explanation: "Adäquat bedeutet, dass eine Antwort, Maßnahme oder ein Verhalten der jeweiligen Situation vollkommen entspricht." }
];

const SCHWER_TEMPLATES = [
  { word: "implizieren", ans: "mit einschließen / bedeuten", opt: ["mit einschließen / bedeuten", "widerlegen", "erklären", "bezweifeln"], explanation: "Implizieren bedeutet, dass eine Aussage eine andere logisch einschließt, andeutet oder mitbedeutet, ohne es direkt auszusprechen." },
  { word: "Kognition", ans: "das Denken / die Wahrnehmung", opt: ["das Denken / die Wahrnehmung", "das Gefühl / die Emotion", "die Bewegung / Motorik", "die Verdauung"], explanation: "Kognition umfasst alle Prozesse, die mit dem Wahrnehmen, Denken, Erinnern, Erkennen und Lernen eines Organismus zu tun haben." },
  { word: "pragmatisch", ans: "sachbezogen / praktisch orientiert", opt: ["sachbezogen / praktisch orientiert", "theoretisch kompliziert", "emotional geladen", "unüberlegt handelnd"], explanation: "Pragmatisch bedeutet, dass man eine Sache sachbezogen, lösungsorientiert und praktisch angeht, statt sich an starre Theorien zu halten." },
  { word: "Substantiierung", ans: "Begründung / Untermauerung", opt: ["Begründung / Untermauerung", "Zweifel", "Abkürzung", "Verallgemeinerung"], explanation: "Substantiierung bezeichnet die Begründung oder Untermauerung einer Behauptung durch handfeste Beweise oder Argumente." },
  { word: "Antipathie", ans: "Abneigung / Widerwille", opt: ["Abneigung / Widerwille", "Zuneigung", "Gleichgültigkeit", "Mitleid"], explanation: "Antipathie ist das psychologische Phänomen einer spontan empfundenen Abneigung oder Feindseligkeit gegenüber jemandem." },
  { word: "Paradoxon", ans: "Scheinwiderspruch / Widersinn", opt: ["Scheinwiderspruch / Widersinn", "Wahrheit", "Gleichung", "Vereinbarung"], explanation: "Ein Paradoxon ist eine Behauptung, die auf den ersten Blick einen unauflösbaren Widerspruch in sich trägt, bei genauerer Analyse aber eine tiefere Wahrheit offenbart." },
  { word: "ambivalent", ans: "zwiespältig / doppeldeutig", opt: ["zwiespältig / doppeldeutig", "eindeutig", "neutral", "entschlossen"], explanation: "Ambivalent beschreibt einen Zustand, in dem gegensätzliche Gefühle oder Gedanken gleichzeitig nebeneinander bestehen." },
  { word: "Quintessenz", ans: "das Wesentliche / der Kern", opt: ["das Wesentliche / der Kern", "die Einleitung", "das Vorurteil", "die Randnotiz"], explanation: "Die Quintessenz ist der wesentliche Gehalt, das Wichtigste oder das Hauptergebnis einer Diskussion, Geschichte oder Theorie." },
  { word: "Hypothese", ans: "unbewiesene Annahme / Vermutung", opt: ["unbewiesene Annahme / Vermutung", "bewiesenes Gesetz", "Forschungsbericht", "Einwand"], explanation: "Eine Hypothese ist eine wissenschaftliche Annahme, die zur Erklärung von Erscheinungen dient, aber noch nicht bewiesen ist." },
  { word: "akkreditieren", ans: "bevollmächtigen / beglaubigen", opt: ["bevollmächtigen / beglaubigen", "ablehnen", "entlassen", "beobachten"], explanation: "Akkreditieren bedeutet, einen Gesandten oder eine Prüfstelle offiziell zuzulassen oder zu beglaubigen." },
  { word: "Denunziation", ans: "Anzeige aus niedrigen Beweggründen / Anschwärzung", opt: ["Anzeige aus niedrigen Beweggründen / Anschwärzung", "faire Kritik", "Zeugenaussage", "Verteidigung"], explanation: "Denunziation ist das Anzeigen von Personen bei einer Behörde aus persönlichen, oft niedrigen Motiven (z.B. Neid, Rache)." },
  { word: "Verifizierung", ans: "Überprüfung der Wahrheit / Nachweis", opt: ["Überprüfung der Wahrheit / Nachweis", "Fälschung", "Wiederholung", "Annahme"], explanation: "Verifizierung bezeichnet die Bestätigung der Richtigkeit einer Hypothese oder Behauptung durch Fakten oder Beweise." },
  { word: "Faksimile", ans: "originalgetreue Nachbildung / Kopie", opt: ["originalgetreue Nachbildung / Kopie", "modernes Kunstwerk", "Steuerdokument", "historisches Buch"], explanation: "Ein Faksimile ist eine buchstaben- und bildgetreue Nachbildung einer historischen Handschrift, Zeichnung oder eines Druckwerks." },
  { word: "Ressentiment", ans: "heimlicher Groll / Vorurteil", opt: ["heimlicher Groll / Vorurteil", "große Freude", "Verständnis", "Vergebung"], explanation: "Ein Ressentiment ist ein auf Vorurteilen oder Neid beruhender, oft unbewusster Groll gegenüber bestimmten Personen oder Gruppen." },
  { word: "sukzessive", ans: "schrittweise / nach und nach", opt: ["schrittweise / nach und nach", "plötzlich", "gleichzeitig", "rückwirkend"], explanation: "Sukzessive beschreibt Vorgänge, die sich allmählich, Schritt für Schritt oder nacheinander vollziehen." }
];

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default {
  id: "deutsch-fremdwoerter",
  name: "Fremdwörter",
  icon: "📚",
  category: "Grammatik",
  description: "Bedeutung von Fremdwörtern und akademischen Begriffen verstehen.",
  
  generateTask(difficulty) {
    let template;
    if (difficulty === "leicht") {
      template = LEICHT_TEMPLATES[randInt(0, LEICHT_TEMPLATES.length - 1)];
    } else if (difficulty === "mittel") {
      template = MITTEL_TEMPLATES[randInt(0, MITTEL_TEMPLATES.length - 1)];
    } else {
      template = SCHWER_TEMPLATES[randInt(0, SCHWER_TEMPLATES.length - 1)];
    }

    const question = `Was bedeutet das Fremdwort "${template.word}"?`;
    const questionHTML = `
      <p style="font-size: 1.15rem; margin-bottom: 20px;">
        Was bedeutet das Fremdwort <strong style="font-size: 1.35rem; color: var(--subject-german); font-family: monospace;">"${template.word}"</strong>?
      </p>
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
      hint: "Überlege, aus welchem Zusammenhang du das Wort kennst oder ob du lateinische/englische Wurzeln ableiten kannst (z. B. to tolerate, to cooperate).",
      solutionSteps: [
        `Die richtige Antwort lautet: <strong>${template.ans}</strong>.`,
        template.explanation
      ],
      difficulty,
      isTextProblem: true,
      inputPlaceholder: "Bedeutung wählen",
      unit: null,
      options: template.opt
    };
  }
};
