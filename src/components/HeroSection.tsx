import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Compass, FlaskConical, Layers } from 'lucide-react';
import { AccessibilitySettings, RankTier, TabId } from '../types/lesson';
import { RANK_TIERS } from '../utils/feedbackEngine';

interface HeroSectionProps {
  onSelectTab: (tab: TabId) => void;
  studentName: string;
  studentClass: string;
  studentNote: string;
  onUpdateStudentMeta: (field: 'studentName' | 'studentClass' | 'studentNote', value: string) => void;
  overallPercent: number;
  correctCount: number;
  totalItems: number;
  rank: RankTier;
  accessibility: AccessibilitySettings;
}

const GREETING_PHRASES = [
  'Explorează anatomia globului ocular și mecanica acomodării.',
  'Descifrează fotochimia retinei și decusația căii optice.',
  'Rezolvă protocoale de laborator și studii de caz clinic.',
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSelectTab,
  studentName,
  studentClass,
  studentNote,
  onUpdateStudentMeta,
  overallPercent,
  correctCount,
  totalItems,
  rank,
  accessibility,
}) => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [typedLength, setTypedLength] = useState(GREETING_PHRASES[0].length);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setTypedLength(GREETING_PHRASES[phraseIndex].length);
      return;
    }

    const currentPhrase = GREETING_PHRASES[phraseIndex];
    setTypedLength(0);

    let charIdx = 0;
    const typeInterval = window.setInterval(() => {
      charIdx += 1;
      setTypedLength(charIdx);
      if (charIdx >= currentPhrase.length) {
        window.clearInterval(typeInterval);
      }
    }, 30);

    const switchTimeout = window.setTimeout(() => {
      setPhraseIndex((prev) => (prev + 1) % GREETING_PHRASES.length);
    }, 5200);

    return () => {
      window.clearInterval(typeInterval);
      window.clearTimeout(switchTimeout);
    };
  }, [phraseIndex]);

  const displayedGreeting = GREETING_PHRASES[phraseIndex].slice(0, typedLength);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      {/* Editorial Notebook Hero Card */}
      <section className="relative rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-surface)] p-6 sm:p-10">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
          <div className="max-w-2xl">
            {/* Editorial Notebook Label (Clean unboxed metadata) */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-[var(--ink-muted)]">
              <span>Biologie · Clasa a XI-a</span>
              <span aria-hidden="true">/</span>
              <span>Manual pp. 44–48</span>
              <span aria-hidden="true">/</span>
              <span>11 competențe specifice</span>
            </div>

            {/* Display Headline with SVG Marker Highlight */}
            <h1
              className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-[var(--ink-primary)] leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Caiet de laborator:{' '}
              <span className="relative inline-block">
                <span className="relative z-10">Analizatorul vizual</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 320 26"
                  className="pointer-events-none absolute -bottom-1 left-0 w-full h-5 z-0"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M4 17 Q 95 9, 175 15 T 316 12"
                    fill="none"
                    stroke="var(--amber-highlight)"
                    strokeWidth="18"
                    strokeLinecap="round"
                    className="highlighter-path"
                  />
                </svg>
              </span>
            </h1>

            {/* Animated Typewriter Greeting */}
            <p className="mt-4 min-h-[28px] font-mono-tabular text-sm sm:text-base text-[var(--amber-accent)] font-medium">
              {displayedGreeting}
              <span className="inline-block w-0.5 h-4 ml-1 align-middle bg-[var(--amber-accent)]" aria-hidden="true" />
            </p>

            <p
              className={`mt-4 text-[var(--ink-secondary)] max-w-xl ${
                accessibility.cesSimplified ? 'ces-simplified-body' : 'text-base'
              }`}
            >
              {accessibility.cesSimplified
                ? 'Aici înveți pas cu pas cum funcționează ochiul uman, cum se formează imaginile pe retină și cum ajung semnalele la creier. Poți folosi simulatoarele și exercițiile în ritmul tău.'
                : 'Platformă interactivă de performanță pentru studiul segmentului receptor, al opticii acomodării, al fotochimiei retiniene și al căilor nervoase vizuale, cu diferențiere cognitivă DOK 1–3 și validare clinică.'}
            </p>

            {/* Primary CTA + Quick Report link */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onSelectTab('modul1')}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[var(--ink-primary)] text-[var(--paper-bg)] text-sm font-semibold hover:bg-[var(--amber-accent)] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Începe Modulul 1</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onSelectTab('raport')}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-[var(--paper-border)] bg-[var(--paper-bg)] text-[var(--ink-primary)] text-sm font-semibold hover:border-[var(--amber-accent)] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Vezi fișa de progres</span>
              </button>
            </div>
          </div>

          {/* Right Column: Authentic SVG Lab Stamp + Dynamic Student Notebook Note */}
          <div className="flex flex-col gap-4 lg:w-80 shrink-0">
            {/* SVG Lab Stamp */}
            <div className="flex items-center justify-between rounded-xl border border-[var(--paper-border)] bg-[var(--paper-bg)] p-4">
              <div>
                <p className="text-xs font-semibold text-[var(--ink-primary)]">
                  Rang curent: {rank.title}
                </p>
                <p className="mt-1 text-xs text-[var(--ink-secondary)] tabular-nums">
                  {correctCount} / {totalItems} itemi DOK rezolvați · {overallPercent}% progres
                </p>
                <div className="mt-2.5 h-2 w-full rounded-full bg-[var(--paper-muted)] overflow-hidden">
                  <div
                    className="h-full bg-[var(--amber-accent)] transition-all duration-300"
                    style={{ width: `${overallPercent}%` }}
                  />
                </div>
              </div>

              <svg
                width="68"
                height="68"
                viewBox="0 0 80 80"
                className="shrink-0 ml-3 text-[var(--amber-accent)] -rotate-6"
                aria-label="Ștampilă laborator aprobat clasa a XI-a"
              >
                <circle
                  cx="40"
                  cy="40"
                  r="34"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray="4 2"
                />
                <circle cx="40" cy="40" r="27" fill="none" stroke="currentColor" strokeWidth="1" />
                <text
                  x="40"
                  y="33"
                  textAnchor="middle"
                  fontSize="7.5"
                  fontWeight="700"
                  fill="currentColor"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  LAB BIO XI
                </text>
                <text
                  x="40"
                  y="45"
                  textAnchor="middle"
                  fontSize="6.5"
                  fontWeight="600"
                  fill="currentColor"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  DOK 1 · 2 · 3
                </text>
                <text
                  x="40"
                  y="56"
                  textAnchor="middle"
                  fontSize="6"
                  fill="currentColor"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  VERIFICAT
                </text>
              </svg>
            </div>

            {/* Dynamic Student Notebook Note */}
            <div className="rounded-xl border border-[var(--paper-border)] bg-[#FFFBEB]/60 p-4">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="hero-student-name"
                  className="text-xs font-semibold text-[var(--ink-primary)]"
                >
                  Notiță de laborator (salvată local)
                </label>
                <span className="text-[11px] font-mono-tabular text-[var(--ink-muted)]">
                  Portofoliu
                </span>
              </div>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                <input
                  id="hero-student-name"
                  type="text"
                  value={studentName}
                  onChange={(e) => onUpdateStudentMeta('studentName', e.target.value)}
                  placeholder="Nume elev"
                  aria-label="Nume elev"
                  className="col-span-2 rounded-md border border-[var(--paper-border)] bg-[var(--paper-surface)] px-2.5 py-1.5 text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-2 focus:outline-[var(--amber-bright)]"
                />
                <input
                  type="text"
                  value={studentClass}
                  onChange={(e) => onUpdateStudentMeta('studentClass', e.target.value)}
                  placeholder="Clasa XI"
                  aria-label="Clasa"
                  className="col-span-1 rounded-md border border-[var(--paper-border)] bg-[var(--paper-surface)] px-2.5 py-1.5 text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-2 focus:outline-[var(--amber-bright)]"
                />
              </div>
              <textarea
                rows={2}
                value={studentNote}
                onChange={(e) => onUpdateStudentMeta('studentNote', e.target.value)}
                placeholder="Notează aici întrebarea sau obiectivul tău pentru lecția de azi..."
                aria-label="Notiță personală de laborator"
                className="mt-2 w-full rounded-md border border-[var(--paper-border)] bg-[var(--paper-surface)] px-2.5 py-1.5 text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-2 focus:outline-[var(--amber-bright)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Three Interactive Experience Preview Cards with Custom Inline Scientific SVGs */}
      <section className="mt-8" aria-label="Module interactive de învățare">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h2 className="text-xl font-bold text-[var(--ink-primary)]">
            Traseul lecției de performanță
          </h2>
          <span className="text-xs text-[var(--ink-muted)]">
            3 module interactive · 27 de itemi calibrați DOK 1–3 · Fără reclame sau cont extern
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Card 1: Anatomie și Optică */}
          <button
            type="button"
            onClick={() => onSelectTab('modul1')}
            className="group text-left rounded-xl border border-[var(--paper-border)] bg-[var(--paper-surface)] p-5 hover:border-[var(--amber-accent)] transition-colors flex flex-col justify-between cursor-pointer"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--amber-accent)]">
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  Modul 1
                </span>
                <span>Competențele 1.1 · 1.2 · 2.1 · 4.1</span>
              </div>

              <h3 className="mt-2.5 text-lg font-bold text-[var(--ink-primary)] group-hover:text-[var(--amber-accent)] transition-colors">
                Anatomia ochiului și optica acomodării
              </h3>

              {/* Custom Inline SVG Preview */}
              <div className="my-4 rounded-lg border border-[var(--paper-border)] bg-[var(--paper-bg)] p-3">
                <svg viewBox="0 0 240 100" className="w-full h-24" aria-hidden="true">
                  <circle cx="135" cy="50" r="38" fill="#FFFDF8" stroke="#1A1815" strokeWidth="2" />
                  <path d="M97 50 Q88 30 106 20" fill="none" stroke="#0369A1" strokeWidth="2.5" />
                  <ellipse cx="115" cy="50" rx="6" ry="18" fill="#FDE68A" stroke="#B45309" strokeWidth="1.5" />
                  <line x1="15" y1="36" x2="115" y2="36" stroke="#D97706" strokeWidth="1.5" strokeDasharray="3 2" />
                  <line x1="15" y1="64" x2="115" y2="64" stroke="#D97706" strokeWidth="1.5" strokeDasharray="3 2" />
                  <line x1="115" y1="36" x2="172" y2="50" stroke="#D97706" strokeWidth="1.5" />
                  <line x1="115" y1="64" x2="172" y2="50" stroke="#D97706" strokeWidth="1.5" />
                  <circle cx="172" cy="50" r="3" fill="#047857" />
                  <text x="16" y="24" fontSize="9" fill="#534E45" fontFamily="IBM Plex Mono, monospace">
                    ~60 D · Focar retinian
                  </text>
                </svg>
              </div>

              <p className="text-sm text-[var(--ink-secondary)]">
                Explorează cele 3 tunici concentrice, mediile refringente și testează live miopia,
                hipermetropia și acomodarea cristalinului.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-[var(--paper-border)] flex items-center justify-between text-xs font-semibold text-[var(--ink-primary)]">
              <span>Deschide harta anatomică</span>
              <ArrowRight className="h-4 w-4 text-[var(--amber-accent)]" aria-hidden="true" />
            </div>
          </button>

          {/* Card 2: Fotochimie și Calea Optică */}
          <button
            type="button"
            onClick={() => onSelectTab('modul2')}
            className="group text-left rounded-xl border border-[var(--paper-border)] bg-[var(--paper-surface)] p-5 hover:border-[var(--amber-accent)] transition-colors flex flex-col justify-between cursor-pointer"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--amber-accent)]">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  Modul 2
                </span>
                <span>Competențele 1.2 · 2.2 · 5.1</span>
              </div>

              <h3 className="mt-2.5 text-lg font-bold text-[var(--ink-primary)] group-hover:text-[var(--amber-accent)] transition-colors">
                Fotochimia retinei și calea vizuală
              </h3>

              {/* Custom Inline SVG Preview */}
              <div className="my-4 rounded-lg border border-[var(--paper-border)] bg-[var(--paper-bg)] p-3">
                <svg viewBox="0 0 240 100" className="w-full h-24" aria-hidden="true">
                  <circle cx="55" cy="24" r="12" fill="#FFFDF8" stroke="#1A1815" strokeWidth="1.5" />
                  <circle cx="55" cy="76" r="12" fill="#FFFDF8" stroke="#1A1815" strokeWidth="1.5" />
                  <path d="M67 24 L115 24 L165 24" fill="none" stroke="#0369A1" strokeWidth="1.75" />
                  <path d="M67 76 L115 76 L165 76" fill="none" stroke="#0369A1" strokeWidth="1.75" />
                  <path d="M67 27 L115 50 L165 73" fill="none" stroke="#B45309" strokeWidth="1.75" />
                  <path d="M67 73 L115 50 L165 27" fill="none" stroke="#B45309" strokeWidth="1.75" />
                  <circle cx="115" cy="50" r="6" fill="#FDE68A" stroke="#B45309" strokeWidth="1.5" />
                  <rect x="172" y="14" width="52" height="24" rx="4" fill="#EDE9DF" stroke="#1A1815" strokeWidth="1" />
                  <rect x="172" y="62" width="52" height="24" rx="4" fill="#EDE9DF" stroke="#1A1815" strokeWidth="1" />
                  <text x="198" y="29" textAnchor="middle" fontSize="8" fill="#1A1815" fontFamily="IBM Plex Mono, monospace">
                    CGL st.
                  </text>
                  <text x="198" y="77" textAnchor="middle" fontSize="8" fill="#1A1815" fontFamily="IBM Plex Mono, monospace">
                    CGL dr.
                  </text>
                  <text x="115" y="94" textAnchor="middle" fontSize="8.5" fill="#534E45" fontFamily="IBM Plex Mono, monospace">
                    Chiasmă · Decusație parțială
                  </text>
                </svg>
              </div>

              <p className="text-sm text-[var(--ink-secondary)]">
                Compară bastonașele cu conurile, simulează adaptarea la întuneric și testează
                4 puncte de leziune pe traseul către cortexul occipital.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-[var(--paper-border)] flex items-center justify-between text-xs font-semibold text-[var(--ink-primary)]">
              <span>Simulează leziuni și fotochimie</span>
              <ArrowRight className="h-4 w-4 text-[var(--amber-accent)]" aria-hidden="true" />
            </div>
          </button>

          {/* Card 3: Lucrări practice și cazuri clinice */}
          <button
            type="button"
            onClick={() => onSelectTab('modul3')}
            className="group text-left rounded-xl border border-[var(--paper-border)] bg-[var(--paper-surface)] p-5 hover:border-[var(--amber-accent)] transition-colors flex flex-col justify-between cursor-pointer"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--amber-accent)]">
                  <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                  Modul 3
                </span>
                <span>Competențele 3.1 · 3.2 · 5.2</span>
              </div>

              <h3 className="mt-2.5 text-lg font-bold text-[var(--ink-primary)] group-hover:text-[var(--amber-accent)] transition-colors">
                Lucrări practice și cazuri clinice
              </h3>

              {/* Custom Inline SVG Preview */}
              <div className="my-4 rounded-lg border border-[var(--paper-border)] bg-[var(--paper-bg)] p-3">
                <svg viewBox="0 0 240 100" className="w-full h-24" aria-hidden="true">
                  <circle cx="70" cy="50" r="28" fill="#FFFDF8" stroke="#1A1815" strokeWidth="1.75" />
                  <circle cx="70" cy="50" r="17" fill="#93C5FD" stroke="#1E3A8A" strokeWidth="1" />
                  <circle cx="70" cy="50" r="7" fill="#1A1815" />
                  <circle cx="170" cy="50" r="28" fill="#FFFDF8" stroke="#1A1815" strokeWidth="1.75" />
                  <circle cx="170" cy="50" r="17" fill="#93C5FD" stroke="#1E3A8A" strokeWidth="1" />
                  <circle cx="170" cy="50" r="13" fill="#1A1815" />
                  <text x="70" y="92" textAnchor="middle" fontSize="8" fill="#047857" fontFamily="IBM Plex Mono, monospace">
                    Acetilcolină (Mioză)
                  </text>
                  <text x="170" y="92" textAnchor="middle" fontSize="8" fill="#B45309" fontFamily="IBM Plex Mono, monospace">
                    Atropină (Midriază)
                  </text>
                </svg>
              </div>

              <p className="text-sm text-[var(--ink-secondary)]">
                Parcurge disecția ochiului de mamifer, experimentul farmacologic pupilar, testul
                Mariotte și atelierul de diagnostic clinic.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-[var(--paper-border)] flex items-center justify-between text-xs font-semibold text-[var(--ink-primary)]">
              <span>Intră în laboratorul practic</span>
              <ArrowRight className="h-4 w-4 text-[var(--amber-accent)]" aria-hidden="true" />
            </div>
          </button>
        </div>
      </section>

      {/* Rank Progression Strip */}
      <section className="mt-8 rounded-xl border border-[var(--paper-border)] bg-[var(--paper-surface)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="text-base font-bold text-[var(--ink-primary)]">
            Progresie pe 4 trepte de măiestrie științifică
          </h2>
          <span className="text-xs font-mono-tabular text-[var(--ink-muted)]">
            Salvare automată locală · Fără pierderea datelor
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {RANK_TIERS.map((tier) => {
            const reached = overallPercent >= tier.minPercent;
            const isCurrent = rank.id === tier.id;
            return (
              <div
                key={tier.id}
                className={`rounded-lg border p-3.5 ${
                  isCurrent
                    ? 'border-[var(--amber-accent)] bg-[#FFFBEB]/70'
                    : reached
                    ? 'border-[var(--emerald-ok)]/40 bg-[var(--paper-bg)]'
                    : 'border-[var(--paper-border)] bg-[var(--paper-bg)] opacity-80'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono-tabular text-[var(--ink-muted)]">
                    {tier.minPercent}–{tier.maxPercent}%
                  </span>
                  {reached && (
                    <span className="inline-flex items-center gap-1 font-semibold text-[var(--emerald-ok)]">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {isCurrent ? 'Activ' : 'Atins'}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-sm font-bold text-[var(--ink-primary)]">{tier.title}</p>
                <p className="mt-1 text-xs text-[var(--ink-secondary)]">{tier.description}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
