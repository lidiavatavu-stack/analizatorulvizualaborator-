import React, { useState } from 'react';
import { Eye, Layers, Sun, Moon, Volume2 } from 'lucide-react';
import { ASSESSMENT_ITEMS, PATHWAY_LESIONS } from '../data/curriculumData';
import {
  AccessibilitySettings,
  AnswerRecord,
  DokFilter,
  StudentProgress,
} from '../types/lesson';
import { speakRomanianText } from '../utils/feedbackEngine';
import { AssessmentDeck } from './AssessmentDeck';

interface ModuleTwoProps {
  progress: StudentProgress;
  onTestLesion: (lesionId: string) => void;
  onRecordAnswer: (record: AnswerRecord) => void;
  dokFilter: DokFilter;
  accessibility: AccessibilitySettings;
  onGoNextModule: () => void;
}

type VisionProfile = 'normal' | 'daltonism' | 'hemeralopie';

export const ModuleTwo: React.FC<ModuleTwoProps> = ({
  progress,
  onTestLesion,
  onRecordAnswer,
  dokFilter,
  accessibility,
  onGoNextModule,
}) => {
  const [lightLevel, setLightLevel] = useState<number>(35); // 0 (dark) to 100 (bright sun)
  const [visionProfile, setVisionProfile] = useState<VisionProfile>('normal');
  const [selectedLesionId, setSelectedLesionId] = useState<string>('intact');

  const activeLesion =
    PATHWAY_LESIONS.find((l) => l.id === selectedLesionId) ?? PATHWAY_LESIONS[0];

  const handleSelectLesion = (id: string) => {
    setSelectedLesionId(id);
    onTestLesion(id);
  };

  // Photochemistry calculation
  const rhodopsinIntactPercent =
    visionProfile === 'hemeralopie'
      ? Math.max(5, Math.round((100 - lightLevel) * 0.28))
      : Math.max(8, Math.round(100 - lightLevel * 0.88));
  const dissociatedPercent = 100 - rhodopsinIntactPercent;
  const isScotopicDominant = lightLevel < 30;

  const moduleItems = ASSESSMENT_ITEMS.filter((i) => i.moduleId === 'modul2');

  const renderPerimetryDisc = (
    title: string,
    deficit: 'none' | 'all' | 'temporal' | 'nasal',
    side: 'left' | 'right'
  ) => {
    // For left eye: temporal is left half, nasal is right half
    // For right eye: nasal is left half, temporal is right half
    const blackLeftHalf =
      deficit === 'all' ||
      (side === 'left' && deficit === 'temporal') ||
      (side === 'right' && deficit === 'nasal');
    const blackRightHalf =
      deficit === 'all' ||
      (side === 'left' && deficit === 'nasal') ||
      (side === 'right' && deficit === 'temporal');

    return (
      <div className="flex flex-col items-center">
        <span className="text-xs font-semibold text-[var(--ink-primary)] mb-1.5">{title}</span>
        <svg viewBox="0 0 110 110" className="w-24 h-24" aria-label={`${title}: deficit ${deficit}`}>
          <defs>
            <pattern id={`hatch-${side}`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="6" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.45" />
            </pattern>
          </defs>
          {/* Base visible field */}
          <circle cx="55" cy="55" r="46" fill="#FFFDF8" stroke="#1A1815" strokeWidth="2" />
          {/* Left half */}
          {blackLeftHalf && (
            <>
              <path d="M55,9 A46,46 0 0,0 55,101 Z" fill="#1A1815" />
              <path d="M55,9 A46,46 0 0,0 55,101 Z" fill={`url(#hatch-${side})`} />
            </>
          )}
          {/* Right half */}
          {blackRightHalf && (
            <>
              <path d="M55,9 A46,46 0 0,1 55,101 Z" fill="#1A1815" />
              <path d="M55,9 A46,46 0 0,1 55,101 Z" fill={`url(#hatch-${side})`} />
            </>
          )}
          <line x1="55" y1="9" x2="55" y2="101" stroke="#766F63" strokeWidth="1" strokeDasharray="3 2" />
          <line x1="9" y1="55" x2="101" y2="55" stroke="#766F63" strokeWidth="1" strokeDasharray="3 2" />
        </svg>
        <span className="mt-1 text-[11px] font-mono-tabular text-[var(--ink-muted)]">
          {deficit === 'none'
            ? 'Câmp intact'
            : deficit === 'all'
            ? 'Orbire completă'
            : deficit === 'temporal'
            ? 'Lipsă câmp temporal'
            : 'Lipsă câmp nazal'}
        </span>
      </div>
    );
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--paper-border)] pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
            <span className="font-semibold text-[var(--amber-accent)]">Modul 2</span>
            <span aria-hidden="true">·</span>
            <span>Manual pp. 46–48</span>
            <span aria-hidden="true">·</span>
            <span>Competențele 1.2, 2.2, 4.2, 5.1</span>
          </div>
          <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]">
            Fotochimia retinei și calea de conducere vizuală
          </h1>
        </div>
        <div className="text-xs font-mono-tabular text-[var(--ink-secondary)]">
          Leziuni analizate: {progress.testedLesions.length} / {PATHWAY_LESIONS.length}
        </div>
      </div>

      {/* SECTION A: Photochemistry & Photoreceptors */}
      <section className="mt-6 rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-surface)] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-lg font-bold text-[var(--ink-primary)]">
              1. Fotochimia vederii: bastonașe față de conuri și adaptarea la lumină
            </h2>
            <p className="text-xs sm:text-sm text-[var(--ink-secondary)]">
              Reglează intensitatea luminoasă și observă dinamica rodopsinei, activarea receptorilor și efectul carențelor.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              speakRomanianText(
                'Celulele cu bastonaș conțin rodopsină și asigură vederea crepusculară. Celulele cu con conțin iodopsină și asigură vederea diurnă și cromatică.'
              )
            }
            className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg border border-[var(--paper-border)] bg-[var(--paper-bg)] text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--amber-accent)] cursor-pointer"
          >
            <Volume2 className="h-3.5 w-3.5 text-[var(--amber-accent)]" aria-hidden="true" />
            Citește sinteza
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Photochemical Reaction & Slider */}
          <div className="lg:col-span-6 rounded-xl border border-[var(--paper-border)] bg-[var(--paper-bg)] p-4 sm:p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-[var(--ink-primary)]">
              <label htmlFor="light-intensity-slider" className="inline-flex items-center gap-1.5">
                {isScotopicDominant ? (
                  <Moon className="h-4 w-4 text-[var(--azure-info)]" aria-hidden="true" />
                ) : (
                  <Sun className="h-4 w-4 text-[var(--amber-accent)]" aria-hidden="true" />
                )}
                Intensitate luminoasă ambientală:
              </label>
              <span className="font-mono-tabular text-[var(--amber-accent)]">
                {lightLevel < 15
                  ? '0,01 lx · Întuneric / Crepuscul'
                  : lightLevel < 55
                  ? '450 lx · Lumină de interior'
                  : '50.000 lx · Lumină solară'}
              </span>
            </div>

            <input
              id="light-intensity-slider"
              type="range"
              min={0}
              max={100}
              value={lightLevel}
              onChange={(e) => setLightLevel(Number(e.target.value))}
              className="mt-2.5 w-full accent-[var(--amber-accent)] cursor-pointer"
            />

            {/* Profile Toggle */}
            <div className="mt-4">
              <span className="block text-xs font-semibold text-[var(--ink-primary)] mb-1.5">
                Profil funcțional retinian:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'normal', label: 'Retină normală' },
                    { id: 'hemeralopie', label: 'Hemeralopie (deficit vit. A)' },
                    { id: 'daltonism', label: 'Daltonism (roșu-verde X-linkat)' },
                  ] as { id: VisionProfile; label: string }[]
                ).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setVisionProfile(p.id)}
                    className={`min-h-[34px] px-2.5 py-1 rounded-md border text-xs font-medium cursor-pointer ${
                      visionProfile === p.id
                        ? 'bg-[var(--ink-primary)] text-[var(--paper-bg)] border-[var(--ink-primary)]'
                        : 'bg-[var(--paper-surface)] text-[var(--ink-secondary)] border-[var(--paper-border)] hover:border-[var(--amber-accent)]'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Dynamic Biochemical Equilibrium Readout */}
            <div className="mt-4 rounded-lg border border-[var(--paper-border)] bg-[var(--paper-surface)] p-4">
              <p className="font-mono-tabular text-xs font-semibold text-[var(--ink-primary)] text-center">
                Rodopsină ⇌ Retinen (Vitamina A) + Opsină
              </p>

              <div className="mt-3 space-y-2.5">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[var(--ink-secondary)]">Rezervă de rodopsină intactă:</span>
                    <span className="font-mono-tabular font-semibold text-[var(--ink-primary)]">
                      {rhodopsinIntactPercent}%
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-[var(--paper-muted)] overflow-hidden">
                    <div
                      className="h-full bg-[#6D28D9] transition-all duration-200"
                      style={{ width: `${rhodopsinIntactPercent}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[var(--ink-secondary)]">Pigment descompus (generare impuls):</span>
                    <span className="font-mono-tabular font-semibold text-[var(--amber-accent)]">
                      {dissociatedPercent}%
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-[var(--paper-muted)] overflow-hidden">
                    <div
                      className="h-full bg-[var(--amber-accent)] transition-all duration-200"
                      style={{ width: `${dissociatedPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              <p className="mt-3 text-xs text-[var(--ink-secondary)]">
                {visionProfile === 'hemeralopie'
                  ? '▲ Carența de vitamină A împiedică resinteza rodopsinei: vederea la lumină slabă este sever compromisă (orbire de noapte).'
                  : visionProfile === 'daltonism'
                  ? '▲ Lipsa sau anomalia pigmentului iodopsină pentru roșu/verde din conuri (transmitere recesivă X-linkată) împiedică diferențierea cromatică.'
                  : isScotopicDominant
                  ? '● Vedere scotopică (bastonașe): prag scăzut de excitabilitate, fără percepția culorilor. Adaptarea completă la întuneric durează ~30 de minute.'
                  : '● Vedere fotopică (conuri): iodopsinele (roșu, verde, albastru) asigură acuitate maximă și vedere cromatică. Adaptarea la lumină durează ~5 minute.'}
              </p>
            </div>
          </div>

          {/* Comparison Table: Rods vs Cones */}
          <div className="lg:col-span-6 rounded-xl border border-[var(--paper-border)] bg-[var(--paper-bg)] p-4 sm:p-5">
            <h3 className="text-sm font-bold text-[var(--ink-primary)] mb-3">
              Comparație structurală și funcțională (Manual p. 46)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[var(--paper-border)] text-[var(--ink-muted)]">
                    <th className="py-2 pr-3 font-semibold">Criteriu</th>
                    <th className="py-2 pr-3 font-semibold text-[var(--ink-primary)]">Celule cu bastonaș</th>
                    <th className="py-2 font-semibold text-[var(--amber-accent)]">Celule cu con</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--paper-border)] text-[var(--ink-secondary)]">
                  <tr>
                    <td className="py-2 pr-3 font-medium text-[var(--ink-primary)]">Număr / retină</td>
                    <td className="py-2 pr-3 font-mono-tabular">~125 milioane</td>
                    <td className="py-2 font-mono-tabular">6–7 milioane</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium text-[var(--ink-primary)]">Localizare</td>
                    <td className="py-2 pr-3">Predominant la periferie</td>
                    <td className="py-2">Concentrate în maculă; exclusiv în fovee</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium text-[var(--ink-primary)]">Pigment</td>
                    <td className="py-2 pr-3">Rodopsină</td>
                    <td className="py-2">Iodopsină (3 tipuri: R, V, A)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium text-[var(--ink-primary)]">Tip vedere</td>
                    <td className="py-2 pr-3">Scotopică (crepusculară), acromatică</td>
                    <td className="py-2">Fotopică (diurnă), cromatică, fină</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium text-[var(--ink-primary)]">Sinapse retiniene</td>
                    <td className="py-2 pr-3">Convergență mare (sensibilitate ↑)</td>
                    <td className="py-2">Sinapsă 1:1 în fovee (acuitate ↑)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium text-[var(--ink-primary)]">Patologie</td>
                    <td className="py-2 pr-3">Hemeralopie</td>
                    <td className="py-2">Daltonism / Acromatopsie</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B: Visual Pathway & Lesion Simulator */}
      <section className="mt-8 rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-surface)] p-5 sm:p-6">
        <div className="mb-4">
          <h2 className="text-lg font-bold text-[var(--ink-primary)]">
            2. Simulatorul căii optice și al leziunilor de câmp vizual
          </h2>
          <p className="text-xs sm:text-sm text-[var(--ink-secondary)]">
            Selectează un punct de leziune pe traseul retină → chiasmă optică → tract optic → cortex occipital pentru a observa deficitul rezultat la perimetrie.
          </p>
        </div>

        {/* Lesion Selector Buttons */}
        <div className="flex flex-wrap gap-2 mb-5" role="group" aria-label="Selectare punct leziune cale optică">
          {PATHWAY_LESIONS.map((lesion) => {
            const active = lesion.id === selectedLesionId;
            return (
              <button
                key={lesion.id}
                type="button"
                onClick={() => handleSelectLesion(lesion.id)}
                className={`min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                  active
                    ? 'bg-[var(--amber-accent)] text-white border-[var(--amber-accent)]'
                    : 'bg-[var(--paper-bg)] text-[var(--ink-primary)] border-[var(--paper-border)] hover:border-[var(--amber-accent)]'
                }`}
              >
                {lesion.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Dorsal Schematic SVG */}
          <div className="lg:col-span-7 rounded-xl border border-[var(--paper-border)] bg-[var(--paper-bg)] p-4">
            <svg
              viewBox="0 0 460 280"
              className="w-full h-auto"
              role="img"
              aria-label="Schema dorsală a căii optice cu decusația la chiasma optică"
            >
              {/* Visual Fields Header */}
              <text x="145" y="18" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1A1815">
                Ochi stâng
              </text>
              <text x="315" y="18" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1A1815">
                Ochi drept
              </text>

              {/* Left & Right Eyes */}
              <circle cx="145" cy="52" r="22" fill="#FFFDF8" stroke="#1A1815" strokeWidth="2" />
              <circle cx="315" cy="52" r="22" fill="#FFFDF8" stroke="#1A1815" strokeWidth="2" />
              <text x="112" y="55" fontSize="8.5" fill="#0369A1" fontWeight="600">Temp.</text>
              <text x="172" y="55" fontSize="8.5" fill="#B45309" fontWeight="600">Naz.</text>
              <text x="272" y="55" fontSize="8.5" fill="#B45309" fontWeight="600">Naz.</text>
              <text x="342" y="55" fontSize="8.5" fill="#0369A1" fontWeight="600">Temp.</text>

              {/* Temporal uncrossed fibers (Blue) */}
              <path
                d="M128 69 L128 165 L145 205 L155 245"
                fill="none"
                stroke="#0369A1"
                strokeWidth="2.5"
              />
              <path
                d="M332 69 L332 165 L315 205 L305 245"
                fill="none"
                stroke="#0369A1"
                strokeWidth="2.5"
                opacity={selectedLesionId === 'nerv_drept' ? 0.25 : 1}
              />

              {/* Nasal crossed fibers (Amber) */}
              <path
                d="M162 69 L230 128 L315 165 L300 205 L292 245"
                fill="none"
                stroke="#D97706"
                strokeWidth="2.5"
              />
              <path
                d="M298 69 L230 128 L145 165 L160 205 L168 245"
                fill="none"
                stroke="#D97706"
                strokeWidth="2.5"
              />

              {/* Anatomical Nodes */}
              <rect x="200" y="118" width="60" height="20" rx="4" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.5" />
              <text x="230" y="131" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#1A1815">
                Chiasmă
              </text>

              {/* Lateral Geniculate Nuclei */}
              <ellipse cx="152" cy="198" rx="28" ry="12" fill="#EDE9DF" stroke="#1A1815" strokeWidth="1.5" />
              <text x="152" y="201" textAnchor="middle" fontSize="8" fontWeight="600" fill="#1A1815">
                CGL stâng
              </text>
              <ellipse cx="308" cy="198" rx="28" ry="12" fill="#EDE9DF" stroke="#1A1815" strokeWidth="1.5" />
              <text x="308" y="201" textAnchor="middle" fontSize="8" fontWeight="600" fill="#1A1815">
                CGL drept
              </text>

              {/* Occipital Cortex */}
              <rect x="118" y="242" width="84" height="26" rx="5" fill="#FFFDF8" stroke="#1A1815" strokeWidth="1.75" />
              <text x="160" y="258" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#1A1815">
                Cortex stâng (V1)
              </text>
              <rect x="258" y="242" width="84" height="26" rx="5" fill="#FFFDF8" stroke="#1A1815" strokeWidth="1.75" />
              <text x="300" y="258" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#1A1815">
                Cortex drept (V1)
              </text>

              {/* Interactive Lesion Markers */}
              {selectedLesionId === 'nerv_drept' && (
                <g className="cursor-pointer">
                  <line x1="292" y1="90" x2="340" y2="90" stroke="#B91C1C" strokeWidth="4" />
                  <circle cx="316" cy="90" r="8" fill="#B91C1C" />
                  <text x="350" y="93" fontSize="9" fontWeight="700" fill="#B91C1C">Leziune 1</text>
                </g>
              )}
              {selectedLesionId === 'chiasma' && (
                <g>
                  <line x1="230" y1="112" x2="230" y2="144" stroke="#B91C1C" strokeWidth="4" />
                  <circle cx="230" cy="128" r="7" fill="#B91C1C" />
                </g>
              )}
              {selectedLesionId === 'tract_drept' && (
                <g>
                  <line x1="286" y1="162" x2="340" y2="162" stroke="#B91C1C" strokeWidth="4" />
                  <circle cx="313" cy="162" r="7" fill="#B91C1C" />
                </g>
              )}
              {selectedLesionId === 'cortex_stang' && (
                <g>
                  <rect x="118" y="242" width="84" height="26" rx="5" fill="#FEE2E2" stroke="#B91C1C" strokeWidth="2.5" />
                  <text x="160" y="258" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#991B1B">
                    Cortex stâng lezat
                  </text>
                </g>
              )}
            </svg>
          </div>

          {/* Right Perimetry Output & Clinical Mechanism */}
          <div className="lg:col-span-5 flex flex-col gap-4 rounded-xl border border-[var(--paper-border)] bg-[var(--paper-bg)] p-4 sm:p-5">
            <div>
              <span className="text-xs font-semibold text-[var(--amber-accent)]">
                Rezultat perimetrie binoculară
              </span>
              <h3 className="mt-1 text-lg font-bold text-[var(--ink-primary)]">
                {activeLesion.clinicalCondition}
              </h3>
              <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                Sediu: {activeLesion.anatomicalSite}
              </p>
            </div>

            {/* Binocular Perimetry Discs */}
            <div className="flex items-center justify-around rounded-lg border border-[var(--paper-border)] bg-[var(--paper-surface)] py-4 px-2">
              {renderPerimetryDisc('Câmp ochi stâng', activeLesion.leftEyeDeficit, 'left')}
              {renderPerimetryDisc('Câmp ochi drept', activeLesion.rightEyeDeficit, 'right')}
            </div>

            <div className="rounded-lg border border-[var(--paper-border)] bg-[var(--paper-surface)] p-3.5 text-xs sm:text-sm text-[var(--ink-secondary)]">
              <strong className="block text-[var(--ink-primary)] mb-1">
                Explicație neuroanatomică:
              </strong>
              {accessibility.cesSimplified
                ? activeLesion.cesMechanism
                : activeLesion.mechanism}
            </div>

            <div className="text-xs text-[var(--ink-muted)] flex items-center gap-2">
              <Layers className="h-3.5 w-3.5 text-[var(--amber-accent)] shrink-0" aria-hidden="true" />
              <span>
                Secvență sinaptică: Fotoreceptor → Neuron bipolar (I) → Neuron multipolar (II) →
                Corp geniculat lateral (III) → Lob occipital.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION C: Module 2 Assessment */}
      <AssessmentDeck
        title="Evaluare Modul 2: Fotochimia retinei și calea vizuală"
        items={moduleItems}
        dokFilter={dokFilter}
        answers={progress.answers}
        onRecordAnswer={onRecordAnswer}
        accessibility={accessibility}
      />

      <div className="mt-6 flex justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs text-[var(--ink-muted)]">
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          Urmează lucrările practice și studiile de caz clinic
        </span>
        <button
          type="button"
          onClick={onGoNextModule}
          className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[var(--ink-primary)] text-[var(--paper-bg)] text-sm font-semibold hover:bg-[var(--amber-accent)] hover:text-white transition-colors cursor-pointer"
        >
          Continuă la Modulul 3 →
        </button>
      </div>
    </div>
  );
};
