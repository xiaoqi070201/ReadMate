import type { Settings } from '../types';

interface ChatMessage {
  role: 'system' | 'user';
  content: string;
}

/** 统一的 Chat Completions 调用；任何错误都向上抛，由界面回退或提示 */
async function callChat(messages: ChatMessage[], settings: Settings, json = false): Promise<string> {
  if (!settings.aiEnabled || !settings.aiApiKey.trim()) {
    throw new Error('未启用 AI：请到「设置」填写 API Key');
  }
  const endpoint = `${settings.aiBaseUrl.replace(/\/+$/, '')}/chat/completions`;
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${settings.aiApiKey.trim()}`,
    },
    body: JSON.stringify({
      model: settings.aiModel,
      temperature: 0.2,
      ...(json ? { response_format: { type: 'json_object' } } : {}),
      messages,
    }),
  });
  if (!response.ok) {
    throw new Error(`AI 请求失败（HTTP ${response.status}）`);
  }
  const data = (await response.json()) as { choices?: { message?: { content?: string } }[] };
  const content = data.choices?.[0]?.message?.content ?? '';
  if (!content.trim()) throw new Error('AI 未返回内容');
  return content.trim();
}

/** 单词在该句中的语境释义 */
export async function aiExplain(word: string, context: string, settings: Settings): Promise<string> {
  const content = await callChat(
    [
      {
        role: 'system',
        content:
          '你是英语精读助教。只输出 JSON：{"pos":"词性缩写","zh":"结合该句语境的简明中文释义，不超过40字"}。不要输出任何其它文字。',
      },
      { role: 'user', content: `单词：${word}\n所在句子：${context}` },
    ],
    settings,
    true,
  );
  try {
    const parsed = JSON.parse(content) as { pos?: string; zh?: string };
    if (parsed.zh) return `${parsed.pos ? `${parsed.pos} ` : ''}${parsed.zh}`;
  } catch {
    /* 非 JSON 时直接展示原文 */
  }
  return content;
}

/**
 * 长难句解析：主干 / 从句修饰 / 关键词组 / 参考译文。
 * 要求模型用固定小标题输出纯文本，避免前端再做解析。
 */
export async function aiAnalyzeSentence(sentence: string, settings: Settings): Promise<string> {
  const content = await callChat(
    [
      {
        role: 'system',
        content: [
          '你是英语长难句讲解老师，面向中国大学生。',
          '把用户给出的英文句子拆解成四部分，严格按下面格式输出纯文本，每部分一行，不要用 Markdown 符号：',
          '主干：<最核心的主谓宾>',
          '从句与修饰：<逐层说明从句、插入语、非谓语分别修饰谁>',
          '关键词组：<2-4 个影响理解的搭配及中文意思>',
          '参考译文：<一句通顺的中文>',
          '如果句子很简单，也要按格式给出，不要拒绝。',
        ].join('\n'),
      },
      { role: 'user', content: sentence },
    ],
    settings,
  );
  return content;
}
