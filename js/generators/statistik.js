// Statistik – Statistische Kenngrößen
// Realschulabschluss Hessen Externenprüfung

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function parseAnswer(input) {
  return parseFloat(input.replace(',', '.').trim());
}

function checkWithTolerance(userInput, correct, tolerance = 0.01) {
  const parsed = parseAnswer(userInput);
  if (isNaN(parsed)) return false;
  return Math.abs(parsed - correct) <= tolerance;
}

function roundDisplay(val) {
  return parseFloat(val.toFixed(2));
}

/**
 * Generate a realistic dataset of the given type
 */
function generateDataset(type, count) {
  const generators = {
    noten: () => randInt(1, 6),
    punkte: () => randInt(20, 100),
    temperatur: () => randInt(-5, 35),
    gewicht: () => randInt(40, 95),
    groesse: () => randInt(150, 195),
    zeiten: () => randInt(10, 60),
  };

  const gen = generators[type] || generators.punkte;
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push(gen());
  }
  return data;
}

function mean(data) {
  return data.reduce((sum, v) => sum + v, 0) / data.length;
}

function median(data) {
  const sorted = [...data].sort((a, b) => a - b);
  const n = sorted.length;
  if (n % 2 === 1) {
    return sorted[Math.floor(n / 2)];
  }
  return (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
}

function mode(data) {
  const freq = {};
  data.forEach(v => { freq[v] = (freq[v] || 0) + 1; });
  const maxFreq = Math.max(...Object.values(freq));
  const modes = Object.keys(freq).filter(k => freq[k] === maxFreq).map(Number);
  return modes;
}

function range(data) {
  return Math.max(...data) - Math.min(...data);
}

function generateLeicht() {
  const tasks = [
    () => {
      // Mittelwert von Noten
      const count = randInt(5, 8);
      const data = generateDataset('noten', count);
      const avg = mean(data);
      const sum = data.reduce((s, v) => s + v, 0);
      return {
        question: `Berechne den Mittelwert (arithmetisches Mittel) der folgenden Noten: ${data.join(', ')}.`,
        questionHTML: `Berechne den <strong>Mittelwert</strong> (arithmetisches Mittel) der folgenden Noten:<br><strong>${data.join(', ')}</strong>`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, avg, 0.02); },
        getCorrectAnswer() { return `${roundDisplay(avg)}`; },
        hint: 'Mittelwert = Summe aller Werte ÷ Anzahl der Werte.',
        solutionSteps: [
          `Werte: ${data.join(', ')}`,
          `Summe: ${data.join(' + ')} = ${sum}`,
          `Anzahl: ${count}`,
          `Mittelwert: ${sum} ÷ ${count} = ${roundDisplay(avg)}`
        ],
        difficulty: 'leicht',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: null
      };
    },
    () => {
      // Mittelwert von Punktzahlen
      const count = randInt(4, 7);
      const data = generateDataset('punkte', count);
      const avg = mean(data);
      const sum = data.reduce((s, v) => s + v, 0);
      return {
        question: `In einer Klassenarbeit hat ein Schüler folgende Punkte erreicht: ${data.join(', ')}. Berechne den Durchschnitt.`,
        questionHTML: `In einer Klassenarbeit hat ein Schüler folgende Punkte erreicht:<br><strong>${data.join(', ')}</strong><br>Berechne den <strong>Durchschnitt</strong>.`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, avg, 0.02); },
        getCorrectAnswer() { return `${roundDisplay(avg)}`; },
        hint: 'Durchschnitt = Summe aller Punkte ÷ Anzahl der Tests.',
        solutionSteps: [
          `Punkte: ${data.join(', ')}`,
          `Summe: ${sum}`,
          `Anzahl: ${count}`,
          `Durchschnitt: ${sum} ÷ ${count} = ${roundDisplay(avg)}`
        ],
        difficulty: 'leicht',
        isTextProblem: true,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: null
      };
    },
    () => {
      // Mittelwert von Temperaturen
      const count = randInt(5, 7);
      const data = generateDataset('temperatur', count);
      const avg = mean(data);
      const sum = data.reduce((s, v) => s + v, 0);
      return {
        question: `Die Tageshöchsttemperaturen einer Woche waren: ${data.join('°C, ')}°C. Berechne die Durchschnittstemperatur.`,
        questionHTML: `Die Tageshöchsttemperaturen einer Woche waren:<br><strong>${data.join('°C, ')}°C</strong><br>Berechne die <strong>Durchschnittstemperatur</strong>.`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, avg, 0.02); },
        getCorrectAnswer() { return `${roundDisplay(avg)}°C`; },
        hint: 'Mittelwert = Summe aller Temperaturen ÷ Anzahl der Tage.',
        solutionSteps: [
          `Temperaturen: ${data.join(', ')}`,
          `Summe: ${sum}`,
          `Anzahl: ${count}`,
          `Durchschnitt: ${sum} ÷ ${count} = ${roundDisplay(avg)}°C`
        ],
        difficulty: 'leicht',
        isTextProblem: true,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: '°C'
      };
    }
  ];

  return tasks[randInt(0, tasks.length - 1)]();
}

