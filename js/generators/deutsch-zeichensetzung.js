/**
 * German Punctuation (Zeichensetzung) Task Generator (v4.1)
 * Covers: Kommasetzung bei Haupt- und Nebensätzen, Infinitivgruppen, wörtliche Rede.
 */

const LEICHT_TEMPLATES = [
  {
    text: "Welcher Satz ist bezüglich der Kommasetzung KORREKT?",
    opt: [
      "Weil es stark regnete blieben die Kinder im Haus.",
      "Weil es stark regnete, blieben die Kinder im Haus.",
      "Weil es stark regnete blieben, die Kinder im Haus.",
      "Weil es stark, regnete blieben die Kinder im Haus."
    ],
    ans: "Weil es stark regnete, blieben die Kinder im Haus.",
    explanation: "Nebensätze (hier ein Kausalsatz eingeleitet mit 'Weil') müssen durch ein Komma vom Hauptsatz abgetrennt werden."
  },
  {
    text: "Welcher Satz ist bezüglich der Kommasetzung KORREKT?",
    opt: [
      "Ich glaube dass das Konzert, heute ausfällt.",
      "Ich glaube, dass das Konzert heute ausfällt.",
      "Ich glaube dass, das Konzert heute ausfällt.",
      "Ich glaube dass das Konzert heute, ausfällt."
    ],
    ans: "Ich glaube, dass das Konzert heute ausfällt.",
    explanation: "Der Objektsatz eingeleitet durch die Konjunktion 'dass' muss mit einem Komma vom Hauptsatz ('Ich glaube') getrennt werden."
  },
  {
    text: "Welcher Satz ist bezüglich der Kommasetzung KORREKT?",
    opt: [
      "Er geht heute nicht zur Schule, sondern er bleibt im Bett.",
      "Er geht heute nicht zur Schule sondern, er bleibt im Bett.",
      "Er geht heute nicht zur Schule sondern er bleibt, im Bett.",
      "Er geht heute nicht, zur Schule sondern er bleibt im Bett."
    ],
    ans: "Er geht heute nicht zur Schule, sondern er bleibt im Bett.",
    explanation: "Vor der entgegensetzenden Konjunktion 'sondern' muss immer ein Komma gesetzt werden."
  },
  {
    text: "Welcher Satz ist bezüglich der Kommasetzung KORREKT?",
    opt: [
      "Als wir ankamen, war das Spiel schon vorbei.",
      "Als wir ankamen war das Spiel schon vorbei.",
      "Als wir ankamen war, das Spiel schon vorbei.",
      "Als, wir ankamen war das Spiel schon vorbei."
    ],
    ans: "Als wir ankamen, war das Spiel schon vorbei.",
    explanation: "Der Temporalsatz eingeleitet mit 'Als' ist ein Nebensatz und muss mit einem Komma abgetrennt werden."
  },
  {
    text: "Welcher Satz ist bezüglich der Kommasetzung KORREKT?",
    opt: [
      "Er freut sich, obwohl er die Hausaufgaben noch machen muss.",
      "Er freut sich obwohl er die Hausaufgaben noch machen muss.",
      "Er freut sich obwohl, er die Hausaufgaben noch machen muss.",
      "Er freut sich, obwohl er, die Hausaufgaben noch machen muss."
    ],
    ans: "Er freut sich, obwohl er die Hausaufgaben noch machen muss.",
    explanation: "Die Konjunktion 'obwohl' leitet einen Nebensatz ein und muss mit einem Komma abgetrennt werden."
  },
  {
    text: "Welcher Satz ist bezüglich der Kommasetzung KORREKT?",
    opt: [
      "Wir kaufen Äpfel, Birnen und Kirschen.",
      "Wir kaufen Äpfel Birnen und Kirschen.",
      "Wir kaufen Äpfel, Birnen, und Kirschen.",
      "Wir kaufen, Äpfel Birnen und Kirschen."
    ],
    ans: "Wir kaufen Äpfel, Birnen und Kirschen.",
    explanation: "Bei Aufzählungen werden gleichrangige Wörter durch Kommas getrennt, außer wenn sie durch 'und' verbunden sind."
  }
];

