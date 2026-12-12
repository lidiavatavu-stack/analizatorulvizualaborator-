import React, { useState } from 'react';
import {
  CheckCircle2,
  Droplets,
  Eye,
  FlaskConical,
  HelpCircle,
  Lightbulb,
  Volume2,
} from 'lucide-react';
import { ASSESSMENT_ITEMS, CLINICAL_CASES } from '../data/curriculumData';
import {
  AccessibilitySettings,
  AnswerRecord,
  DokFilter,
  StudentProgress,
} from '../types/lesson';
import { speakRomanianText, validateConceptGroups } from '../utils/feedbackEngine';
import { AssessmentDeck } from './AssessmentDeck';

interface ModuleThreeProps {
  progress: StudentProgress;
  onToggleLabStep: (stepId: string) => void;
  onSolveClinicalCase: (caseId: string) => void;
  onRecordAnswer: (record: AnswerRecord) => void;
  dokFilter: DokFilter;
  accessibility: AccessibilitySettings;
  onGoToReport: () => void;
}

type PharmaSubstance = 'baseline' | 'light' | 'acetylcholine' | 'atropine' | 'adrenaline';

const DISSECTION_STEPS = [
  {
    id: 'disectie_1',
    title: 'Pas 1 · Anatomia externă și inserțiile musculare',
    detail:
      'Se identifică sclerotica alb-sidefie, corneea transparentă, nervul optic posterior și cei 6 mușchi extrinseci ai globului ocular.',
    cesDetail: 'Observăm învelișul alb tare, fereastra transparentă din față și nervul din spate.',
  },
  {
    id: 'disectie_2',
    title: 'Pas 2 · Secțiunea ecuatorială și umorile oculare',
    detail:
      'Cu foarfeca fină se realizează o incizie la 4–5 mm înapoia corneei; se evacuează umoarea apoasă (lichid limpede) și corpul vitros (gel transparent).',
    cesDetail: 'Tăiem cu grijă globul ocular și observăm lichidul din față și gelul din spate.',
  },
  {
    id: 'disectie_3',
    title: 'Pas 3 · Extragerea cristalinului și testul lupei',
    detail:
      'Se izolează cristalinul biconvex și se așază peste un text tipărit: literele apar mărite, confirmând natura sa de lentilă convergentă.',
    cesDetail: 'Punem cristalinul peste o foaie scrisă și vedem cum mărește literele ca o lupă.',
  },
  {
    id: 'disectie_4',
    title: 'Pas 4 · Examinarea coroidei, tapetum lucidum și retinei',
    detail:
      'Retina fină se desprinde ușor de coroidă, rămânând fixată la ora serrata și pata oarbă. La bovină se observă zona irizată tapetum lucidum.',
    cesDetail: 'Vedem retina subțire și stratul strălucitor de pe fundul ochiului de vacă.',
  },
];

const PHARMA_INFO: Record<
  PharmaSubstance,
  {
    label: string;
    pupilRadius: number;
    mmDiameter: string;
    state: string;
    mechanism: string;
  }
> = {
  baseline: {
    label: 'Repaus (lumină moderată)',
    pupilRadius: 18,
    mmDiameter: '3,6 mm',
    state: 'Diametru pupilar normal',
    mechanism: 'Echilibru între tonusul parasimpatic (sfincter pupilar) și cel simpatic (dilatator).',
  },
  light: {
    label: 'Iluminare intensă (reflex fotomotor)',
    pupilRadius: 9,
    mmDiameter: '1,8 mm',
    state: 'Mioză reflexă',
    mechanism:
      'Retină → nerv optic (II) → mezencefal → nerv oculomotor (III) → contracția mușchilor circulari.',
  },
  acetylcholine: {
    label: 'Acetilcolină (ochi de broască)',
    pupilRadius: 8,
    mmDiameter: '1,5 mm',
    state: 'Mioză farmacologică accentuată',
    mechanism:
      'Mediator parasimpaticomimetic: activează receptorii muscarinici de pe fibrele circulare ale irisului.',
  },
  atropine: {
    label: 'Atropină (ochi de broască)',
    pupilRadius: 31,
    mmDiameter: '6,4 mm',
    state: 'Midriază persistentă',
    mechanism:
      'Substanță parasimpaticolitică: blochează receptorii pentru acetilcolină ai sfincterului pupilar; predomină mușchii radiari.',
  },
  adrenaline: {
    label: 'Adrenalină (simpaticomimetic)',
    pupilRadius: 28,
    mmDiameter: '5,8 mm',
    state: 'Midriază simpatică',
    mechanism:
      'Stimulează receptorii adrenergici ai mușchilor radiari ai irisului (efect simpatic de alertă).',
  },
};

