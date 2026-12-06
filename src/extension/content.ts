/**
 * ReadMate 悬浮精读助手 —— 内容脚本
 *
 * 运行在任意网页（http/https）中，用 Shadow DOM 隔离界面样式，
 * 提供：划词查词、句子翻译、四色高亮标注、生词收集，以及一个可拖动的悬浮面板。
 * 数据保存在 chrome.storage.local；与网页本身的数据完全隔离。
 */

import { lemmaOf, lookup, normalize, sentenceAt } from '../lib/text';

type ColorKey = 'red' | 'yellow' | 'green' | 'blue';

interface Annotation {
  id: string;
  url: string;
  text: string;
  color: ColorKey;
  createdAt: number;
}

interface WordCard {
  id: string;
  word: string;
  surface: string;
  definition: string;
  context: string;
  url: string;
  createdAt: number;
}

interface AiConfig {
  baseUrl: string;
  model: string;
  apiKey: string;
}

const HOST_ID = 'readmate-assistant-host';
const ANNOTATION_KEY = 'rm_annotations';
const WORD_KEY = 'rm_words';
const AI_KEY = 'rm_ai';

const DEFAULT_AI: AiConfig = {
  baseUrl: 'https://api.deepseek.com',
  model: 'deepseek-chat',
  apiKey: '',
};

const COLOR_MAP: Record<ColorKey, { bg: string; label: string }> = {
  red: { bg: '#f9d3cd', label: '红' },
  yellow: { bg: '#f7e3b0', label: '黄' },
  green: { bg: '#cfe8d8', label: '绿' },
  blue: { bg: '#d4e2f7', label: '蓝' },
};

let shadowRoot: ShadowRoot | null = null;
let hostEl: HTMLElement | null = null;
let panelEl: HTMLElement | null = null;
let fabEl: HTMLElement | null = null;
let popupEl: HTMLElement | null = null;

let annotations: Annotation[] = [];
let words: WordCard[] = [];
let aiConfig: AiConfig = { ...DEFAULT_AI };

let pendingSelection: { text: string; range: Range; rect: DOMRect } | null = null;
let fabDragged = false;
const highlightEls = new Map<string, HTMLElement>();

/* ------------------------------------------------------------------ */
/* 工具函数                                                            */
/* ------------------------------------------------------------------ */

function uid(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

let toastTimer = 0;

/** 轻量提示条：用于「不支持高亮」「已标注」这类瞬时反馈 */
function toast(message: string) {
  if (!shadowRoot) return;
  const node = el('div');
  node.textContent = message;
  node.style.cssText =
    'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);background:#1e232a;color:#fff;' +
    'padding:8px 14px;border-radius:10px;font:12.5px/1.5 -apple-system,"PingFang SC",sans-serif;' +
    'z-index:2147483003;box-shadow:0 10px 30px -10px rgba(0,0,0,.5);pointer-events:none;';
  shadowRoot.append(node);
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => node.remove(), 2200);
}

/** 判断扩展上下文是否还有效。扩展重载后，旧页面里的脚本会变成“断线”状态。 */
function extensionAlive(): boolean {
  try {
    return typeof chrome !== 'undefined' && Boolean(chrome.runtime && chrome.runtime.id);
  } catch {
    return false;
  }
}

function storageGet<T>(key: string, fallback: T): Promise<T> {
  return new Promise((resolve) => {
    try {
      chrome.storage.local.get([key], (items) => {
        const value = items ? (items[key] as T | undefined) : undefined;
        resolve(value ?? fallback);
      });
    } catch {
      resolve(fallback);
    }
  });
}

function storageSet(key: string, value: unknown): Promise<void> {
  return new Promise((resolve) => {
    try {
      chrome.storage.local.set({ [key]: value }, () => resolve());
    } catch {
      resolve();
    }
  });
}

/* ------------------------------------------------------------------ */
/* 样式（构造样式表，绕过部分站点的 CSP 对 <style> 的限制）             */
/* ------------------------------------------------------------------ */

