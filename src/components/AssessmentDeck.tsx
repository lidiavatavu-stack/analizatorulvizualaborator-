import React, { useMemo, useState } from 'react';
import { CheckCircle2, HelpCircle, Lightbulb, Volume2, XCircle } from 'lucide-react';
import {
  AccessibilitySettings,
  AnswerRecord,
  AssessmentItem,
  DokFilter,
} from '../types/lesson';
import {
  getShuffledOptionOrder,
  speakRomanianText,
  validateConceptGroups,
} from '../utils/feedbackEngine';

interface AssessmentDeckProps {
  title: string;
  items: AssessmentItem[];
  dokFilter: DokFilter;
  answers: Record<string, AnswerRecord>;
  onRecordAnswer: (record: AnswerRecord) => void;
  accessibility: AccessibilitySettings;
}

export const AssessmentDeck: React.FC<AssessmentDeckProps> = ({
  title,
  items,
  dokFilter,
  answers,
  onRecordAnswer,
  accessibility,
}) => {
  const [openInputs, setOpenInputs] = useState<Record<string, string>>({});
  const [visibleHints, setVisibleHints] = useState<Record<string, boolean>>({});
  const [openValidationDetails, setOpenValidationDetails] = useState<
    Record<string, { matchedLabels: string[]; missingLabels: string[] }>
  >({});

  const filteredItems = useMemo(() => {
    if (dokFilter === 'all') return items;
    return items.filter((item) => item.dok === dokFilter);
  }, [items, dokFilter]);

  const solvedInModule = items.filter((i) => answers[i.id]?.isCorrect).length;

  const handleMcqSelect = (item: AssessmentItem, originalIdx: number) => {
    const isCorrect = originalIdx === item.correctIndex;
    const prev = answers[item.id];
    onRecordAnswer({
      itemId: item.id,
      isCorrect,
      userAnswerText: item.options ? item.options[originalIdx] : '',
      selectedOriginalIndex: originalIdx,
      attempts: (prev?.attempts ?? 0) + 1,
      updatedAt: Date.now(),
    });
  };

  const handleOpenSubmit = (item: AssessmentItem) => {
    const existing = answers[item.id]?.userAnswerText ?? '';
    const text = (openInputs[item.id] ?? existing).trim();
    if (!text || !item.acceptedGroups) return;
    const res = validateConceptGroups(text, item.acceptedGroups);
    setOpenValidationDetails((prev) => ({
      ...prev,
      [item.id]: {
        matchedLabels: res.matchedLabels,
        missingLabels: res.missingLabels,
      },
    }));
    const prev = answers[item.id];
    onRecordAnswer({
      itemId: item.id,
      isCorrect: res.isValid,
      userAnswerText: text,
      attempts: (prev?.attempts ?? 0) + 1,
      updatedAt: Date.now(),
    });
  };

  return (
    <section
      aria-label={`Evaluare ${title}`}
      className="mt-8 rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-surface)] p-5 sm:p-8"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[var(--paper-border)] pb-4">
        <div>
          <h2 className="text-xl font-bold text-[var(--ink-primary)]">{title}</h2>
          <p className="mt-1 text-xs text-[var(--ink-muted)]">
            {dokFilter === 'all'
              ? 'Toate cele 3 niveluri cognitive (DOK 1, DOK 2, DOK 3)'
              : `Filtru activ: DOK ${dokFilter}`}
            {' · '}
            Opțiuni amestecate aleatoriu (Fisher-Yates) · Feedback formativ imediat
          </p>
        </div>

        <div className="text-sm font-mono-tabular font-semibold text-[var(--ink-primary)]">
          Progres modul: {solvedInModule} / {items.length} corecte
        </div>
      </div>

      <div className="mt-6 space-y-6">
        {filteredItems.map((item, idx) => {
          const record = answers[item.id];
          const promptText = accessibility.cesSimplified ? item.cesPrompt : item.prompt;
          const shuffledOrder =
            item.type === 'mcq' && item.options
              ? getShuffledOptionOrder(item.id, item.options.length)
              : [];

          const dokLabel =
            item.dok === 1
              ? 'DOK 1 · Reproducere'
              : item.dok === 2
              ? 'DOK 2 · Aplicare'
              : 'DOK 3 · Gândire strategică';

          return (
            <article
              key={item.id}
              className="rounded-xl border border-[var(--paper-border)] bg-[var(--paper-bg)] p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-tabular font-semibold text-[var(--amber-accent)]">
                    Item {idx + 1}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[var(--ink-primary)]">{dokLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>Competența {item.competencyCode}</span>
                </div>

                <div className="flex items-center gap-2">
                  {record && (
                    <span
                      className={`inline-flex items-center gap-1 font-semibold ${
                        record.isCorrect ? 'text-[var(--emerald-ok)]' : 'text-[var(--coral-err)]'
                      }`}
                    >
                      {record.isCorrect ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Corect
                        </>
                      ) : (
                        <>
                          <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          Necesită revizuire
                        </>
                      )}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => speakRomanianText(promptText)}
                    title="Citește cerința cu voce tare"
                    aria-label={`Citește itemul ${idx + 1}`}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded border border-[var(--paper-border)] bg-[var(--paper-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Audio</span>
                  </button>
                </div>
              </div>

              <p
                className={`mt-3 font-semibold text-[var(--ink-primary)] ${
                  accessibility.cesSimplified ? 'ces-simplified-body' : 'text-base'
                }`}
              >
                {promptText}
              </p>

              {/* MCQ Options */}
              {item.type === 'mcq' && item.options && (
                <div className="mt-4 grid grid-cols-1 gap-2.5" role="radiogroup" aria-label={promptText}>
                  {shuffledOrder.map((origIdx, displayIdx) => {
                    const optionText = item.options![origIdx];
                    const isSelected = record?.selectedOriginalIndex === origIdx;
                    const isCorrectOption = origIdx === item.correctIndex;
                    const showDemoAnswer = accessibility.professorDemo && isCorrectOption;

                    let stateStyle =
                      'border-[var(--paper-border)] bg-[var(--paper-surface)] text-[var(--ink-primary)] hover:border-[var(--amber-accent)]';
                    if (isSelected && record?.isCorrect) {
                      stateStyle =
                        'border-[var(--emerald-ok)] bg-[#ECFDF5] text-[#065F46] font-semibold';
                    } else if (isSelected && !record?.isCorrect) {
                      stateStyle =
                        'border-[var(--coral-err)] bg-[#FEF2F2] text-[#991B1B] font-semibold';
                    } else if (showDemoAnswer) {
                      stateStyle =
                        'border-[var(--emerald-ok)] bg-[#ECFDF5]/70 text-[#065F46]';
                    }

                    return (
                      <button
                        key={origIdx}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => handleMcqSelect(item, origIdx)}
                        className={`flex items-start gap-3 text-left min-h-[44px] rounded-lg border px-3.5 py-2.5 text-sm transition-colors cursor-pointer ${stateStyle}`}
                      >
                        <span className="font-mono-tabular text-xs font-semibold mt-0.5 shrink-0">
                          {String.fromCharCode(65 + displayIdx)}.
                        </span>
                        <span className="flex-1">{optionText}</span>
                        {showDemoAnswer && (
                          <span className="text-[11px] font-mono-tabular shrink-0 text-[var(--emerald-ok)]">
                            [Cheie profesor]
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Open-ended Deterministic Validation */}
              {item.type === 'open' && (
                <div className="mt-4">
                  <label
                    htmlFor={`open-${item.id}`}
                    className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5"
                  >
                    Redactează răspunsul argumentat folosind termeni biologici exacți:
                  </label>
                  <textarea
                    id={`open-${item.id}`}
                    rows={3}
                    value={openInputs[item.id] ?? record?.userAnswerText ?? ''}
                    onChange={(e) =>
                      setOpenInputs((prev) => ({ ...prev, [item.id]: e.target.value }))
                    }
                    placeholder="Scrie aici explicația ta..."
                    className="w-full rounded-lg border border-[var(--paper-border)] bg-[var(--paper-surface)] p-3 text-sm text-[var(--ink-primary)] focus:outline-2 focus:outline-[var(--amber-bright)]"
                  />
                  <div className="mt-2.5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleOpenSubmit(item)}
                      className="min-h-[40px] px-4 py-2 rounded-lg bg-[var(--ink-primary)] text-[var(--paper-bg)] text-xs font-semibold hover:bg-[var(--amber-accent)] hover:text-white transition-colors cursor-pointer"
                    >
                      Verifică răspunsul
                    </button>

                    {openValidationDetails[item.id] && (
                      <div className="text-xs text-[var(--ink-secondary)]">
                        {openValidationDetails[item.id].matchedLabels.length > 0 && (
                          <span className="text-[var(--emerald-ok)] font-medium">
                            Concepte identificate: {openValidationDetails[item.id].matchedLabels.join(', ')}.{' '}
                          </span>
                        )}
                        {openValidationDetails[item.id].missingLabels.length > 0 && (
                          <span className="text-[var(--amber-accent)] font-medium">
                            De completat: {openValidationDetails[item.id].missingLabels.join(', ')}.
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Hint & Feedback Controls */}
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setVisibleHints((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                  }
                  className="inline-flex items-center gap-1.5 min-h-[36px] px-2.5 py-1 rounded-md border border-[var(--paper-border)] bg-[var(--paper-surface)] text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
                >
                  <HelpCircle className="h-3.5 w-3.5 text-[var(--amber-accent)]" aria-hidden="true" />
                  {visibleHints[item.id] ? 'Ascunde indiciul socratic' : 'Indiciu socratic'}
                </button>
              </div>

              {visibleHints[item.id] && (
                <div className="mt-3 rounded-lg border border-[var(--amber-accent)]/40 bg-[#FFFBEB] p-3 text-xs text-[var(--ink-primary)]">
                  <strong className="inline-flex items-center gap-1 font-semibold text-[var(--amber-accent)]">
                    <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                    Ghid socratic:
                  </strong>{' '}
                  {item.socraticHint}
                </div>
              )}

              {(record || accessibility.professorDemo) && (
                <div className="mt-3 rounded-lg border border-[var(--paper-border)] bg-[var(--paper-surface)] p-3.5 text-xs sm:text-sm text-[var(--ink-secondary)]">
                  <strong className="font-semibold text-[var(--ink-primary)]">
                    Explicație și feedback formativ:{' '}
                  </strong>
                  {item.explanation}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
};
