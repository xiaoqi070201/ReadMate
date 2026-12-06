# ReadMate · 外刊精读助手

> 「协同码力实践挑战」原创赛道 · 赛题 1：外刊学习助手
> 一份代码，两种形态：**网页工作台** + **网页内悬浮助手（浏览器扩展）**，赛题基础功能与进阶功能全部实现。

---

## 1. 项目简介

读外刊时最常见的三个中断：查词要切走、查完就忘、读完不知道进度。ReadMate 把「读 → 查 → 记 → 复习」收进一套工具，并放在你真正读文章的地方：

| 形态 | 是什么 | 什么时候用 |
| --- | --- | --- |
| **网页工作台** | React 单页应用：文章库 + 阅读器 + 生词本 + 打卡 + 复习 | 精读、系统整理、复习、看统计 |
| **网页内悬浮助手** | Chrome 扩展（Manifest V3）：在任意外刊网页注入悬浮球与面板 | 正在浏览外刊时，就地查词、翻译、解析、标画 |

两者共用同一套词形还原、查词、难度估计算法（`src/lib/text.ts`）。扩展还有自己的**扩展内工作台**（`extension/app.html`），与悬浮助手共享同一份生词数据，因此「随手一扫」和「系统复习」是打通的。

---

## 2. 功能清单

### 2.1 基础功能（赛题要求，全部实现）

| 赛题要求 | 实现 |
| --- | --- |
| 文章获取与阅读器（字号行距调整） | 4 篇内置文章 + **粘贴网址自动提取正文** + 粘贴正文导入（自动分段、自动判难度）；A−/A+ 字号、行距、衬线切换 |
| 划词查词与基础释义 | 划选或点击单词 → 浮层显示词性、中文释义、所在句语境；内置约 200 词词库 + 词形还原 |
| 生词本（增删及掌握度标记） | 增删、搜索、筛选、三档掌握度（新词/眼熟/已掌握）、原文分色高亮、跳回原文 |
| 阅读进度与打卡日历 | 滚动比例自动记录（只增不减）；进度 > 3% 自动打卡；日历 + 连续天数 |
| 文章难度标注 | 内置文章标注 A2/B1/B2/C1；导入文章按 Flesch–Kincaid 公式自动估计 |

### 2.2 进阶功能（赛题要求，全部实现）

| 赛题进阶项 | 实现 |
| --- | --- |
| **AI 语境释义** | 查词浮层「AI 释义」：把整句发给模型，返回贴合语境的中文释义；失败回退本地词库 |
| **长难句解析** | 划选句子 →「长难句解析」，按「主干 / 从句与修饰 / 关键词组 / 参考译文」四段输出（工作台与扩展都支持） |
| **间隔复习 SRS** | 首次复习当天即可进行，之后间隔按 1→2→4→7→15→30 天拉开，答错归零；闪卡正面看词与语境、翻面看释义 |
| **TTS 朗读** | 阅读器「▶ 朗读」逐段朗读全文并高亮当前段落；查词浮层可朗读单词；扩展可朗读任意选中句子（浏览器内置 SpeechSynthesis，无需联网、无需密钥） |

### 2.3 网页内悬浮助手（扩展）能力

- 悬浮球（可上下拖动）+ 面板（按住标题栏可拖动）
- 划词即查：释义 + 语境，一键加入生词本
- 未收录词：优先 AI 补释义，仍没有则弹框手填，绝不静默存空释义
- 句子翻译 / 长难句解析 / 朗读
- 四色高亮标注，刷新页面自动恢复，点击删除
- 扩展内工作台（▤ 按钮）：与助手双向同步生词，记录已同步 ID，删掉的词不会被加回
- 数据导出 JSON，可导入独立网页版

---

## 3. 安装与运行

### 3.1 网页工作台

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc --noEmit + vite build
npm run preview    # 预览构建产物
npm run test:logic # 纯逻辑自测（22 条断言）
```

**免安装预览**：直接双击 `demo/index.html`，不需要 Node 也能跑完整功能。

### 3.2 浏览器扩展（零依赖，直接加载）

`extension/` 已经是完整可加载的扩展（`content.js` 预构建并随仓库提交）：

1. 打开 `chrome://extensions`
2. 开启右上角「开发者模式」
3. 点「加载已解压的扩展程序」，选择 `readmate/extension` 目录
4. 打开任意英文网页（`http/https`），右侧出现绿色悬浮球；工具栏图标也能开关面板
5. 面板标题栏 ▤ 打开扩展内工作台

> 改动扩展源码后：`npm run build:extension` 重新构建，再回 `chrome://extensions` 点该卡片的刷新图标，并刷新网页。

