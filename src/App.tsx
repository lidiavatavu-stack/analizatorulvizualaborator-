/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { ModuleOne } from './components/ModuleOne';
import { ModuleThree } from './components/ModuleThree';
import { ModuleTwo } from './components/ModuleTwo';
import { Navbar } from './components/Navbar';
import { ReportCard } from './components/ReportCard';
import { TeacherGuide } from './components/TeacherGuide';
import { ASSESSMENT_ITEMS } from './data/curriculumData';
import {
  AccessibilitySettings,
  AnswerRecord,
  DokFilter,
  StudentProgress,
  TabId,
} from './types/lesson';
import {
  calculateOverallProgress,
  speakRomanianText,
  stopRomanianSpeech,
} from './utils/feedbackEngine';

const PROGRESS_STORAGE_KEY = 'analizator_vizual_progress_v1';
const A11Y_STORAGE_KEY = 'analizator_vizual_a11y_v1';

const DEFAULT_PROGRESS: StudentProgress = {
  studentName: '',
  studentClass: '',
  studentNote: '',
  exploredStructures: [],
  testedConditions: [],
  testedLesions: [],
  completedLabSteps: [],
  solvedClinicalCases: [],
  answers: {},
};

const DEFAULT_A11Y: AccessibilitySettings = {
  cesSimplified: false,
  highContrast: false,
  speechEnabled: false,
  professorDemo: false,
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return { ...fallback, ...JSON.parse(raw) };
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('acasa');
  const [dokFilter, setDokFilter] = useState<DokFilter>('all');
  const [progress, setProgress] = useState<StudentProgress>(() =>
    loadFromStorage(PROGRESS_STORAGE_KEY, DEFAULT_PROGRESS)
  );
  const [accessibility, setAccessibility] = useState<AccessibilitySettings>(() =>
    loadFromStorage(A11Y_STORAGE_KEY, DEFAULT_A11Y)
  );

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore quota errors
    }
  }, [progress]);

  useEffect(() => {
    try {
      localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(accessibility));
    } catch {
      // Ignore quota errors
    }
  }, [accessibility]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const { overallPercent, correctCount, totalItems, rank } = calculateOverallProgress(
    progress,
    ASSESSMENT_ITEMS
  );

  const handleToggleAccessibility = (key: keyof AccessibilitySettings) => {
    setAccessibility((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleUpdateStudentMeta = (
    field: 'studentName' | 'studentClass' | 'studentNote',
    value: string
  ) => {
    setProgress((prev) => ({ ...prev, [field]: value }));
  };

  const handleExploreStructure = (structureId: string) => {
    setProgress((prev) => {
      if (prev.exploredStructures.includes(structureId)) return prev;
      return {
        ...prev,
        exploredStructures: [...prev.exploredStructures, structureId],
      };
    });
  };

  const handleTestCondition = (conditionId: string) => {
    setProgress((prev) => {
      if (prev.testedConditions.includes(conditionId)) return prev;
      return {
        ...prev,
        testedConditions: [...prev.testedConditions, conditionId],
      };
    });
  };

  const handleTestLesion = (lesionId: string) => {
    setProgress((prev) => {
      if (prev.testedLesions.includes(lesionId)) return prev;
      return {
        ...prev,
        testedLesions: [...prev.testedLesions, lesionId],
      };
    });
  };

  const handleToggleLabStep = (stepId: string) => {
    setProgress((prev) => {
      const exists = prev.completedLabSteps.includes(stepId);
      return {
        ...prev,
        completedLabSteps: exists
          ? prev.completedLabSteps.filter((id) => id !== stepId)
          : [...prev.completedLabSteps, stepId],
      };
    });
  };

  const handleSolveClinicalCase = (caseId: string) => {
    setProgress((prev) => {
      if (prev.solvedClinicalCases.includes(caseId)) return prev;
      return {
        ...prev,
        solvedClinicalCases: [...prev.solvedClinicalCases, caseId],
      };
    });
  };

  const handleRecordAnswer = (record: AnswerRecord) => {
    setProgress((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [record.itemId]: record,
      },
    }));
  };

  const handleResetProgress = () => {
    setProgress(DEFAULT_PROGRESS);
    try {
      localStorage.removeItem(PROGRESS_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const handleApplyTeacherProfile = (
    profile: 'ces' | 'consolidare' | 'performanta' | 'demo'
  ) => {
    if (profile === 'ces') {
      setAccessibility((prev) => ({ ...prev, cesSimplified: true, highContrast: true }));
      setDokFilter(1);
    } else if (profile === 'consolidare') {
      setAccessibility((prev) => ({ ...prev, cesSimplified: false, highContrast: false }));
      setDokFilter(2);
    } else if (profile === 'performanta') {
      setAccessibility((prev) => ({ ...prev, cesSimplified: false }));
      setDokFilter(3);
    } else if (profile === 'demo') {
      setAccessibility((prev) => ({ ...prev, professorDemo: !prev.professorDemo }));
    }
  };

  const handleSpeakPageSummary = () => {
    const summaries: Record<TabId, string> = {
      acasa:
        'Caiet de laborator pentru clasa a unsprezecea: Analizatorul vizual. Alege Modulul 1 pentru anatomia și optica ochiului, Modulul 2 pentru fotochimie și calea vizuală, sau Modulul 3 pentru lucrări practice și studii de caz clinic.',
      modul1:
        'Modulul 1: Anatomia globului ocular și optica vederii. Explorează cele trei tunici, mediile transparente și simulatorul de acomodare.',
      modul2:
        'Modulul 2: Fotochimia retinei și calea vizuală. Compară celulele cu bastonaș și celulele cu con și testează leziunile căii optice.',
      modul3:
        'Modulul 3: Protocoale experimentale și studii de caz clinic. Parcurge disecția ochiului de mamifer, reflexul pupilar și cazurile clinice.',
      raport: `Raportul tău de progres. Scor total ${overallPercent} la sută. Rang curent: ${rank.title}.`,
      ghid:
        'Ghidul profesorului cu cele unsprezece competențe specifice, cronometru de clasă și profiluri de diferențiere.',
    };
    speakRomanianText(summaries[activeTab]);
  };

  return (
    <div
      className={`min-h-screen flex flex-col notebook-paper-grid ${
        accessibility.highContrast ? 'ces-high-contrast' : ''
      }`}
    >
      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        dokFilter={dokFilter}
        onChangeDokFilter={setDokFilter}
        accessibility={accessibility}
        onToggleAccessibility={handleToggleAccessibility}
        overallPercent={overallPercent}
        rank={rank}
        onSpeakPageSummary={handleSpeakPageSummary}
        onStopSpeech={stopRomanianSpeech}
      />

      <main className="flex-1">
        {activeTab === 'acasa' && (
          <HeroSection
            onSelectTab={setActiveTab}
            studentName={progress.studentName}
            studentClass={progress.studentClass}
            studentNote={progress.studentNote}
            onUpdateStudentMeta={handleUpdateStudentMeta}
            overallPercent={overallPercent}
            correctCount={correctCount}
            totalItems={totalItems}
            rank={rank}
            accessibility={accessibility}
          />
        )}

        {activeTab === 'modul1' && (
          <ModuleOne
            progress={progress}
            onExploreStructure={handleExploreStructure}
            onTestCondition={handleTestCondition}
            onRecordAnswer={handleRecordAnswer}
            dokFilter={dokFilter}
            accessibility={accessibility}
            onGoNextModule={() => setActiveTab('modul2')}
          />
        )}

        {activeTab === 'modul2' && (
          <ModuleTwo
            progress={progress}
            onTestLesion={handleTestLesion}
            onRecordAnswer={handleRecordAnswer}
            dokFilter={dokFilter}
            accessibility={accessibility}
            onGoNextModule={() => setActiveTab('modul3')}
          />
        )}

        {activeTab === 'modul3' && (
          <ModuleThree
            progress={progress}
            onToggleLabStep={handleToggleLabStep}
            onSolveClinicalCase={handleSolveClinicalCase}
            onRecordAnswer={handleRecordAnswer}
            dokFilter={dokFilter}
            accessibility={accessibility}
            onGoToReport={() => setActiveTab('raport')}
          />
        )}

        {activeTab === 'raport' && (
          <ReportCard
            progress={progress}
            onUpdateStudentMeta={handleUpdateStudentMeta}
            onResetProgress={handleResetProgress}
            onSelectTab={setActiveTab}
            accessibility={accessibility}
          />
        )}

        {activeTab === 'ghid' && (
          <TeacherGuide
            accessibility={accessibility}
            dokFilter={dokFilter}
            onApplyProfile={handleApplyTeacherProfile}
          />
        )}
      </main>

      <footer className="no-print border-t border-[var(--paper-border)] bg-[var(--paper-surface)] py-5 px-4 sm:px-6 text-xs text-[var(--ink-muted)]">
        <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-2">
          <span>
            Biologie · Clasa a XI-a · Analizatorul vizual (Manual pp. 44–48)
          </span>
          <span>
            Progres salvat local în browser · Taste rapide 1–6 pentru navigare
          </span>
        </div>
      </footer>
    </div>
  );
}
