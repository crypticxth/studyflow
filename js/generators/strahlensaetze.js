// strahlensaetze.js — Strahlensätze & Ähnlichkeit Generator
// Realschulabschluss Hessen Externenprüfung

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function formatNumber(n) {
  if (Number.isInteger(n)) return String(n);
  const rounded = Math.round(n * 100) / 100;
  if (Number.isInteger(rounded)) return String(rounded);
  return String(rounded).replace('.', ',');
}

function parseUserNumber(input) {
  const cleaned = input.replace(',', '.').replace(/\s/g, '');
  const fracMatch = cleaned.match(/^(-?\d+)\/(\d+)$/);
  if (fracMatch) {
    return parseFloat(fracMatch[1]) / parseFloat(fracMatch[2]);
  }
  return parseFloat(cleaned);
}

function numbersClose(a, b, eps = 0.01) {
  return Math.abs(a - b) < eps;
}

function generateLeicht() {
  // 1. Strahlensatz: ZA/ZA' = ZB/ZB', find missing value
  // Pick which value is missing
  const k = [1.5, 2, 2.5, 3, 4, 5][randInt(0, 5)]; // Streckfaktor
  const ZA = randInt(2, 10);
  const ZAprime = k * ZA;
  const ZB = randInt(2, 10);
  const ZBprime = k * ZB;

  const missingChoice = randInt(1, 4);
  let question, questionHTML, answer, missing, known;

  if (missingChoice === 1) {
    // Missing ZA'
    answer = ZAprime;
    question = `1. Strahlensatz: ZA = ${formatNumber(ZA)} cm, ZB = ${formatNumber(ZB)} cm, ZB' = ${formatNumber(ZBprime)} cm. Berechne ZA'.`;
    questionHTML = `<strong>1. Strahlensatz:</strong><br>ZA = ${formatNumber(ZA)} cm, ZB = ${formatNumber(ZB)} cm, ZB' = ${formatNumber(ZBprime)} cm.<br>Berechne <strong>ZA'</strong>.`;
    missing = "ZA'";
  } else if (missingChoice === 2) {
    // Missing ZB'
    answer = ZBprime;
    question = `1. Strahlensatz: ZA = ${formatNumber(ZA)} cm, ZA' = ${formatNumber(ZAprime)} cm, ZB = ${formatNumber(ZB)} cm. Berechne ZB'.`;
    questionHTML = `<strong>1. Strahlensatz:</strong><br>ZA = ${formatNumber(ZA)} cm, ZA' = ${formatNumber(ZAprime)} cm, ZB = ${formatNumber(ZB)} cm.<br>Berechne <strong>ZB'</strong>.`;
    missing = "ZB'";
  } else if (missingChoice === 3) {
    // Missing ZA
    answer = ZA;
    question = `1. Strahlensatz: ZA' = ${formatNumber(ZAprime)} cm, ZB = ${formatNumber(ZB)} cm, ZB' = ${formatNumber(ZBprime)} cm. Berechne ZA.`;
    questionHTML = `<strong>1. Strahlensatz:</strong><br>ZA' = ${formatNumber(ZAprime)} cm, ZB = ${formatNumber(ZB)} cm, ZB' = ${formatNumber(ZBprime)} cm.<br>Berechne <strong>ZA</strong>.`;
    missing = 'ZA';
  } else {
    // Missing ZB
    answer = ZB;
    question = `1. Strahlensatz: ZA = ${formatNumber(ZA)} cm, ZA' = ${formatNumber(ZAprime)} cm, ZB' = ${formatNumber(ZBprime)} cm. Berechne ZB.`;
    questionHTML = `<strong>1. Strahlensatz:</strong><br>ZA = ${formatNumber(ZA)} cm, ZA' = ${formatNumber(ZAprime)} cm, ZB' = ${formatNumber(ZBprime)} cm.<br>Berechne <strong>ZB</strong>.`;
    missing = 'ZB';
  }

  return {
    question,
    questionHTML,
    checkAnswer(userInput) {
      const val = parseUserNumber(userInput.trim());
      return !isNaN(val) && numbersClose(val, answer);
    },
    getCorrectAnswer() {
      return `${missing} = ${formatNumber(answer)} cm`;
    },
    hint: `1. Strahlensatz: ZA / ZA' = ZB / ZB'. Stelle nach ${missing} um.`,
    solutionSteps: [
      `1. Strahlensatz: ZA / ZA' = ZB / ZB'`,
      `${formatNumber(ZA)} / ${formatNumber(ZAprime)} = ${formatNumber(ZB)} / ${formatNumber(ZBprime)}`,
      `Streckfaktor k = ${formatNumber(k)}`,
      `${missing} = ${formatNumber(answer)} cm`
    ],
    difficulty: 'leicht',
    isTextProblem: false,
    inputPlaceholder: 'Länge eingeben',
    unit: 'cm'
  };
}