**权限说明**：`storage` 存生词与标注；`activeTab` + `scripting` 用于点击图标时注入面板；`host_permissions: <all_urls>` 让扩展在任意网站生效，并让后台代理 AI 请求（绕开页面 CORS）。扩展不上传网页内容，只保存你主动划选的部分。

---

## 4. 技术栈

| 层 | 技术 | 说明 |
| --- | --- | --- |
| 前端 | React 18 + TypeScript | 函数组件 + Hooks，无 UI 组件库 |
| 构建 | Vite 5（网页）/ esbuild（扩展、demo） | 扩展需要 IIFE 单文件，单独用 esbuild |
| 样式 | 手写 CSS（CSS 变量） | 工作台约 1100 行；扩展用 Shadow DOM 内联样式 |
| 状态 | React Hooks + localStorage | `readmate.state.v1` 单键持久化 |
| 扩展 | Manifest V3 + content script + service worker | Shadow DOM 隔离，`chrome.storage.local` 存储 |
| 朗读 | Web Speech API | 逐段队列朗读 + 段落高亮 |
| AI | OpenAI 兼容 Chat Completions | 工作台直连；扩展经后台代理 |

---

## 5. 集百家之长：参考了什么

设计阶段系统看了同类开源项目，**只借鉴产品思路与交互，代码全部独立实现**。

| 参考对象 | 借鉴点 | 落地 |
| --- | --- | --- |
| Lute v3（MIT） | 文本→句子→词→生词状态的数据模型 | `VocabEntry.mastery` 三档 + 原文分色高亮 |
| Read Frog 陪读蛙（GPL-3.0） | 划词浮层定位、AI 入口、面板式交互 | 浮层边界钳制；面板 + AI 翻译入口（**未用其代码**） |
| LingKuma（无 LICENSE） | 多词高亮、按句取语境 | `<mark>` 高亮 + `sentenceAt()`（**未用其代码**） |
| 拾语 Shiyu（MIT 标注） | 外刊精读的功能蓝图（划词标注 + 生词沉淀 + SRS） | 功能清单与复习闭环设计 |
| Readest | 阅读器排版设置分组 | 顶栏三组控件 |
| lector | 查词→存词→复习的最小数据流 | 扩展端主路径 |

取舍：**没抄代码**（几处最值得抄的都是“思路”，重写更快也更统一，还避开 GPL 传染）；**没做桌面端**（扩展 + 网页已覆盖全部场景，桌面壳只增加打包签名成本）；**没做云端同步**（本地优先 + JSON 导出是唯一能保证跑通的方案）。

---

## 6. 关键实现

- **划词定位**：`getSelection()` + `Range.getBoundingClientRect()`，浮层 `position: fixed` 并做左右/上下边界钳制；滚动或点空白自动收起。
- **原文高亮**：按词切分段落，`lemmaOf()` 归一后查表，命中渲染 `<mark>`（`studies→study`、`blew→blow`）。
- **词形还原**：规则处理复数/过去式/进行时/副词（`happily→happy`），附常见不规则动词表，查不到再补 `-e`/`-le`（`gently→gentle`）。
- **难度估计**：Flesch–Kincaid 年级公式，按 `<4 / <6.5 / <9 / ≥9` 映射 A2/B1/B2/C1；4 篇内置文章标注与公式结果一致（自测会校验）。
- **逐段朗读**：`SpeechSynthesisUtterance` 队列，`onend` 触发下一段，同时把当前段落加 `.speaking` 高亮；切换文章或卸载时 `cancel()`。
- **长难句解析**：提示词固定四段输出格式，前端直接按纯文本展示，不做额外解析。
- **扩展样式隔离**：`attachShadow` + `adoptedStyleSheets`，避免站点 CSS 与 CSP 干扰。
- **扩展 AI 代理**：内容脚本直接跨域 `fetch` 会被页面 CORS 拦，改由后台 Service Worker 发起（`rm:ai` 消息）。
- **高亮持久化**：标注存 `{url, text, color}`，页面加载时按文本重新定位包裹。
- **助手↔工作台同步**：扩展内工作台启动时双向合并生词，记录「已同步 ID」防重复与删后回填。

---

## 7. 第三方资源与许可证

| 资源 | 来源 | 许可证 | 用途 |
| --- | --- | --- | --- |
| React | https://react.dev | MIT | UI 框架 |
| Vite | https://vitejs.dev | MIT | 构建工具 |
| esbuild | https://esbuild.github.io | MIT | 扩展与 demo 打包 |
| TypeScript | https://www.typescriptlang.org | Apache-2.0 | 类型系统 |
| 《北风与太阳》 | Aesop's Fables（公有领域） | Public Domain | 内置文章（本项目改写） |
| 内置词库释义 | 本项目人工整理，参考通用英汉词典常用义项 | — | 本地查词 |
| 扩展图标 | 本项目 `scripts/generate-icons.py`（Pillow）生成 | — | 扩展图标 |
| r.jina.ai | https://r.jina.ai | 第三方公开服务（免费额度） | 「粘贴网址提取正文」首选通道 |
| allorigins | https://api.allorigins.win | 第三方公开 CORS 代理 | 上一条失败时的备用通道 |

