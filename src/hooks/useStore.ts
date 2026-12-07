import { useCallback, useEffect, useMemo, useState } from 'react';
import { ARTICLES } from '../data/articles';
import {
  DEFAULT_SETTINGS,
  type AppState,
  type Article,
  type Mastery,
  type Settings,
  type VocabEntry,
} from '../types';
import { dayKey, estimateDifficulty, lemmaOf, lookup, nextDue } from '../lib/text';

const STORAGE_KEY = 'readmate.state.v1';

function freshState(): AppState {
  return {
    vocab: [],
    progress: {},
    checkins: [],
    imported: [],
    hiddenArticleIds: [],
    settings: { ...DEFAULT_SETTINGS },
  };
}

function loadState(): AppState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return freshState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const now = Date.now();
    // 兼容旧数据：还没复习过的新词应当立刻可以复习（早期版本把它们排到了明天）
    const vocab = (Array.isArray(parsed.vocab) ? parsed.vocab : []).map((entry) =>
      entry.reviewCount === 0 ? { ...entry, dueAt: Math.min(entry.dueAt ?? now, now) } : entry,
    );
    return {
      vocab,
      progress: parsed.progress ?? {},
      checkins: Array.isArray(parsed.checkins) ? parsed.checkins : [],
      imported: Array.isArray(parsed.imported) ? parsed.imported : [],
      hiddenArticleIds: Array.isArray(parsed.hiddenArticleIds) ? parsed.hiddenArticleIds : [],
      settings: { ...DEFAULT_SETTINGS, ...(parsed.settings ?? {}) },
    };
  } catch {
    return freshState();
  }
}

export function useStore() {
  const [state, setState] = useState<AppState>(loadState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* 存储已满或被禁用时静默失败，不影响本次会话 */
    }
  }, [state]);

  const articles = useMemo<Article[]>(
    () =>
      [...ARTICLES, ...state.imported].filter(
        (article) => !state.hiddenArticleIds.includes(article.id),
      ),
    [state.imported, state.hiddenArticleIds],
  );

  const addVocab = useCallback((article: Article, surface: string, context: string, definition?: string): VocabEntry => {
    const { lemma, entry } = lookup(surface);
    const now = Date.now();
    const item: VocabEntry = {
      id: `${article.id}:${lemma}`,
      word: lemma,
      surface,
      articleId: article.id,
      articleTitle: article.title,
      context,
      definition: definition?.trim() || (entry ? `${entry.pos} ${entry.zh}` : '本地词库未收录'),
      pos: entry?.pos,
      mastery: 0,
      createdAt: now,
      reviewCount: 0,
      lastReviewedAt: null,
      dueAt: nextDue(0, now),
    };
    setState((prev) => {
      if (prev.vocab.some((v) => v.id === item.id)) return prev;
      return { ...prev, vocab: [item, ...prev.vocab] };
    });
    return item;
  }, []);

  const removeVocab = useCallback((id: string) => {
    setState((prev) => ({ ...prev, vocab: prev.vocab.filter((v) => v.id !== id) }));
  }, []);

  const setMastery = useCallback((id: string, mastery: Mastery) => {
    setState((prev) => ({
      ...prev,
      vocab: prev.vocab.map((v) => (v.id === id ? { ...v, mastery } : v)),
    }));
  }, []);

  const reviewVocab = useCallback((id: string, remembered: boolean) => {
    const now = Date.now();
    setState((prev) => ({
      ...prev,
      vocab: prev.vocab.map((v) => {
        if (v.id !== id) return v;
        const nextCount = remembered ? v.reviewCount + 1 : 0;
        const mastery: Mastery = remembered ? (v.reviewCount + 1 >= 3 ? 2 : v.mastery === 0 ? 1 : v.mastery) : 0;
        return { ...v, reviewCount: nextCount, lastReviewedAt: now, dueAt: nextDue(nextCount, now), mastery };
      }),
    }));
  }, []);

  const recordProgress = useCallback((articleId: string, percent: number) => {
    setState((prev) => {
      const previous = prev.progress[articleId]?.percent ?? 0;
      if (percent <= previous + 0.001) return prev;
      return {
        ...prev,
        progress: {
          ...prev.progress,
          [articleId]: { articleId, percent, updatedAt: Date.now() },
        },
      };
    });
  }, []);

  const checkin = useCallback(() => {
    const today = dayKey();
    setState((prev) => (prev.checkins.includes(today) ? prev : { ...prev, checkins: [...prev.checkins, today] }));
  }, []);

  const updateSettings = useCallback((patch: Partial<Settings>) => {
    setState((prev) => ({ ...prev, settings: { ...prev.settings, ...patch } }));
  }, []);

  const importArticle = useCallback((title: string, text: string): Article => {
    const paragraphs = text
      .split(/\n\s*\n/)
      .map((p) => p.replace(/\s+/g, ' ').trim())
      .filter((p) => p.length > 0);
    const safeParagraphs = paragraphs.length > 0 ? paragraphs : [text.trim()];
    const plain = safeParagraphs.join(' ');
    const article: Article = {
      id: `imported-${Date.now()}`,
      title: title.trim() || '未命名文章',
      titleZh: '导入文章',
      source: '用户导入',
      difficulty: estimateDifficulty(plain),
      tags: ['导入'],
      paragraphs: safeParagraphs,
      imported: true,
    };
    setState((prev) => ({ ...prev, imported: [...prev.imported, article] }));
    return article;
  }, []);

  const replaceState = useCallback((next: AppState) => {
    setState({ ...freshState(), ...next, settings: { ...DEFAULT_SETTINGS, ...next.settings } });
  }, []);

  const resetAll = useCallback(() => {
    setState(freshState());
  }, []);

  /** 删除文章：导入的移除，内置的只隐藏 */
  const removeArticle = useCallback((id: string) => {
    setState((prev) => {
      const progress = { ...prev.progress };
      delete progress[id];
      const isImported = prev.imported.some((article) => article.id === id);
      if (isImported) {
        return { ...prev, imported: prev.imported.filter((article) => article.id !== id), progress };
      }
      return {
        ...prev,
        hiddenArticleIds: Array.from(new Set([...prev.hiddenArticleIds, id])),
        progress,
      };
    });
  }, []);

  /** 重新从 localStorage 读取（用于在别的标签页/导入后同步） */
  const reloadFromStorage = useCallback(() => {
    setState(loadState());
  }, []);

  const dueToday = useMemo(() => {
    const now = Date.now();
    return state.vocab.filter((v) => v.mastery !== 2 && v.dueAt <= now);
  }, [state.vocab]);

  const vocabByArticle = useMemo(() => {
    const map: Record<string, number> = {};
    for (const v of state.vocab) {
      map[v.articleId] = (map[v.articleId] ?? 0) + 1;
    }
    return map;
  }, [state.vocab]);

  const masteredCount = useMemo(() => state.vocab.filter((v) => v.mastery === 2).length, [state.vocab]);

  const lemmas = useMemo(() => new Set(state.vocab.map((v) => lemmaOf(v.word))), [state.vocab]);

  return {
    state,
    articles,
    vocab: state.vocab,
    progress: state.progress,
    checkins: state.checkins,
    settings: state.settings,
    dueToday,
    vocabByArticle,
    masteredCount,
    lemmas,
    addVocab,
    removeVocab,
    setMastery,
    reviewVocab,
    recordProgress,
    checkin,
    updateSettings,
    importArticle,
    removeArticle,
    replaceState,
    resetAll,
    reloadFromStorage,
  };
}

export type Store = ReturnType<typeof useStore>;
