import React, { useEffect } from 'react';
import { Eye, Volume2, VolumeX, BookOpen, ShieldCheck } from 'lucide-react';
import { AccessibilitySettings, DokFilter, RankTier, TabId } from '../types/lesson';

interface NavbarProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  dokFilter: DokFilter;
  onChangeDokFilter: (dok: DokFilter) => void;
  accessibility: AccessibilitySettings;
  onToggleAccessibility: (key: keyof AccessibilitySettings) => void;
  overallPercent: number;
  rank: RankTier;
  onSpeakPageSummary: () => void;
  onStopSpeech: () => void;
}

const NAV_ITEMS: { id: TabId; label: string; shortcut: string }[] = [
  { id: 'acasa', label: 'Acasă', shortcut: '1' },
  { id: 'modul1', label: 'Modul 1', shortcut: '2' },
  { id: 'modul2', label: 'Modul 2', shortcut: '3' },
  { id: 'modul3', label: 'Modul 3', shortcut: '4' },
  { id: 'ghid', label: 'Ghid profesor', shortcut: '5' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  dokFilter,
  onChangeDokFilter,
  accessibility,
  onToggleAccessibility,
  overallPercent,
  rank,
  onSpeakPageSummary,
  onStopSpeech,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const map: Record<string, TabId> = {
        '1': 'acasa',
        '2': 'modul1',
        '3': 'modul2',
        '4': 'modul3',
        '5': 'ghid',
        '6': 'raport',
      };
      if (map[e.key]) {
        onSelectTab(map[e.key]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onSelectTab]);

  return (
    <div className="no-print">
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-[var(--paper-border)] bg-[var(--paper-bg)]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 md:gap-8 px-4 py-2.5 sm:px-6">
          {/* Zone 1: Single text element Brand Wordmark */}
          <button
            type="button"
            onClick={() => onSelectTab('acasa')}
            className="flex items-center gap-2 text-left text-base sm:text-lg font-bold tracking-tight text-[var(--ink-primary)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--amber-bright)] cursor-pointer"
          >
            <Eye className="h-5 w-5 text-[var(--amber-accent)] shrink-0" aria-hidden="true" />
            <span>Analizatorul vizual</span>
          </button>

          {/* Zone 2: Concise single-line nav links */}
          <nav
            aria-label="Navigare principală lecție"
            className="hidden md:flex items-center gap-5 lg:gap-6 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  title={`Tasta rapidă ${item.shortcut}`}
                  className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--amber-bright)] ${
                    isActive
                      ? 'text-[var(--ink-primary)] font-semibold'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="ml-1.5 font-mono-tabular text-[11px] text-[var(--ink-muted)] hidden lg:inline">
                    [{item.shortcut}]
                  </span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[11px] h-[2px] bg-[var(--amber-accent)]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => onSelectTab('raport')}
              title="Deschide raportul de progres (Tasta 6)"
              className={`min-h-[40px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--amber-bright)] ${
                activeTab === 'raport'
                  ? 'bg-[var(--amber-accent)] text-white border-[var(--amber-accent)]'
                  : 'bg-[var(--ink-primary)] text-[var(--paper-bg)] border-[var(--ink-primary)] hover:bg-[var(--amber-accent)] hover:border-[var(--amber-accent)] hover:text-white'
              }`}
            >
              Raportul meu · {overallPercent}%
            </button>
          </div>
        </div>

        {/* Mobile compact nav strip (kept compact inside single sticky cap) */}
        <nav
          aria-label="Navigare mobilă"
          className="flex md:hidden items-center gap-2 overflow-x-auto border-t border-[var(--paper-border)] px-4 py-1.5 text-xs font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`min-h-[36px] px-3 py-1 rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[var(--amber-highlight)] text-[var(--ink-primary)] font-semibold'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--paper-muted)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Workspace Control Toolbar: DOK Filter, Rank Progress & CES Accessibility */}
      <div className="border-b border-[var(--paper-border)] bg-[var(--paper-surface)]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          {/* DOK Cognitive Tier Segmented Selector */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[var(--ink-muted)] whitespace-nowrap">
              Nivel cognitiv (Webb):
            </span>
            <div
              role="group"
              aria-label="Filtrare nivel cognitiv DOK"
              className="inline-flex items-center rounded-lg border border-[var(--paper-border)] bg-[var(--paper-bg)] p-0.5"
            >
              {(
                [
                  { id: 'all', label: 'Toate (DOK 1–3)' },
                  { id: 1, label: 'DOK 1 · Bază' },
                  { id: 2, label: 'DOK 2 · Aplicare' },
                  { id: 3, label: 'DOK 3 · Performanță' },
                ] as { id: DokFilter; label: string }[]
              ).map((opt) => {
                const active = dokFilter === opt.id;
                return (
                  <button
                    key={String(opt.id)}
                    type="button"
                    onClick={() => onChangeDokFilter(opt.id)}
                    className={`min-h-[34px] px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[var(--paper-surface)] text-[var(--ink-primary)] font-semibold border border-[var(--paper-border)]'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Rank & Accessibility Controls */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <div className="hidden sm:flex items-center gap-2 text-xs text-[var(--ink-secondary)]">
              <span>Rang:</span>
              <strong className="font-semibold text-[var(--ink-primary)]">{rank.title}</strong>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular font-semibold text-[var(--amber-accent)]">
                {overallPercent}%
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => onToggleAccessibility('cesSimplified')}
                aria-pressed={accessibility.cesSimplified}
                className={`min-h-[34px] px-2.5 py-1 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  accessibility.cesSimplified
                    ? 'bg-[var(--amber-highlight)] border-[var(--amber-accent)] text-[var(--ink-primary)] font-semibold'
                    : 'bg-[var(--paper-bg)] border-[var(--paper-border)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <BookOpen className="inline h-3.5 w-3.5 mr-1 -mt-0.5" aria-hidden="true" />
                Text CES
              </button>

              <button
                type="button"
                onClick={() => onToggleAccessibility('highContrast')}
                aria-pressed={accessibility.highContrast}
                className={`min-h-[34px] px-2.5 py-1 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  accessibility.highContrast
                    ? 'bg-[var(--ink-primary)] border-[var(--ink-primary)] text-white font-semibold'
                    : 'bg-[var(--paper-bg)] border-[var(--paper-border)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                Contrast ridicat
              </button>

              <button
                type="button"
                onClick={() => {
                  if (accessibility.speechEnabled) {
                    onStopSpeech();
                    onToggleAccessibility('speechEnabled');
                  } else {
                    onToggleAccessibility('speechEnabled');
                    onSpeakPageSummary();
                  }
                }}
                aria-pressed={accessibility.speechEnabled}
                className={`min-h-[34px] px-2.5 py-1 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  accessibility.speechEnabled
                    ? 'bg-[var(--azure-info)] border-[var(--azure-info)] text-white font-semibold'
                    : 'bg-[var(--paper-bg)] border-[var(--paper-border)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {accessibility.speechEnabled ? (
                  <VolumeX className="inline h-3.5 w-3.5 mr-1 -mt-0.5" aria-hidden="true" />
                ) : (
                  <Volume2 className="inline h-3.5 w-3.5 mr-1 -mt-0.5" aria-hidden="true" />
                )}
                {accessibility.speechEnabled ? 'Oprește audio' : 'Citire vocală'}
              </button>

              <button
                type="button"
                onClick={() => onToggleAccessibility('professorDemo')}
                aria-pressed={accessibility.professorDemo}
                className={`min-h-[34px] px-2.5 py-1 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  accessibility.professorDemo
                    ? 'bg-[var(--emerald-ok)] border-[var(--emerald-ok)] text-white font-semibold'
                    : 'bg-[var(--paper-bg)] border-[var(--paper-border)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <ShieldCheck className="inline h-3.5 w-3.5 mr-1 -mt-0.5" aria-hidden="true" />
                Mod profesor
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
