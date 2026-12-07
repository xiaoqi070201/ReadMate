import { useCallback, useState } from 'react';
import { useStore } from './hooks/useStore';
import ArticleList from './components/ArticleList';
import Reader from './components/Reader';
import VocabPanel from './components/VocabPanel';
import ReviewModal from './components/ReviewModal';
import Calendar from './components/Calendar';
import SettingsView from './components/SettingsView';
import type { AppState, Mastery, Settings } from './types';

type View = 'library' | 'reader' | 'vocab' | 'calendar' | 'settings';

const NAV: { id: View; label: string }[] = [
  { id: 'library', label: '文章库' },
  { id: 'vocab', label: '生词本' },
  { id: 'calendar', label: '打卡' },
  { id: 'settings', label: '设置' },
];

export default function App() {
  const store = useStore();
  const [view, setView] = useState<View>('library');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [reviewOpen, setReviewOpen] = useState(false);

  const { recordProgress, checkin } = store;
  const activeArticle = store.articles.find((article) => article.id === activeId) ?? null;

  const openArticle = useCallback((id: string) => {
    setActiveId(id);
    setView('reader');
    window.scrollTo({ top: 0 });
  }, []);

  const handleProgress = useCallback(
    (percent: number) => {
      if (!activeId) return;
      recordProgress(activeId, percent);
      if (percent > 0.03) checkin();
    },
    [activeId, recordProgress, checkin],
  );

  const handleAddVocab = useCallback(
    (surface: string, context: string, definition?: string) => {
      if (activeArticle) store.addVocab(activeArticle, surface, context, definition);
    },
    [activeArticle, store],
  );

  const handleExport = useCallback(() => {
    const payload = JSON.stringify(store.state, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `readmate-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }, [store.state]);

  const handleImportText = useCallback(
    (text: string) => {
      try {
        const parsed = JSON.parse(text) as Record<string, unknown>;

        // 1) 工作台自身的备份：{ vocab, progress, checkins, imported, settings }
        if (Array.isArray((parsed as { vocab?: unknown }).vocab)) {
          store.replaceState(parsed as unknown as AppState);
          window.alert('导入成功。');
          return;
        }

        // 2) 浏览器扩展导出的数据：{ words: [...] }，合并进生词本
        const extensionWords = (parsed as { words?: unknown }).words;
        if (Array.isArray(extensionWords)) {
          const now = Date.now();
          const incoming = extensionWords as {
            id?: string;
            word?: string;
            surface?: string;
            definition?: string;
            context?: string;
            url?: string;
            createdAt?: number;
          }[];
          const mapped = incoming.map((item, index) => ({
            id: item.id ?? `ext-${now}-${index}`,
            word: item.word ?? item.surface ?? 'unknown',
            surface: item.surface ?? item.word ?? 'unknown',
            articleId: 'extension-import',
            articleTitle: item.url ?? '网页标注',
            context: item.context ?? '',
            definition: item.definition ?? '',
            mastery: 0 as const,
            createdAt: item.createdAt ?? now,
            reviewCount: 0,
            lastReviewedAt: null,
            dueAt: now + 86_400_000,
          }));
          const merged = [...store.state.vocab, ...mapped].filter(
            (entry, index, list) => list.findIndex((other) => other.id === entry.id) === index,
          );
          store.replaceState({ ...store.state, vocab: merged });
          window.alert(`已从浏览器扩展的数据中导入 ${mapped.length} 个生词。`);
          return;
        }

        window.alert('导入失败：文件格式不正确。');
      } catch {
        window.alert('导入失败：无法解析 JSON。');
      }
    },
    [store],
  );

  return (
    <div className="app">
      <header className="app-header">
        <button className="brand" onClick={() => setView('library')}>
          <span className="brand-mark">R</span>
          <span>
            <strong>ReadMate</strong>
            <em>外刊精读助手</em>
          </span>
        </button>
        <nav className="nav">
          {NAV.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${view === item.id || (item.id === 'library' && view === 'reader') ? 'active' : ''}`}
              onClick={() => setView(item.id)}
            >
              {item.label}
              {item.id === 'vocab' && store.dueToday.length > 0 && (
                <span className="nav-badge">{store.dueToday.length}</span>
              )}
            </button>
          ))}
        </nav>
      </header>

      <main className="app-main">
        {view === 'library' && (
          <ArticleList
            articles={store.articles}
            progress={store.progress}
            vocabByArticle={store.vocabByArticle}
            onOpen={openArticle}
            onImport={(title, text) => {
              const article = store.importArticle(title, text);
              openArticle(article.id);
            }}
            onRemove={(id) => {
              store.removeArticle(id);
              if (activeId === id) setView('library');
            }}
          />
        )}

        {view === 'reader' && activeArticle && (
          <Reader
            article={activeArticle}
            vocab={store.vocab.filter((entry) => entry.articleId === activeArticle.id)}
            settings={store.settings}
            percent={store.progress[activeArticle.id]?.percent ?? 0}
            onBack={() => setView('library')}
            onAddVocab={handleAddVocab}
            onSetMastery={(id, mastery: Mastery) => store.setMastery(id, mastery)}
            onProgress={handleProgress}
            onSettings={(patch: Partial<Settings>) => store.updateSettings(patch)}
            onOpenVocab={() => setView('vocab')}
          />
        )}

        {view === 'reader' && !activeArticle && (
          <section className="page">
            <div className="empty">
              <p>还没有选择文章。</p>
              <button className="btn primary" onClick={() => setView('library')}>
                去文章库
              </button>
            </div>
          </section>
        )}

        {view === 'vocab' && (
          <VocabPanel
            vocab={store.vocab}
            dueCount={store.dueToday.length}
            masteredCount={store.masteredCount}
            onRemove={store.removeVocab}
            onSetMastery={store.setMastery}
            onJump={(articleId) => {
              if (store.articles.some((article) => article.id === articleId)) {
                openArticle(articleId);
              } else {
                window.alert('这条生词来自浏览器扩展导入的数据，暂不支持跳回原文。');
              }
            }}
            onReview={() => setReviewOpen(true)}
            onRefresh={store.reloadFromStorage}
          />
        )}

        {view === 'calendar' && <Calendar checkins={store.checkins} />}

        {view === 'settings' && (
          <SettingsView
            settings={store.settings}
            vocabCount={store.vocab.length}
            onUpdate={store.updateSettings}
            onExport={handleExport}
            onImportText={handleImportText}
            onReset={store.resetAll}
          />
        )}
      </main>

      <footer className="app-footer">
        <span>ReadMate · 外刊精读助手</span>
        <span>数据仅保存在本机浏览器</span>
      </footer>

      {reviewOpen && (
        <ReviewModal
          entries={store.dueToday}
          onReview={store.reviewVocab}
          onClose={() => setReviewOpen(false)}
        />
      )}
    </div>
  );
}