**版权说明**：4 篇内置文章中 3 篇为本项目自撰原创短文、1 篇为公有领域寓言改写，不含任何受版权保护的期刊原文；未抓取外刊正文；**没有复制任何第三方项目的源代码**。

---

## 8. AI 工具使用声明

- **使用的 AI 工具**：DeepSeek 对话式编程助手（含命令行编码代理）。
- **使用环节**：项目骨架、网页组件初稿、扩展内容脚本初稿、README 与开发文档初稿、逻辑自测脚本初稿。
- **人机协作方式**：
  - 产品形态与范围、数据模型、交互流程、功能取舍由本人决定（两形态方案、砍掉桌面端、补齐长难句解析与 TTS、生词同步方式）；
  - AI 生成初版代码，本人逐文件阅读、理解、修改后才提交；
  - 本人在实际使用中发现问题、提供复现现象，并与 AI 协作定位原因、验证修复，包括：扩展内 AI 请求被页面 CORS 拦截（改为后台 Service Worker 代理）、悬浮面板无法拖动、词库未收录词没有释义、API Key 401 排查、「答完一题就结束」的复习队列错位、网址提取正文的乱码清洗。
- **未使用 AI 的部分**：文章选材与难度分级标准、内置词库释义整理、SRS 间隔设定、界面视觉方案、成员分工与提交安排。
- **说明**：AI 输出存在错误（浮层滚动后定位偏移、词形还原误伤以 -ly 结尾的形容词、内容脚本跨域请求被拦、队列随数据变化导致错位），上述问题均由本人在测试中发现并验证修正。

---

## 9. 目录结构

```
readmate/
├─ index.html / vite.config.ts / tsconfig.json / package.json
├─ demo/                      # 免安装演示包（双击 index.html）
├─ extension/                 # 浏览器扩展（可直接「加载已解压」）
│  ├─ manifest.json
│  ├─ background.js           # 面板开关 + AI 代理 + 打开工作台
│  ├─ content.js              # 由 src/extension/content.ts 构建
│  ├─ app.html / app.js / app.css  # 扩展内工作台
│  ├─ bridge.js               # 工作台启动前的双向生词同步
│  └─ icons/
├─ scripts/
│  ├─ build-demo.mjs          # 构建 demo 与扩展内工作台
│  ├─ build-extension.mjs     # 构建 content.js
│  └─ generate-icons.py
├─ tests/logic.check.ts
└─ src/
   ├─ main.tsx / App.tsx / types.ts / styles.css
   ├─ data/{articles,dictionary}.ts
   ├─ lib/{text,ai}.ts
   ├─ hooks/useStore.ts
   ├─ extension/{chrome.d.ts,content.ts}
   └─ components/{ArticleList,Reader,WordPopup,VocabPanel,ReviewModal,Calendar,SettingsView}.tsx
```

---

## 10. 自测情况

- `npm run test:logic`：22 条断言全部通过（词形还原、查词大小写与未收录回退、难度估计、SRS、打卡、句子抽取、4 篇文章标注与估计一致）。
- `npm run build`（`tsc --noEmit` + `vite build`）：通过，无类型错误。
- `npm run build:extension`：`extension/content.js` 构建通过（约 50 KB，未压缩，便于评审阅读）。
- 浏览器行为（扩展加载、悬浮面板、划词浮层、朗读、长难句解析）需在 Chrome 中验证；作者已在本地加载 `extension/` 手工走通主流程。

---

## 11. 已知限制与后续计划

- 扩展的跨元素选择（句子中夹链接）无法安全包裹高亮，会记录但显示不出颜色（有提示）。
- 扩展高亮按“首次出现的相同文本”恢复，同页重复句子可能定位到第一处。
- 扩展内工作台与悬浮助手已自动同步；独立网页版仍在自己的 localStorage，需「导出 → 导入」合并（浏览器安全模型限制）。
- 长难句解析与 AI 释义需要用户自备 OpenAI 兼容 API Key；未配置时相关按钮不可用，其余功能不受影响。
- 朗读使用浏览器内置语音，音色取决于系统；部分环境缺少英文语音包时读音可能不自然。
- 后续：跨元素的标注方案、扩展↔网页版实时同步、生词导出 Anki、Firefox 打包。
