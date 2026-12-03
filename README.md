# LearnIT - 意大利语 B2 + TOLC-I 备考平台

<p align="center">  
  <img src="https://img.shields.io/badge/version-1.0-blue" alt="Version">  
  <img src="https://img.shields.io/badge/license-MIT-green" alt="License">  
  <img src="https://img.shields.io/badge/framework-PWA-orange" alt="PWA">  
</p>

全功能的意大利语 B2 备考与 TOLC-I 工程入学考试学习平台，支持 CILS、CELI、PLIDA 三套考试。

## 📋 功能概览

### 两条备考线

B2 意大利语和 TOLC-I 工程入学是**两条并列的备考线**，各自有完整的入口和模块，不是"B2 主页 + 一张 TOLC 宣传卡"的关系：

- 首页只做一件事：告诉你今天该干什么（连续打卡、今日两条线的任务进度、继续上次学习），然后让你选考哪一个
- 侧边栏是**目录式**的：**总览** 下面两个可折叠文件夹「B2 意大利语」「TOLC-I 工程入学」，默认收起，点标题展开；进哪个目录下的页面，那个目录会自动展开并记住状态
- 首页两张等大的方向卡，点进去是各自的模块首页（B2 → `#b2-home`，TOLC-I → `#tolci-home`）
- B2 和 TOLC-I 各有一套每日任务，首页进度条分别计数，不合并

### 意大利语 B2 模块

- 📖 **语法练习** - 虚拟式、远过去时、条件句等 B2 核心语法
- 📰 **阅读理解** - 社科、文化、新闻等多主题阅读训练；**正文点任意单词即可查释义、听发音、一键加入生词本**（复用悬浮翻译的 2692 条词表）
- 🎧 **听力理解** - TTS 生成的意大利语听力
- ✍️ **写作练习** - AI 逐句批改（DeepSeek API），作文与批改结果存档可回看
- 🗣️ **口语模拟** - AI 考官对话，练完出一份 B2 评估并留下记录
- 🃏 **词汇闪卡** - 间隔重复（510 词库，改良版 SM-2 排程）；发音按钮、**词表管理页**（筛选/编辑/删除/重置进度，反复忘记 4 次自动标为 🔴 顽固卡）
- 📝 **听写练习** - 逐词对比评分
- 🔄 **动词变位** - 99 个常用动词变位练习
- 🔗 **介词搭配** - 介词和固定搭配专项
- 🏛️ **文化阅读** - 意大利历史、艺术、社会习俗
- 💡 **考试攻略** - CILS/CELI/PLIDA 题型与技巧
- 📋 **每日任务** - 学习计划与打卡
- 🎯 **自适应出题** - 按每道题的历史正确率排序：做错过的先出，连对两次的往后放（模拟考固定组卷，不参与）
- 🔁 **错题重做** - 错题本里可以直接重做这道题、或把整类重练一遍，不必再翻回去找
- ⌨️ **键盘快捷键** - 刷题时按 1–5 选选项、Enter 提交填空、←/→ 切题（答完的题可以回看）
- 📈 **模考趋势图** - 历史模考分数折线图，看得到自己是涨还是跌

### TOLC-I 工程考试模块

- 📐 **数学专项** - 方程、函数、概率、几何、解析几何
- 🔍 **逻辑专项** - 必要条件、三段论、文氏图、数字序列
- ⚙️ **物理专项** - 运动学、动力学、热力学、电学
- 🧪 **化学专项** - 原子结构、化学计量、酸碱、有机化学
- 📖 **阅读理解** - 全意大利语学术文章
- ⏱️ **全真模拟考** - 50 题/115 分钟
- 📚 **学术词汇本** - 右键收藏生词
- 💬 **悬浮翻译** - 鼠标悬停意语单词显示中文释义（设置 → 辅助功能里开启）；内置约 3200 条意汉词条，阅读/听力正文词形覆盖约 90%
- ❌ **错题本** - 汇总专项练习与全真模考的错题，可筛学科、回看解析、重做
- 📊 **进度追踪** - 7 种可视化图表
- 🤖 **AI 讲解** - DeepSeek API 智能辅导
- 🎯 **自适应出题** - 专项练习与每日任务按做题状态抽题（模拟考按考纲固定组卷，不参与）

### 界面

