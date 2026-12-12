import React, { useState } from 'react';
import { Award, CheckCircle2, Printer, RotateCcw, Sparkles, TrendingUp } from 'lucide-react';
import { ASSESSMENT_ITEMS, CLINICAL_CASES } from '../data/curriculumData';
import { AccessibilitySettings, StudentProgress, TabId } from '../types/lesson';
import { generateFormativeFeedback } from '../utils/feedbackEngine';

interface ReportCardProps {
  progress: StudentProgress;
  onUpdateStudentMeta: (field: 'studentName' | 'studentClass' | 'studentNote', value: string) => void;
  onResetProgress: () => void;
  onSelectTab: (tab: TabId) => void;
  accessibility: AccessibilitySettings;
}

export const ReportCard: React.FC<ReportCardProps> = ({
  progress,
  onUpdateStudentMeta,
  onResetProgress,
  onSelectTab,
  accessibility,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  const report = generateFormativeFeedback(progress, ASSESSMENT_ITEMS);

  const m1Total = ASSESSMENT_ITEMS.filter((i) => i.moduleId === 'modul1');
  const m2Total = ASSESSMENT_ITEMS.filter((i) => i.moduleId === 'modul2');
  const m3Total = ASSESSMENT_ITEMS.filter((i) => i.moduleId === 'modul3');

  const m1Solved = m1Total.filter((i) => progress.answers[i.id]?.isCorrect).length;
  const m2Solved = m2Total.filter((i) => progress.answers[i.id]?.isCorrect).length;
  const m3Solved = m3Total.filter((i) => progress.answers[i.id]?.isCorrect).length;

  const currentDate = new Date().toLocaleDateString('ro-RO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      {/* Action Bar (Hidden on print) */}
      <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--paper-border)] bg-[var(--paper-surface)] p-4">
        <div className="text-xs sm:text-sm text-[var(--ink-secondary)]">
          <strong className="font-semibold text-[var(--ink-primary)]">
            Predare prin captură de ecran:
          </strong>{' '}
          Fă o captură de ecran a fișei de mai jos (desktop sau telefon) ori salvează ca PDF pentru portofoliul profesorului.
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg bg-[var(--ink-primary)] text-[var(--paper-bg)] text-xs font-semibold hover:bg-[var(--amber-accent)] hover:text-white transition-colors cursor-pointer"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            Tipărește / Salvează PDF
          </button>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-lg border border-[var(--paper-border)] bg-[var(--paper-bg)] text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--coral-err)] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Resetează progresul
            </button>
          ) : (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="min-h-[40px] px-3 py-2 rounded-lg bg-[var(--coral-err)] text-white text-xs font-semibold cursor-pointer"
              >
                Confirmă ștergerea
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[40px] px-3 py-2 rounded-lg border border-[var(--paper-border)] bg-[var(--paper-surface)] text-xs font-medium text-[var(--ink-primary)] cursor-pointer"
              >
                Anulează
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Printable & Screenshot-Ready Report Card */}
      <article className="print-only-full rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-surface)] p-6 sm:p-8">
        {/* Card Header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 border-b border-[var(--paper-border)] pb-5">
          <div>
            <div className="text-xs font-mono-tabular text-[var(--ink-muted)]">
              Biologie · Clasa a XI-a · Analizatorul vizual · {currentDate}
            </div>
            <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]">
              Fișă individuală de progres și feedback formativ
            </h1>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-[var(--amber-accent)]/50 bg-[#FFFBEB] px-4 py-3 shrink-0">
            <Award className="h-6 w-6 text-[var(--amber-accent)] shrink-0" aria-hidden="true" />
            <div>
              <div className="text-[11px] text-[var(--ink-muted)]">Rang atins</div>
              <div className="text-sm font-bold text-[var(--ink-primary)]">{report.rank.title}</div>
              <div className="font-mono-tabular text-xs font-semibold text-[var(--amber-accent)]">
                Scor total: {report.overallPercent}%
              </div>
            </div>
          </div>
        </div>

        {/* Optional Student Identification Fields */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="report-student-name"
              className="block text-xs font-semibold text-[var(--ink-secondary)] mb-1"
            >
              Nume și prenume elev (opțional pentru captură)
            </label>
            <input
              id="report-student-name"
              type="text"
              value={progress.studentName}
              onChange={(e) => onUpdateStudentMeta('studentName', e.target.value)}
              placeholder="Exemplu: Popescu Andrei"
              className="w-full rounded-lg border border-[var(--paper-border)] bg-[var(--paper-bg)] px-3 py-2 text-sm text-[var(--ink-primary)] focus:outline-2 focus:outline-[var(--amber-bright)]"
            />
          </div>
          <div>
            <label
              htmlFor="report-student-class"
              className="block text-xs font-semibold text-[var(--ink-secondary)] mb-1"
            >
              Clasa și unitatea de învățământ (opțional)
            </label>
            <input
              id="report-student-class"
              type="text"
              value={progress.studentClass}
              onChange={(e) => onUpdateStudentMeta('studentClass', e.target.value)}
              placeholder="Exemplu: a XI-a B"
              className="w-full rounded-lg border border-[var(--paper-border)] bg-[var(--paper-bg)] px-3 py-2 text-sm text-[var(--ink-primary)] focus:outline-2 focus:outline-[var(--amber-bright)]"
            />
          </div>
        </div>

        {/* Quantitative Breakdown: Modules & DOK 1-3 */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Modules Summary */}
          <div className="rounded-xl border border-[var(--paper-border)] bg-[var(--paper-bg)] p-4">
            <h2 className="text-sm font-bold text-[var(--ink-primary)] mb-3">
              Rezultate pe module și activități practice
            </h2>
            <div className="space-y-2.5 text-xs sm:text-sm">
              <div className="flex items-center justify-between">
                <span className="text-[var(--ink-secondary)]">Modul 1 · Anatomie și optică</span>
                <span className="font-mono-tabular font-semibold text-[var(--ink-primary)]">
                  {m1Solved} / {m1Total.length} itemi
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[var(--ink-secondary)]">Modul 2 · Fotochimie și cale vizuală</span>
                <span className="font-mono-tabular font-semibold text-[var(--ink-primary)]">
                  {m2Solved} / {m2Total.length} itemi
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[var(--ink-secondary)]">Modul 3 · Lucrări practice și clinică</span>
                <span className="font-mono-tabular font-semibold text-[var(--ink-primary)]">
                  {m3Solved} / {m3Total.length} itemi
                </span>
              </div>
              <div className="pt-2 border-t border-[var(--paper-border)] flex items-center justify-between">
                <span className="text-[var(--ink-secondary)]">Structuri anatomice explorate</span>
                <span className="font-mono-tabular font-semibold text-[var(--ink-primary)]">
                  {progress.exploredStructures.length} / 12
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[var(--ink-secondary)]">Studii de caz clinic validate</span>
                <span className="font-mono-tabular font-semibold text-[var(--ink-primary)]">
                  {progress.solvedClinicalCases.length} / {CLINICAL_CASES.length}
                </span>
              </div>
            </div>
          </div>

          {/* DOK 1-3 Breakdown */}
          <div className="rounded-xl border border-[var(--paper-border)] bg-[var(--paper-bg)] p-4">
            <h2 className="text-sm font-bold text-[var(--ink-primary)] mb-3">
              Profil cognitiv Norman Webb (DOK 1–3)
            </h2>
            <div className="space-y-3">
              {report.dokBreakdown.map((row) => {
                const label =
                  row.dok === 1
                    ? 'DOK 1 · Reproducere și identificare'
                    : row.dok === 2
                    ? 'DOK 2 · Aplicare și relații cauzale'
                    : 'DOK 3 · Gândire strategică și clinică';
                return (
                  <div key={row.dok}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-medium text-[var(--ink-primary)]">{label}</span>
                      <span className="font-mono-tabular font-semibold text-[var(--amber-accent)]">
                        {row.correct}/{row.total} ({row.percent}%)
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-[var(--paper-muted)] overflow-hidden">
                      <div
                        className="h-full bg-[var(--amber-accent)] transition-all"
                        style={{ width: `${row.percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Deterministic Formative Feedback: Puncte tari & Pasi de progres */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Puncte tari (Glow) */}
          <div className="rounded-xl border border-[var(--emerald-ok)]/40 bg-[#ECFDF5]/60 p-4 sm:p-5">
            <h2 className="text-sm font-bold text-[#065F46] inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Puncte tari (Ce ai demonstrat solid)
            </h2>
            <ul
              className={`mt-3 space-y-2 text-[#065F46] ${
                accessibility.cesSimplified ? 'ces-simplified-body' : 'text-xs sm:text-sm'
              }`}
            >
              {report.glowPoints.map((pt, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="font-mono-tabular font-bold">·</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pasi de progres (Grow) */}
          <div className="rounded-xl border border-[var(--amber-accent)]/40 bg-[#FFFBEB] p-4 sm:p-5">
            <h2 className="text-sm font-bold text-[var(--amber-accent)] inline-flex items-center gap-1.5">
              <TrendingUp className="h-4 w-4" aria-hidden="true" />
              Pași de progres (Unde continui)
            </h2>
            <ul
              className={`mt-3 space-y-2 text-[var(--ink-primary)] ${
                accessibility.cesSimplified ? 'ces-simplified-body' : 'text-xs sm:text-sm'
              }`}
            >
              {report.growSteps.map((step, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="font-mono-tabular font-bold text-[var(--amber-accent)]">·</span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Metacognitive Reflection Prompt */}
        <div className="mt-5 rounded-xl border border-[var(--paper-border)] bg-[var(--paper-bg)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--amber-accent)]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Întrebare de reflecție metacognitivă (Sadler și Hattie)
            </span>
            <p className="mt-1 text-sm font-medium text-[var(--ink-primary)]">
              {report.metacognitiveQuestion}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectTab(report.nextActionTab)}
            className="no-print shrink-0 min-h-[40px] px-4 py-2 rounded-lg bg-[var(--ink-primary)] text-[var(--paper-bg)] text-xs font-semibold hover:bg-[var(--amber-accent)] hover:text-white transition-colors cursor-pointer"
          >
            {report.nextActionLabel}
          </button>
        </div>
      </article>
    </div>
  );
};
