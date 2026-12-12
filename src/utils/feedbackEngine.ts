import {
  AssessmentItem,
  DokLevel,
  FormativeFeedbackReport,
  RankTier,
  StudentProgress,
} from '../types/lesson';

export const RANK_TIERS: RankTier[] = [
  {
    id: 1,
    title: 'Explorator optic',
    minPercent: 0,
    maxPercent: 24,
    description: 'Identifici componentele de bază ale globului ocular și mediile transparente.',
  },
  {
    id: 2,
    title: 'Analist retinian',
    minPercent: 25,
    maxPercent: 54,
    description: 'Corelezi structura retinei și acomodarea cristalinului cu formarea imaginii.',
  },
  {
    id: 3,
    title: 'Specialist neuro-vizual',
    minPercent: 55,
    maxPercent: 84,
    description: 'Explici fotochimia vederii, decusația optică și mecanismele reflexelor pupilare.',
  },
  {
    id: 4,
    title: 'Maestru al analizatorului vizual',
    minPercent: 85,
    maxPercent: 100,
    description: 'Aplici raționamentul clinic și experimental la nivel de performanță (DOK 3).',
  },
];

/**
 * Normalize Romanian text for deterministic open-ended validation
 * while still supporting exact diacritics or keyboard approximations.
 */
