import { useRef } from 'react';
import type { Settings } from '../types';

interface Props {
  settings: Settings;
  vocabCount: number;
  onUpdate: (patch: Partial<Settings>) => void;
  onExport: () => void;
  onImportText: (text: string) => void;
  onReset: () => void;
}

export default function SettingsView({ settings, vocabCount, onUpdate, onExport, onImportText, onReset }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);

  return (
    <section className="page">
      <div className="page-head">
        <div>
          <h2>设置</h2>
          <p className="page-sub">所有数据保存在本地浏览器（localStorage），不会上传到任何服务器。</p>
        </div>
      </div>

      <div className="settings-card">
        <h3>AI 语境释义（可选）</h3>
        <p className="hint">
          开启后，查词弹窗里会多一个「AI 语境释义」按钮，把当前句子发给大模型，返回更贴合语境的中文解释。
          不填也能用，本地词库约 150 词。
        </p>
        <label className="switch-row">
          <span>启用 AI 释义</span>
          <input
            type="checkbox"
            checked={settings.aiEnabled}
            onChange={(event) => onUpdate({ aiEnabled: event.target.checked })}
          />
        </label>
        <div className="grid-2">
          <label className="field">
            <span>API Base URL</span>
            <input
              value={settings.aiBaseUrl}
              onChange={(event) => onUpdate({ aiBaseUrl: event.target.value })}
              placeholder="https://api.deepseek.com"
            />
          </label>
          <label className="field">
            <span>模型</span>
            <input
              value={settings.aiModel}
              onChange={(event) => onUpdate({ aiModel: event.target.value })}
              placeholder="deepseek-chat"
            />
          </label>
        </div>
        <label className="field">
          <span>API Key</span>
          <input
            type="password"
            value={settings.aiApiKey}
            onChange={(event) => onUpdate({ aiApiKey: event.target.value })}
            placeholder="sk-..."
          />
        </label>
        <p className="hint">Key 只保存在你自己的浏览器里，刷新不会丢失，也不会离开本机。</p>
      </div>

      <div className="settings-card">
        <h3>数据管理</h3>
        <p className="hint">当前生词数：{vocabCount}。导出的 JSON 可用于备份或迁移到另一台设备。</p>
        <div className="settings-actions">
          <button className="btn primary" onClick={onExport}>
            导出数据（JSON）
          </button>
          <button className="btn ghost" onClick={() => fileRef.current?.click()}>
            导入数据
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            style={{ display: 'none' }}
            onChange={async (event) => {
              const file = event.target.files?.[0];
              if (!file) return;
              const text = await file.text();
              onImportText(text);
              event.target.value = '';
            }}
          />
          <button
            className="btn danger"
            onClick={() => {
              if (window.confirm('确定要清空所有阅读记录与生词吗？此操作不可撤销。')) onReset();
            }}
          >
            清空全部数据
          </button>
        </div>
      </div>

      <div className="settings-card">
        <h3>关于</h3>
        <p className="hint">
          ReadMate v0.1.0 · React 18 + TypeScript + Vite · 无后端、无账号、本地优先。
          <br />
          内置文章为原创示例文本或公有领域寓言改写，词库释义为本项目人工整理，均不含受版权保护的内容。
        </p>
      </div>
    </section>
  );
}
