import { useState } from 'react';
import type { DictEntry } from '../data/dictionary';
import { MASTERY_LABEL, type Mastery, type Settings, type VocabEntry } from '../types';
import { aiAnalyzeSentence, aiExplain } from '../lib/ai';

export interface PopupState {
  surface: string;
  lemma: string;
  entry: DictEntry | null;
  context: string;
  x: number;
  y: number;
  /** 选中的是不是单个单词（决定是查词还是长难句解析） */
  isWord: boolean;
  /** 完整选中文本 */
  fullText: string;
}

interface Props {
  payload: PopupState;
  existing?: VocabEntry;
  settings: Settings;
  onAdd: (definition: string) => void;
  onSetMastery: (mastery: Mastery) => void;
  onClose: () => void;
}

/** 用浏览器内置语音合成朗读英文 */
function speak(text: string) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = 0.95;
  window.speechSynthesis.speak(utterance);
}

export default function WordPopup({ payload, existing, settings, onAdd, onSetMastery, onClose }: Props) {
  const [ai, setAi] = useState({ loading: false, text: '', error: '' });
  const [analysis, setAnalysis] = useState({ loading: false, text: '', error: '' });
  const [spoken, setSpoken] = useState(false);

  const width = 320;
  const left = Math.min(Math.max(payload.x, width / 2 + 12), Math.max(window.innerWidth - width / 2 - 12, width / 2 + 12));
  const top = Math.max(12, Math.min(payload.y, window.innerHeight - 300));

  const localDefinition = payload.entry ? `${payload.entry.pos} ${payload.entry.zh}` : '';
  const definition = ai.text || localDefinition;
  const canSpeak = 'speechSynthesis' in window;

  async function handleAiDefine() {
    setAi({ loading: true, text: '', error: '' });
    try {
      const text = await aiExplain(payload.fullText || payload.surface, payload.context, settings);
      setAi({ loading: false, text, error: '' });
    } catch (error) {
      setAi({ loading: false, text: '', error: error instanceof Error ? error.message : 'AI 调用失败' });
    }
  }

  async function handleAnalyze() {
    setAnalysis({ loading: true, text: '', error: '' });
    try {
      const text = await aiAnalyzeSentence(payload.fullText, settings);
      setAnalysis({ loading: false, text, error: '' });
    } catch (error) {
      setAnalysis({ loading: false, text: '', error: error instanceof Error ? error.message : '解析失败' });
    }
  }

  return (
    <>
      <div className="popup-backdrop" onClick={onClose} />
      <div className="word-popup" style={{ left, top, width }} role="dialog" aria-label="查词">
        <div className="wp-head">
          <div>
            <span className={`wp-word ${payload.isWord ? '' : 'wp-sentence'}`}>
              {payload.isWord ? payload.surface : payload.fullText}
            </span>
            {payload.isWord && payload.lemma && payload.lemma !== payload.surface.toLowerCase() && (
              <span className="wp-lemma">原形 {payload.lemma}</span>
            )}
            {!payload.isWord && <span className="wp-lemma">长句 · 可拆解主干与从句</span>}
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="关闭">
            ×
          </button>
        </div>

        {payload.isWord && (
          definition ? (
            <p className="wp-def">{definition}</p>
          ) : (
            <p className="wp-def wp-muted">本地词库未收录该词{settings.aiEnabled ? '，可用 AI 语境释义。' : '。'}</p>
          )
        )}

        {ai.error && <p className="wp-error">{ai.error}</p>}

        {payload.context && payload.isWord && <p className="wp-context">“{payload.context}”</p>}

        {!payload.isWord && (analysis.text || analysis.error || analysis.loading) && (
          <div className="wp-analysis">
            {analysis.loading && <p className="wp-muted">正在拆解句子…</p>}
            {analysis.error && <p className="wp-error">{analysis.error}</p>}
            {analysis.text && <p className="wp-analysis-text">{analysis.text}</p>}
          </div>
        )}

        {existing ? (
          <div className="wp-existing">
            <span className="wp-tag">已在生词本</span>
            <div className="mastery-row">
              {([0, 1, 2] as Mastery[]).map((m) => (
                <button
                  key={m}
                  className={`chip ${existing.mastery === m ? `chip-m${m} active` : ''}`}
                  onClick={() => onSetMastery(m)}
                >
                  {MASTERY_LABEL[m]}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="wp-actions">
            {payload.isWord ? (
              <>
                <button
                  className="btn primary"
                  onClick={() => onAdd(definition || (localDefinition || '本地词库未收录'))}
                >
                  加入生词本
                </button>
                {!payload.entry && settings.aiEnabled && (
                  <button className="btn ghost" onClick={handleAiDefine} disabled={ai.loading}>
                    {ai.loading ? '思考中…' : 'AI 释义'}
                  </button>
                )}
                {canSpeak && (
                  <button className="btn ghost" onClick={() => { speak(payload.surface); setSpoken(true); }}>
                    {spoken ? '再读一次' : '🔊 发音'}
                  </button>
                )}
              </>
            ) : (
              <>
                <button className="btn primary" onClick={handleAnalyze} disabled={analysis.loading}>
                  {analysis.loading ? '解析中…' : '长难句解析'}
                </button>
                {canSpeak && (
                  <button className="btn ghost" onClick={() => speak(payload.fullText)}>
                    🔊 朗读
                  </button>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </>
  );
}