export function normalizeRomanianText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[șş]/g, 's')
    .replace(/[țţ]/g, 't')
    .replace(/[ăâ]/g, 'a')
    .replace(/[î]/g, 'i')
    .replace(/[^a-z0-9\s+-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function validateConceptGroups(
  userInput: string,
  groups: { label: string; keywords: string[] }[]
): { isValid: boolean; matchedLabels: string[]; missingLabels: string[] } {
  const normalized = normalizeRomanianText(userInput);
  const matchedLabels: string[] = [];
  const missingLabels: string[] = [];

  for (const group of groups) {
    const hasMatch = group.keywords.some((kw) => {
      const normKw = normalizeRomanianText(kw);
      return normalized.includes(normKw);
    });
    if (hasMatch) {
      matchedLabels.push(group.label);
    } else {
      missingLabels.push(group.label);
    }
  }

  return {
    isValid: missingLabels.length === 0 && groups.length > 0,
    matchedLabels,
    missingLabels,
  };
}

/**
 * Deterministic Fisher-Yates shuffle seeded per item ID + session salt
 * so options do not sit in predictable A/B/C/D positions.
 */
export function getShuffledOptionOrder(itemId: string, optionCount: number, seedOffset = 17): number[] {
  const indices = Array.from({ length: optionCount }, (_, i) => i);
  let seed = seedOffset;
  for (let i = 0; i < itemId.length; i++) {
    seed = (seed * 31 + itemId.charCodeAt(i)) % 2147483647;
  }

  for (let i = indices.length - 1; i > 0; i--) {
    seed = (seed * 48271) % 2147483647;
    const j = seed % (i + 1);
    const tmp = indices[i];
    indices[i] = indices[j];
    indices[j] = tmp;
  }
  return indices;
}

export function calculateOverallProgress(
  progress: StudentProgress,
  items: AssessmentItem[]
): {
  overallPercent: number;
  correctCount: number;
  totalItems: number;
  simulationBonusCount: number;
  rank: RankTier;
} {
  const totalItems = items.length;
  const correctCount = items.filter((it) => progress.answers[it.id]?.isCorrect).length;

  // Weight: 75% calibrated DOK assessments (27 items), 25% hands-on interactive exploration
  const assessmentScore = totalItems > 0 ? (correctCount / totalItems) * 75 : 0;

  const exploredScore = Math.min(progress.exploredStructures.length, 8) / 8;
  const opticsScore = Math.min(progress.testedConditions.length, 3) / 3;
  const lesionScore = Math.min(progress.testedLesions.length, 3) / 3;
  const labScore = Math.min(progress.completedLabSteps.length, 4) / 4;
  const caseScore = Math.min(progress.solvedClinicalCases.length, 3) / 3;

  const simulationBonusCount =
    (progress.exploredStructures.length >= 4 ? 1 : 0) +
    (progress.testedConditions.length >= 2 ? 1 : 0) +
    (progress.testedLesions.length >= 2 ? 1 : 0) +
    (progress.completedLabSteps.length >= 2 ? 1 : 0) +
    (progress.solvedClinicalCases.length >= 1 ? 1 : 0);

  const practicalScore =
    ((exploredScore + opticsScore + lesionScore + labScore + caseScore) / 5) * 25;

  const overallPercent = Math.min(100, Math.round(assessmentScore + practicalScore));

  const rank =
    [...RANK_TIERS]
      .reverse()
      .find((tier) => overallPercent >= tier.minPercent) ?? RANK_TIERS[0];

  return {
    overallPercent,
    correctCount,
    totalItems,
    simulationBonusCount,
    rank,
  };
}

export function generateFormativeFeedback(
  progress: StudentProgress,
  items: AssessmentItem[]
): FormativeFeedbackReport {
  const { overallPercent, rank } = calculateOverallProgress(progress, items);

  const dokLevels: DokLevel[] = [1, 2, 3];
  const dokBreakdown = dokLevels.map((dok) => {
    const subset = items.filter((i) => i.dok === dok);
    const correct = subset.filter((i) => progress.answers[i.id]?.isCorrect).length;
    const total = subset.length;
    const percent = total > 0 ? Math.round((correct / total) * 100) : 0;
    return { dok, correct, total, percent };
  });

  const m1Items = items.filter((i) => i.moduleId === 'modul1');
  const m2Items = items.filter((i) => i.moduleId === 'modul2');
  const m3Items = items.filter((i) => i.moduleId === 'modul3');

  const m1Correct = m1Items.filter((i) => progress.answers[i.id]?.isCorrect).length;
  const m2Correct = m2Items.filter((i) => progress.answers[i.id]?.isCorrect).length;
  const m3Correct = m3Items.filter((i) => progress.answers[i.id]?.isCorrect).length;

  const glowPoints: string[] = [];
  const growSteps: string[] = [];

  // Hattie & Timperley + Black & Wiliam + Sadler + Berger + Dweck deterministic evaluation
  if (progress.exploredStructures.length >= 5) {
    glowPoints.push(
      `Ai cartografiat ${progress.exploredStructures.length} structuri oculare pe secțiunea anatomică, consolidând diferențierea celor trei tunici și a mediilor refringente (competența 1.1).`
    );
  }
  if (m1Correct >= 6) {
    glowPoints.push(
      `Stăpânești mecanismul acomodării cristalinului și corecția optică a viciilor de refracție (${m1Correct}/9 itemi rezolvați corect în Modulul 1).`
    );
  }
  if (m2Correct >= 6 || progress.testedLesions.length >= 3) {
    glowPoints.push(
      `Demonstrezi înțelegere riguroasă a fotochimiei rodopsinei și a decusației parțiale la nivelul chiasmei optice (competența 2.1 și 3.1).`
    );
  }
  if (progress.solvedClinicalCases.length >= 2 || m3Correct >= 6) {
    glowPoints.push(
      `Ai aplicat raționamentul clinic și farmacologic în interpretarea reflexului pupilar și a cazurilor de patologie vizuală (competențele 4.1–5.2).`
    );
  }
  if (glowPoints.length === 0) {
    glowPoints.push(
      'Ai făcut primul pas în explorarea laboratorului de neurobiologie vizuală. Fiecare simulare parcursă îți consolidează vocabularul științific și legătura dintre structură și funcție (Carol Dweck — mentalitate de creștere).'
    );
  }

  // Grow steps (Where to next?)
  if (m1Correct < 6) {
    growSteps.push(
      'Revino în Modulul 1 și compară în simulatorul optic poziția focarului în miopie versus hipermetropie, observând modificarea curburii cristalinului la distanța de 25 cm.'
    );
  }
  if (m2Correct < 6 || progress.testedLesions.length < 3) {
    growSteps.push(
      'Testează toate cele 4 puncte de leziune din simulatorul căii optice (Modulul 2) pentru a distinge cecitatea monoculară de hemianopsia bitemporală și cea homonimă.'
    );
  }
  if (progress.solvedClinicalCases.length < 3 || m3Correct < 6) {
    growSteps.push(
      'Finalizează studiile de caz clinic și experimentul farmacologic cu acetilcolină și atropină din Modulul 3, formulând răspunsurile cu termeni exacți (mioză, midriază, parasimpatic).'
    );
  }
  if (dokBreakdown[2].percent < 67) {
    growSteps.push(
      'Accesează filtrul DOK 3 (Gândire strategică) pentru a exersa calculele dioptrice și predicția deficitelor de câmp vizual, vizând standardul de performanță.'
    );
  }
  if (growSteps.length === 0) {
    growSteps.push(
      'Nivel de măiestrie atins: poți utiliza butonul de tipărire sau captura de ecran pentru a prezenta acest raport ca dovadă completă a competențelor (Sadler & Berger).'
    );
  }

  let nextActionLabel = 'Continuă în Modulul 1';
  let nextActionTab: 'modul1' | 'modul2' | 'modul3' = 'modul1';
  if (m1Correct >= 6 && m2Correct < 6) {
    nextActionLabel = 'Exersează în Modulul 2';
    nextActionTab = 'modul2';
  } else if (m1Correct >= 6 && m2Correct >= 6 && (m3Correct < 6 || progress.solvedClinicalCases.length < 3)) {
    nextActionLabel = 'Finalizează Modulul 3';
    nextActionTab = 'modul3';
  }

  const metacognitiveQuestion =
    dokBreakdown[2].percent < 50
      ? 'Care este legătura cauzală dintre contracția mușchiului ciliar, relaxarea ligamentului suspensor și creșterea puterii de convergență a cristalinului?'
      : 'Cum ai explica unui coleg de ce o leziune sagitală a chiasmei optice determină pierderea vederii în câmpurile temporale ale ambilor ochi?';

  return {
    overallPercent,
    rank,
    dokBreakdown,
    glowPoints,
    growSteps,
    metacognitiveQuestion,
    nextActionLabel,
    nextActionTab,
  };
}

export function speakRomanianText(text: string): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ro-RO';
  utterance.rate = 0.96;
  const voices = window.speechSynthesis.getVoices();
  const roVoice = voices.find((v) => v.lang.toLowerCase().startsWith('ro'));
  if (roVoice) {
    utterance.voice = roVoice;
  }
  window.speechSynthesis.speak(utterance);
}

export function stopRomanianSpeech(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
