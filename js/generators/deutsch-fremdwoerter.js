/**
 * German Foreign Words (Fremdwörter) Task Generator
 * Covers: Common foreign words, academic terms, and complex vocabulary for text comprehension.
 */

const LEICHT_TEMPLATES = [
  { word: "tolerieren", ans: "dulden / hinnehmen", opt: ["dulden / hinnehmen", "verbieten", "ignorieren", "unterstützen"], explanation: "Tolerieren kommt vom lateinischen 'tolerare' und bedeutet, etwas zu erdulden, gelten zu lassen oder hinzunehmen." },
  { word: "kooperieren", ans: "zusammenarbeiten", opt: ["zusammenarbeiten", "konkurrieren", "verhandeln", "streiten"], explanation: "Kooperieren bedeutet, gemeinschaftlich zusammenzuarbeiten, um ein gemeinsames Ziel zu erreichen." },
  { word: "korrigieren", ans: "verbessern", opt: ["verbessern", "zerstören", "kopieren", "aufgeben"], explanation: "Korrigieren bedeutet, Fehler in einem Text oder einer Arbeit zu finden und zu verbessern." },
  { word: "integrieren", ans: "einbinden / eingliedern", opt: ["einbinden / eingliedern", "ausschließen", "beobachten", "teilen"], explanation: "Integrieren bedeutet, jemanden oder etwas in ein bestehendes Ganzes oder eine Gruppe einzugliedern." }
];

const MITTEL_TEMPLATES = [
  { word: "redundant", ans: "überflüssig / mehrfach vorhanden", opt: ["überflüssig / mehrfach vorhanden", "wichtig", "fehlerhaft", "selten"], explanation: "Redundant bezeichnet Informationen, die im Überfluss vorhanden sind oder sich wiederholen und somit weggelassen werden können." },
  { word: "äquivalent", ans: "gleichwertig", opt: ["gleichwertig", "gegensätzlich", "unwichtig", "selten"], explanation: "Äquivalent bedeutet, dass zwei Dinge in ihrem Wert, ihrer Bedeutung oder ihrer Wirkung völlig gleichwertig sind." },
  { word: "chronologisch", ans: "in zeitlicher Reihenfolge", opt: ["in zeitlicher Reihenfolge", "nach Wichtigkeit geordnet", "zufällig verteilt", "rückwärts erzählt"], explanation: "Chronologisch bedeutet, dass Ereignisse in der genauen zeitlichen Reihenfolge ihres Ablaufs dargestellt oder geordnet werden." },
  { word: "kompatibel", ans: "zueinander passend", opt: ["zueinander passend", "widersprüchlich", "defekt", "modern"], explanation: "Kompatibel bedeutet, dass verschiedene Geräte, Programme oder auch Menschen gut zueinander passen oder harmonieren." }
];

const SCHWER_TEMPLATES = [
  { word: "implizieren", ans: "mit einschließen / bedeuten", opt: ["mit einschließen / bedeuten", "widerlegen", "erklären", "bezweifeln"], explanation: "Implizieren bedeutet, dass eine Aussage eine andere logisch einschließt, andeutet oder mitbedeutet, ohne es direkt auszusprechen." },
  { word: "Kognition", ans: "das Denken / die Wahrnehmung", opt: ["das Denken / die Wahrnehmung", "das Gefühl / die Emotion", "die Bewegung / Motorik", "die Verdauung"], explanation: "Kognition umfasst alle Prozesse, die mit dem Wahrnehmen, Denken, Erinnern, Erkennen und Lernen eines Organismus zu tun haben." },
  { word: "pragmatisch", ans: "sachbezogen / praktisch orientiert", opt: ["sachbezogen / praktisch orientiert", "theoretisch kompliziert", "emotional geladen", "unüberlegt handelnd"], explanation: "Pragmatisch bedeutet, dass man eine Sache sachbezogen, lösungsorientiert und praktisch angeht, statt sich an starre Theorien zu halten." },
  { word: "Substantiierung", ans: "Begründung / Untermauerung", opt: ["Begründung / Untermauerung", "Zweifel", "Abkürzung", "Verallgemeinerung"], explanation: "Substantiierung bezeichnet die Begründung oder Untermauerung einer Behauptung durch handfeste Beweise oder Argumente." }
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