const CSS_TEXT = `
:host { all: initial; }
* { box-sizing: border-box; }
.fab {
  position: fixed; right: 18px; top: 38%; width: 46px; height: 46px;
  border-radius: 50%; background: #0f6b5c; color: #fff; font: 700 20px/46px Georgia, serif;
  text-align: center; cursor: grab; box-shadow: 0 8px 24px -8px rgba(0,0,0,.45);
  user-select: none; z-index: 2147483000; border: 2px solid rgba(255,255,255,.55);
}
.fab:active { cursor: grabbing; }
.panel {
  position: fixed; right: 18px; top: 22%; width: 344px; max-height: 66vh;
  display: flex; flex-direction: column; background: #fffdf8; color: #1e232a;
  border: 1px solid #e4ddcf; border-radius: 16px; overflow: hidden;
  box-shadow: 0 24px 60px -20px rgba(0,0,0,.5);
  font: 13px/1.5 -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
  z-index: 2147483001;
}
.panel[hidden] { display: none; }
.panel header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 10px 12px; background: #0f6b5c; color: #fff;
  cursor: move; touch-action: none; user-select: none;
}
.panel header .brand { font-weight: 700; font-size: 14px; letter-spacing: .01em; }
.panel header .brand em { font-style: normal; font-weight: 400; font-size: 11px; opacity: .8; margin-left: 6px; }
.panel header button {
  background: rgba(255,255,255,.16); color: #fff; border: 0; border-radius: 7px;
  width: 24px; height: 24px; cursor: pointer; margin-left: 6px; font-size: 13px;
}
.panel nav { display: flex; gap: 2px; padding: 8px 8px 0; background: #f6f3ec; border-bottom: 1px solid #e4ddcf; }
.panel nav button {
  flex: 1; border: 0; background: none; padding: 7px 4px; border-radius: 8px 8px 0 0;
  cursor: pointer; color: #6f7681; font-size: 12.5px;
}
.panel nav button.active { background: #fffdf8; color: #0f6b5c; font-weight: 700; }
.panel .body { flex: 1; overflow: auto; padding: 10px 12px 14px; }
.panel ul.list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
.panel li {
  position: relative; padding: 9px 10px; border: 1px solid #e4ddcf; border-radius: 10px;
  background: #fffef9;
}
.panel li .w { font: 700 15px/1.3 Georgia, serif; }
.panel li .d { margin-top: 2px; color: #333; }
.panel li .m { margin-top: 4px; color: #8b909a; font: italic 11.5px/1.45 Georgia, serif;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.panel li .del {
  position: absolute; right: 6px; top: 6px; border: 0; background: none; color: #b42318;
  cursor: pointer; font-size: 11px; opacity: .7;
}
.panel li.mark { cursor: pointer; }
.panel li.mark .dot { display: inline-block; width: 9px; height: 9px; border-radius: 50%; margin-right: 6px; }
.panel .empty { color: #8b909a; text-align: center; padding: 26px 8px; font-size: 12px; }
.panel .hint { color: #8b909a; font-size: 11.5px; line-height: 1.6; margin: 8px 0 14px; }
.panel label { display: block; margin-bottom: 10px; color: #6f7681; font-size: 11.5px; }
.panel label input {
  display: block; width: 100%; margin-top: 4px; padding: 7px 9px; border: 1px solid #e4ddcf;
  border-radius: 8px; font-size: 12.5px; background: #fffef9; color: #1e232a;
}
.panel button.primary {
  width: 100%; padding: 8px; border: 0; border-radius: 9px; background: #0f6b5c; color: #fff;
  font-weight: 700; cursor: pointer;
}
.panel .row { margin-top: 10px; }
.panel .row button {
  width: 100%; padding: 7px; border: 1px solid #e4ddcf; border-radius: 9px; background: #fffef9;
  cursor: pointer; color: #1e232a; font-size: 12.5px;
}
.popup {
  position: fixed; width: 300px; padding: 12px 14px; background: #fffdf8; color: #1e232a;
  border: 1px solid #e4ddcf; border-radius: 14px; box-shadow: 0 18px 48px -18px rgba(0,0,0,.45);
  font: 13px/1.5 -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
  z-index: 2147483002;
}
.popup .head { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; }
.popup .word { font: 700 19px/1.2 Georgia, serif; }
.popup .lemma { color: #8b909a; font-size: 11px; margin-top: 2px; }
.popup .close { border: 0; background: none; cursor: pointer; color: #8b909a; font-size: 15px; }
.popup .def { margin: 8px 0 0; }
.popup .def.muted { color: #8b909a; font-size: 12px; }
.popup .ctx { margin: 8px 0 0; padding: 6px 8px; border-left: 3px solid #e4ddcf; background: #faf7f0;
  color: #6b7280; font: 12px/1.5 Georgia, serif; border-radius: 0 8px 8px 0;
  max-height: 76px; overflow: auto; }
.popup .tr { margin: 8px 0 0; color: #0f6b5c; font-size: 12.5px; white-space: pre-wrap; }
.popup .actions { display: flex; align-items: center; gap: 6px; margin-top: 10px; flex-wrap: wrap; }
.popup .actions button {
  padding: 5px 10px; border: 1px solid #e4ddcf; border-radius: 8px; background: #fffef9;
  cursor: pointer; font-size: 12px; color: #1e232a;
}
.popup .actions button.primary { background: #0f6b5c; border-color: #0f6b5c; color: #fff; font-weight: 700; }
.popup .actions button:disabled { opacity: .5; cursor: default; }
.popup .swatches { display: inline-flex; gap: 4px; align-items: center; margin-left: 2px; }
.popup .swatch { width: 16px; height: 16px; border-radius: 50%; border: 1px solid rgba(0,0,0,.15); cursor: pointer; }
.rm-hl { border-radius: 3px; padding: 0 1px; cursor: pointer; }
.rm-flash { outline: 2px solid #0f6b5c; outline-offset: 2px; transition: outline .2s ease; }
`;