export const ModuleThree: React.FC<ModuleThreeProps> = ({
  progress,
  onToggleLabStep,
  onSolveClinicalCase,
  onRecordAnswer,
  dokFilter,
  accessibility,
  onGoToReport,
}) => {
  const [pharma, setPharma] = useState<PharmaSubstance>('baseline');
  const [mariottePos, setMariottePos] = useState<number>(52); // 0 to 100 slider position
  const [caseInputs, setCaseInputs] = useState<Record<string, string>>({});
  const [caseResults, setCaseResults] = useState<
    Record<string, { isValid: boolean; matched: string[]; missing: string[] }>
  >({});
  const [caseHints, setCaseHints] = useState<Record<string, boolean>>({});

  const activePharma = PHARMA_INFO[pharma];
  const moduleItems = ASSESSMENT_ITEMS.filter((i) => i.moduleId === 'modul3');

  const handleValidateCase = (caseId: string) => {
    const c = CLINICAL_CASES.find((item) => item.id === caseId);
    if (!c) return;
    const text = (caseInputs[caseId] ?? '').trim();
    if (!text) return;
    const res = validateConceptGroups(text, c.requiredConceptGroups);
    setCaseResults((prev) => ({
      ...prev,
      [caseId]: {
        isValid: res.isValid,
        matched: res.matchedLabels,
        missing: res.missingLabels,
      },
    }));
    if (res.isValid) {
      onSolveClinicalCase(caseId);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--paper-border)] pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
            <span className="font-semibold text-[var(--amber-accent)]">Modul 3</span>
            <span aria-hidden="true">·</span>
            <span>Lucrări practice și clinică</span>
            <span aria-hidden="true">·</span>
            <span>Competențele 3.1, 3.2, 4.2, 5.1, 5.2</span>
          </div>
          <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]">
            Protocoale experimentale și studii de caz clinic
          </h1>
        </div>
        <div className="text-xs font-mono-tabular text-[var(--ink-secondary)]">
          Pași laborator: {progress.completedLabSteps.length} / 4 · Cazuri rezolvate:{' '}
          {progress.solvedClinicalCases.length} / {CLINICAL_CASES.length}
        </div>
      </div>

      {/* SECTION A: Lab Protocols (Dissection + Pharmacology + Mariotte) */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Protocol 1: Dissection Checklist */}
        <section className="lg:col-span-6 rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-surface)] p-5">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2 className="text-base sm:text-lg font-bold text-[var(--ink-primary)] inline-flex items-center gap-2">
              <FlaskConical className="h-4 w-4 text-[var(--amber-accent)]" aria-hidden="true" />
              Protocol 1: Disecția ochiului de mamifer
            </h2>
            <span className="font-mono-tabular text-xs text-[var(--ink-muted)]">
              {progress.completedLabSteps.length}/4 bifați
            </span>
          </div>
          <p className="text-xs text-[var(--ink-secondary)] mb-4">
            Parcurge și bifează fiecare etapă a protocolului experimental de laborator pentru a verifica identificarea tunicilor și a cristalinului.
          </p>

          <div className="space-y-2.5">
            {DISSECTION_STEPS.map((step) => {
              const done = progress.completedLabSteps.includes(step.id);
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => onToggleLabStep(step.id)}
                  className={`w-full text-left rounded-xl border p-3.5 transition-colors cursor-pointer ${
                    done
                      ? 'border-[var(--emerald-ok)] bg-[#ECFDF5]/60'
                      : 'border-[var(--paper-border)] bg-[var(--paper-bg)] hover:border-[var(--amber-accent)]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs sm:text-sm font-bold text-[var(--ink-primary)]">
                      {step.title}
                    </span>
                    <CheckCircle2
                      className={`h-4 w-4 shrink-0 mt-0.5 ${
                        done ? 'text-[var(--emerald-ok)]' : 'text-[var(--ink-muted)]/40'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                    {accessibility.cesSimplified ? step.cesDetail : step.detail}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Protocol 2: Pupillary Reflex & Frog Eye Pharmacology */}
        <section className="lg:col-span-6 rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-surface)] p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <h2 className="text-base sm:text-lg font-bold text-[var(--ink-primary)] inline-flex items-center gap-2">
                <Droplets className="h-4 w-4 text-[var(--azure-info)]" aria-hidden="true" />
                Protocol 2: Reflexul pupilar și farmacologia irisului
              </h2>
            </div>
            <p className="text-xs text-[var(--ink-secondary)] mb-4">
              Aplică un stimul luminos sau instilează o substanță farmacologică pe ochiul enucleat de broască pentru a măsura reacția pupilei.
            </p>

            {/* Interactive Frog Pupil Stage */}
            <div className="rounded-xl border border-[var(--paper-border)] bg-[var(--paper-bg)] p-4 flex flex-col sm:flex-row items-center gap-5">
              <svg viewBox="0 0 130 130" className="w-28 h-28 shrink-0" aria-label={`Pupilă: ${activePharma.state}`}>
                <circle cx="65" cy="65" r="56" fill="#FFFDF8" stroke="#1A1815" strokeWidth="2.5" />
                <circle cx="65" cy="65" r="42" fill="#D97706" opacity="0.28" stroke="#B45309" strokeWidth="1.5" />
                {/* Radial dilator muscle lines */}
                {Array.from({ length: 12 }).map((_, i) => {
                  const angle = (i * 30 * Math.PI) / 180;
                  return (
                    <line
                      key={i}
                      x1={65 + Math.cos(angle) * (activePharma.pupilRadius + 2)}
                      y1={65 + Math.sin(angle) * (activePharma.pupilRadius + 2)}
                      x2={65 + Math.cos(angle) * 40}
                      y2={65 + Math.sin(angle) * 40}
                      stroke="#92400E"
                      strokeWidth="1"
                      opacity="0.45"
                    />
                  );
                })}
                {/* Dynamic Pupil */}
                <circle
                  cx="65"
                  cy="65"
                  r={activePharma.pupilRadius}
                  fill="#1A1815"
                  className="transition-all duration-300"
                />
              </svg>

              <div className="flex-1 text-xs">
                <div className="flex items-center justify-between">
                  <strong className="text-sm text-[var(--ink-primary)]">{activePharma.state}</strong>
                  <span className="font-mono-tabular font-semibold text-[var(--amber-accent)]">
                    Ø {activePharma.mmDiameter}
                  </span>
                </div>
                <p className="mt-2 text-[var(--ink-secondary)]">{activePharma.mechanism}</p>
              </div>
            </div>

            {/* Substance Controls */}
            <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="Stimuli și substanțe pupilare">
              {(Object.keys(PHARMA_INFO) as PharmaSubstance[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setPharma(key)}
                  className={`min-h-[36px] px-2.5 py-1 rounded-md border text-xs font-medium cursor-pointer transition-colors ${
                    pharma === key
                      ? 'bg-[var(--ink-primary)] text-[var(--paper-bg)] border-[var(--ink-primary)]'
                      : 'bg-[var(--paper-bg)] text-[var(--ink-secondary)] border-[var(--paper-border)] hover:border-[var(--amber-accent)]'
                  }`}
                >
                  {PHARMA_INFO[key].label}
                </button>
              ))}
            </div>
          </div>

          {/* Protocol 3: Interactive Mariotte Blind Spot Test */}
          <div className="mt-5 pt-4 border-t border-[var(--paper-border)]">
            <h3 className="text-sm font-bold text-[var(--ink-primary)] inline-flex items-center gap-1.5">
              <Eye className="h-4 w-4 text-[var(--amber-accent)]" aria-hidden="true" />
              Protocol 3: Testul Mariotte (evidențierea petei oarbe)
            </h3>
            <p className="mt-1 text-xs text-[var(--ink-secondary)]">
              Acoperă ochiul stâng, privește fix crucea (+) din stânga cu ochiul drept la ~35 cm de ecran și deplasează cercul până dispare pe pata oarbă.
            </p>
            <div className="mt-2.5 rounded-lg border border-[var(--paper-border)] bg-[var(--paper-surface)] p-3">
              <div className="relative h-12 flex items-center px-4">
                <span className="font-bold text-xl text-[var(--ink-primary)] select-none" aria-label="Punct de fixare cruce">
                  +
                </span>
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[var(--ink-primary)] transition-all"
                  style={{ left: `calc(${mariottePos}% - 10px)` }}
                  aria-label="Punct țintă mobil"
                />
              </div>
              <input
                type="range"
                min={20}
                max={92}
                value={mariottePos}
                onChange={(e) => setMariottePos(Number(e.target.value))}
                aria-label="Poziția orizontală a punctului pentru testul Mariotte"
                className="w-full accent-[var(--amber-accent)] cursor-pointer"
              />
            </div>
          </div>
        </section>
      </div>

      {/* SECTION B: Clinical Case Study Workshop */}
      <section className="mt-8 rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-surface)] p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--paper-border)] pb-4">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[var(--ink-primary)]">
              Atelier de studii de caz clinic (Validare deterministă)
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[var(--ink-secondary)]">
              Formulează diagnosticul și mecanismul biologic complet pentru fiecare pacient; sistemul verifică prezența termenilor cheie din programă.
            </p>
          </div>
          <span className="font-mono-tabular text-xs font-semibold text-[var(--amber-accent)]">
            {progress.solvedClinicalCases.length} / {CLINICAL_CASES.length} cazuri validate
          </span>
        </div>

        <div className="mt-5 space-y-5">
          {CLINICAL_CASES.map((c) => {
            const solved = progress.solvedClinicalCases.includes(c.id);
            const result = caseResults[c.id];

            return (
              <article
                key={c.id}
                className="rounded-xl border border-[var(--paper-border)] bg-[var(--paper-bg)] p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
                  <span className="font-semibold text-[var(--amber-accent)]">{c.competencyRef}</span>
                  <div className="flex items-center gap-2">
                    {solved && (
                      <span className="inline-flex items-center gap-1 font-semibold text-[var(--emerald-ok)]">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Diagnostic validat
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        speakRomanianText(
                          `${c.title}. ${accessibility.cesSimplified ? c.cesSymptoms : c.symptoms}`
                        )
                      }
                      className="inline-flex items-center gap-1 px-2 py-1 rounded border border-[var(--paper-border)] bg-[var(--paper-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
                    >
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Audio
                    </button>
                  </div>
                </div>

                <h3 className="mt-2 text-base sm:text-lg font-bold text-[var(--ink-primary)]">
                  {c.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[var(--ink-muted)]">{c.patientProfile}</p>
                <p
                  className={`mt-2.5 text-[var(--ink-secondary)] ${
                    accessibility.cesSimplified ? 'ces-simplified-body' : 'text-sm'
                  }`}
                >
                  {accessibility.cesSimplified ? c.cesSymptoms : c.symptoms}
                </p>

                <div className="mt-4">
                  <label
                    htmlFor={`case-input-${c.id}`}
                    className="block text-xs font-semibold text-[var(--ink-primary)] mb-1.5"
                  >
                    Diagnosticul tău și mecanismul fiziopatologic:
                  </label>
                  <textarea
                    id={`case-input-${c.id}`}
                    rows={3}
                    value={caseInputs[c.id] ?? ''}
                    onChange={(e) =>
                      setCaseInputs((prev) => ({ ...prev, [c.id]: e.target.value }))
                    }
                    placeholder="Precizează diagnosticul, structura sau pigmentul afectat și soluția/mecanismul..."
                    className="w-full rounded-lg border border-[var(--paper-border)] bg-[var(--paper-surface)] p-3 text-sm text-[var(--ink-primary)] focus:outline-2 focus:outline-[var(--amber-bright)]"
                  />
                  <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleValidateCase(c.id)}
                      className="min-h-[40px] px-4 py-2 rounded-lg bg-[var(--ink-primary)] text-[var(--paper-bg)] text-xs font-semibold hover:bg-[var(--amber-accent)] hover:text-white transition-colors cursor-pointer"
                    >
                      Validează diagnosticul
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setCaseHints((prev) => ({ ...prev, [c.id]: !prev[c.id] }))
                      }
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-lg border border-[var(--paper-border)] bg-[var(--paper-surface)] text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
                    >
                      <HelpCircle className="h-3.5 w-3.5 text-[var(--amber-accent)]" aria-hidden="true" />
                      Indiciu clinic
                    </button>
                  </div>
                </div>

                {caseHints[c.id] && (
                  <div className="mt-3 rounded-lg border border-[var(--amber-accent)]/40 bg-[#FFFBEB] p-3 text-xs text-[var(--ink-primary)]">
                    <strong className="inline-flex items-center gap-1 font-semibold text-[var(--amber-accent)]">
                      <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                      Ghid socratic:
                    </strong>{' '}
                    {c.socraticHint}
                  </div>
                )}

                {result && (
                  <div
                    className={`mt-3 rounded-lg border p-3 text-xs ${
                      result.isValid
                        ? 'border-[var(--emerald-ok)] bg-[#ECFDF5] text-[#065F46]'
                        : 'border-[var(--amber-accent)] bg-[#FFFBEB] text-[var(--ink-primary)]'
                    }`}
                  >
                    {result.matched.length > 0 && (
                      <p className="font-medium">
                        ● Concepte identificate: {result.matched.join(' · ')}
                      </p>
                    )}
                    {result.missing.length > 0 && (
                      <p className="mt-1 font-medium text-[var(--coral-err)]">
                        ▲ Elemente care mai lipsesc din argumentare: {result.missing.join(' · ')}
                      </p>
                    )}
                  </div>
                )}

                {(solved || accessibility.professorDemo) && (
                  <div className="mt-3 rounded-lg border border-[var(--paper-border)] bg-[var(--paper-surface)] p-3 text-xs text-[var(--ink-secondary)]">
                    <strong className="text-[var(--ink-primary)]">Barem clinic model: </strong>
                    {c.modelExplanation}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* SECTION C: Module 3 Assessment */}
      <AssessmentDeck
        title="Evaluare Modul 3: Lucrări practice și raționament clinic"
        items={moduleItems}
        dokFilter={dokFilter}
        answers={progress.answers}
        onRecordAnswer={onRecordAnswer}
        accessibility={accessibility}
      />

      <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={onGoToReport}
          className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[var(--amber-accent)] text-white text-sm font-semibold hover:bg-[var(--ink-primary)] transition-colors cursor-pointer"
        >
          Deschide raportul final de progres →
        </button>
      </div>
    </div>
  );
};
