# LearnIT - 意大利语 B2 + TOLC-I 备考平台

<p align="center">  
  <img src="https://img.shields.io/badge/version-1.0-blue" alt="Version">  
  <img src="https://img.shields.io/badge/license-MIT-green" alt="License">  
  <img src="https://img.shields.io/badge/framework-PWA-orange" alt="PWA">  
</p>

全功能的意大利语 B2 备考与 TOLC-I 工程入学考试学习平台，支持 CILS、CELI、PLIDA 三套考试。

## 📋 功能概览

### 意大利语 B2 模块

- 📖 **语法练习** - 虚拟式、远过去时、条件句等 B2 核心语法
- 📰 **阅读理解** - 社科、文化、新闻等多主题阅读训练
- 🎧 **听力理解** - TTS 生成的意大利语听力
- ✍️ **写作练习** - AI 逐句批改（DeepSeek API）
- 🗣️ **口语模拟** - AI 考官对话
- 🃏 **词汇闪卡** - 艾宾浩斯遗忘曲线间隔重复（500+词库）
- 📝 **听写练习** - 逐词对比评分
- 🔄 **动词变位** - 限时变位练习
- 🔗 **介词搭配** - 介词和固定搭配专项
- 🏛️ **文化阅读** - 意大利历史、艺术、社会习俗
- 💡 **考试攻略** - CILS/CELI/PLIDA 题型与技巧
- 📋 **每日任务** - 学习计划与打卡

### TOLC-I 工程考试模块

- 📐 **数学专项** - 方程、函数、概率、几何、解析几何
- 🔍 **逻辑专项** - 必要条件、三段论、文氏图、数字序列
- ⚙️ **物理专项** - 运动学、动力学、热力学、电学
- 🧪 **化学专项** - 原子结构、化学计量、酸碱、有机化学
- 📖 **阅读理解** - 全意大利语学术文章
- ⏱️ **全真模拟考** - 50 题/115 分钟
- 📚 **学术词汇本** - 右键收藏生词
- 📊 **进度追踪** - 7 种可视化图表
- 🤖 **AI 讲解** - DeepSeek API 智能辅导

## 🚀 快速开始

### 1. 克隆项目

```bash
git clone <repository-url>
cd LearnIT
```

### 2. 本地开发

使用任意静态服务器运行：

```bash
git# Python
python -m http.server 8000

# Node.js
npx serve .

# PHP
php -S localhost:8000
```

访问 <http://localhost:8000>

### 3. 配置 Firebase（可选）

在 `js/firebase-config.js` 中填入你的 Firebase 配置：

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

### 4. 配置 DeepSeek API（可选）

在应用内设置页面填写 API Key，或在本地存储设置：

```javascript
localStorage.setItem('deepseek_api_key', 'sk-...');
```

## 📦 部署

### Vercel 部署

```bash
# 安装 Vercel CLI
npm i -g vercel

# 部署
vercel --prod
```

或连接 GitHub 仓库自动部署。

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

安装后可离线使用，答题记录在联网后自动同步。

## 📂 项目结构

```
LearnIT/
├── app.html              # 主应用页面
├── index.html            # 登录页
├── manifest.json         # PWA 配置
├── service-worker.js     # PWA 离线缓存
├── vercel.json           # Vercel 配置
├── css/
│   ├── theme.css         # 主题变量
│   ├── animations.css    # 动画效果
│   └── style.css         # 主样式
├── js/
│   ├── app.js            # 主应用逻辑
│   ├── auth.js           # 认证模块
│   ├── firebase-config.js # Firebase 配置
│   ├── data/             # B2 学习数据
│   │   ├── grammar-data.js
│   │   ├── reading-data.js
│   │   ├── vocabulary.js
│   │   └── ...
│   ├── modules/          # B2 功能模块
│   │   ├── home.js
│   │   ├── grammar.js
│   │   ├── progress.js
│   │   └── ...
│   ├── tolci/            # TOLC-I 模块
│   │   ├── data/         # TOLC-I 题库
│   │   └── tolci-*.js    # TOLC-I 功能
│   └── utils/            # 工具函数
│       ├── storage.js    # IndexedDB 存储
│       ├── sm2.js        # 间隔重复算法
│       └── helpers.js
└── icons/                # PWA 图标
```

## ⚙️ 技术栈

- **前端**: 纯 HTML/CSS/JavaScript（无框架依赖）
- **存储**: IndexedDB（本地）+ Firestore（云端，可选）
- **AI**: DeepSeek API
- **图表**: Chart.js
- **语音**: Web Speech API (TTS)
- **部署**: Vercel / Netlify

## 📄 许可证

MIT License - 欢迎贡献和改进！

---

Made with ❤️ for Italian learners and TOLC-I test takers
