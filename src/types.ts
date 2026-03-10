export type QuestionType = 'dynamics' | 'note-name' | 'solfege' | 'interval' | 'chord-analysis' | 'recorder' | 'general' | 'rhythm' | 'song-analysis' | 'listening' | 'dictation' | 'rhythm-dictation';

export interface Question {
  id: string;
  type: QuestionType;
  category: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  abc?: string;
  recorderFingering?: boolean[];
  image?: string;
  groupId?: string; // Link to a QuestionGroup
  renderOptionsAsMusic?: boolean; // New flag for rhythm options
}

export interface QuestionGroup {
  id: string;
  type: 'listening' | 'song-analysis' | 'rhythm-group';
  title: string;
  description?: string;
  abc?: string;
  questions: Question[];
}

export interface Category {
  id: string;
  name: string;
  description: string;
  instruction: string;
  icon: string;
}

export const DYNAMICS_MAP: Record<string, string> = {
  'pp': '極弱 (Pianissimo)',
  'p': '弱 (Piano)',
  'mp': '稍弱 (Mezzo-piano)',
  'mf': '稍強 (Mezzo-forte)',
  'f': '強 (Forte)',
  'ff': '極強 (Fortissimo)',
  'dim.': '漸弱 (Diminuendo)',
  'cresc.': '漸強 (Crescendo)',
  'sfz': '特強 (Sforzando)',
  'fp': '強後即弱 (Forte-piano)',
};

export const TEMPO_MAP: Record<string, string> = {
  'Adagio': '緩慢 (Slowly)',
  'Andante': '行板 (Walking pace)',
  'Moderato': '中速 (Moderately)',
  'Allegro': '快板 (Fast, lively)',
  'Presto': '急板 (Very fast)',
  'Ritardando (rit.)': '漸慢 (Gradually getting slower)',
  'Accelerando (accel.)': '漸快 (Gradually getting faster)',
  'A tempo': '回到原速 (Return to original speed)',
};

export const ARTICULATION_MAP: Record<string, string> = {
  'Staccato': '斷奏 (Short and detached)',
  'Legato': '連奏 (Smooth and connected)',
  'Accent': '重音 (Emphasized)',
  'Tenuto': '保持音 (Held for full value)',
  'Slur': '圓滑線 (Connects notes of different pitch)',
  'Tie': '延音線 (Connects notes of same pitch)',
};

export const RECORDER_FINGERINGS: Record<string, boolean[]> = {
  'C': [true, true, true, true, true, true, true, true],
  'D': [true, true, true, true, true, true, true, false],
  'E': [true, true, true, true, true, true, false, false],
  'F': [true, true, true, true, false, true, true, false], // Baroque F
  'G': [true, true, true, true, false, false, false, false],
  'A': [true, true, true, false, false, false, false, false],
  'B': [true, true, false, false, false, false, false, false],
  'C2': [true, false, true, false, false, false, false, false],
  'D2': [false, false, true, false, false, false, false, false],
};
