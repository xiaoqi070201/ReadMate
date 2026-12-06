import { DICTIONARY, type DictEntry } from '../data/dictionary';
import type { Difficulty } from '../types';

const WORD_RE = /[A-Za-z][A-Za-z'’\-]*/g;

export function splitWords(text: string): string[] {
  return text.match(WORD_RE) ?? [];
}

export function normalize(raw: string): string {
  return raw.toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g, '');
}

const IRREGULAR: Record<string, string> = {
  was: 'be', were: 'be', been: 'be', is: 'be', are: 'be', am: 'be', being: 'be',
  had: 'have', has: 'have', did: 'do', does: 'do', done: 'do',
  went: 'go', gone: 'go', better: 'good', best: 'good', worse: 'bad', worst: 'bad',
  children: 'child', men: 'man', women: 'woman', feet: 'foot', teeth: 'tooth',
  saw: 'see', seen: 'see', took: 'take', taken: 'take', gave: 'give', given: 'give',
  knew: 'know', known: 'know', thought: 'think', told: 'tell', said: 'say',
  made: 'make', found: 'find', felt: 'feel', kept: 'keep', held: 'hold',
  left: 'leave', lost: 'lose', met: 'meet', paid: 'pay',
  ran: 'run', rose: 'rise', risen: 'rise', began: 'begin', begun: 'begin',
  brought: 'bring', bought: 'buy', caught: 'catch', taught: 'teach',
  understood: 'understand', wrote: 'write', written: 'write', broke: 'break',
  spoke: 'speak', spoken: 'speak', flew: 'fly', grown: 'grow', grew: 'grow',
  blew: 'blow', blown: 'blow', shone: 'shine', sat: 'sit', stood: 'stand',
  meant: 'mean', built: 'build', spent: 'spend', sent: 'send', won: 'win',
};

/** 粗略词形还原：够用即可，词库查不到时还会尝试其它候选形式 */
export function lemmaOf(raw: string): string {
  const w = normalize(raw);
  if (!w) return w;
  if (IRREGULAR[w]) return IRREGULAR[w];
  if (w.length > 4 && w.endsWith('ies')) return `${w.slice(0, -3)}y`;
  if (w.length > 4 && /(ses|xes|zes|ches|shes)$/.test(w)) return w.slice(0, -2);
  if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) return w.slice(0, -1);
  if (w.length > 5 && w.endsWith('ing')) {
    const base = w.slice(0, -3);
    if (base.length > 2 && base[base.length - 1] === base[base.length - 2]) return base.slice(0, -1);
    return base;
  }
  if (w.length > 4 && w.endsWith('ied')) return `${w.slice(0, -3)}y`;
  if (w.length > 4 && w.endsWith('ed')) {
    const base = w.slice(0, -2);
    if (base.length > 2 && base[base.length - 1] === base[base.length - 2]) return base.slice(0, -1);
    return base;
  }
  if (w.length > 5 && w.endsWith('ly')) {
    const base = w.slice(0, -2);
    // happily -> happy, easily -> easy
    if (base.endsWith('i')) return `${base.slice(0, -1)}y`;
    return base;
  }
  return w;
}

export interface LookupResult {
  lemma: string;
  entry: DictEntry | null;
}

export function lookup(raw: string): LookupResult {
  const norm = normalize(raw);
  const lemma = lemmaOf(norm);
  const tries = new Set<string>([norm, lemma, `${lemma}e`, `${lemma}le`, lemma.replace(/e$/, '')]);
  for (const candidate of tries) {
    const entry = DICTIONARY[candidate];
    if (entry) return { lemma, entry };
  }
  return { lemma, entry: null };
}

/** 启发式音节数：连续元音组算一个音节，去掉常见的不发音词尾 */
function syllables(word: string): number {
  const w = word.toLowerCase().replace(/[^a-z]/g, '');
  if (!w) return 0;
  if (w.length <= 3) return 1;
  const trimmed = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, '');
  const groups = trimmed.match(/[aeiouy]{1,2}/g);
  return Math.max(1, groups ? groups.length : 1);
}

/** Flesch–Kincaid 年级公式，分数越高越难 */
export function readabilityGrade(text: string): number {
  const words = splitWords(text);
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length || 1;
  if (words.length === 0) return 0;
  const totalSyllables = words.reduce((sum, word) => sum + syllables(word), 0);
  return 0.39 * (words.length / sentences) + 11.8 * (totalSyllables / words.length) - 15.59;
}

/** 依据 Flesch–Kincaid 年级分映射到 CEFR 难度（阈值按中文学习者的常见对标调整） */
export function estimateDifficulty(text: string): Difficulty {
  const grade = readabilityGrade(text);
  if (grade < 4) return 'A2';
  if (grade < 6.5) return 'B1';
  if (grade < 9) return 'B2';
  return 'C1';
}

export function wordCount(text: string): number {
  return splitWords(text).length;
}

export function estimateMinutes(words: number): number {
  return Math.max(1, Math.round(words / 130));
}

/**
 * 间隔重复梯度：第 0 次复习（刚学会）当天就能复习，之后按 1/2/4/7/15/30 天拉开。
 * 这样新词加进生词本后立刻可以复习，不会出现「加了词却点不了复习」的情况。
 */
export const SRS_INTERVALS = [0, 1, 2, 4, 7, 15, 30];

export function nextDue(reviewCount: number, from = Date.now()): number {
  const days = SRS_INTERVALS[Math.min(Math.max(reviewCount, 0), SRS_INTERVALS.length - 1)];
  return from + days * 86_400_000;
}

export function dayKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = `${date.getMonth() + 1}`.padStart(2, '0');
  const d = `${date.getDate()}`.padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function calcStreak(checkins: string[]): number {
  const set = new Set(checkins);
  const cursor = new Date();
  if (!set.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (set.has(dayKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

/** 取包含指定偏移量的句子，作为生词的语境 */
export function sentenceAt(text: string, index: number): string {
  const before = text.lastIndexOf('.', index);
  const after = text.indexOf('.', index);
  const start = before === -1 ? 0 : before + 1;
  const end = after === -1 ? text.length : after + 1;
  return text.slice(start, end).trim();
}
