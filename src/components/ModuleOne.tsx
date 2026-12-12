import React, { useState } from 'react';
import { CheckCircle2, Eye, RotateCcw, SlidersHorizontal, Volume2 } from 'lucide-react';
import { ANATOMY_STRUCTURES, ASSESSMENT_ITEMS } from '../data/curriculumData';
import {
  AccessibilitySettings,
  AnswerRecord,
  DokFilter,
  StudentProgress,
} from '../types/lesson';
import { speakRomanianText } from '../utils/feedbackEngine';
import { AssessmentDeck } from './AssessmentDeck';

interface ModuleOneProps {
  progress: StudentProgress;
  onExploreStructure: (structureId: string) => void;
  onTestCondition: (conditionId: string) => void;
  onRecordAnswer: (record: AnswerRecord) => void;
  dokFilter: DokFilter;
  accessibility: AccessibilitySettings;
  onGoNextModule: () => void;
}

type RefractiveCondition =
  | 'emetropie'
  | 'miopie'
  | 'hipermetropie'
  | 'astigmatism'
  | 'prezbiopie';

type CorrectiveLens = 'none' | 'divergenta' | 'convergenta' | 'cilindrica';

const CONDITION_INFO: Record<
  RefractiveCondition,
  {
    label: string;
    naturalFocusOffset: number; // px relative to retina x=330 (<0 before retina, >0 behind retina)
    eyeLengthOffset: number;
    recommendedLens: CorrectiveLens;
    summary: string;
    cesSummary: string;
  }
> = {
  emetropie: {
    label: 'Emetropie (normal)',
    naturalFocusOffset: 0,
    eyeLengthOffset: 0,
    recommendedLens: 'none',
    summary: 'Axul anteroposterior (~24 mm) și puterea dioptrică (~60 D) formează imaginea clară direct pe retină.',
    cesSummary: 'Ochi sănătos: lumina se adună exact pe retină și imaginea este clară.',
  },
  miopie: {
    label: 'Miopie',
    naturalFocusOffset: -34,
    eyeLengthOffset: 10,
    recommendedLens: 'divergenta',
    summary: 'Axul globului ocular este alungit sau convergența este excesivă; focarul se formează înaintea retinei. Vedere neclară la distanță.',
    cesSummary: 'Ochiul este puțin alungit: imaginea cade în fața retinei. Obiectele de departe se văd neclar.',
  },
  hipermetropie: {
    label: 'Hipermetropie',
    naturalFocusOffset: 34,
    eyeLengthOffset: -8,
    recommendedLens: 'convergenta',
    summary: 'Axul globului ocular este prea scurt sau convergența insuficientă; focarul se formează înapoia retinei. Efort acomodativ permanent.',
    cesSummary: 'Ochiul este puțin mai scurt: imaginea cade în spatele retinei. Este greu de citit de aproape.',
  },
  astigmatism: {
    label: 'Astigmatism',
    naturalFocusOffset: -16,
    eyeLengthOffset: 0,
    recommendedLens: 'cilindrica',
    summary: 'Curbura corneei (sau a cristalinului) este neuniformă pe diferite meridiane, producând focare multiple și imagine deformată.',
    cesSummary: 'Corneea nu este perfect rotundă, așa că razele de lumină nu se întâlnesc într-un singur punct.',
  },
  prezbiopie: {
    label: 'Prezbiopie',
    naturalFocusOffset: 24,
    eyeLengthOffset: 0,
    recommendedLens: 'convergenta',
    summary: 'Scăderea fiziologică a elasticității cristalinului odată cu vârsta (>45 ani); cristalinul nu se mai bombează suficient pentru obiectele apropiate.',
    cesSummary: 'Odată cu vârsta, cristalinul devine mai rigid și nu se mai poate bomba pentru cititul de aproape.',
  },
};