function mountStyle(root: ShadowRoot) {
  try {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(CSS_TEXT);
    root.adoptedStyleSheets = [sheet];
  } catch {
    const style = document.createElement('style');
    style.textContent = CSS_TEXT;
    root.appendChild(style);
  }
}

/* ------------------------------------------------------------------ */
/* 高亮标注                                                            */
/* ------------------------------------------------------------------ */

function wrapRange(range: Range, color: ColorKey, id: string): HTMLElement | null {
  try {
    const span = document.createElement('span');
    span.className = 'rm-hl';
    span.dataset.rmId = id;
    span.style.background = COLOR_MAP[color].bg;
    range.surroundContents(span);
    return span;
  } catch {
    return null;
  }
}

function findTextNode(text: string): { node: Text; index: number } | null {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = (node as Text).parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      if (parent.closest(`#${HOST_ID}`)) return NodeFilter.FILTER_REJECT;
      const tag = parent.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'TEXTAREA') {
        return NodeFilter.FILTER_REJECT;
      }
      const value = (node as Text).nodeValue;
      if (!value || value.indexOf(text) === -1) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  const found = walker.nextNode() as Text | null;
  if (!found || !found.nodeValue) return null;
  return { node: found, index: found.nodeValue.indexOf(text) };
}

function restoreHighlights() {
  const currentUrl = location.href;
  for (const annotation of annotations) {
    if (annotation.url !== currentUrl) continue;
    const found = findTextNode(annotation.text);
    if (!found) continue;
    const range = document.createRange();
    range.setStart(found.node, found.index);
    range.setEnd(found.node, found.index + annotation.text.length);
    const span = wrapRange(range, annotation.color, annotation.id);
    if (span) {
      highlightEls.set(annotation.id, span);
      span.addEventListener('click', (event) => {
        event.stopPropagation();
        removeAnnotation(annotation.id);
      });
      span.title = '点击删除这条标注';
    }
  }
}

/* ------------------------------------------------------------------ */
/* 界面                                                                */
/* ------------------------------------------------------------------ */

function buildUI() {
  hostEl = document.createElement('div');
  hostEl.id = HOST_ID;
  hostEl.style.all = 'initial';
  (document.body ?? document.documentElement).appendChild(hostEl);
  shadowRoot = hostEl.attachShadow({ mode: 'open' });
  mountStyle(shadowRoot);

  fabEl = el('div', 'fab', 'R');
  fabEl.title = 'ReadMate 悬浮精读（可拖动）';

  panelEl = el('div', 'panel');
  panelEl.hidden = true;
  panelEl.innerHTML = `
    <header>
      <span class="brand">ReadMate<em>悬浮精读</em></span>
      <span>
        <button data-act="reload" title="重新读取生词与标注">↻</button>
        <button data-act="workbench" title="打开工作台（与悬浮助手共享生词）">▤</button>
        <button data-act="settings" title="设置">⚙</button>
        <button data-act="close" title="收起">×</button>
      </span>
    </header>
    <nav>
      <button data-tab="words" class="active">生词 <b data-count="words">0</b></button>
      <button data-tab="marks">标注 <b data-count="marks">0</b></button>
      <button data-tab="settings">设置</button>
    </nav>
    <div class="body">
      <div data-pane="words">
        <ul class="list" data-list="words"></ul>
        <p class="empty" data-empty="words">还没有生词。在网页上划选单词试试。</p>
      </div>
      <div data-pane="marks" hidden>
        <ul class="list" data-list="marks"></ul>
        <p class="empty" data-empty="marks">还没有标注。划选句子后点「高亮」。</p>
      </div>
      <div data-pane="settings" hidden>
        <label>API Base URL<input data-field="baseUrl" placeholder="https://api.deepseek.com" /></label>
        <label>模型<input data-field="model" placeholder="deepseek-chat" /></label>
        <label>API Key<input data-field="apiKey" type="password" placeholder="sk-..." /></label>
        <button class="primary" data-act="save-ai">保存</button>
        <p class="hint">Key 仅保存在扩展本地存储中，用于「翻译」与「AI 释义」。留空则只用内置词库。</p>
        <div class="row"><button data-act="export">导出全部数据（JSON）</button></div>
      </div>
    </div>
  `;

  shadowRoot.append(fabEl, panelEl);

  fabEl.addEventListener('click', () => {
    if (fabDragged) {
      fabDragged = false;
      return;
    }
    togglePanel();
  });
  bindDrag();
  bindPanel();
  renderLists();
  fillSettings();
}