function generateMittel() {
  const type = randInt(1, 2);

  if (type === 1) {
    // 2. Strahlensatz: AB / A'B' = ZA / ZA'
    const k = [1.5, 2, 2.5, 3, 4][randInt(0, 4)];
    const AB = randInt(3, 12);
    const ABprime = k * AB;
    const ZA = randInt(4, 15);
    const ZAprime = k * ZA;

    const missingChoice = randInt(1, 2);
    let question, questionHTML, answer, missing;

    if (missingChoice === 1) {
      // Missing A'B'
      answer = ABprime;
      question = `2. Strahlensatz: AB = ${formatNumber(AB)} cm, ZA = ${formatNumber(ZA)} cm, ZA' = ${formatNumber(ZAprime)} cm. Berechne A'B'.`;
      questionHTML = `<strong>2. Strahlensatz:</strong><br>AB = ${formatNumber(AB)} cm, ZA = ${formatNumber(ZA)} cm, ZA' = ${formatNumber(ZAprime)} cm.<br>Berechne <strong>A'B'</strong>.`;
      missing = "A'B'";
    } else {
      // Missing AB
      answer = AB;
      question = `2. Strahlensatz: A'B' = ${formatNumber(ABprime)} cm, ZA = ${formatNumber(ZA)} cm, ZA' = ${formatNumber(ZAprime)} cm. Berechne AB.`;
      questionHTML = `<strong>2. Strahlensatz:</strong><br>A'B' = ${formatNumber(ABprime)} cm, ZA = ${formatNumber(ZA)} cm, ZA' = ${formatNumber(ZAprime)} cm.<br>Berechne <strong>AB</strong>.`;
      missing = 'AB';
    }

    return {
      question,
      questionHTML,
      checkAnswer(userInput) {
        const val = parseUserNumber(userInput.trim());
        return !isNaN(val) && numbersClose(val, answer);
      },
      getCorrectAnswer() {
        return `${missing} = ${formatNumber(answer)} cm`;
      },
      hint: `2. Strahlensatz: AB / A'B' = ZA / ZA'. Stelle nach ${missing} um.`,
      solutionSteps: [
        `2. Strahlensatz: AB / A'B' = ZA / ZA'`,
        `${formatNumber(AB)} / ${formatNumber(ABprime)} = ${formatNumber(ZA)} / ${formatNumber(ZAprime)}`,
        `Streckfaktor k = ZA' / ZA = ${formatNumber(k)}`,
        `${missing} = ${formatNumber(answer)} cm`
      ],
      difficulty: 'mittel',
      isTextProblem: false,
      inputPlaceholder: 'Länge eingeben',
      unit: 'cm'
    };
  } else {
    // Scale factor (Maßstab) problem
    const k = [2, 3, 4, 5, 10][randInt(0, 4)];
    const sideA = randInt(3, 15);
    const sideB = randInt(3, 15);
    const sideAprime = k * sideA;
    const sideBprime = k * sideB;

    const question = `Zwei ähnliche Dreiecke haben den Maßstabsfaktor k = ${k}. Das kleinere Dreieck hat die Seiten a = ${formatNumber(sideA)} cm und b = ${formatNumber(sideB)} cm. Berechne die Seite a' des größeren Dreiecks.`;
    const questionHTML = `<strong>Ähnliche Dreiecke:</strong><br>Zwei ähnliche Dreiecke haben den Maßstabsfaktor k = ${k}. Das kleinere Dreieck hat die Seiten a = ${formatNumber(sideA)} cm und b = ${formatNumber(sideB)} cm.<br>Berechne die Seite <strong>a'</strong> des größeren Dreiecks.`;

    return {
      question,
      questionHTML,
      checkAnswer(userInput) {
        const val = parseUserNumber(userInput.trim());
        return !isNaN(val) && numbersClose(val, sideAprime);
      },
      getCorrectAnswer() {
        return `a' = ${formatNumber(sideAprime)} cm`;
      },
      hint: `Bei ähnlichen Figuren gilt: a' = k · a`,
      solutionSteps: [
        `Maßstabsfaktor k = ${k}`,
        `a' = k · a = ${k} · ${formatNumber(sideA)}`,
        `a' = ${formatNumber(sideAprime)} cm`
      ],
      difficulty: 'mittel',
      isTextProblem: false,
      inputPlaceholder: 'Länge eingeben',
      unit: 'cm'
    };
  }
}