function generateMittel() {
  const tasks = [
    () => {
      // Median (ungerade Anzahl)
      const count = randInt(3, 5) * 2 + 1; // 7, 9, 11
      const data = generateDataset('punkte', count);
      const med = median(data);
      const sorted = [...data].sort((a, b) => a - b);
      return {
        question: `Bestimme den Median der folgenden Daten: ${data.join(', ')}.`,
        questionHTML: `Bestimme den <strong>Median</strong> der folgenden Daten:<br><strong>${data.join(', ')}</strong>`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, med, 0.02); },
        getCorrectAnswer() { return `${roundDisplay(med)}`; },
        hint: 'Sortiere die Daten der Größe nach. Der Median ist der mittlere Wert.',
        solutionSteps: [
          `Daten sortiert: ${sorted.join(', ')}`,
          `Anzahl: ${count} (ungerade)`,
          `Position des Medians: ${Math.ceil(count / 2)}. Wert`,
          `Median = ${med}`
        ],
        difficulty: 'mittel',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: null
      };
    },
    () => {
      // Median (gerade Anzahl)
      const count = randInt(3, 5) * 2; // 6, 8, 10
      const data = generateDataset('punkte', count);
      const med = median(data);
      const sorted = [...data].sort((a, b) => a - b);
      const mid1 = sorted[count / 2 - 1];
      const mid2 = sorted[count / 2];
      return {
        question: `Bestimme den Median der folgenden Daten: ${data.join(', ')}.`,
        questionHTML: `Bestimme den <strong>Median</strong> der folgenden Daten:<br><strong>${data.join(', ')}</strong>`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, med, 0.02); },
        getCorrectAnswer() { return `${roundDisplay(med)}`; },
        hint: 'Sortiere die Daten. Bei gerader Anzahl: Median = Durchschnitt der beiden mittleren Werte.',
        solutionSteps: [
          `Daten sortiert: ${sorted.join(', ')}`,
          `Anzahl: ${count} (gerade)`,
          `Mittlere Werte: ${mid1} und ${mid2}`,
          `Median = (${mid1} + ${mid2}) ÷ 2 = ${roundDisplay(med)}`
        ],
        difficulty: 'mittel',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: null
      };
    },
    () => {
      // Spannweite
      const count = randInt(6, 10);
      const data = generateDataset('temperatur', count);
      const r = range(data);
      const sorted = [...data].sort((a, b) => a - b);
      return {
        question: `Bestimme die Spannweite der folgenden Temperaturdaten: ${data.join('°C, ')}°C.`,
        questionHTML: `Bestimme die <strong>Spannweite</strong> der folgenden Temperaturdaten:<br><strong>${data.join('°C, ')}°C</strong>`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, r, 0.01); },
        getCorrectAnswer() { return `${r}°C`; },
        hint: 'Spannweite = größter Wert − kleinster Wert.',
        solutionSteps: [
          `Daten sortiert: ${sorted.join(', ')}`,
          `Größter Wert: ${Math.max(...data)}`,
          `Kleinster Wert: ${Math.min(...data)}`,
          `Spannweite: ${Math.max(...data)} − ${Math.min(...data)} = ${r}°C`
        ],
        difficulty: 'mittel',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: '°C'
      };
    },
    () => {
      // Modalwert
      // Ensure there's a clear mode
      const baseData = generateDataset('noten', 6);
      const modeVal = baseData[randInt(0, baseData.length - 1)];
      // Add the mode value 2 more times to make it clearly the mode
      baseData.push(modeVal, modeVal);
      // Shuffle
      for (let i = baseData.length - 1; i > 0; i--) {
        const j = randInt(0, i);
        [baseData[i], baseData[j]] = [baseData[j], baseData[i]];
      }
      const modes = mode(baseData);
      const mainMode = modes.length === 1 ? modes[0] : modeVal;
      return {
        question: `Bestimme den Modalwert (häufigsten Wert) der folgenden Noten: ${baseData.join(', ')}.`,
        questionHTML: `Bestimme den <strong>Modalwert</strong> (häufigsten Wert) der folgenden Noten:<br><strong>${baseData.join(', ')}</strong>`,
        checkAnswer(userInput) {
          const parsed = parseAnswer(userInput);
          if (isNaN(parsed)) return false;
          return modes.includes(parsed);
        },
        getCorrectAnswer() { return `${mainMode}`; },
        hint: 'Der Modalwert ist der Wert, der am häufigsten vorkommt.',
        solutionSteps: [
          `Daten: ${baseData.join(', ')}`,
          (() => {
            const freq = {};
            baseData.forEach(v => { freq[v] = (freq[v] || 0) + 1; });
            return 'Häufigkeiten: ' + Object.entries(freq).map(([k, v]) => `${k} → ${v}×`).join(', ');
          })(),
          `Modalwert: ${mainMode} (kommt am häufigsten vor)`
        ],
        difficulty: 'mittel',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: null
      };
    }
  ];

  return tasks[randInt(0, tasks.length - 1)]();
}