function bindDrag() {
  if (!fabEl) return;
  let startY = 0;
  let startTop = 0;
  let moved = false;
  fabEl.addEventListener('pointerdown', (event) => {
    if (!fabEl) return;
    startY = event.clientY;
    startTop = fabEl.getBoundingClientRect().top;
    moved = false;
    fabDragged = false;
    fabEl.setPointerCapture(event.pointerId);
  });
  fabEl.addEventListener('pointermove', (event) => {
    if (!fabEl || !fabEl.hasPointerCapture(event.pointerId)) return;
    const delta = event.clientY - startY;
    if (Math.abs(delta) > 3) {
      moved = true;
      fabDragged = true;
    }
    const top = Math.min(Math.max(startTop + delta, 60), window.innerHeight - 120);
    fabEl.style.top = `${top}px`;
  });
  fabEl.addEventListener('pointerup', (event) => {
    if (!fabEl) return;
    if (fabEl.hasPointerCapture(event.pointerId)) fabEl.releasePointerCapture(event.pointerId);
    if (moved) event.stopPropagation();
  });
}

function bindPanel() {
  if (!panelEl || !shadowRoot) return;
  panelEl.addEventListener('click', async (event) => {
    const target = event.target as HTMLElement;
    const act = target.dataset.act;
    if (act === 'close') togglePanel(false);
    if (act === 'reload') await reloadData();
    if (act === 'workbench') openWorkbench();
    if (act === 'settings') showTab('settings');
    if (act === 'save-ai') await saveAi();
    if (act === 'export') exportData();
  });
  panelEl.querySelectorAll('[data-tab]').forEach((button) => {
    button.addEventListener('click', () => showTab((button as HTMLElement).dataset.tab ?? 'words'));
  });
  const header = panelEl.querySelector('header');
  if (header) bindPanelDrag(header as HTMLElement);
}

/** 拖动面板：按住标题栏移动整个面板（按钮区域不触发） */
function bindPanelDrag(header: HTMLElement) {
  header.addEventListener('pointerdown', (event) => {
    if (!panelEl) return;
    if ((event.target as HTMLElement).closest('button')) return;

    const rect = panelEl.getBoundingClientRect();
    panelEl.style.left = `${rect.left}px`;
    panelEl.style.top = `${rect.top}px`;
    panelEl.style.right = 'auto';

    const startX = event.clientX;
    const startY = event.clientY;
    header.setPointerCapture(event.pointerId);
    header.style.cursor = 'grabbing';

    const move = (moveEvent: PointerEvent) => {
      if (!panelEl) return;
      const width = panelEl.offsetWidth;
      const left = Math.min(Math.max(rect.left + moveEvent.clientX - startX, 8), window.innerWidth - width - 8);
      const top = Math.min(Math.max(rect.top + moveEvent.clientY - startY, 8), window.innerHeight - 80);
      panelEl.style.left = `${left}px`;
      panelEl.style.top = `${top}px`;
    };
    const up = () => {
      header.style.cursor = '';
      header.removeEventListener('pointermove', move);
      header.removeEventListener('pointerup', up);
      header.removeEventListener('pointercancel', up);
    };
    header.addEventListener('pointermove', move);
    header.addEventListener('pointerup', up);
    header.addEventListener('pointercancel', up);
  });
}

function openWorkbench() {
  if (!extensionAlive()) {
    toast('扩展刚更新过：请按 F5 刷新本页后重试');
    return;
  }
  try {
    chrome.runtime.sendMessage({ type: 'rm:open-workbench' });
  } catch {
    toast('无法打开工作台，请刷新本页（F5）后重试');
  }
}