- 🌙 **深色模式** - 浅色 / 深色 / 跟随系统三档，顶栏右上角一键切换，选择记在本机
- 📅 **考试倒计时** - 设置里填考试日期，首页顶部显示还剩多少天
- 🔥 **连续打卡 + 继续上次** - 首页显示连续学习天数，一键回到上次停留的页面
- 📴 **离线提示** - 断网/恢复时弹出提示，学习数据先存本机，联网后自动同步
- ✨ **动效** - 列表从中心向外错开淡入、统计数字从 0 滚上来、按下按钮回弹、首页标题荧光笔划线、方向卡悬停扫光；所有动效都是纯 CSS + requestAnimationFrame，无动画库依赖，且系统开启「减少动态效果」时自动关闭

## 🚀 快速开始

### 1. 克隆项目

```bash
git clone <repository-url>
cd LearnIT
```

### 2. 本地开发

使用任意静态服务器运行：

```bash
# Python
python -m http.server 8000

# Node.js
npx serve .

# PHP
php -S localhost:8000
```

访问 <http://localhost:8000>

> ⚠️ 别双击 `app.html` 用 `file://` 打开。浏览器禁止 `file://` 页面访问本机端口，
> 也禁止 https 页面访问 `127.0.0.1`，AI 功能和 IndexedDB 都会不正常。

#### 想让 AI 功能离线可用：`tools/local-ai-server.mjs`

一个本地服务器，同时干两件事：静态托管这个仓库 + 实现前端一直在请求的
`POST /api/ai`。这样写作批改、口语对话、TOLC 讲解不用 DeepSeek Key、也不用联网。

```bash
node tools/local-ai-server.mjs                                   # 默认后端 = 本机 magpie 网关
LEARNIT_AI_BACKEND=ollama node tools/local-ai-server.mjs         # 换成完全本地的 Ollama
LEARNIT_AI_BACKEND=deepseek DEEPSEEK_API_KEY=sk-xxx node tools/local-ai-server.mjs
```

然后开 <http://127.0.0.1:8080/app.html>（必须用 `127.0.0.1`，不是 `localhost`）。

三种后端的差别：

| 后端 | 依赖 | 说明 |
| --- | --- | --- |
| `magpie`（默认） | 本机 `magpie.exe` 在 `127.0.0.1:3425` | 复用 DSH 自带模型网关，写作批改约 4 秒 |
| `ollama` | `ollama serve` | 完全离线，4B 模型批改约 12 秒；qwen3 需走原生 `/api/chat` + `think:false`，否则思维链会吃光 content |
| `deepseek` | 网络 + `DEEPSEEK_API_KEY` | 效果最好，但要有 Key |

环境变量：`PORT`（默认 8080）、`HOST`（默认 127.0.0.1）、`MAGPIE_URL`、`MAGPIE_MODEL`、
`OLLAMA_URL`、`OLLAMA_MODEL`、`DEEPSEEK_API_KEY`、`DEEPSEEK_MODEL`。

这个服务只监听本机回环地址，只给自己一台机器用，没有鉴权。

### 3. 配置 Firebase（可选）

两步：填配置 + **部署安全规则**。第二步不做，登录后所有数据只会留在本机。

**a) 填配置**——在 `js/firebase-config.js` 里写入你的项目配置：

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

**b) 部署 Firestore 规则**——这是必须的。仓库根的 `firestore.rules` 只允许登录用户读写自己的
`users/{uid}/**` 子树：

```bash
npm i -g firebase-tools
firebase login
firebase deploy --only firestore:rules
```

> ⚠️ 没部署规则时，Firestore 默认拒绝所有读写。应用不会崩，但数据只写在本机 IndexedDB，
> 换设备就没了。设置页底部的「☁️ 云端同步」卡片会直接显示当前是"正常"还是"被规则拒绝"，
> 旁边有「测试云端写入」按钮可以自检。

**别把规则改成 `allow read, write: if true`**——那等于把所有人的学习记录公开在互联网上、
且任何人可以删你的数据。

### 4. 配置 DeepSeek API（可选）

AI 写作批改、口语评估、TOLC-I 错题讲解三处会调用 DeepSeek。两种方式，任选其一：

**方式一：部署 `api/ai.js`（推荐，Key 不出现在前端）**

