import React, { useEffect, useState } from 'react';
import { Clock, Pause, Play, RotateCcw, ShieldCheck, Sliders } from 'lucide-react';
import { COMPETENCY_CARDS } from '../data/curriculumData';
import { AccessibilitySettings, DokFilter } from '../types/lesson';

interface TeacherGuideProps {
  accessibility: AccessibilitySettings;
  dokFilter: DokFilter;
  onApplyProfile: (profile: 'ces' | 'consolidare' | 'performanta' | 'demo') => void;
}

export const TeacherGuide: React.FC<TeacherGuideProps> = ({
  accessibility,
  dokFilter,
  onApplyProfile,
}) => {
  const [flippedCodes, setFlippedCodes] = useState<Record<string, boolean>>({});
  const [timerSeconds, setTimerSeconds] = useState<number>(600);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [selectedPresetSec, setSelectedPresetSec] = useState<number>(600);

  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning]);

  const toggleCardFlip = (code: string) => {
    setFlippedCodes((prev) => ({ ...prev, [code]: !prev[code] }));
  };

  const setPreset = (seconds: number) => {
    setTimerRunning(false);
    setSelectedPresetSec(seconds);
    setTimerSeconds(seconds);
  };

  const minutes = String(Math.floor(timerSeconds / 60)).padStart(2, '0');
  const seconds = String(timerSeconds % 60).padStart(2, '0');
  const timerPercent =
    selectedPresetSec > 0 ? Math.round((timerSeconds / selectedPresetSec) * 100) : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--paper-border)] pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
            <span className="font-semibold text-[var(--amber-accent)]">Ghidul profesorului</span>
            <span aria-hidden="true">·</span>
            <span>Proiectare didactică și diferențiere</span>
            <span aria-hidden="true">·</span>
            <span>11 competențe specifice (1.1–5.3)</span>
          </div>
          <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]">
            Matricea competențelor și instrumentarul de clasă
          </h1>
        </div>
      </div>

      {/* Top Row: Classroom Timer + One-Click Pedagogical Profiles */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Classroom Timer */}
        <section className="lg:col-span-5 rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-surface)] p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[var(--ink-primary)] inline-flex items-center gap-2">
              <Clock className="h-4 w-4 text-[var(--amber-accent)]" aria-hidden="true" />
              Cronometru de clasă
            </h2>
            <span className="font-mono-tabular text-2xl font-bold text-[var(--ink-primary)]">
              {minutes}:{seconds}
            </span>
          </div>

          <div className="mt-3 h-2 w-full rounded-full bg-[var(--paper-muted)] overflow-hidden">
            <div
              className="h-full bg-[var(--amber-accent)] transition-all duration-300"
              style={{ width: `${timerPercent}%` }}
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {[
              { sec: 300, label: '5 min · Reactualizare' },
              { sec: 600, label: '10 min · Simulare' },
              { sec: 900, label: '15 min · Lab practic' },
              { sec: 1200, label: '20 min · Evaluare' },
            ].map((p) => (
              <button
                key={p.sec}
                type="button"
                onClick={() => setPreset(p.sec)}
                className={`min-h-[34px] px-2.5 py-1 rounded-md border text-xs font-medium cursor-pointer ${
                  selectedPresetSec === p.sec
                    ? 'bg-[var(--paper-muted)] border-[var(--ink-primary)] text-[var(--ink-primary)] font-semibold'
                    : 'bg-[var(--paper-bg)] border-[var(--paper-border)] text-[var(--ink-secondary)] hover:border-[var(--amber-accent)]'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTimerRunning((r) => !r)}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg bg-[var(--ink-primary)] text-[var(--paper-bg)] text-xs font-semibold hover:bg-[var(--amber-accent)] hover:text-white transition-colors cursor-pointer"
            >
              {timerRunning ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  Pauză
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  Pornește
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setTimerSeconds(selectedPresetSec);
              }}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-lg border border-[var(--paper-border)] bg-[var(--paper-bg)] text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Resetează
            </button>
          </div>
        </section>

        {/* One-Click Pedagogical Profiles */}
        <section className="lg:col-span-7 rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-surface)] p-5">
          <h2 className="text-base font-bold text-[var(--ink-primary)] inline-flex items-center gap-2">
            <Sliders className="h-4 w-4 text-[var(--amber-accent)]" aria-hidden="true" />
            Profiluri rapide de diferențiere la clasă (1 clic)
          </h2>
          <p className="mt-1 text-xs text-[var(--ink-secondary)]">
            Configurează instantaneu nivelul cognitiv DOK, formatarea CES și afișarea baremelor pentru proiecția la tablă.
          </p>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onApplyProfile('ces')}
              className={`text-left rounded-xl border p-3.5 cursor-pointer transition-colors ${
                accessibility.cesSimplified && dokFilter === 1
                  ? 'border-[var(--amber-accent)] bg-[#FFFBEB]'
                  : 'border-[var(--paper-border)] bg-[var(--paper-bg)] hover:border-[var(--amber-accent)]'
              }`}
            >
              <div className="text-xs font-bold text-[var(--ink-primary)]">
                Profil CES (Sprijin adaptat)
              </div>
              <div className="mt-1 text-xs text-[var(--ink-secondary)]">
                Text simplificat, spațiere aerisită, contrast ridicat și filtru DOK 1.
              </div>
            </button>

            <button
              type="button"
              onClick={() => onApplyProfile('consolidare')}
              className={`text-left rounded-xl border p-3.5 cursor-pointer transition-colors ${
                !accessibility.cesSimplified && dokFilter === 2
                  ? 'border-[var(--amber-accent)] bg-[#FFFBEB]'
                  : 'border-[var(--paper-border)] bg-[var(--paper-bg)] hover:border-[var(--amber-accent)]'
              }`}
            >
              <div className="text-xs font-bold text-[var(--ink-primary)]">
                Profil Consolidare (DOK 2)
              </div>
              <div className="mt-1 text-xs text-[var(--ink-secondary)]">
                Activează itemii de aplicare și relații cauzale în toate modulele.
              </div>
            </button>

            <button
              type="button"
              onClick={() => onApplyProfile('performanta')}
              className={`text-left rounded-xl border p-3.5 cursor-pointer transition-colors ${
                dokFilter === 3
                  ? 'border-[var(--amber-accent)] bg-[#FFFBEB]'
                  : 'border-[var(--paper-border)] bg-[var(--paper-bg)] hover:border-[var(--amber-accent)]'
              }`}
            >
              <div className="text-xs font-bold text-[var(--ink-primary)]">
                Profil Performanță (DOK 3)
              </div>
              <div className="mt-1 text-xs text-[var(--ink-secondary)]">
                Filtrează exclusiv provocările clinice, calculele dioptrice și transferul.
              </div>
            </button>

            <button
              type="button"
              onClick={() => onApplyProfile('demo')}
              className={`text-left rounded-xl border p-3.5 cursor-pointer transition-colors ${
                accessibility.professorDemo
                  ? 'border-[var(--emerald-ok)] bg-[#ECFDF5]'
                  : 'border-[var(--paper-border)] bg-[var(--paper-bg)] hover:border-[var(--amber-accent)]'
              }`}
            >
              <div className="text-xs font-bold text-[var(--ink-primary)] inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[var(--emerald-ok)]" aria-hidden="true" />
                Mod demo profesor ({accessibility.professorDemo ? 'Activ' : 'Inactiv'})
              </div>
              <div className="mt-1 text-xs text-[var(--ink-secondary)]">
                Afișează cheile de răspuns și baremele clinice pentru discuția frontală.
              </div>
            </button>
          </div>
        </section>
      </div>

      {/* 11 Interactive 3D Flip-Cards */}
      <section className="mt-8" aria-label="Cele 11 competențe specifice">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h2 className="text-lg sm:text-xl font-bold text-[var(--ink-primary)]">
            Cartonașe interactive de competențe (1.1 – 5.3)
          </h2>
          <span className="text-xs text-[var(--ink-muted)]">
            Apasă pe oricare cartonaș pentru a întoarce spre strategia didactică și nota teoretică
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {COMPETENCY_CARDS.map((card) => {
            const isFlipped = !!flippedCodes[card.code];
            return (
              <div key={card.code} className="flip-card-perspective">
                <button
                  type="button"
                  onClick={() => toggleCardFlip(card.code)}
                  aria-pressed={isFlipped}
                  aria-label={`Competența ${card.code}: ${card.title}. Apasă pentru a întoarce cartonașul.`}
                  className={`flip-card-inner w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--amber-bright)] ${
                    isFlipped ? 'is-flipped' : ''
                  }`}
                >
                  {/* Front Face */}
                  <div className="flip-card-face rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-surface)] p-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
                        <span className="font-mono-tabular font-bold text-[var(--amber-accent)]">
                          Competența {card.code}
                        </span>
                        <span>Față · Programă</span>
                      </div>
                      <h3 className="mt-2 text-base font-bold text-[var(--ink-primary)] leading-snug">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-xs font-medium text-[var(--azure-info)]">
                        {card.moduleMapping}
                      </p>
                      <p className="mt-3 text-xs text-[var(--ink-secondary)]">
                        <strong className="text-[var(--ink-primary)]">Dovadă observabilă: </strong>
                        {card.observableEvidence}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-[var(--paper-border)] text-[11px] font-semibold text-[var(--amber-accent)]">
                      Apasă pentru strategie și fundamentare →
                    </div>
                  </div>

                  {/* Back Face */}
                  <div className="flip-card-face flip-card-back rounded-2xl border border-[var(--amber-accent)] bg-[#FFFBEB] p-5 flex flex-col justify-between">
                    <div className="space-y-2.5 text-xs">
                      <div className="flex items-center justify-between text-[var(--ink-muted)]">
                        <span className="font-mono-tabular font-bold text-[var(--amber-accent)]">
                          Competența {card.code}
                        </span>
                        <span>Verso · Metodologie</span>
                      </div>
                      <p className="text-[var(--ink-primary)]">
                        <strong>Strategie didactică: </strong>
                        {card.pedagogicalStrategy}
                      </p>
                      <p className="text-[var(--ink-secondary)]">
                        <strong>Repere formative: </strong>
                        {card.theoristNote}
                      </p>
                      <p className="text-[var(--ink-secondary)]">
                        <strong>Diferențiere: </strong>
                        {card.differentiationTip}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-[var(--amber-accent)]/30 text-[11px] font-semibold text-[var(--ink-primary)]">
                      ← Întoarce la fața competenței
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