const MITTEL_TEMPLATES = [
  {
    text: "Welcher Satz ist bezüglich der Kommasetzung KORREKT?",
    opt: [
      "Er lernt fleißig um, die schwere Prüfung zu bestehen.",
      "Er lernt fleißig um die schwere Prüfung zu bestehen.",
      "Er lernt fleißig, um die schwere Prüfung zu bestehen.",
      "Er lernt fleißig um die schwere, Prüfung zu bestehen."
    ],
    ans: "Er lernt fleißig, um die schwere Prüfung zu bestehen.",
    explanation: "Infinitivgruppen, die mit 'um', 'ohne', 'statt', 'anstatt' oder 'außer' eingeleitet werden, müssen durch ein Komma abgetrennt werden ('um ... zu bestehen')."
  },
  {
    text: "Welcher Satz ist bezüglich der Kommasetzung KORREKT?",
    opt: [
      "Ohne ein Wort zu sagen, verließ sie wütend den Raum.",
      "Ohne ein Wort zu sagen verließ sie wütend den Raum.",
      "Ohne ein Wort, zu sagen verließ sie wütend den Raum.",
      "Ohne, ein Wort zu sagen verließ sie wütend den Raum."
    ],
    ans: "Ohne ein Wort zu sagen, verließ sie wütend den Raum.",
    explanation: "Hier steht die Infinitivgruppe eingeleitet mit 'ohne' am Anfang des Satzes. Sie muss mit einem Komma abgetrennt werden."
  },
  {
    text: "Welcher Satz ist bezüglich der Kommasetzung KORREKT?",
    opt: [
      "Sie hatte die Absicht, nächstes Jahr nach Japan zu reisen.",
      "Sie hatte die Absicht nächstes Jahr nach Japan zu reisen.",
      "Sie hatte die Absicht, nächstes Jahr nach Japan, zu reisen.",
      "Sie hatte die Absicht nächstes Jahr, nach Japan zu reisen."
    ],
    ans: "Sie hatte die Absicht, nächstes Jahr nach Japan zu reisen.",
    explanation: "Wenn eine Infinitivgruppe von einem Substantiv abhängt (hier: 'die Absicht'), muss sie durch ein Komma abgetrennt werden."
  },
  {
    text: "Welcher Satz ist bezüglich der Kommasetzung KORREKT?",
    opt: [
      "Sie versuchte, das schwere Rätsel alleine zu lösen.",
      "Sie versuchte das schwere Rätsel alleine zu lösen.",
      "Sie versuchte, das schwere Rätsel alleine, zu lösen.",
      "Sie versuchte das schwere Rätsel, alleine zu lösen."
    ],
    ans: "Sie versuchte, das schwere Rätsel alleine zu lösen.",
    explanation: "Die Infinitivgruppe hängt von einem Verb ab ('versuchen'). Sie kann durch ein Komma abgetrennt werden, um die Gliederung des Satzes zu verdeutlichen (empfohlen)."
  },
  {
    text: "Welcher Satz ist bezüglich der Kommasetzung KORREKT?",
    opt: [
      "Statt zu arbeiten, las er lieber ein Comic.",
      "Statt zu arbeiten las er lieber ein Comic.",
      "Statt, zu arbeiten las er lieber ein Comic.",
      "Statt zu arbeiten las er lieber, ein Comic."
    ],
    ans: "Statt zu arbeiten, las er lieber ein Comic.",
    explanation: "Infinitivgruppen, die mit 'statt' eingeleitet werden, müssen durch ein Komma abgetrennt werden."
  },
  {
    text: "Welcher Satz ist bezüglich der Kommasetzung KORREKT?",
    opt: [
      "Es ist ungesund, den ganzen Tag nur Limonade zu trinken.",
      "Es ist ungesund den ganzen Tag nur Limonade zu trinken.",
      "Es ist ungesund, den ganzen Tag nur Limonade, zu trinken.",
      "Es ist ungesund den ganzen Tag, nur Limonade zu trinken."
    ],
    ans: "Es ist ungesund, den ganzen Tag nur Limonade zu trinken.",
    explanation: "Wenn eine Infinitivgruppe durch ein hinweisendes Wort (hier das Korrelat 'Es') angekündigt wird, muss sie durch ein Komma abgetrennt werden."
  }
];

