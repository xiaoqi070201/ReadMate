import { useMemo, useState } from 'react';
import type { VocabEntry } from '../types';

interface Props {
  entries: VocabEntry[];
  onReview: (id: string, remembered: boolean) => void;
  onClose: () => void;
}

export default function ReviewModal({ entries, onReview, onClose }: Props) {
  // 队列在打开时冻结：复习一个词会立刻把它从「到期列表」里移除，
  // 如果队列跟着 props 变短，索引就会错位，出现「答完一个就结束」。
  const [queue] = useState(() => entries.slice(0, 30));
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [tally, setTally] = useState({ known: 0, forgot: 0 });

  const current = queue[index];
  const finished = index >= queue.length;

  // 在例句中把这个词挖空，避免提前看到答案
  const maskedContext = useMemo(() => {
    if (!current?.context) return '';
    const escaped = (current.surface || current.word).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return current.context.replace(new RegExp(`\\b${escaped}\\b`, 'gi'), '____');
  }, [current]);

  function advance(remembered: boolean | null) {
    if (!current) return;
    if (remembered !== null) {
      onReview(current.id, remembered);
      setTally((prev) => ({
        known: prev.known + (remembered ? 1 : 0),
        forgot: prev.forgot + (remembered ? 0 : 1),
      }));
    }
    setRevealed(false);
    setIndex((prev) => prev + 1);
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal review-modal" onClick={(event) => event.stopPropagation()}>
        <div className="modal-head">
          <h3>间隔复习 {!finished && `· ${index + 1} / ${queue.length}`}</h3>
          <button className="icon-btn" onClick={onClose}>
            ×
          </button>
        </div>

        {queue.length === 0 && <p className="hint">今天没有到期的生词。</p>}

        {!finished && current && (
          <>
            <div className="flashcard">
              <div className="fc-word">{current.surface || current.word}</div>
              {current.context && <p className="fc-context">“{maskedContext}”</p>}
              {revealed ? (
                <>
                  <p className="fc-def">{current.definition}</p>
                  <p className="fc-meta">
                    来自《{current.articleTitle}》 · 已复习 {current.reviewCount} 次
                  </p>
                </>
              ) : (
                <p className="fc-hint">先在心里回想它的意思，再显示释义。</p>
              )}
            </div>

            {revealed ? (
              <div className="review-actions">
                <button className="btn danger" onClick={() => advance(false)}>
                  忘记了
                </button>
                <button className="btn ghost" onClick={() => advance(null)}>
                  跳过
                </button>
                <button className="btn primary" onClick={() => advance(true)}>
                  记得
                </button>
              </div>
            ) : (
              <div className="review-actions">
                <button className="btn primary" onClick={() => setRevealed(true)}>
                  显示释义
                </button>
              </div>
            )}
          </>
        )}

        {finished && queue.length > 0 && (
          <div className="review-done">
            <h4>本轮完成 🎉</h4>
            <p>
              记得 {tally.known} 个 · 忘记 {tally.forgot} 个。忘记的词会被安排到明天继续复习。
            </p>
            <button className="btn primary" onClick={onClose}>
              返回生词本
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
