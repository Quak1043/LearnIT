/* ============================================
 * Firebase 配置文件
 * ============================================
 * 使用前请将下方 firebaseConfig 替换为您自己的 Firebase 项目配置。
 * 获取方式：
 *   1. 前往 https://console.firebase.google.com/ 创建/选择项目
 *   2. 项目设置 → 添加应用 → Web 应用 → 复制配置
 *   3. 在 Firebase Console 中启用 Authentication（邮箱/密码登录）
 *   4. 在 Firebase Console 中创建 Firestore 数据库
 *
 * 或者通过环境变量配置（部署时自动注入）：
 *   在 Vercel/Netlify 中设置以下环境变量：
 *   - VITE_FIREBASE_API_KEY
 *   - VITE_FIREBASE_AUTH_DOMAIN
 *   - VITE_FIREBASE_PROJECT_ID
 *   - VITE_FIREBASE_STORAGE_BUCKET
 *   - VITE_FIREBASE_MESSAGING_SENDER_ID
 *   - VITE_FIREBASE_APP_ID
 * ============================================ */

// 从环境变量读取（部署环境自动注入），否则使用硬编码配置
const firebaseConfig = {
  apiKey: "AIzaSyC8P7WfDfpxPeQSF4Uw31LfLdPtT5tWimc",
  authDomain: "learnit-3008e.firebaseapp.com",
  projectId: "learnit-3008e",
  storageBucket: "learnit-3008e.firebasestorage.app",
  messagingSenderId: "901893972596",
  appId: "1:901893972596:web:fcc2e77f5c2510b5efe721"
};

// DeepSeek API 配置
const DEEPSEEK_API_URL = "https://api.deepseek.com/v1/chat/completions";
const DEEPSEEK_MODEL = "deepseek-chat";

// 检查是否已配置（添加调试日志帮助排查）
function isFirebaseConfigured() {
  const configured = firebaseConfig.apiKey !== "YOUR_API_KEY" &&
                    firebaseConfig.projectId !== "YOUR_PROJECT_ID";
  if (!configured) {
    console.log("[Firebase] 检测到未配置 Firebase，将以本地模式运行");
  }
  return configured;
}

// 初始化 Firebase
let firebaseApp = null;
let firebaseAuth = null;
let firestoreDb = null;

async function initFirebase() {
  if (!isFirebaseConfigured()) {
    console.warn("[Firebase] 配置未完成，将以本地模式运行。请在 js/firebase-config.js 中填入配置。");
    return null;
  }

  try {
    // 使用全局 firebase（由 index.html / app.html 中的 compat CDN script 提供，支持 file:// 直接打开）
    if (typeof firebase === "undefined") {
      console.error("[Firebase] SDK 未加载，请检查页面中的 Firebase CDN script 标签");
      return null;
    }
    firebaseApp = firebase.initializeApp(firebaseConfig);
    firebaseAuth = firebase.auth();
    firestoreDb = firebase.firestore();

    console.log("[Firebase] 初始化成功");
    return { app: firebaseApp, auth: firebaseAuth, db: firestoreDb };
  } catch (error) {
    console.error("[Firebase] 初始化失败:", error);
    return null;
  }
}

// Firebase 连接失败标志（auth.js 会设置此标志）
let firebaseFailed = false;

// 导出
window.FirebaseConfig = {
  config: firebaseConfig,
  deepseekUrl: DEEPSEEK_API_URL,
  deepseekModel: DEEPSEEK_MODEL,
  isConfigured: isFirebaseConfigured,
  init: initFirebase,
  getApp: () => firebaseApp,
  getAuth: () => firebaseAuth,
  getDb: () => firestoreDb,
  setFailed: (val) => { firebaseFailed = val; },
  isFailed: () => firebaseFailed
};