export const ModuleOne: React.FC<ModuleOneProps> = ({
  progress,
  onExploreStructure,
  onTestCondition,
  onRecordAnswer,
  dokFilter,
  accessibility,
  onGoNextModule,
}) => {
  const [selectedStructureId, setSelectedStructureId] = useState<string>('cornee');
  const [distanceCm, setDistanceCm] = useState<number>(600);
  const [condition, setCondition] = useState<RefractiveCondition>('emetropie');
  const [lens, setLens] = useState<CorrectiveLens>('none');

  const activeStructure =
    ANATOMY_STRUCTURES.find((s) => s.id === selectedStructureId) ?? ANATOMY_STRUCTURES[0];

  const handleSelectStructure = (id: string) => {
    setSelectedStructureId(id);
    onExploreStructure(id);
  };

  const handleSelectCondition = (cond: RefractiveCondition) => {
    setCondition(cond);
    onTestCondition(cond);
  };

  // Accommodation math
  const isNearObject = distanceCm < 600;
  const maxAccommodationDiopters = condition === 'prezbiopie' ? 3 : 12;
  const accommodationFactor = Math.max(0, Math.min(1, (600 - distanceCm) / 575));
  const addedDiopters = Math.round(accommodationFactor * maxAccommodationDiopters * 10) / 10;
  const baseDiopters =
    condition === 'miopie' ? 63 : condition === 'hipermetropie' ? 57 : 60;
  const lensDiopterEffect =
    lens === 'divergenta' ? -3 : lens === 'convergenta' ? 3 : 0;
  const totalDiopters = (baseDiopters + addedDiopters + lensDiopterEffect).toFixed(1);

  // Ray focal point calculation on SVG canvas (Retina is at x = 335 + eyeLengthOffset)
  const condMeta = CONDITION_INFO[condition];
  const retinaX = 335 + condMeta.eyeLengthOffset;

  // Lens effect shifts focal point
  let lensShift = 0;
  if (lens === 'divergenta') lensShift = 34;
  if (lens === 'convergenta') lensShift = -34;
  if (lens === 'cilindrica' && condition === 'astigmatism') lensShift = 16;

  // Uncorrected near focus shift for presbyopia or extreme near
  const nearDeficitShift =
    condition === 'prezbiopie' && distanceCm < 120
      ? Math.round(((120 - distanceCm) / 105) * 28)
      : 0;

  const focalX =
    condition === 'prezbiopie'
      ? 335 + nearDeficitShift + lensShift
      : retinaX + condMeta.naturalFocusOffset + lensShift;

  const isFocusedOnRetina = Math.abs(focalX - retinaX) <= 4 && (condition !== 'astigmatism' || lens === 'cilindrica');
  const lensRxThickness = 8 + accommodationFactor * (condition === 'prezbiopie' ? 3 : 9);

  const moduleItems = ASSESSMENT_ITEMS.filter((i) => i.moduleId === 'modul1');

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Module Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--paper-border)] pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
            <span className="font-semibold text-[var(--amber-accent)]">Modul 1</span>
            <span aria-hidden="true">·</span>
            <span>Manual pp. 44–46</span>
            <span aria-hidden="true">·</span>
            <span>Competențele 1.1, 1.2, 2.1, 4.1, 4.2</span>
          </div>
          <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]">
            Anatomia globului ocular și optica vederii
          </h1>
        </div>
        <div className="text-xs font-mono-tabular text-[var(--ink-secondary)]">
          Structuri explorate: {progress.exploredStructures.length} / {ANATOMY_STRUCTURES.length}
        </div>
      </div>

      {/* SECTION A: Two-Zone Interactive Eye Anatomy Explorer */}
      <section className="mt-6 rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-surface)] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-lg font-bold text-[var(--ink-primary)]">
              1. Harta anatomică interactivă a globului ocular
            </h2>
            <p className="text-xs sm:text-sm text-[var(--ink-secondary)]">
              Selectează o structură direct pe secțiunea sagitală sau din lista tunicilor pentru a-i inspecta rolul fiziologic.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              speakRomanianText(
                `${activeStructure.name}. ${
                  accessibility.cesSimplified
                    ? activeStructure.cesSummary
                    : activeStructure.standardSummary
                }`
              )
            }
            className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg border border-[var(--paper-border)] bg-[var(--paper-bg)] text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--amber-accent)] cursor-pointer"
          >
            <Volume2 className="h-3.5 w-3.5 text-[var(--amber-accent)]" aria-hidden="true" />
            Citește structura
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Interactive SVG Stage (7 cols) */}
          <div className="lg:col-span-7 rounded-xl border border-[var(--paper-border)] bg-[var(--paper-bg)] p-4">
            <svg
              viewBox="0 0 460 300"
              className="w-full h-auto max-h-[360px]"
              role="img"
              aria-label="Secțiune sagitală interactivă prin globul ocular"
            >
              {/* Optic Nerve Exit */}
              <path
                d="M 358 122 L 430 112 L 430 162 L 358 152 Z"
                fill={selectedStructureId === 'nerv_optic' ? '#FDE68A' : '#E7E0D3'}
                stroke="#1A1815"
                strokeWidth="2"
                className="cursor-pointer transition-colors"
                onClick={() => handleSelectStructure('nerv_optic')}
              />

              {/* Outer Tunic: Sclerotica */}
              <circle
                cx="225"
                cy="150"
                r="134"
                fill={selectedStructureId === 'sclerotica' ? '#FDE68A' : '#FAF8F3'}
                stroke="#1A1815"
                strokeWidth="4"
                className="cursor-pointer transition-colors"
                onClick={() => handleSelectStructure('sclerotica')}
              />

              {/* Middle Tunic: Coroida */}
              <circle
                cx="225"
                cy="150"
                r="125"
                fill={selectedStructureId === 'coroida' ? '#FDBA74' : '#7C2D12'}
                stroke="#431407"
                strokeWidth="2"
                className="cursor-pointer transition-colors"
                onClick={() => handleSelectStructure('coroida')}
              />

              {/* Inner Tunic: Retina */}
              <circle
                cx="225"
                cy="150"
                r="116"
                fill={selectedStructureId === 'retina' ? '#FEF08A' : '#FDE68A'}
                stroke="#B45309"
                strokeWidth="2"
                className="cursor-pointer transition-colors"
                onClick={() => handleSelectStructure('retina')}
              />

              {/* Vitreous Body */}
              <circle
                cx="228"
                cy="150"
                r="108"
                fill={selectedStructureId === 'corp_vitros' ? '#DBEAFE' : '#FFFDF8'}
                className="cursor-pointer transition-colors"
                onClick={() => handleSelectStructure('corp_vitros')}
              />

              {/* Anterior Chamber & Transparent Cornea Bulge */}
              <path
                d="M 116 74 Q 54 150 116 226"
                fill={selectedStructureId === 'umoare_apoasa' ? '#BAE6FD' : '#E0F2FE'}
                stroke={selectedStructureId === 'cornee' ? '#B45309' : '#0369A1'}
                strokeWidth={selectedStructureId === 'cornee' ? '6' : '4.5'}
                className="cursor-pointer transition-colors"
                onClick={() => handleSelectStructure('cornee')}
              />

              {/* Aqueous humor clickable overlay inside anterior chamber */}
              <ellipse
                cx="108"
                cy="150"
                rx="16"
                ry="48"
                fill={selectedStructureId === 'umoare_apoasa' ? '#7DD3FC' : '#BAE6FD'}
                opacity="0.55"
                className="cursor-pointer"
                onClick={() => handleSelectStructure('umoare_apoasa')}
              />

              {/* Ciliary Body (Top & Bottom) */}
              <path
                d="M 118 65 L 136 82 L 136 105 L 112 96 Z"
                fill={selectedStructureId === 'corp_ciliar' ? '#F59E0B' : '#9A3412'}
                stroke="#1A1815"
                strokeWidth="1.5"
                className="cursor-pointer"
                onClick={() => handleSelectStructure('corp_ciliar')}
              />
              <path
                d="M 118 235 L 136 218 L 136 195 L 112 204 Z"
                fill={selectedStructureId === 'corp_ciliar' ? '#F59E0B' : '#9A3412'}
                stroke="#1A1815"
                strokeWidth="1.5"
                className="cursor-pointer"
                onClick={() => handleSelectStructure('corp_ciliar')}
              />

              {/* Iris (Top & Bottom leaving Pupil gap) */}
              <rect
                x="116"
                y="96"
                width="10"
                height="34"
                rx="3"
                fill={selectedStructureId === 'iris' ? '#F59E0B' : '#1E40AF'}
                stroke="#1A1815"
                strokeWidth="1.5"
                className="cursor-pointer"
                onClick={() => handleSelectStructure('iris')}
              />
              <rect
                x="116"
                y="170"
                width="10"
                height="34"
                rx="3"
                fill={selectedStructureId === 'iris' ? '#F59E0B' : '#1E40AF'}
                stroke="#1A1815"
                strokeWidth="1.5"
                className="cursor-pointer"
                onClick={() => handleSelectStructure('iris')}
              />

              {/* Suspensory Ligaments (Zonula Zinn) */}
              <line x1="136" y1="98" x2="148" y2="112" stroke="#78716C" strokeWidth="1.5" strokeDasharray="2 2" />
              <line x1="136" y1="202" x2="148" y2="188" stroke="#78716C" strokeWidth="1.5" strokeDasharray="2 2" />

              {/* Crystalline Lens */}
              <ellipse
                cx="148"
                cy="150"
                rx="14"
                ry="42"
                fill={selectedStructureId === 'cristalin' ? '#FDE047' : '#FEF9C3'}
                stroke="#B45309"
                strokeWidth="2"
                className="cursor-pointer transition-colors"
                onClick={() => handleSelectStructure('cristalin')}
              />

              {/* Macula Lutea / Pata Galbena (Optical Axis) */}
              <ellipse
                cx="340"
                cy="150"
                rx="6"
                ry="16"
                fill={selectedStructureId === 'pata_galbena' ? '#F59E0B' : '#FACC15'}
                stroke="#854D0E"
                strokeWidth="1.5"
                className="cursor-pointer"
                onClick={() => handleSelectStructure('pata_galbena')}
              />

              {/* Blind Spot / Pata Oarba */}
              <circle
                cx="340"
                cy="128"
                r="7"
                fill={selectedStructureId === 'pata_oarba' ? '#DC2626' : '#E5E7EB'}
                stroke="#1A1815"
                strokeWidth="1.5"
                className="cursor-pointer"
                onClick={() => handleSelectStructure('pata_oarba')}
              />

              {/* Clean SVG Labels with Leader Lines */}
              <g fontSize="10" fontFamily="Figtree, sans-serif" fill="#1A1815" fontWeight="600">
                <text x="16" y="44">Cornee</text>
                <line x1="55" y1="42" x2="88" y2="108" stroke="#766F63" strokeWidth="1" />

                <text x="16" y="153">Umoare apoasă</text>
                <line x1="88" y1="150" x2="102" y2="150" stroke="#766F63" strokeWidth="1" />

                <text x="16" y="256">Iris și pupilă</text>
                <line x1="78" y1="252" x2="118" y2="195" stroke="#766F63" strokeWidth="1" />

                <text x="148" y="286" textAnchor="middle">Cristalin</text>
                <line x1="148" y1="274" x2="148" y2="194" stroke="#766F63" strokeWidth="1" />

                <text x="240" y="12">Sclerotică · Coroidă · Retină</text>
                <line x1="240" y1="16" x2="235" y2="34" stroke="#766F63" strokeWidth="1" />

                <text x="366" y="102">Pata oarbă</text>
                <line x1="364" y1="104" x2="345" y2="124" stroke="#766F63" strokeWidth="1" />

                <text x="366" y="182">Pata galbenă (Fovee)</text>
                <line x1="364" y1="178" x2="344" y2="155" stroke="#766F63" strokeWidth="1" />

                <text x="385" y="141">Nerv optic</text>
              </g>
            </svg>

            {/* Quick Structure Selection Chips (Functional Buttons) */}
            <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Selector structuri anatomice">
              {ANATOMY_STRUCTURES.map((struct) => {
                const isActive = struct.id === selectedStructureId;
                const isExplored = progress.exploredStructures.includes(struct.id);
                return (
                  <button
                    key={struct.id}
                    type="button"
                    onClick={() => handleSelectStructure(struct.id)}
                    className={`min-h-[34px] px-2.5 py-1 rounded-md border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-[var(--ink-primary)] text-[var(--paper-bg)] border-[var(--ink-primary)]'
                        : isExplored
                        ? 'bg-[var(--paper-surface)] text-[var(--ink-primary)] border-[var(--emerald-ok)]/50 hover:border-[var(--amber-accent)]'
                        : 'bg-[var(--paper-surface)] text-[var(--ink-secondary)] border-[var(--paper-border)] hover:border-[var(--amber-accent)]'
                    }`}
                  >
                    {isExplored && !isActive && (
                      <CheckCircle2 className="inline h-3 w-3 mr-1 text-[var(--emerald-ok)]" aria-hidden="true" />
                    )}
                    {struct.name.split(' (')[0]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Anatomical Detail Deck (5 cols) */}
          <div className="lg:col-span-5 rounded-xl border border-[var(--paper-border)] bg-[var(--paper-bg)] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
              <span className="font-semibold text-[var(--amber-accent)]">
                {activeStructure.tunicGroup}
              </span>
              <span>{activeStructure.competencyRef}</span>
            </div>

            <h3 className="mt-2 text-xl font-bold text-[var(--ink-primary)]">
              {activeStructure.name}
            </h3>

            {activeStructure.diopters && (
              <p className="mt-1 font-mono-tabular text-xs font-semibold text-[var(--azure-info)]">
                Parametru optic: {activeStructure.diopters}
              </p>
            )}

            <p
              className={`mt-3 text-[var(--ink-secondary)] ${
                accessibility.cesSimplified ? 'ces-simplified-body' : 'text-sm'
              }`}
            >
              {accessibility.cesSimplified
                ? activeStructure.cesSummary
                : activeStructure.standardSummary}
            </p>

            <div className="mt-4 pt-3 border-t border-[var(--paper-border)]">
              <h4 className="text-xs font-semibold text-[var(--ink-primary)]">
                Repere esențiale de reținut:
              </h4>
              <ul className="mt-2 space-y-1.5 text-xs sm:text-sm text-[var(--ink-secondary)]">
                {activeStructure.keyFacts.map((fact, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-mono-tabular text-[var(--amber-accent)] font-bold">·</span>
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B: Interactive Optics, Accommodation & Refractive Errors Simulator */}
      <section className="mt-8 rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-surface)] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-lg font-bold text-[var(--ink-primary)]">
              2. Simulator optic: acomodarea și viciile de refracție
            </h2>
            <p className="text-xs sm:text-sm text-[var(--ink-secondary)]">
              Modifică distanța obiectului, selectează un defect de refracție și alege lentila corectoare potrivită pentru a aduce focarul pe retină.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setDistanceCm(600);
              setCondition('emetropie');
              setLens('none');
            }}
            className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 rounded-lg border border-[var(--paper-border)] bg-[var(--paper-bg)] text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Resetează simulatorul
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Optical Ray-Tracing Stage */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-[var(--paper-border)] bg-[var(--paper-bg)] p-4">
            <svg
              viewBox="0 0 420 210"
              className="w-full h-auto"
              role="img"
              aria-label="Diagramă dinamică a razelor de lumină în globul ocular"
            >
              {/* Optical Axis */}
              <line x1="10" y1="105" x2="395" y2="105" stroke="#D6D3CD" strokeWidth="1" strokeDasharray="4 4" />

              {/* Object Arrow */}
              <line
                x1={distanceCm >= 400 ? 22 : distanceCm >= 150 ? 45 : 70}
                y1="130"
                x2={distanceCm >= 400 ? 22 : distanceCm >= 150 ? 45 : 70}
                y2="75"
                stroke="#1A1815"
                strokeWidth="2.5"
              />
              <polygon
                points={`${distanceCm >= 400 ? 22 : distanceCm >= 150 ? 45 : 70},70 ${
                  (distanceCm >= 400 ? 22 : distanceCm >= 150 ? 45 : 70) - 5
                },80 ${(distanceCm >= 400 ? 22 : distanceCm >= 150 ? 45 : 70) + 5},80`}
                fill="#1A1815"
              />

              {/* Corrective Glass Lens (in front of eye at x=122) */}
              {lens === 'divergenta' && (
                <path
                  d="M116 64 Q122 105 116 146 L128 146 Q122 105 128 64 Z"
                  fill="#BAE6FD"
                  stroke="#0369A1"
                  strokeWidth="1.75"
                />
              )}
              {lens === 'convergenta' && (
                <path
                  d="M122 64 Q133 105 122 146 Q111 105 122 64 Z"
                  fill="#BAE6FD"
                  stroke="#0369A1"
                  strokeWidth="1.75"
                />
              )}
              {lens === 'cilindrica' && (
                <rect
                  x="117"
                  y="64"
                  width="10"
                  height="82"
                  rx="2"
                  fill="#BAE6FD"
                  stroke="#0369A1"
                  strokeWidth="1.75"
                />
              )}

              {/* Eyeball Cross-Section (Dynamic axial length) */}
              <ellipse
                cx={255 + condMeta.eyeLengthOffset / 2}
                cy="105"
                rx={80 + condMeta.eyeLengthOffset / 2}
                ry="72"
                fill="#FFFDF8"
                stroke="#1A1815"
                strokeWidth="2.5"
              />

              {/* Retina Highlight Arc at Back */}
              <path
                d={`M ${retinaX - 18} 44 A 78 72 0 0 1 ${retinaX - 18} 166`}
                fill="none"
                stroke="#F59E0B"
                strokeWidth="4"
              />

              {/* Cornea */}
              <path
                d="M 182 65 Q 158 105 182 145"
                fill="#E0F2FE"
                stroke="#0369A1"
                strokeWidth="3"
              />

              {/* Crystalline Lens (Dynamic curvature with accommodation) */}
              <ellipse
                cx="202"
                cy="105"
                rx={lensRxThickness}
                ry="30"
                fill="#FEF08A"
                stroke="#B45309"
                strokeWidth="2"
              />

              {/* Incoming & Refracted Light Rays */}
              <g
                stroke={isFocusedOnRetina ? '#047857' : '#B91C1C'}
                strokeWidth="2"
                fill="none"
              >
                {/* Top Ray */}
                <polyline
                  points={`${distanceCm >= 400 ? 22 : distanceCm >= 150 ? 45 : 70},75 122,${
                    isNearObject ? 79 : 75
                  } 202,82 ${focalX},105`}
                />
                {/* Bottom Ray */}
                <polyline
                  points={`${distanceCm >= 400 ? 22 : distanceCm >= 150 ? 45 : 70},135 122,${
                    isNearObject ? 131 : 135
                  } 202,128 ${focalX},105`}
                />
                {/* Secondary Astigmatism scattered ray */}
                {condition === 'astigmatism' && lens !== 'cilindrica' && (
                  <>
                    <line x1="202" y1="88" x2={focalX - 18} y2="108" strokeDasharray="3 3" />
                    <line x1="202" y1="122" x2={focalX + 18} y2="102" strokeDasharray="3 3" />
                  </>
                )}
              </g>

              {/* Focal Point Dot */}
              <circle
                cx={focalX}
                cy="105"
                r="4.5"
                fill={isFocusedOnRetina ? '#047857' : '#B91C1C'}
              />

              {/* Labels */}
              <text x="12" y="196" fontSize="10" fill="#534E45" fontFamily="IBM Plex Mono, monospace">
                Obiect: {distanceCm >= 600 ? '≥ 6 m (Punctum remotum)' : `${distanceCm} cm`}
              </text>
              <text
                x={retinaX}
                y="196"
                textAnchor="middle"
                fontSize="10"
                fill="#B45309"
                fontWeight="600"
                fontFamily="IBM Plex Mono, monospace"
              >
                Retină
              </text>
            </svg>

            {/* Dual-Coded Status Readout (Color + Icon + Text) */}
            <div
              className={`mt-3 rounded-lg border px-3.5 py-2.5 text-xs sm:text-sm font-medium flex flex-wrap items-center justify-between gap-2 ${
                isFocusedOnRetina
                  ? 'border-[var(--emerald-ok)] bg-[#ECFDF5] text-[#065F46]'
                  : 'border-[var(--coral-err)] bg-[#FEF2F2] text-[#991B1B]'
              }`}
            >
              <span>
                {isFocusedOnRetina
                  ? '● FOCAR PE RETINĂ: Imagine clară și netă'
                  : condition === 'astigmatism' && lens !== 'cilindrica'
                  ? '▲ FOCARE MULTIPLE: Imagine deformată (necesită lentilă cilindrică)'
                  : focalX < retinaX
                  ? '▲ FOCAR ÎNAINTEA RETINEI: Imagine neclară la distanță'
                  : '▲ FOCAR ÎNAPOIA RETINEI: Imagine neclară (efort acomodativ)'}
              </span>
              <span className="font-mono-tabular font-semibold">
                Putere sistem: {totalDiopters} D
              </span>
            </div>
          </div>

          {/* Right Control & Concept Deck */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4 rounded-xl border border-[var(--paper-border)] bg-[var(--paper-bg)] p-4 sm:p-5">
            <div>
              {/* Distance Slider */}
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-[var(--ink-primary)]">
                  <label htmlFor="optics-distance-slider">Distanța obiectului:</label>
                  <span className="font-mono-tabular text-[var(--amber-accent)]">
                    {distanceCm >= 600 ? '600 cm (≥ 6 m)' : `${distanceCm} cm`}
                  </span>
                </div>
                <input
                  id="optics-distance-slider"
                  type="range"
                  min={25}
                  max={600}
                  step={5}
                  value={distanceCm}
                  onChange={(e) => setDistanceCm(Number(e.target.value))}
                  className="mt-2 w-full accent-[var(--amber-accent)] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-mono-tabular text-[var(--ink-muted)]">
                  <span>25 cm (Punctum proximum)</span>
                  <span>6 m (Punctum remotum)</span>
                </div>
              </div>

              {/* Refractive Condition Selector */}
              <div className="mt-4">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-primary)] mb-2">
                  <Eye className="h-3.5 w-3.5 text-[var(--amber-accent)]" aria-hidden="true" />
                  Starea aparatului optic:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(Object.keys(CONDITION_INFO) as RefractiveCondition[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleSelectCondition(key)}
                      className={`min-h-[34px] px-2.5 py-1 rounded-md border text-xs font-medium cursor-pointer transition-colors ${
                        condition === key
                          ? 'bg-[var(--ink-primary)] text-[var(--paper-bg)] border-[var(--ink-primary)]'
                          : 'bg-[var(--paper-surface)] text-[var(--ink-secondary)] border-[var(--paper-border)] hover:border-[var(--amber-accent)]'
                      }`}
                    >
                      {CONDITION_INFO[key].label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Corrective Lens Selector */}
              <div className="mt-4">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-primary)] mb-2">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--amber-accent)]" aria-hidden="true" />
                  Lentilă corectoare aplicată:
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      { id: 'none', label: 'Fără lentilă' },
                      { id: 'divergenta', label: 'Divergentă (-D)' },
                      { id: 'convergenta', label: 'Convergentă (+D)' },
                      { id: 'cilindrica', label: 'Cilindrică' },
                    ] as { id: CorrectiveLens; label: string }[]
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setLens(item.id)}
                      className={`min-h-[34px] px-2.5 py-1 rounded-md border text-xs font-medium cursor-pointer transition-colors ${
                        lens === item.id
                          ? 'bg-[var(--amber-accent)] text-white border-[var(--amber-accent)] font-semibold'
                          : 'bg-[var(--paper-surface)] text-[var(--ink-secondary)] border-[var(--paper-border)] hover:border-[var(--amber-accent)]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Live Physiological Mechanics Table */}
            <div className="rounded-lg border border-[var(--paper-border)] bg-[var(--paper-surface)] p-3 text-xs">
              <p className="text-[var(--ink-secondary)] mb-2.5">
                {accessibility.cesSimplified
                  ? condMeta.cesSummary
                  : condMeta.summary}
              </p>
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[var(--paper-border)]">
                <div>
                  <span className="text-[var(--ink-muted)] block">Mușchi ciliar:</span>
                  <strong className="text-[var(--ink-primary)]">
                    {isNearObject ? 'Contractat' : 'Relaxat'}
                  </strong>
                </div>
                <div>
                  <span className="text-[var(--ink-muted)] block">Ligament suspensor:</span>
                  <strong className="text-[var(--ink-primary)]">
                    {isNearObject ? 'Relaxat' : 'Tensionat'}
                  </strong>
                </div>
                <div>
                  <span className="text-[var(--ink-muted)] block">Cristalin:</span>
                  <strong className="text-[var(--ink-primary)]">
                    {condition === 'prezbiopie' && isNearObject
                      ? 'Elasticitate redusă'
                      : isNearObject
                      ? 'Bombat (convergență ↑)'
                      : 'Aplatizat (repaus)'}
                  </strong>
                </div>
                <div>
                  <span className="text-[var(--ink-muted)] block">Pupilă (aproape):</span>
                  <strong className="text-[var(--ink-primary)]">
                    {isNearObject ? 'Mioză (claritate)' : 'Diametru mediu'}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION C: Module 1 Assessment */}
      <AssessmentDeck
        title="Evaluare Modul 1: Anatomia globului ocular și optica acomodării"
        items={moduleItems}
        dokFilter={dokFilter}
        answers={progress.answers}
        onRecordAnswer={onRecordAnswer}
        accessibility={accessibility}
      />

      <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={onGoNextModule}
          className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[var(--ink-primary)] text-[var(--paper-bg)] text-sm font-semibold hover:bg-[var(--amber-accent)] hover:text-white transition-colors cursor-pointer"
        >
          Continuă la Modulul 2 →
        </button>
      </div>
    </div>
  );
};
