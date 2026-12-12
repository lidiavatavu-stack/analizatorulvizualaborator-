export type TabId = 'acasa' | 'modul1' | 'modul2' | 'modul3' | 'raport' | 'ghid';

export type DokLevel = 1 | 2 | 3;
export type DokFilter = 'all' | DokLevel;

export type ModuleId = 'modul1' | 'modul2' | 'modul3';

export interface AccessibilitySettings {
  cesSimplified: boolean;
  highContrast: boolean;
  speechEnabled: boolean;
  professorDemo: boolean;
}

export interface AnatomyStructure {
  id: string;
  name: string;
  tunicGroup: 'Tunica externă (fibroasă)' | 'Tunica medie (vasculară)' | 'Tunica internă (nervoasă)' | 'Medii refringente';
  diopters?: string;
  standardSummary: string;
  cesSummary: string;
  keyFacts: string[];
  competencyRef: string;
}

export interface PathwayLesion {
  id: string;
  label: string;
  anatomicalSite: string;
  clinicalCondition: string;
  leftEyeDeficit: 'none' | 'all' | 'temporal' | 'nasal';
  rightEyeDeficit: 'none' | 'all' | 'temporal' | 'nasal';
  mechanism: string;
  cesMechanism: string;
}

export interface ClinicalCase {
  id: string;
  title: string;
  patientProfile: string;
  symptoms: string;
  cesSymptoms: string;
  requiredConceptGroups: {
    label: string;
    keywords: string[];
  }[];
  socraticHint: string;
  modelExplanation: string;
  competencyRef: string;
}

export interface AssessmentItem {
  id: string;
  moduleId: ModuleId;
  dok: DokLevel;
  competencyCode: string;
  type: 'mcq' | 'open';
  prompt: string;
  cesPrompt: string;
  options?: string[];
  correctIndex?: number;
  acceptedGroups?: {
    label: string;
    keywords: string[];
  }[];
  socraticHint: string;
  explanation: string;
}

export interface CompetencyCardData {
  code: string;
  title: string;
  moduleMapping: string;
  observableEvidence: string;
  pedagogicalStrategy: string;
  theoristNote: string;
  differentiationTip: string;
}

export interface AnswerRecord {
  itemId: string;
  isCorrect: boolean;
  userAnswerText: string;
  selectedOriginalIndex?: number;
  attempts: number;
  updatedAt: number;
}

export interface StudentProgress {
  studentName: string;
  studentClass: string;
  studentNote: string;
  exploredStructures: string[];
  testedConditions: string[];
  testedLesions: string[];
  completedLabSteps: string[];
  solvedClinicalCases: string[];
  answers: Record<string, AnswerRecord>;
}

export interface RankTier {
  id: number;
  title: string;
  minPercent: number;
  maxPercent: number;
  description: string;
}

export interface FormativeFeedbackReport {
  overallPercent: number;
  rank: RankTier;
  dokBreakdown: {
    dok: DokLevel;
    correct: number;
    total: number;
    percent: number;
  }[];
  glowPoints: string[];
  growSteps: string[];
  metacognitiveQuestion: string;
  nextActionLabel: string;
  nextActionTab: TabId;
}