function generateSchwer() {
  const tasks = [
    () => {
      // Gewichteter Mittelwert
      const faecher = ['Mathematik', 'Deutsch', 'Englisch'];
      const noten = [randInt(1, 5), randInt(1, 5), randInt(1, 5)];
      const gewichte = [2, 2, 1];
      const gewichteteSumme = noten[0] * gewichte[0] + noten[1] * gewichte[1] + noten[2] * gewichte[2];
      const summeGewichte = gewichte.reduce((s, v) => s + v, 0);
      const gewMittel = gewichteteSumme / summeGewichte;
      return {
        question: `Ein Schüler hat folgende Noten: Mathematik ${noten[0]} (doppelt gewichtet), Deutsch ${noten[1]} (doppelt gewichtet), Englisch ${noten[2]} (einfach gewichtet). Berechne den gewichteten Notendurchschnitt.`,
        questionHTML: `Noten: <strong>Mathematik ${noten[0]}</strong> (×2), <strong>Deutsch ${noten[1]}</strong> (×2), <strong>Englisch ${noten[2]}</strong> (×1). Berechne den <strong>gewichteten Durchschnitt</strong>.`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, gewMittel, 0.02); },
        getCorrectAnswer() { return `${roundDisplay(gewMittel)}`; },
        hint: 'Gewichteter Mittelwert = Summe(Note · Gewicht) ÷ Summe(Gewichte).',
        solutionSteps: [
          `${faecher[0]}: ${noten[0]} × ${gewichte[0]} = ${noten[0] * gewichte[0]}`,
          `${faecher[1]}: ${noten[1]} × ${gewichte[1]} = ${noten[1] * gewichte[1]}`,
          `${faecher[2]}: ${noten[2]} × ${gewichte[2]} = ${noten[2] * gewichte[2]}`,
          `Gewichtete Summe: ${gewichteteSumme}`,
          `Summe der Gewichte: ${summeGewichte}`,
          `Gewichteter Durchschnitt: ${gewichteteSumme} ÷ ${summeGewichte} = ${roundDisplay(gewMittel)}`
        ],
        difficulty: 'schwer',
        isTextProblem: true,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: null
      };
    },
    () => {
      // Relative Häufigkeit
      const gesamt = randInt(20, 50);
      const ereignisName = ['eine 6 gewürfelt', 'Kopf geworfen', 'eine rote Kugel gezogen'][randInt(0, 2)];
      const absolut = randInt(3, Math.floor(gesamt * 0.6));
      const relativ = absolut / gesamt;
      return {
        question: `Bei ${gesamt} Versuchen wurde ${absolut} Mal ${ereignisName}. Berechne die relative Häufigkeit. Runde auf zwei Dezimalstellen.`,
        questionHTML: `Bei <strong>${gesamt}</strong> Versuchen wurde <strong>${absolut}</strong> Mal ${ereignisName}. Berechne die <strong>relative Häufigkeit</strong>. <em>Runde auf zwei Dezimalstellen.</em>`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, relativ, 0.005); },
        getCorrectAnswer() { return `${roundDisplay(relativ)} (${roundDisplay(relativ * 100)}%)`; },
        hint: 'Relative Häufigkeit = absolute Häufigkeit ÷ Gesamtanzahl der Versuche.',
        solutionSteps: [
          'Relative Häufigkeit = absolute Häufigkeit ÷ Gesamtanzahl',
          `h(E) = ${absolut} ÷ ${gesamt}`,
          `h(E) = ${roundDisplay(relativ)}`,
          `Das entspricht ${roundDisplay(relativ * 100)}%.`
        ],
        difficulty: 'schwer',
        isTextProblem: true,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: null
      };
    },
    () => {
      // Kombinationsaufgabe: Mittelwert, Median, Spannweite
      const count = randInt(7, 11);
      const data = generateDataset('punkte', count);
      const avg = mean(data);
      const med = median(data);
      const r = range(data);
      const sorted = [...data].sort((a, b) => a - b);

      // Ask for the median
      return {
        question: `Gegeben sind die Punktzahlen: ${data.join(', ')}. Der Mittelwert ist ${roundDisplay(avg)} und die Spannweite ist ${r}. Bestimme den Median.`,
        questionHTML: `Punktzahlen: <strong>${data.join(', ')}</strong><br>Mittelwert: ${roundDisplay(avg)}, Spannweite: ${r}<br>Bestimme den <strong>Median</strong>.`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, med, 0.02); },
        getCorrectAnswer() { return `${roundDisplay(med)}`; },
        hint: 'Sortiere die Daten der Größe nach und finde den mittleren Wert.',
        solutionSteps: [
          `Daten sortiert: ${sorted.join(', ')}`,
          `Anzahl: ${count}`,
          ...(count % 2 === 1
            ? [`Position: ${Math.ceil(count / 2)}. Wert`, `Median = ${med}`]
            : [`Mittlere Positionen: ${count / 2}. und ${count / 2 + 1}. Wert`,
              `Mittlere Werte: ${sorted[count / 2 - 1]} und ${sorted[count / 2]}`,
              `Median = (${sorted[count / 2 - 1]} + ${sorted[count / 2]}) ÷ 2 = ${roundDisplay(med)}`]
          )
        ],
        difficulty: 'schwer',
        isTextProblem: false,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: null
      };
    },
    () => {
      // Textaufgabe: Durchschnitt verbessern
      const bisherige = generateDataset('noten', 4);
      const aktuellerSchnitt = mean(bisherige);
      const zielSchnitt = Math.max(1, Math.floor(aktuellerSchnitt) - 1) + 0.5; // Target a better average
      const benoetigteNote = zielSchnitt * 5 - bisherige.reduce((s, v) => s + v, 0);
      const benoetigtGerundet = Math.max(1, Math.min(6, Math.ceil(benoetigteNote)));

      // Recalculate with a feasible target
      const sumBisher = bisherige.reduce((s, v) => s + v, 0);
      const zielNote = randInt(1, 3);
      const neuerSchnitt = (sumBisher + zielNote) / 5;

      return {
        question: `Lisa hat bisher die Noten ${bisherige.join(', ')} in Mathe. In der nächsten Arbeit schreibt sie eine ${zielNote}. Wie ist ihr neuer Notendurchschnitt? Runde auf zwei Dezimalstellen.`,
        questionHTML: `Lisa hat bisher die Noten <strong>${bisherige.join(', ')}</strong> in Mathe. In der nächsten Arbeit schreibt sie eine <strong>${zielNote}</strong>. Wie ist ihr <strong>neuer Durchschnitt</strong>? <em>Runde auf zwei Dezimalstellen.</em>`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, neuerSchnitt, 0.02); },
        getCorrectAnswer() { return `${roundDisplay(neuerSchnitt)}`; },
        hint: 'Addiere die neue Note zu den bisherigen und teile durch die neue Gesamtanzahl.',
        solutionSteps: [
          `Bisherige Noten: ${bisherige.join(', ')} → Summe = ${sumBisher}`,
          `Neue Note: ${zielNote}`,
          `Neue Summe: ${sumBisher} + ${zielNote} = ${sumBisher + zielNote}`,
          `Neue Anzahl: 5`,
          `Neuer Durchschnitt: ${sumBisher + zielNote} ÷ 5 = ${roundDisplay(neuerSchnitt)}`
        ],
        difficulty: 'schwer',
        isTextProblem: true,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: null
      };
    },
    () => {
      // Textaufgabe: Umfrage-Auswertung
      const total = randInt(25, 40);
      const ja = randInt(8, total - 8);
      const nein = total - ja;
      const relJa = ja / total;
      const relNein = nein / total;

      return {
        question: `In einer Umfrage wurden ${total} Schüler befragt. ${ja} Schüler antworteten mit "Ja". Wie groß ist die relative Häufigkeit für "Ja"? Runde auf zwei Dezimalstellen.`,
        questionHTML: `In einer Umfrage wurden <strong>${total}</strong> Schüler befragt. <strong>${ja}</strong> antworteten mit "Ja". Wie groß ist die <strong>relative Häufigkeit</strong> für "Ja"? <em>Runde auf zwei Dezimalstellen.</em>`,
        checkAnswer(userInput) { return checkWithTolerance(userInput, relJa, 0.005); },
        getCorrectAnswer() { return `${roundDisplay(relJa)} (${roundDisplay(relJa * 100)}%)`; },
        hint: 'Relative Häufigkeit = Anzahl "Ja" ÷ Gesamtanzahl.',
        solutionSteps: [
          `Anzahl "Ja": ${ja}`,
          `Gesamtanzahl: ${total}`,
          `Relative Häufigkeit: ${ja} ÷ ${total} = ${roundDisplay(relJa)}`,
          `Das entspricht ${roundDisplay(relJa * 100)}%.`
        ],
        difficulty: 'schwer',
        isTextProblem: true,
        inputPlaceholder: 'Ergebnis eingeben',
        unit: null
      };
    }
  ];

  return tasks[randInt(0, tasks.length - 1)]();
}

export default {
  id: 'statistik',
  name: 'Statistik',
  icon: '📉',
  category: 'Stochastik',
  description: 'Statistische Kenngrößen: Mittelwert, Median, Modalwert, Spannweite, gewichteter Durchschnitt und relative Häufigkeit.',
  generateTask(difficulty) {
    switch (difficulty) {
      case 'leicht': return generateLeicht();
      case 'mittel': return generateMittel();
      case 'schwer': return generateSchwer();
      default: return generateLeicht();
    }
  }
};
