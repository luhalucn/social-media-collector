# 全域数据效率与 AI 自动化浏览器插件（星辰数科）

> 一站式 **Chrome / Edge（Manifest V3）** 效率扩展工具：覆盖 **18 大国内外社媒、跨境电商与创作者平台**，集 **多平台数据采集导出、AI 工作流智能评论回复、多平台自动发视频/发图文、BI 可视化分析大屏** 于一体，支持本地海量存储与多标签页独立任务隔离。

- **官方产品主页**：[https://luhalu.cn/doc/plugin](https://luhalu.cn/doc/plugin)
- **完整图文教程**：[https://luhalu.cn/doc/plugin-guide.html](https://luhalu.cn/doc/plugin-guide.html)
- **官方文档中心**：[https://luhalu.cn/doc](https://luhalu.cn/doc)

---

## 📥 最新版高速下载（三平台实时同步）

为保证国内外用户均可免服务器限速高速下载，安装包均托管在以下三个平台的 **Releases（发行版）** 中，任选访问最快的渠道即可：

| 下载渠道 | 适用网络 | 最新版直达入口 |
| :--- | :--- | :--- |
| **GitCode（CSDN / AtomGit）** | 🇨🇳 国内推荐（高速直连） | [前往 GitCode Releases 下载](https://gitcode.com/luhalucn/social-media-collector/releases) |
| **Gitee（码云）** | 🇨🇳 国内备用镜像 | [前往 Gitee Releases 下载](https://gitee.com/luhalucn/social-media-collector/releases) |
| **GitHub（主仓库）** | 🌍 全球 / 海外 / 跨境网络 | [前往 GitHub Releases 下载](https://github.com/luhalucn/social-media-collector/releases) |

> 本仓库为**官方发行与文档仓库**，仅用于发布最新安装包、使用文档与更新日志。

---

## 🌟 核心亮点能力

### 1. AI 智能评论回复与可视化工作流
- **多平台智能互动**：支持 **抖音、小红书、TikTok** 评论区 AI 意向识别、智能评论回复与自动主评，内置防重记录与拟人化交互防风控策略。
- **小智能体工作流方案中心**：内置可视化多节点工作流引擎，支持跨行业自定义提示词、条件裁决与方案一键导入/导出分享。
- **多 AI 引擎接入**：支持云端大模型 API 与本地 AI / 视频生成中枢（WebSocket 双向桥接）协同调度。

### 2. AI 自动创作与一键发视频 / 发图文
- **抖音创作者中心**：支持 AI 图文卡片（前端 1080×1440 高清大字报渲染）与深度长文双模式自动排版、爆款 BGM 与热点词自动关联及发布。
- **小红书创作者平台**：支持 AI 图文笔记内容规划、卡片自动录入排版与全自动发布。
- **微信视频号创作助手**：支持本地成片自动上传、合规短标题校验与自动发表。
- **CSDN 创作者助手**：支持 Markdown 内容自动注入、元数据配置与全自动发布。

### 3. 18 大平台数据效率采集与 BI 大屏
- **内置 BI 数据分析大屏**：采集完成即可在插件内查看趋势图表、词云与多维指标统计。
- **海量本地存储与流式导出**：基于浏览器本地 IndexedDB 持久化存储，支持 **Excel (.xlsx) / CSV** 一键流式导出。
- **主从标签页任务隔离**：支持同时打开多个标签页互不干扰，关闭副标签不会误停主任务；支持批量关键词/主页/单品链接队列调度与断点续采。

---

## 🗺️ 支持的 18 大平台一览

| 类别 | 覆盖平台 | 核心功能 |
| :--- | :--- | :--- |
| **国内社媒与电商 (6)** | 抖音、小红书、哔哩哔哩 (B站)、淘宝/天猫、京东、BOSS直聘 | 搜索/主页/商品/职位采集、楼中楼评论提取、起始序号与历史去重、AI 智能评论回复 |
| **欧美跨境出海 (7)** | TikTok 国际版、Amazon 亚马逊、eMAG、Cdiscount、ManoMano、BOL、Fyndiq | 跨境选品列表与详情补全、Amazon 真实商家主页 (`/sp?seller=`) 提取与 31 列导出、TikTok 多语言评论与 AI 回复 |
| **AI 创作者自动发布 (4)** | 抖音创作者中心、小红书创作者平台、微信视频号创作助手、CSDN 创作者助手 | AI 图文卡片渲染、长文/Markdown 自动填充、视频成片自动上传与发表 |
| **AI 对话自动化 (1)** | Google Gemini | 网页端自动发送指令并捕获完整流式回复，可与本地中枢联动 |

---

## 🛠️ 3 步快速安装与无损升级

支持 **Google Chrome**、**Microsoft Edge** 及其他 Chromium 内核浏览器：

1. **下载解压**：从上方任意 Releases 入口下载最新版 `chrome-mv3.zip`，解压到一个**固定文件夹**（例如 `D:\Tools\chrome-mv3`，请勿随意删除该目录）。
2. **开启开发者模式**：在浏览器地址栏输入 `chrome://extensions/`（Edge 浏览器输入 `edge://extensions/`），打开右上角的 **「开发者模式」** 开关。
3. **加载插件**：点击左上角 **「加载已解压的扩展程序」**，选择刚刚解压出来的 `chrome-mv3` 文件夹即可完成安装。

> **无损覆盖升级技巧**：后续发布新版本时，只需下载新版 `chrome-mv3.zip` **直接解压覆盖原文件夹**，再回到浏览器扩展管理页点击插件卡片右下角的 **刷新图标** 即可——本地已采集数据、工作流方案与登录状态会全部保留，无需重新配置。

---

## ❓ 常见问题

- **为什么推荐下载 ZIP 解压安装，而不是直接拖入 CRX？**
  ZIP 解压目录加载在 Chrome / Edge 浏览器中稳定性最好，不会因商店策略被禁用，且后续覆盖升级能 100% 保留本地 IndexedDB 数据。
- **采集的数据会上传到外部服务器吗？**
  不会。所有采集到的业务数据均保存在你本机浏览器的 IndexedDB 中，支持离线查看与本地导出 Excel/CSV。
- **支持定制其他平台或专属自动化脚本吗？**
  支持。详见下方联系方式。

---

## 🤝 关于星辰数科 & 技术定制

**星辰数科**专注 **AI 应用与智能体开发、浏览器扩展插件、自动化办公脚本及多平台数据效率工具定制**。

- **官方网站与使用文档**：[https://luhalu.cn](https://luhalu.cn) ｜ [插件图文手册](https://luhalu.cn/doc/plugin-guide.html)
- **问题反馈与需求建议**：欢迎直接在本仓库提交 [Issues](https://github.com/luhalucn/social-media-collector/issues)
- **更多效率软件**：访问主页 [github.com/luhalucn](https://github.com/luhalucn) / [gitcode.com/luhalucn](https://gitcode.com/luhalucn) / [gitee.com/luhalucn](https://gitee.com/luhalucn) 获取最新工具发布。