```bash
vercel env add DEEPSEEK_API_KEY        # 你的 DeepSeek Key
vercel env add API_PROXY_TOKEN         # 可选：自己编一个口令，挡住别人蹭你的额度
vercel --prod
```

部署后前端会自动走 `/api/ai`。如果设了 `API_PROXY_TOKEN`，必须到应用的
**设置 → API 配置 → API 中转口令** 填同一个值，否则接口返回 401。

**方式二：本地自己用（Key 存在浏览器里）**

在应用内设置页填 DeepSeek Key，存在 `localStorage` 的 `deepseek_api_key`，
直接连 DeepSeek。这只适合自己一台设备用，别在公开站点上这么干。

## ⚠️ 已知限制

这是一份可以跑的完整应用，但下面这些地方仍然是简化实现，用之前先知道：

- **写作 / 口语的批改都依赖 DeepSeek Key**。没有 Key 时写作发不出去、口语只有对话没有评估；写作历史和口语历史分别存在 IndexedDB 的 `writings` / `speaking` 里，只保留最近 10 条（页面只列 10 条，库里不删）。
- **B2 三套模考（CILS / CELI / PLIDA）内容相同**。代码里只有名称和时长不同（180 / 165 / 170 分钟），实际试卷都是从语法、阅读、听力里各抽 10 题混组的，不按真实题型结构分卷。
- **图表数据依赖答题时长**。做题速度曲线按每题耗时算，如果某次走了"跳转刷新"之类的非常规路径没记到时长，那个点会缺。
- **闪卡、听写、听力共用同一个 TTS**。TTS 音色取决于系统语音包，没有真人录音。
- **音频是浏览器 TTS 合成**，不是真人录音，音色取决于系统装的语音包；"只播一遍"是前端限制，刷新页面可以重听。
- **本地模式密码**用 PBKDF2-SHA256 加盐哈希保存在 localStorage（老版本 btoa 数据会在登录时自动升级）。这不是真正的账号体系，换浏览器/清缓存即丢，只适合自己一台设备用。
- **云端同步要先部署 `firestore.rules`**。没部署时 Firestore 默认拒绝一切读写，应用会退回纯本地模式（数据在 IndexedDB，换设备不带走）；设置页的「云端同步」卡片会显示实际状态。
- **AI 功能需要自备 API Key**，在设置页填 DeepSeek Key；也可以部署 `api/ai.js` 并把 Key 放在环境变量 `DEEPSEEK_API_KEY` 里。该接口没有登录鉴权，公开部署时请设置 `API_PROXY_TOKEN` 并只自用。
- **TOLC-I 题库共 356 题**：数学 93、物理 65、化学 65、逻辑 75、阅读 58（12 篇）。选项位置在生成后重新做过均衡打乱，正确答案在 A–E 上均匀分布，解析里的「选项 X」已同步改写。
- 前端没有构建步骤，也没有单元测试；`tests/` 下有一套 jsdom 冒烟脚本（32 条路由 + 12 项关键交互），跑法见 [tests/README.md](tests/README.md)。它只验证"不报错、不白屏"，不验证样式和数据正确性。

## 📦 部署

> 线上实例：**<https://learnit-3008e.web.app>**（Firebase Hosting，已部署 Firestore 规则）

纯静态站，没有构建步骤，任何静态托管都能跑。区别只在 `/api/ai` 这个 Serverless 函数谁能跑。

### Firebase Hosting（当前使用）

```bash
npm i -g firebase-tools
firebase login
firebase deploy --only hosting                       # 发布站点
firebase deploy --only firestore:rules               # 发布安全规则
```

`firebase.json` 里已配好 `hosting.public = "."`，并排除了 `tests/`、`api/`、`*.rules` 等文件。

**注意**：Firebase Hosting 不跑 Node 函数，`/api/ai` 会 404。要么另在 Vercel 部署这个函数，
要么在应用设置页填自己的 DeepSeek Key（走前端直连）。

### Vercel 部署（要 AI 中转就用这个）

```bash
npm i -g vercel
vercel env add DEEPSEEK_API_KEY
vercel --prod
```

只有 Vercel / Netlify 会执行 `api/ai.js`，Key 才不用暴露在前端。

### Netlify 部署

1. 将代码推送到 GitHub
2. 在 Netlify 导入项目
3. 构建命令留空
4. 发布目录选择 `/`

### 自定义域名

