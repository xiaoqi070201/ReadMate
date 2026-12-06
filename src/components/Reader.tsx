import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { MouseEvent as ReactMouseEvent } from 'react';
import type { Article, Settings, VocabEntry } from '../types';
import { estimateMinutes, lemmaOf, lookup, sentenceAt, wordCount } from '../lib/text';
import WordPopup, { type PopupState } from './WordPopup';

interface Props {
  article: Article;
  vocab: VocabEntry[];
  settings: Settings;
  percent: number;
  onBack: () => void;
  onAddVocab: (surface: string, context: string, definition?: string) => void;
  onSetMastery: (id: string, mastery: VocabEntry['mastery']) => void;
  onProgress: (percent: number) => void;
  onSettings: (patch: Partial<Settings>) => void;
  onOpenVocab: () => void;
}

export default function Reader({
  article,
  vocab,
  settings,
  percent,
  onBack,
  onAddVocab,
  onSetMastery,
  onProgress,
  onSettings,
  onOpenVocab,
}: Props) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [popup, setPopup] = useState<PopupState | null>(null);

  const vocabMap = useMemo(() => {
    const map = new Map<string, VocabEntry>();
    for (const entry of vocab) map.set(lemmaOf(entry.word), entry);
    return map;
  }, [vocab]);

  const plainText = useMemo(() => article.paragraphs.join(' '), [article]);
  const words = useMemo(() => wordCount(plainText), [plainText]);
  const minutes = useMemo(() => estimateMinutes(words), [words]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [article.id]);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const element = contentRef.current;
      if (!element) return;
      const rect = element.getBoundingClientRect();
      const docTop = rect.top + window.scrollY;
      const start = docTop - 120;
      const end = docTop + element.offsetHeight - window.innerHeight + 120;
      const ratio = Math.min(1, Math.max(0, (window.scrollY - start) / Math.max(end - start, 1)));
      onProgress(ratio);
      setPopup(null);
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(measure);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    measure();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [article.id, onProgress]);

  const handleMouseUp = useCallback((event: ReactMouseEvent<HTMLDivElement>) => {
    // 点在浮层或遮罩上时不触发查词，否则「关闭」会把刚关掉的浮层又弹回来
    const target = event.target as Element | null;
    if (target && typeof target.closest === 'function' && target.closest('.word-popup, .popup-backdrop')) {
      return;
    }
    window.setTimeout(() => {
      const selection = window.getSelection();
      if (!selection || selection.isCollapsed || selection.rangeCount === 0) return;
      const text = selection.toString().trim().replace(/\s+/g, ' ');
      if (!text || text.length > 300) return;
      const parts = text.split(/\s+/).filter(Boolean);
      const isWord = parts.length === 1;
      const surface = isWord ? parts[0].replace(/[^A-Za-z'’\-]/g, '') : '';
      if (isWord && !surface) return;

      const range = selection.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) return;

      const node = range.startContainer;
      const element =
        node.nodeType === Node.TEXT_NODE ? node.parentElement : (node as Element | null);
      const paragraph = element?.closest('p') ?? element;
      const paragraphText = paragraph?.textContent ?? surface;
      const offset = Math.min(range.startOffset, paragraphText.length);
      const context = sentenceAt(paragraphText, offset).slice(0, 220);

      const { lemma, entry } = lookup(surface);
      setPopup({
        surface,
        lemma,
        entry,
        context,
        x: rect.left + rect.width / 2,
        y: rect.bottom + 10,
        isWord,
        fullText: text,
      });
    }, 10);
  }, []);

  const handleMarkClick = useCallback((event: ReactMouseEvent<HTMLElement>, word: string) => {
    event.stopPropagation();
    const rect = event.currentTarget.getBoundingClientRect();
    const { lemma, entry } = lookup(word);
    const paragraphText = event.currentTarget.closest('p')?.textContent ?? word;
    const index = paragraphText.toLowerCase().indexOf(word.toLowerCase());
    setPopup({
      surface: word,
      lemma,
      entry,
      context: sentenceAt(paragraphText, index >= 0 ? index : 0).slice(0, 220),
      x: rect.left + rect.width / 2,
      y: rect.bottom + 10,
      isWord: true,
      fullText: word,
    });
  }, []);

  const closePopup = useCallback(() => {
    // 关闭时清空选区，避免 mouseup 处理器把浮层重新打开
    window.getSelection()?.removeAllRanges();
    setPopup(null);
  }, []);

  /* ---------------- TTS 朗读 ---------------- */
  const [speaking, setSpeaking] = useState(false);
  const [speakIndex, setSpeakIndex] = useState(-1);

  const stopSpeaking = useCallback(() => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setSpeaking(false);
    setSpeakIndex(-1);
  }, []);

  useEffect(() => {
    stopSpeaking();
    return () => {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    };
  }, [article.id, stopSpeaking]);

  const startSpeaking = useCallback(() => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    setSpeaking(true);
    const speakAt = (index: number) => {
      if (index >= article.paragraphs.length) {
        setSpeaking(false);
        setSpeakIndex(-1);
        return;
      }
      const utterance = new SpeechSynthesisUtterance(article.paragraphs[index]);
      utterance.lang = 'en-US';
      utterance.rate = 0.95;
      utterance.onend = () => speakAt(index + 1);
      utterance.onerror = () => {
        setSpeaking(false);
        setSpeakIndex(-1);
      };
      setSpeakIndex(index);
      window.speechSynthesis.speak(utterance);
    };
    speakAt(0);
  }, [article.paragraphs]);

  const renderParagraph = (text: string, paragraphIndex: number) => {
    const nodes: React.ReactNode[] = [];
    const regex = /[A-Za-z][A-Za-z'’\-]*/g;
    let last = 0;
    let match: RegExpExecArray | null;
    let key = 0;
    while ((match = regex.exec(text)) !== null) {
      if (match.index > last) nodes.push(text.slice(last, match.index));
      const word = match[0];
      const hit = vocabMap.get(lemmaOf(word));
      if (hit) {
        nodes.push(
          <mark
            key={`${paragraphIndex}-${key++}`}
            className={`hl hl-m${hit.mastery}`}
            onClick={(event) => handleMarkClick(event, word)}
            title={`${hit.definition}（点击查看）`}
          >
            {word}
          </mark>,
        );
      } else {
        nodes.push(word);
      }
      last = match.index + word.length;
    }
    if (last < text.length) nodes.push(text.slice(last));
    return nodes;
  };

  const existing = popup ? vocabMap.get(popup.lemma) : undefined;

  return (
    <div className="reader" onMouseUp={handleMouseUp}>
      <div className="reader-bar">
        <button className="btn ghost" onClick={onBack}>
          ← 文章库
        </button>
        <div className="reader-meta">
          <span className={`diff diff-${article.difficulty}`}>{article.difficulty}</span>
          <span>{words} 词</span>
          <span>约 {minutes} 分钟</span>
          <span className="reader-progress">已读 {Math.round(percent * 100)}%</span>
        </div>
        <div className="reader-tools">
          <button
            className="icon-btn"
            title="减小字号"
            onClick={() => onSettings({ fontSize: Math.max(settings.fontSize - 1, 15) })}
          >
            A−
          </button>
          <button
            className="icon-btn"
            title="增大字号"
            onClick={() => onSettings({ fontSize: Math.min(settings.fontSize + 1, 28) })}
          >
            A+
          </button>
          <button
            className="icon-btn"
            title="切换行距"
            onClick={() =>
              onSettings({ lineHeight: settings.lineHeight >= 2 ? 1.6 : Number((settings.lineHeight + 0.15).toFixed(2)) })
            }
          >
            ↕
          </button>
          <button
            className="icon-btn"
            title="衬线 / 无衬线"
            onClick={() => onSettings({ serif: !settings.serif })}
          >
            {settings.serif ? 'Aa' : 'AR'}
          </button>
          <button
            className="btn ghost"
            title="逐段朗读全文（浏览器内置语音）"
            onClick={() => (speaking ? stopSpeaking() : startSpeaking())}
          >
            {speaking ? '■ 停止' : '▶ 朗读'}
          </button>
          <button className="btn ghost" onClick={onOpenVocab}>
            生词本 {vocab.length > 0 ? `(${vocab.length})` : ''}
          </button>
        </div>
      </div>

      <article
        ref={contentRef}
        className={`reader-content ${settings.serif ? 'serif' : 'sans'}`}
        style={{ fontSize: `${settings.fontSize}px`, lineHeight: settings.lineHeight }}
      >
        <header className="reader-head">
          <h1>{article.title}</h1>
          <p className="reader-sub">{article.titleZh}</p>
          <p className="reader-source">
            来源：{article.source} · 难度 {article.difficulty} · 点击或划选任意单词查词
          </p>
        </header>
        {article.paragraphs.map((paragraph, index) => (
          <p key={index} className={speakIndex === index ? 'speaking' : undefined}>
            {renderParagraph(paragraph, index)}
          </p>
        ))}
        <footer className="reader-end">
          <span>— 完 —</span>
          <button className="btn ghost" onClick={onBack}>
            返回文章库
          </button>
        </footer>
      </article>

      {popup && (
        <WordPopup
          payload={popup}
          existing={existing}
          settings={settings}
          onClose={closePopup}
          onAdd={(definition) => {
            onAddVocab(popup.surface || popup.fullText, popup.context, definition);
            closePopup();
          }}
          onSetMastery={(mastery) => {
            if (existing) onSetMastery(existing.id, mastery);
            closePopup();
          }}
        />
      )}
    </div>
  );
}
