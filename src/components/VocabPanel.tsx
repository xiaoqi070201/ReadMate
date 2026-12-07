import { useMemo, useState } from 'react';
import { MASTERY_LABEL, type Mastery, type VocabEntry } from '../types';

interface Props {
  vocab: VocabEntry[];
  dueCount: number;
  masteredCount: number;
  onRemove: (id: string) => void;
  onSetMastery: (id: string, mastery: Mastery) => void;
  onJump: (articleId: string) => void;
  onReview: () => void;
  onRefresh: () => void;
}

type Filter = 'all' | Mastery;

export default function VocabPanel({
  vocab,
  dueCount,
  masteredCount,
  onRemove,
  onSetMastery,
  onJump,
  onReview,
  onRefresh,
}: Props) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [refreshed, setRefreshed] = useState(false);

  function handleRefresh() {
    onRefresh();
    setRefreshed(true);
    window.setTimeout(() => setRefreshed(false), 1200);
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return vocab
      .filter((entry) => (filter === 'all' ? true : entry.mastery === filter))
      .filter(
        (entry) =>
          !q ||
          entry.word.toLowerCase().includes(q) ||
          entry.definition.toLowerCase().includes(q) ||
          entry.articleTitle.toLowerCase().includes(q),
      )
      .sort((a, b) => b.createdAt - a.createdAt);
  }, [vocab, query, filter]);

  return (
    <section className="page">
      <div className="page-head">
        <div>
          <h2>生词本</h2>
          <p className="page-sub">
            共 {vocab.length} 个词 · 已掌握 {masteredCount} 个 · 今日待复习 {dueCount} 个
          </p>
        </div>
        <div className="page-actions">
          <button className="btn ghost" onClick={handleRefresh} title="重新从本地存储读取生词">
            {refreshed ? '已刷新' : '刷新'}
          </button>
          <button className="btn primary" onClick={onReview} disabled={dueCount === 0}>
            开始复习{dueCount > 0 ? `（${dueCount}）` : ''}
          </button>
        </div>
      </div>

      <div className="toolbar">
        <input
          className="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="搜索单词、释义或来源文章"
        />
        <div className="segmented">
          {(['all', 0, 1, 2] as Filter[]).map((value) => (
            <button
              key={String(value)}
              className={`seg ${filter === value ? 'active' : ''}`}
              onClick={() => setFilter(value)}
            >
              {value === 'all' ? '全部' : MASTERY_LABEL[value]}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty">
          <p>还没有生词。去文章里点一个单词试试。</p>
        </div>
      ) : (
        <ul className="vocab-list">
          {filtered.map((entry) => (
            <li key={entry.id} className="vocab-item">
              <div className="vi-main">
                <div className="vi-head">
                  <span className="vi-word">{entry.word}</span>
                  <span className={`chip chip-m${entry.mastery} active`}>{MASTERY_LABEL[entry.mastery]}</span>
                  <span className="vi-meta">
                    复习 {entry.reviewCount} 次 · {entry.articleTitle}
                  </span>
                </div>
                <p className="vi-def">{entry.definition}</p>
                {entry.context && <p className="vi-context">“{entry.context}”</p>}
              </div>
              <div className="vi-actions">
                <div className="mastery-row">
                  {([0, 1, 2] as Mastery[]).map((m) => (
                    <button
                      key={m}
                      className={`chip ${entry.mastery === m ? `chip-m${m} active` : ''}`}
                      onClick={() => onSetMastery(entry.id, m)}
                    >
                      {MASTERY_LABEL[m]}
                    </button>
                  ))}
                </div>
                <div className="vi-links">
                  <button className="link" onClick={() => onJump(entry.articleId)}>
                    回到原文
                  </button>
                  <button className="link danger" onClick={() => onRemove(entry.id)}>
                    删除
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
