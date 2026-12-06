export type Difficulty = 'A2' | 'B1' | 'B2' | 'C1';

export interface Article {
  id: string;
  title: string;
  titleZh: string;
  source: string;
  difficulty: Difficulty;
  tags: string[];
  paragraphs: string[];
  imported?: boolean;
}

/** 生词掌握度：0 新词 / 1 眼熟 / 2 已掌握 */
export type Mastery = 0 | 1 | 2;

export interface VocabEntry {
  id: string;
  word: string;
  surface: string;
  articleId: string;
  articleTitle: string;
  context: string;
  definition: string;
  pos?: string;
  mastery: Mastery;
  createdAt: number;
  reviewCount: number;
  lastReviewedAt: number | null;
  dueAt: number;
}

export interface ReadingRecord {
  articleId: string;
  percent: number;
  updatedAt: number;
}

export interface Settings {
  fontSize: number;
  lineHeight: number;
  serif: boolean;
  aiEnabled: boolean;
  aiBaseUrl: string;
  aiModel: string;
  aiApiKey: string;
}

export interface AppState {
  vocab: VocabEntry[];
  progress: Record<string, ReadingRecord>;
  checkins: string[];
  imported: Article[];
  settings: Settings;
}

export const MASTERY_LABEL: Record<Mastery, string> = {
  0: '新词',
  1: '眼熟',
  2: '已掌握',
};

export const DEFAULT_SETTINGS: Settings = {
  fontSize: 19,
  lineHeight: 1.85,
  serif: true,
  aiEnabled: false,
  aiBaseUrl: 'https://api.deepseek.com',
  aiModel: 'deepseek-chat',
  aiApiKey: '',
};

export const DEFAULT_STATE: AppState = {
  vocab: [],
  progress: {},
  checkins: [],
  imported: [],
  settings: DEFAULT_SETTINGS,
};
