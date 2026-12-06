/* 扩展内工作台启动引导：
   1) 把悬浮助手收集的生词并进工作台（localStorage）
   2) 把工作台新增的词补回悬浮助手（chrome.storage）
   3) 用「已同步 ID」记录处理过的条目，避免删掉的词下次又被同步回来
   最后才加载 React 应用。 */
(async function boot() {
  const STATE_KEY = 'readmate.state.v1';
  const SYNCED_EXT = 'readmate.syncedExtIds';
  const PUSHED_WB = 'readmate.pushedWbIds';

  const readSet = (key) => {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || '[]');
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch {
      return new Set();
    }
  };
  const writeSet = (key, set) => {
    try {
      localStorage.setItem(key, JSON.stringify([...set].slice(-3000)));
    } catch {
      /* 配额满了就放弃记录，不影响主流程 */
    }
  };

  try {
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      const items = await new Promise((resolve) => chrome.storage.local.get(['rm_words'], resolve));
      const words = Array.isArray(items.rm_words) ? items.rm_words.slice() : [];

      let state = null;
      try {
        state = JSON.parse(localStorage.getItem(STATE_KEY) || 'null');
      } catch {
        state = null;
      }
      if (!state || !Array.isArray(state.vocab)) {
        state = { vocab: [], progress: {}, checkins: [], imported: [], settings: {} };
      }

      const knownIds = new Set(state.vocab.map((entry) => entry.id));
      const knownWords = new Set(state.vocab.map((entry) => entry.word));
      const syncedExt = readSet(SYNCED_EXT);
      const pushedWb = readSet(PUSHED_WB);
      const now = Date.now();
      let merged = 0;

      for (const item of words) {
        const id = 'ext:' + (item.id || item.word);
        if (syncedExt.has(id)) continue; // 已经同步过（可能已被用户删除，不再自动加回）
        if (knownIds.has(id)) {
          syncedExt.add(id);
          continue;
        }
        syncedExt.add(id);
        knownIds.add(id);
        knownWords.add(item.word);
        state.vocab.push({
          id,
          word: item.word,
          surface: item.surface || item.word,
          articleId: 'extension',
          articleTitle: item.url || '网页标注',
          context: item.context || '',
          definition: item.definition || '（待补充释义）',
          mastery: 0,
          createdAt: item.createdAt || now,
          reviewCount: 0,
          lastReviewedAt: null,
          dueAt: now,
        });
        merged += 1;
      }

      let addedBack = 0;
      for (const entry of state.vocab) {
        if (String(entry.id).startsWith('ext:')) continue;
        if (pushedWb.has(entry.id)) continue;
        pushedWb.add(entry.id);
        if (knownWords.has(entry.word)) continue;
        knownWords.add(entry.word);
        words.push({
          id: 'wb:' + entry.id,
          word: entry.word,
          surface: entry.surface || entry.word,
          definition: entry.definition || '（待补充释义）',
          context: entry.context || '',
          url: entry.articleTitle || 'readmate://workbench',
          createdAt: entry.createdAt || now,
        });
        addedBack += 1;
      }

      localStorage.setItem(STATE_KEY, JSON.stringify(state));
      writeSet(SYNCED_EXT, syncedExt);
      writeSet(PUSHED_WB, pushedWb);

      if (merged > 0 || addedBack > 0) {
        await new Promise((resolve) => chrome.storage.local.set({ rm_words: words }, resolve));
        console.info(`[ReadMate] 已同步：助手 → 工作台 ${merged} 个，工作台 → 助手 ${addedBack} 个`);
      }
    }
  } catch (error) {
    console.warn('[ReadMate] 生词同步失败，按本地数据继续启动', error);
  }

  const script = document.createElement('script');
  script.src = './app.js';
  document.body.appendChild(script);
})();