在对应控制台添加域名即可。用 Firebase 认证的话，记得把新域名加进
Firebase 控制台 → Authentication → Settings → 已获授权的域。

### Netlify 部署

1. 将代码推送到 GitHub
2. 在 Netlify 导入项目
3. 构建命令留空
4. 发布目录选择 `/`

### 自定义域名

在 Vercel/Netlify 控制台添加自定义域名即可。

## 📱 PWA 使用

首次访问时浏览器会提示安装应用：

- **Chrome/Edge**: 地址栏右侧安装图标
- **Safari**: 分享按钮 > 添加到主屏幕

首次访问会把全部静态资源预缓存下来，之后断网也能打开并继续刷题；答题记录写在 IndexedDB，联网后自动同步到 Firestore（若已配置）。更新代码后记得改 `service-worker.js` 里的 `CACHE_NAME` 版本号，否则浏览器可能继续用旧缓存。

## 📂 项目结构

```
LearnIT/
├── app.html              # 主应用页面（一次性加载全部模块脚本）
├── index.html            # 登录 / 注册页
├── offline.html          # 离线兜底页
├── manifest.json         # PWA 配置
├── service-worker.js     # PWA 离线缓存
├── vercel.json           # Vercel 缓存头配置
├── firebase.json         # Firebase Hosting + Firestore 配置
├── firestore.rules       # Firestore 安全规则（只能读写自己的 users/{uid}）
├── firestore.indexes.json
├── .firebaserc
├── api/
│   └── ai.js             # DeepSeek 中转（Serverless，可选）
├── css/
│   ├── theme.css         # 主题变量
│   ├── animations.css    # 动画效果
│   ├── polish.css        # 细节打磨
│   └── style.css         # 主样式
├── js/
│   ├── app.js            # 主应用逻辑（路由、导航）
│   ├── auth.js           # 认证模块
│   ├── firebase-config.js # Firebase 配置
│   ├── data/             # B2 学习数据
│   │   ├── grammar-data.js      # 8 分类 177 题
│   │   ├── reading-data.js      # 27 篇 129 题
│   │   ├── listening-data.js    # 28 段 165 题
│   │   ├── vocabulary.js        # 10 主题 510 词
│   │   ├── glossary-data.js     # 悬浮翻译/点词查义词表（2692 条，生成物）
│   │   ├── conjugation-data.js  # 99 个动词
│   │   ├── prepositions-data.js # 4 分类 50 题
│   │   ├── culture-data.js      # 文化阅读
│   │   └── exam-tips-data.js    # 三套考试攻略
│   ├── modules/          # B2 功能模块（18 个）
│   │   ├── quiz-engine.js       # 答题引擎，被语法/阅读/听力共用
│   │   ├── home.js
│   │   ├── grammar.js
│   │   ├── progress.js
│   │   └── ...
│   ├── tolci/            # TOLC-I 模块
│   │   ├── data/         # TOLC-I 题库：数学 93 / 物理 65 / 化学 65 / 逻辑 75 / 阅读 58
│   │   └── tolci-*.js    # TOLC-I 功能（8 个，含错题本）
│   └── utils/            # 工具函数
│       ├── storage.js    # IndexedDB + Firestore 双写
│       ├── theme.js      # 深色/浅色主题切换
│       ├── sm2.js        # 间隔重复算法（改良版 SM-2）
│       ├── adaptive.js   # 自适应出题权重
│       └── helpers.js
├── icons/
│   └── icon.svg
├── tools/
│   ├── local-ai-server.mjs  # 本地静态服务 + /api/ai 转发（接本机模型，不参与部署）
│   └── build-glossary.mjs   # 悬浮翻译词表生成器
└── tests/                # jsdom 冒烟测试（不参与部署）
    ├── smoke.mjs         # 32 条路由冒烟
    └── interact.mjs      # 12 项关键交互冒烟
```

## ⚙️ 技术栈

- **前端**: 纯 HTML/CSS/JavaScript（无框架依赖）
- **存储**: IndexedDB（本地）+ Firestore（云端，可选）
- **AI**: DeepSeek API
- **图表**: Chart.js
- **语音**: Web Speech API (TTS)
- **部署**: Firebase Hosting（线上）/ Vercel / Netlify

## 📄 许可证

MIT License - 欢迎贡献和改进！

---

Made with ❤️ for Italian learners and TOLC-I test takers
