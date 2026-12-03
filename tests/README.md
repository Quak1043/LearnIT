# tests

纯 jsdom 冒烟测试，不跑真实浏览器，也不参与部署（Vercel 只做静态托管）。

## 跑法

```bash
cd tests
npm install
npm test
```

- `node smoke.mjs` —— 把 app.html 里全部本地 script 内联进虚拟 DOM，然后逐个 `App.navigate()` 走 32 条路由，
  断言每页没有出现"页面加载失败"、控制台没有未捕获错误。
- `node interact.mjs` —— 14 项点击级交互：语法答题 + 反馈 + 答题后立刻切页、每日任务首次勾选、进度页 5 个图表 tab
  （顺带检测同一 canvas 是否被重复 `new Chart`）、闪卡翻卡评分、模考开考/答题/下一题/计时器、TOLC 任务学习模式、TOLC 模考开考、设置页渲染、侧边栏折叠目录展开/收起与自动展开。

## 它挡得住什么

- `app.html` 漏加载某个 js 文件（脚本不存在会直接报 `MISSING`）
- 模块初始化抛异常导致整页白屏
- 路由缺失 / 渲染函数改名后忘记更新 routeMap
- "保存了但没生效"的数据 schema 断裂（比如闪卡字段对不上）
- 定时器跨页写坏新页面（答题后 600ms 内切页）

## 它挡不住什么

- 样式 / 布局 / 响应式
- 真实 Chart.js、真实 TTS、真实 Firebase、真实 IndexedDB 的边界行为（这些都是桩）
- 数据本身的正确性（答案对不对、题目有没有重复）