const SCHWER_TEMPLATES = [
  {
    text: "Welche Zeichensetzung bei der wörtlichen (direkten) Rede ist KORREKT?",
    opt: [
      "Er rief: „Komm schnell her!“, und rannte los.",
      "Er rief: „Komm schnell her! und rannte los.“",
      "Er rief: „Komm schnell her“, und rannte los.",
      "Er rief: „Komm schnell her!“ und rannte los."
    ],
    ans: "Er rief: „Komm schnell her!“, und rannte los.",
    explanation: "Bei eingeschobener oder nachgestellter wörtlicher Rede mit Ausrufe- oder Fragezeichen wird das Komma nach dem abschließenden Anführungszeichen gesetzt."
  },
  {
    text: "Welcher Satz ist bezüglich der Kommasetzung KORREKT?",
    opt: [
      "Das Auto, ein roter Sportwagen fuhr schnell um die Ecke.",
      "Das Auto ein roter Sportwagen, fuhr schnell um die Ecke.",
      "Das Auto, ein roter Sportwagen, fuhr schnell um die Ecke.",
      "Das Auto, ein roter, Sportwagen fuhr schnell um die Ecke."
    ],
    ans: "Das Auto, ein roter Sportwagen, fuhr schnell um die Ecke.",
    explanation: "Eine Apposition (Einschub/Beisatz zur genaueren Beschreibung, hier: 'ein roter Sportwagen') wird auf beiden Seiten durch Kommas abgetrennt."
  },
  {
    text: "Welcher Satz ist bezüglich der Kommasetzung KORREKT?",
    opt: [
      "Die Frau, die dort steht, und mit dem Mann spricht ist meine Tante.",
      "Die Frau, die dort steht und mit dem Mann spricht, ist meine Tante.",
      "Die Frau die dort steht, und mit dem Mann spricht, ist meine Tante.",
      "Die Frau, die dort steht und mit dem Mann spricht ist, meine Tante."
    ],
    ans: "Die Frau, die dort steht und mit dem Mann spricht, ist meine Tante.",
    explanation: "Zwei gleichrangige Relativsätze, die mit 'und' verbunden sind ('die dort steht' und 'mit dem Mann spricht'), erhalten dazwischen kein Komma. Der gesamte Relativkomplex wird jedoch vorne und hinten durch Kommas abgetrennt."
  },
  {
    text: "Welcher Satz ist bezüglich der Kommasetzung KORREKT?",
    opt: [
      "„Ich komme morgen“, sagte er, „und bringe das Buch mit.“",
      "„Ich komme morgen“ sagte er „und bringe das Buch mit.“",
      "„Ich komme morgen,“ sagte er, „und bringe das Buch mit.“",
      "„Ich komme morgen“, sagte er „und bringe das Buch mit.“"
    ],
    ans: "„Ich komme morgen“, sagte er, „und bringe das Buch mit.“",
    explanation: "Bei einem eingeschobenen Begleitsatz der wörtlichen Rede wird dieser auf beiden Seiten durch Komma abgetrennt. Nach der wörtlichen Rede steht das Komma nach dem Anführungszeichen."
  },
  {
    text: "Welcher Satz ist bezüglich der Kommasetzung KORREKT?",
    opt: [
      "Herr Meier, unser neuer Klassenlehrer, unterrichtet Chemie.",
      "Herr Meier unser neuer Klassenlehrer, unterrichtet Chemie.",
      "Herr Meier, unser neuer Klassenlehrer unterrichtet Chemie.",
      "Herr Meier unser neuer Klassenlehrer unterrichtet Chemie."
    ],
    ans: "Herr Meier, unser neuer Klassenlehrer, unterrichtet Chemie.",
    explanation: "Eine Apposition (Beisatz) wie 'unser neuer Klassenlehrer' muss auf beiden Seiten durch Kommas umschlossen werden."
  },
  {
    text: "Welcher Satz ist bezüglich der Kommasetzung KORREKT?",
    opt: [
      "Je schneller wir rennen, desto eher kommen wir an.",
      "Je schneller wir rennen desto eher kommen wir an.",
      "Je schneller wir rennen, desto eher, kommen wir an.",
      "Je schneller, wir rennen desto eher kommen wir an."
    ],
    ans: "Je schneller wir rennen, desto eher kommen wir an.",
    explanation: "Bei der mehrteiligen Konjunktion 'je ... desto' werden die Teilsätze durch ein Komma getrennt."
  }
];

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default {
  id: "deutsch-zeichensetzung",
  name: "Zeichensetzung",
  icon: "💬",
  category: "Zeichensetzung",
  description: "Richtige Kommasetzung bei Nebensätzen, Infinitiven und wörtlicher Rede.",
  
  generateTask(difficulty) {
    let template;
    if (difficulty === "leicht") {
      template = LEICHT_TEMPLATES[randInt(0, LEICHT_TEMPLATES.length - 1)];
    } else if (difficulty === "mittel") {
      template = MITTEL_TEMPLATES[randInt(0, MITTEL_TEMPLATES.length - 1)];
    } else {
      template = SCHWER_TEMPLATES[randInt(0, SCHWER_TEMPLATES.length - 1)];
    }

    const question = `${template.text}\n\n${template.opt.map((o, idx) => `${String.fromCharCode(65 + idx)}) ${o}`).join("\n")}`;
    const questionHTML = `
      <p style="font-size: 1.15rem; margin-bottom: 20px;">${escapeHtml(template.text)}</p>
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
      hint: difficulty === "leicht" ? "Achte auf Konjunktionen wie 'weil', 'dass' oder 'sondern' und wo das Komma hingehört." :
            difficulty === "mittel" ? "Suche nach der Infinitivkonstruktion mit 'zu' und ob sie mit 'um', 'ohne', etc. eingeleitet wird." :
            "Prüfe Beisätze (Appositionen) oder wie Nebensätze, die mit 'und' verknüpft sind, abgetrennt werden müssen.",
      solutionSteps: [
        `Der korrekte Satz lautet: <br><strong style="color: var(--success); font-size: 1.1rem;">"${template.ans}"</strong>`,
        template.explanation
      ],
      difficulty,
      isTextProblem: true,
      inputPlaceholder: "Satz auswählen",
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
