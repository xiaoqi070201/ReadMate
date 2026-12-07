import { useMemo, useState } from 'react';
import type { Article, ReadingRecord } from '../types';
import { estimateMinutes, wordCount } from '../lib/text';
import { extractArticleFromUrl } from '../lib/extract';

interface Props {
  articles: Article[];
  progress: Record<string, ReadingRecord>;
  vocabByArticle: Record<string, number>;
  onOpen: (id: string) => void;
  onImport: (title: string, text: string) => void;
  onRemove: (id: string) => void;
}

export default function ArticleList({ articles, progress, vocabByArticle, onOpen, onImport, onRemove }: Props) {
  const [importOpen, setImportOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [url, setUrl] = useState('');
  const [extracting, setExtracting] = useState(false);
  const [extractError, setExtractError] = useState('');

  const prepared = useMemo(
    () =>
      articles.map((article) => {
        const plain = article.paragraphs.join(' ');
        const words = wordCount(plain);
        return {
          article,
          words,
          minutes: estimateMinutes(words),
          percent: progress[article.id]?.percent ?? 0,
          vocab: vocabByArticle[article.id] ?? 0,
        };
      }),
    [articles, progress, vocabByArticle],
  );

  async function handleExtract() {
    if (!url.trim()) return;
    setExtracting(true);
    setExtractError('');
    try {
      const result = await extractArticleFromUrl(url);
      setTitle(result.title);
      setText(result.paragraphs.join('\n\n'));
    } catch (error) {
      setExtractError(error instanceof Error ? error.message : '提取失败');
    } finally {
      setExtracting(false);
    }
  }

  function submit() {
    if (!text.trim()) return;
    onImport(title, text);
    setTitle('');
    setText('');
    setImportOpen(false);
  }

  return (
    <section className="page">
      <div className="page-head">
        <div>
          <h2>文章库</h2>
          <p className="page-sub">4 篇内置精读文章 + 你导入的内容。选中单词查词，生词自动沉淀进生词本。</p>
        </div>
        <button className="btn primary" onClick={() => setImportOpen(true)}>
          + 导入文章
        </button>
      </div>

      <div className="card-grid">
        {prepared.map(({ article, words, minutes, percent, vocab }) => (
          <div
            key={article.id}
            className="article-card"
            role="button"
            tabIndex={0}
            onClick={() => onOpen(article.id)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                onOpen(article.id);
              }
            }}
          >
            <button
              className="ac-delete"
              title="删除这篇文章"
              aria-label="删除文章"
              onClick={(event) => {
                event.stopPropagation();
                if (window.confirm(`确定删除《${article.title}》吗？该文章的生词会保留在生词本里。`)) {
                  onRemove(article.id);
                }
              }}
            >
              ×
            </button>
            <div className="ac-top">
              <span className={`diff diff-${article.difficulty}`}>{article.difficulty}</span>
              <span className="ac-words">
                {words} 词 · {minutes} 分钟
              </span>
            </div>
            <h3>{article.title}</h3>
            <p className="ac-zh">{article.titleZh}</p>
            <p className="ac-source">{article.source}</p>
            <div className="ac-foot">
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${Math.round(percent * 100)}%` }} />
              </div>
              <span className="ac-stat">{Math.round(percent * 100)}%</span>
              {vocab > 0 && <span className="ac-badge">{vocab} 生词</span>}
            </div>
          </div>
        ))}
      </div>

      {importOpen && (
        <div className="modal-backdrop" onClick={() => setImportOpen(false)}>
          <div className="modal" style={{ width: 'min(680px, 92vw)' }} onClick={(event) => event.stopPropagation()}>
            <div className="modal-head">
              <h3>导入文章</h3>
              <button className="icon-btn" onClick={() => setImportOpen(false)}>
                ×
              </button>
            </div>
            <label className="field">
              <span>粘贴文章网址，自动提取正文（成功后会填到下面的标题和正文里，可再修改）</span>
              <div className="url-row">
                <input
                  value={url}
                  onChange={(event) => setUrl(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') void handleExtract();
                  }}
                  placeholder="https://www.economist.com/..."
                />
                <button className="btn ghost" onClick={handleExtract} disabled={extracting || !url.trim()}>
                  {extracting ? '提取中…' : '提取正文'}
                </button>
              </div>
            </label>
            {extractError && <p className="wp-error">{extractError}</p>}

            <label className="field">
              <span>标题</span>
              <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="例如：My Reading Notes" />
            </label>
            <label className="field">
              <span>正文（空行分段）</span>
              <textarea
                rows={10}
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder="粘贴英文文章正文，支持多段落。"
              />
            </label>
            <div className="modal-actions">
              <span className="hint">仅保存到本地浏览器，不会上传服务器。</span>
              <button className="btn primary" onClick={submit} disabled={!text.trim()}>
                导入
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