function generateSchwer() {
  const type = randInt(1, 3);

  if (type === 1) {
    // Shadow problem (Schattenaufgabe)
    const personHeight = [1.6, 1.65, 1.7, 1.75, 1.8, 1.85][randInt(0, 5)];
    const shadowPerson = randInt(2, 5);
    const shadowTree = randInt(8, 25);
    // Person/Schatten_Person = Baum/Schatten_Baum
    const treeHeight = (personHeight * shadowTree) / shadowPerson;
    const treeHeightRounded = Math.round(treeHeight * 100) / 100;

    const question = `Eine ${formatNumber(personHeight)} m große Person wirft einen ${formatNumber(shadowPerson)} m langen Schatten. Gleichzeitig wirft ein Baum einen ${formatNumber(shadowTree)} m langen Schatten. Wie hoch ist der Baum?`;
    const questionHTML = `<strong>Schattenaufgabe:</strong><br>Eine ${formatNumber(personHeight)} m große Person wirft einen ${formatNumber(shadowPerson)} m langen Schatten. Gleichzeitig wirft ein Baum einen ${formatNumber(shadowTree)} m langen Schatten.<br>Wie hoch ist der Baum?`;

    return {
      question,
      questionHTML,
      checkAnswer(userInput) {
        const val = parseUserNumber(userInput.trim());
        return !isNaN(val) && numbersClose(val, treeHeightRounded, 0.05);
      },
      getCorrectAnswer() {
        return `${formatNumber(treeHeightRounded)} m`;
      },
      hint: `Strahlensatz: Personhöhe / Schattenlänge Person = Baumhöhe / Schattenlänge Baum`,
      solutionSteps: [
        `Strahlensatz: Personhöhe / Schatten Person = Baumhöhe / Schatten Baum`,
        `${formatNumber(personHeight)} / ${formatNumber(shadowPerson)} = Baumhöhe / ${formatNumber(shadowTree)}`,
        `Baumhöhe = ${formatNumber(personHeight)} · ${formatNumber(shadowTree)} / ${formatNumber(shadowPerson)}`,
        `Baumhöhe = ${formatNumber(personHeight * shadowTree)} / ${formatNumber(shadowPerson)}`,
        `Baumhöhe = ${formatNumber(treeHeightRounded)} m`
      ],
      difficulty: 'schwer',
      isTextProblem: true,
      inputPlaceholder: 'Höhe in m',
      unit: 'm'
    };
  } else if (type === 2) {
    // Map scale problem (Landkarte)
    const scale = [5000, 10000, 25000, 50000, 100000][randInt(0, 4)];
    const realDistKm = randInt(1, 20);
    const realDistCm = realDistKm * 100000; // in cm
    const mapDistCm = realDistCm / scale;
    const mapDistRounded = Math.round(mapDistCm * 10) / 10;

    const question = `Eine Landkarte hat den Maßstab 1:${scale.toLocaleString('de-DE')}. Wie lang ist eine Strecke von ${realDistKm} km auf der Karte (in cm)?`;
    const questionHTML = `<strong>Landkarte:</strong><br>Eine Landkarte hat den Maßstab 1:${scale.toLocaleString('de-DE')}. Wie lang ist eine Strecke von ${realDistKm} km auf der Karte (in cm)?`;

    return {
      question,
      questionHTML,
      checkAnswer(userInput) {
        const val = parseUserNumber(userInput.trim());
        return !isNaN(val) && numbersClose(val, mapDistRounded, 0.15);
      },
      getCorrectAnswer() {
        return `${formatNumber(mapDistRounded)} cm`;
      },
      hint: `Wandle ${realDistKm} km in cm um (× 100.000), dann teile durch den Maßstab ${scale.toLocaleString('de-DE')}.`,
      solutionSteps: [
        `${realDistKm} km = ${realDistKm} · 100.000 cm = ${realDistCm.toLocaleString('de-DE')} cm`,
        `Maßstab 1:${scale.toLocaleString('de-DE')}`,
        `Kartenstrecke = ${realDistCm.toLocaleString('de-DE')} cm ÷ ${scale.toLocaleString('de-DE')}`,
        `Kartenstrecke = ${formatNumber(mapDistRounded)} cm`
      ],
      difficulty: 'schwer',
      isTextProblem: true,
      inputPlaceholder: 'Länge in cm',
      unit: 'cm'
    };
  } else {
    // Spiegelung am See (Lake reflection) – classic Strahlensatz Textaufgabe
    const distPersonToLake = randInt(3, 10); // meters
    const distBergToLake = randInt(200, 1000); // meters
    const eyeHeight = [1.5, 1.6, 1.65, 1.7, 1.75][randInt(0, 4)]; // meters
    // Using Strahlensatz via reflection:
    // eyeHeight / distPersonToLake = bergHeight / distBergToLake
    const bergHeight = (eyeHeight * distBergToLake) / distPersonToLake;
    const bergHeightRounded = Math.round(bergHeight * 10) / 10;

    const question = `Eine Person (Augenhöhe ${formatNumber(eyeHeight)} m) steht ${distPersonToLake} m vom Seeufer entfernt und sieht die Spitze eines Berges im Wasser gespiegelt. Der Berg ist ${distBergToLake} m vom Ufer entfernt. Wie hoch ist der Berg?`;
    const questionHTML = `<strong>Spiegelung am See:</strong><br>Eine Person (Augenhöhe ${formatNumber(eyeHeight)} m) steht ${distPersonToLake} m vom Seeufer entfernt und sieht die Spitze eines Berges im Wasser gespiegelt. Der Berg ist ${distBergToLake} m vom Ufer entfernt.<br>Wie hoch ist der Berg?`;

    return {
      question,
      questionHTML,
      checkAnswer(userInput) {
        const val = parseUserNumber(userInput.trim());
        return !isNaN(val) && numbersClose(val, bergHeightRounded, 0.5);
      },
      getCorrectAnswer() {
        return `${formatNumber(bergHeightRounded)} m`;
      },
      hint: `Strahlensatz mit Spiegelung: Augenhöhe / Abstand Person-Ufer = Berghöhe / Abstand Berg-Ufer`,
      solutionSteps: [
        `Strahlensatz (Spiegelungsgesetz):`,
        `Augenhöhe / Abstand Person = Berghöhe / Abstand Berg`,
        `${formatNumber(eyeHeight)} / ${distPersonToLake} = Berghöhe / ${distBergToLake}`,
        `Berghöhe = ${formatNumber(eyeHeight)} · ${distBergToLake} / ${distPersonToLake}`,
        `Berghöhe = ${formatNumber(eyeHeight * distBergToLake)} / ${distPersonToLake}`,
        `Berghöhe ≈ ${formatNumber(bergHeightRounded)} m`
      ],
      difficulty: 'schwer',
      isTextProblem: true,
      inputPlaceholder: 'Höhe in m',
      unit: 'm'
    };
  }
}

export default {
  id: 'strahlensaetze',
  name: 'Strahlensätze & Ähnlichkeit',
  icon: '🔺',
  category: 'Geometrie',
  description: 'Wende die Strahlensätze an: Verhältnisgleichungen, Maßstab, Schattenaufgaben und ähnliche Figuren.',
  generateTask(difficulty) {
    switch (difficulty) {
      case 'leicht': return generateLeicht();
      case 'mittel': return generateMittel();
      case 'schwer': return generateSchwer();
      default: return generateLeicht();
    }
  }
};