/** 从 chrome.storage 重新读取生词与标注（工作台那边改动后手动刷新用） */
async function reloadData() {
  words = await storageGet<WordCard[]>(WORD_KEY, []);
  annotations = await storageGet<Annotation[]>(ANNOTATION_KEY, []);
  renderLists();
  toast(`已刷新：${words.length} 个生词`);
}

function togglePanel(force?: boolean) {
  if (!panelEl) return;
  const next = force ?? panelEl.hidden;
  panelEl.hidden = !next;
  if (next) renderLists();
}

function showTab(name: string) {
  if (!panelEl) return;
  panelEl.querySelectorAll('[data-tab]').forEach((button) => {
    button.classList.toggle('active', (button as HTMLElement).dataset.tab === name);
  });
  panelEl.querySelectorAll('[data-pane]').forEach((pane) => {
    (pane as HTMLElement).hidden = (pane as HTMLElement).dataset.pane !== name;
  });
}

function renderLists() {
  if (!shadowRoot) return;
  const wordList = shadowRoot.querySelector('[data-list="words"]') as HTMLElement | null;
  const markList = shadowRoot.querySelector('[data-list="marks"]') as HTMLElement | null;
  if (!wordList || !markList) return;

  wordList.textContent = '';
  for (const card of [...words].sort((a, b) => b.createdAt - a.createdAt)) {
    const item = document.createElement('li');
    item.append(el('div', 'w', card.word), el('div', 'd', card.definition));
    if (card.context) item.append(el('div', 'm', card.context));
    const del = el('button', 'del', '删除');
    del.addEventListener('click', async (event) => {
      event.stopPropagation();
      words = words.filter((entry) => entry.id !== card.id);
      await storageSet(WORD_KEY, words);
      renderLists();
    });
    item.append(del);
    wordList.append(item);
  }

  const pageAnnotations = annotations.filter((annotation) => annotation.url === location.href);
  markList.textContent = '';
  for (const annotation of [...pageAnnotations].sort((a, b) => b.createdAt - a.createdAt)) {
    const item = document.createElement('li');
    item.className = 'mark';
    const dot = el('span', 'dot');
    dot.style.background = COLOR_MAP[annotation.color].bg;
    const line = el('div');
    line.append(dot, document.createTextNode(annotation.text.slice(0, 60)));
    item.append(line);
    item.addEventListener('click', () => {
      const target = highlightEls.get(annotation.id);
      if (target) {
        target.scrollIntoView({ block: 'center', behavior: 'smooth' });
        target.classList.add('rm-flash');
        window.setTimeout(() => target.classList.remove('rm-flash'), 1200);
      }
    });
    const del = el('button', 'del', '删除');
    del.addEventListener('click', async (event) => {
      event.stopPropagation();
      await removeAnnotation(annotation.id);
    });
    item.append(del);
    markList.append(item);
  }

  const counts: Record<string, number> = { words: words.length, marks: pageAnnotations.length };
  for (const [key, value] of Object.entries(counts)) {
    const badge = shadowRoot.querySelector(`[data-count="${key}"]`);
    if (badge) badge.textContent = String(value);
  }
  const emptyWords = shadowRoot.querySelector('[data-empty="words"]') as HTMLElement | null;
  if (emptyWords) emptyWords.hidden = words.length > 0;
  const emptyMarks = shadowRoot.querySelector('[data-empty="marks"]') as HTMLElement | null;
  if (emptyMarks) emptyMarks.hidden = pageAnnotations.length > 0;
}

function fillSettings() {
  if (!shadowRoot) return;
  const set = (field: string, value: string) => {
    const input = shadowRoot?.querySelector(`[data-field="${field}"]`) as HTMLInputElement | null;
    if (input) input.value = value;
  };
  set('baseUrl', aiConfig.baseUrl);
  set('model', aiConfig.model);
  set('apiKey', aiConfig.apiKey);
}

async function saveAi() {
  if (!shadowRoot) return;
  const read = (field: string) =>
    (shadowRoot?.querySelector(`[data-field="${field}"]`) as HTMLInputElement | null)?.value.trim() ?? '';
  aiConfig = {
    baseUrl: read('baseUrl') || DEFAULT_AI.baseUrl,
    model: read('model') || DEFAULT_AI.model,
    apiKey: read('apiKey'),
  };
  await storageSet(AI_KEY, aiConfig);
  const button = shadowRoot.querySelector('[data-act="save-ai"]') as HTMLElement | null;
  if (button) {
    button.textContent = '已保存';
    window.setTimeout(() => {
      button.textContent = '保存';
    }, 1200);
  }
}

