/**
 * ReadMate 悬浮精读助手 —— 后台脚本
 * 1) 点击工具栏图标时切换页面内的悬浮面板；若页面还没注入内容脚本（例如刚安装），补注入一次。
 * 2) 代理 AI 请求。内容脚本直接 fetch 跨域接口会受页面 CORS 限制，
 *    放到扩展后台（拥有 host_permissions）发起请求就不会被拦。
 */
chrome.action.onClicked.addListener(async (tab) => {
  if (!tab.id) return;
  try {
    await chrome.tabs.sendMessage(tab.id, { type: 'rm:toggle' });
  } catch {
    try {
      await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['content.js'] });
      await chrome.tabs.sendMessage(tab.id, { type: 'rm:toggle' });
    } catch (error) {
      console.warn('[ReadMate] 当前页面不支持注入（例如浏览器内部页面）', error);
    }
  }
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (!message) return false;

  // 打开扩展内的工作台页面（与悬浮助手共享同一份 chrome.storage 数据）
  if (message.type === 'rm:open-workbench') {
    chrome.tabs.create({ url: chrome.runtime.getURL('app.html') });
    return false;
  }

  if (message.type !== 'rm:ai') return false;

  const config = message.config || {};
  const messages = Array.isArray(message.messages) ? message.messages : [];

  (async () => {
    try {
      if (!config.apiKey) throw new Error('未配置 API Key');
      const endpoint = `${String(config.baseUrl || 'https://api.deepseek.com').replace(/\/+$/, '')}/chat/completions`;
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${config.apiKey}`,
        },
        body: JSON.stringify({
          model: config.model || 'deepseek-chat',
          temperature: 0.2,
          messages,
        }),
      });
      if (!response.ok) {
        // 把服务器返回的原始原因带出来，方便用户判断是 key 无效、余额不足还是模型名不对
        let detail = '';
        try {
          const body = await response.json();
          detail =
            (body && body.error && (body.error.message || body.error.type)) ||
            (body && body.message) ||
            '';
        } catch {
          try {
            detail = (await response.text()).slice(0, 200);
          } catch {
            detail = '';
          }
        }
        throw new Error(`HTTP ${response.status}${detail ? `：${detail}` : ''}`);
      }
      const data = await response.json();
      const text = data && data.choices && data.choices[0] && data.choices[0].message
        ? String(data.choices[0].message.content || '').trim()
        : '';
      sendResponse({ ok: true, text: text || '（模型没有返回内容）' });
    } catch (error) {
      sendResponse({ ok: false, error: error instanceof Error ? error.message : '请求失败' });
    }
  })();

  return true; // 异步响应，保持消息通道
});