function exportData() {
  const payload = JSON.stringify({ exportedAt: new Date().toISOString(), url: location.href, words, annotations }, null, 2);
  const blob = new Blob([payload], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'readmate-extension-export.json';
  link.click();
  URL.revokeObjectURL(url);
}

/* ------------------------------------------------------------------ */
/* 划词：查词 / 翻译 / 高亮                                            */
/* ------------------------------------------------------------------ */

function onDocumentMouseDown(event: MouseEvent) {
  const path = event.composedPath();
  if (hostEl && path.includes(hostEl)) return;
  hidePopup();
}

function onMouseUp(event: MouseEvent) {
  const path = event.composedPath();
  if (hostEl && path.includes(hostEl)) return;
  window.setTimeout(() => inspectSelection(), 10);
}

function inspectSelection() {
  const selection = window.getSelection();
  if (!selection || selection.isCollapsed || selection.rangeCount === 0) return;
  const text = selection.toString().trim().replace(/\s+/g, ' ');
  if (!text || text.length > 300) return;

  const range = selection.getRangeAt(0).cloneRange();
  const rect = range.getBoundingClientRect();
  if (rect.width === 0 && rect.height === 0) return;

  pendingSelection = { text, range, rect };
  showPopup(text, rect, range);
}

function hidePopup() {
  if (popupEl) {
    popupEl.remove();
    popupEl = null;
  }
  pendingSelection = null;
}

function contextOf(range: Range): string {
  const node = range.startContainer;
  const element = node.nodeType === Node.TEXT_NODE ? node.parentElement : (node as Element | null);
  const paragraph = element?.closest('p, li, blockquote, article, section, div') ?? element;
  const text = paragraph?.textContent ?? '';
  const offset = Math.min(range.startOffset, text.length);
  return sentenceAt(text, offset).slice(0, 240);
}

function showPopup(text: string, rect: DOMRect, range: Range) {
  if (!shadowRoot) return;
  hidePopup();

  const wordCount = text.split(/\s+/).filter(Boolean).length;
  const surface = normalize(text.split(/\s+/)[0] ?? '');
  const { lemma, entry } = lookup(surface);
  const isWord = wordCount === 1 && surface.length > 0;
  const context = contextOf(range);
  const existing = isWord ? words.find((card) => card.word === lemma) : undefined;

  const popup = el('div', 'popup');
  const width = 300;
  const left = Math.min(Math.max(rect.left + rect.width / 2 - width / 2, 10), Math.max(window.innerWidth - width - 10, 10));
  const top = Math.min(rect.bottom + 10, Math.max(window.innerHeight - 240, 10));
  popup.style.left = `${left}px`;
  popup.style.top = `${top}px`;

  const head = el('div', 'head');
  const headText = el('div');
  headText.append(el('div', 'word', isWord ? surface : text.slice(0, 40)));
  if (isWord && lemma && lemma !== surface.toLowerCase()) headText.append(el('div', 'lemma', `原形 ${lemma}`));
  const close = el('button', 'close', '×');
  close.addEventListener('click', () => hidePopup());
  head.append(headText, close);
  popup.append(head);

  let aiDefinition = '';
  if (isWord) {
    if (entry) {
      popup.append(el('p', 'def', `${entry.pos} ${entry.zh}`));
    } else {
      const defLine = el('p', 'def muted', '内置词库未收录');
      const aiButton = el('button', '', 'AI 释义');
      aiButton.style.cssText =
        'margin-left:6px;padding:2px 8px;border:1px solid #e4ddcf;border-radius:7px;background:#fffef9;' +
        'cursor:pointer;font-size:11.5px;color:#0f6b5c;';
      aiButton.addEventListener('click', async () => {
        aiButton.disabled = true;
        aiButton.textContent = '取释义…';
        try {
          aiDefinition = await explainWord(surface, context);
          defLine.textContent = aiDefinition;
          defLine.className = 'def';
        } catch (error) {
          defLine.textContent = error instanceof Error ? error.message : 'AI 释义失败';
        }
      });
      defLine.append(aiButton);
      popup.append(defLine);
    }
  }
  if (context && context.length > text.length + 4) popup.append(el('p', 'ctx', `“${context}”`));

  const actions = el('div', 'actions');

  if (isWord) {
    const add = el('button', 'primary', existing ? '已在生词本' : '＋ 生词本');
    add.disabled = Boolean(existing);
    add.addEventListener('click', async () => {
      if (existing) return;
      let definition = entry ? `${entry.pos} ${entry.zh}` : aiDefinition;

      // 本地词库没收录：先尝试 AI 补释义，仍拿不到就手动填，绝不静默塞一个空释义
      if (!definition) {
        add.disabled = true;
        add.textContent = '取释义…';
        if (aiConfig.apiKey) {
          try {
            definition = await explainWord(surface, context);
          } catch {
            definition = '';
          }
        }
        if (!definition) {
          const manual = window.prompt(`本地词库未收录「${surface}」。\n请输入释义（留空则标记为待补充）：`, '');
          definition = (manual ?? '').trim();
        }
        add.disabled = false;
      }

      const card: WordCard = {
        id: uid(),
        word: lemma,
        surface,
        definition: definition || '（待补充释义）',
        context,
        url: location.href,
        createdAt: Date.now(),
      };
      words = [card, ...words];
      await storageSet(WORD_KEY, words);
      add.textContent = definition ? '已加入' : '已加入（待补充）';
      add.disabled = true;
      renderLists();
      toast(definition ? '已加入生词本' : '已加入，释义可在工作台里补');
    });
    actions.append(add);
  }

  const swatches = el('span', 'swatches');
  swatches.append(el('span', '', '高亮'));
  (Object.keys(COLOR_MAP) as ColorKey[]).forEach((color) => {
    const swatch = el('button', 'swatch');
    swatch.style.background = COLOR_MAP[color].bg;
    swatch.title = `标记为${COLOR_MAP[color].label}色`;
    swatch.addEventListener('click', () => {
      void applyAnnotation(text, range, color);
      hidePopup();
    });
    swatches.append(swatch);
  });
  actions.append(swatches);

  const translateButton = el('button', '', '翻译');
  const result = el('p', 'tr');
  translateButton.addEventListener('click', async () => {
    translateButton.disabled = true;
    translateButton.textContent = '翻译中…';
    try {
      const translated = await translateText(text);
      result.textContent = translated;
    } catch (error) {
      result.textContent = error instanceof Error ? error.message : '翻译失败';
    }
    translateButton.disabled = false;
    translateButton.textContent = '翻译';
  });
  actions.append(translateButton);

  // 句子：朗读 + 长难句解析（对应赛题进阶功能）
  if (!isWord) {
    const speakButton = el('button', '', '朗读');
    speakButton.addEventListener('click', () => speakText(text));
    actions.append(speakButton);

    const analyzeButton = el('button', '', '长难句解析');
    analyzeButton.addEventListener('click', async () => {
      analyzeButton.disabled = true;
      analyzeButton.textContent = '解析中…';
      try {
        result.textContent = await analyzeSentence(text);
      } catch (error) {
        result.textContent = error instanceof Error ? error.message : '解析失败';
      }
      analyzeButton.disabled = false;
      analyzeButton.textContent = '长难句解析';
    });
    actions.append(analyzeButton);
  }

  popup.append(actions, result);
  shadowRoot.append(popup);
  popupEl = popup;
}

async function applyAnnotation(text: string, range: Range, color: ColorKey) {
  const id = uid();
  const span = wrapRange(range, color, id);
  if (span) {
    span.dataset.rmId = id;
    span.addEventListener('click', (event) => {
      event.stopPropagation();
      void removeAnnotation(id);
    });
    span.title = '点击删除这条标注';
    highlightEls.set(id, span);
  } else {
    toast('这段选择跨了多个元素，已记录但暂时画不出高亮');
  }
  annotations = [{ id, url: location.href, text, color, createdAt: Date.now() }, ...annotations];
  await storageSet(ANNOTATION_KEY, annotations);
  renderLists();
  if (span) toast('已标注，点击高亮可删除');
}

async function removeAnnotation(id: string) {
  annotations = annotations.filter((annotation) => annotation.id !== id);
  await storageSet(ANNOTATION_KEY, annotations);
  const span = highlightEls.get(id);
  if (span && span.parentNode) {
    const parent = span.parentNode;
    while (span.firstChild) parent.insertBefore(span.firstChild, span);
    parent.removeChild(span);
    parent.normalize?.();
  }
  highlightEls.delete(id);
  renderLists();
}

/* ------------------------------------------------------------------ */
/* 翻译 / AI 释义                                                      */
/* ------------------------------------------------------------------ */

async function callAi(messages: { role: string; content: string }[]): Promise<string> {
  if (!aiConfig.apiKey) throw new Error('未配置 API Key：点右上角 ⚙ 填写后重试');
  if (!extensionAlive()) {
    throw new Error('扩展刚更新过，本页脚本已断开：请按 F5 刷新本页后重试');
  }
  // 交给后台 Service Worker 发请求：内容脚本直接跨域 fetch 会被页面的 CORS 拦掉
  return new Promise((resolve, reject) => {
    try {
      chrome.runtime.sendMessage({ type: 'rm:ai', config: aiConfig, messages }, (response) => {
        if (chrome.runtime.lastError) {
          reject(new Error('无法连接扩展后台：扩展可能刚更新，请按 F5 刷新本页后重试'));
          return;
        }
        const payload = response as { ok?: boolean; text?: string; error?: string } | undefined;
        if (!payload || !payload.ok) {
          reject(new Error(payload?.error ?? 'AI 请求失败'));
          return;
        }
        resolve(payload.text ?? '');
      });
    } catch {
      reject(new Error('无法连接扩展后台：扩展可能刚更新，请按 F5 刷新本页后重试'));
    }
  });
}

async function translateText(text: string): Promise<string> {
  const result = await callAi([
    { role: 'system', content: '你是英译中翻译。只输出译文，不要解释、不要加引号。' },
    { role: 'user', content: text },
  ]);
  return result || '（模型没有返回内容）';
}

/** 让模型给出单词在该句里的中文释义（30 字以内） */
async function explainWord(word: string, sentence: string): Promise<string> {
  const result = await callAi([
    { role: 'system', content: '你是英汉词典。只输出该词在给定句子中的中文释义，不超过 30 字，不要例句、不要解释。' },
    { role: 'user', content: `单词：${word}\n句子：${sentence || '（无上下文）'}` },
  ]);
  const trimmed = result.replace(/^["“]|["”]$/g, '').trim();
  if (!trimmed) throw new Error('AI 没有返回释义');
  return trimmed;
}

/** 长难句解析：主干 / 从句与修饰 / 关键词组 / 参考译文 */
async function analyzeSentence(sentence: string): Promise<string> {
  return callAi([
    {
      role: 'system',
      content:
        '你是英语长难句讲解老师，面向中国大学生。严格按下面格式输出纯文本，每部分一行，不要用 Markdown：\n' +
        '主干：<最核心的主谓宾>\n' +
        '从句与修饰：<逐层说明从句、插入语、非谓语分别修饰谁>\n' +
        '关键词组：<2-4 个影响理解的搭配及中文意思>\n' +
        '参考译文：<一句通顺的中文>',
    },
    { role: 'user', content: sentence },
  ]);
}

/** 浏览器内置语音合成朗读 */
function speakText(text: string) {
  if (!('speechSynthesis' in window)) {
    toast('当前浏览器不支持语音朗读');
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = 0.95;
  window.speechSynthesis.speak(utterance);
}

/* ------------------------------------------------------------------ */
/* 启动                                                                */
/* ------------------------------------------------------------------ */

async function init() {
  // 扩展重载后，页面上残留的旧界面已经“断线”；重新注入时清掉它并重建
  const stale = document.getElementById(HOST_ID);
  if (stale) stale.remove();
  [annotations, words, aiConfig] = await Promise.all([
    storageGet<Annotation[]>(ANNOTATION_KEY, []),
    storageGet<WordCard[]>(WORD_KEY, []),
    storageGet<AiConfig>(AI_KEY, { ...DEFAULT_AI }),
  ]);
  buildUI();
  restoreHighlights();
  document.addEventListener('mouseup', onMouseUp, true);
  document.addEventListener('mousedown', onDocumentMouseDown, true);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') hidePopup();
  });
  // 工作台或其他标签页写入生词/标注时，面板自动跟着更新，不用手动刷新
  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== 'local') return;
    if (changes.rm_words) {
      words = (changes.rm_words.newValue as WordCard[] | undefined) ?? [];
      renderLists();
    }
    if (changes.rm_annotations) {
      annotations = (changes.rm_annotations.newValue as Annotation[] | undefined) ?? [];
      renderLists();
    }
  });

  chrome.runtime.onMessage.addListener((message: unknown) => {
    const type = (message as { type?: string } | null)?.type;
    if (type === 'rm:toggle') togglePanel();
    return false;
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => void init(), { once: true });
} else {
  void init();
}
