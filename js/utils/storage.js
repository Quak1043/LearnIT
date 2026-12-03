/* ============================================
 * 存储层 - Firestore + IndexedDB 双写
 * ============================================
 * 在线时：数据写入 Firestore，同时缓存到 IndexedDB
 * 离线时：数据写入 IndexedDB，上线后自动同步
 * ============================================ */

// ===== IndexedDB 封装 =====
const DB_NAME = "learnitalian_db";
// v3 加了 writings / speaking（写作、口语的练习记录落库，才有历史可回看）
// v5 加了 answers（每题一条聚合记录，自适应出题按它算权重）
const DB_VERSION = 5;
const STORES = {
  progress: "progress",       // 学习进度
  mistakes: "mistakes",       // 错题本
  flashcards: "flashcards",   // 闪卡状态
  settings: "settings",       // 用户设置
  dailyTasks: "dailyTasks",   // 每日任务
  studyLog: "studyLog",       // 学习日志（每日学习时长/题量）
  writings: "writings",       // 写作练习：作文原文 + AI 批改结果
  speaking: "speaking",       // 口语练习：对话记录 + AI 评估
  pendingSync: "pendingSync", // 待同步队列
  // TOLC-I 专用 stores
  tolciProgress: "tolciProgress",       // TOLC-I 答题进度
  tolciMistakes: "tolciMistakes",       // TOLC-I 错题本
  tolciVocab: "tolciVocab",             // TOLC-I 学术词汇本
  tolciMockResults: "tolciMockResults", // TOLC-I 模考成绩
  tolciTasks: "tolciTasks",             // TOLC-I 每日任务
  answers: "answers"                    // 每题作答聚合（自适应出题用）
};

let idb = null;

// 打开/升级 IndexedDB
function openIDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      // 创建所有 object store
      Object.values(STORES).forEach(storeName => {
        if (!db.objectStoreNames.contains(storeName)) {
          db.createObjectStore(storeName, { keyPath: "id" });
        }
      });
    };

    request.onsuccess = (event) => {
      idb = event.target.result;
      resolve(idb);
    };

    request.onerror = (event) => {
      console.error("[IDB] 打开失败:", event.target.error);
      reject(event.target.error);
    };
  });
}

// IDB 通用操作
async function idbGet(storeName, key) {
  if (!idb) await openIDB();
  return new Promise((resolve, reject) => {
    const tx = idb.transaction(storeName, "readonly");
    const store = tx.objectStore(storeName);
    const req = store.get(key);
    req.onsuccess = () => resolve(req.result?.data || null);
    req.onerror = () => reject(req.error);
  });
}

async function idbGetAll(storeName) {
  if (!idb) await openIDB();
  return new Promise((resolve, reject) => {
    const tx = idb.transaction(storeName, "readonly");
    const store = tx.objectStore(storeName);
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result.map(r => r.data));
    req.onerror = () => reject(req.error);
  });
}

async function idbSet(storeName, key, data) {
  if (!idb) await openIDB();
  return new Promise((resolve, reject) => {
    const tx = idb.transaction(storeName, "readwrite");
    const store = tx.objectStore(storeName);
    store.put({ id: key, data: data, updatedAt: Date.now() });
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}

async function idbDelete(storeName, key) {
  if (!idb) await openIDB();
  return new Promise((resolve, reject) => {
    const tx = idb.transaction(storeName, "readwrite");
    const store = tx.objectStore(storeName);
    store.delete(key);
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}

async function idbClear(storeName) {
  if (!idb) await openIDB();
  return new Promise((resolve, reject) => {
    const tx = idb.transaction(storeName, "readwrite");
    const store = tx.objectStore(storeName);
    store.clear();
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}

// ===== Firestore 操作封装 =====
// 之前这里捕获异常后只 console.error，于是"规则写错了/根本没部署规则"时，
// 界面照常能用（数据全落 IndexedDB），用户以为同步成功，其实一条都没上去。
// 现在把 permission-denied 单独拎出来，记状态并在界面上说清楚。
function isPermissionDenied(e) {
  const code = String((e && (e.code || e.name)) || "");
  const msg = (e && e.message) || "";
  return code.includes("permission-denied") || code.includes("PERMISSION_DENIED") ||
         /insufficient permissions/i.test(msg);
}

function noteSyncError(e) {
  if (!isPermissionDenied(e)) return;
  Storage._syncDenied = true;
  if (Storage._syncDeniedNotified) return;
  Storage._syncDeniedNotified = true;
  console.error("[FS] Firestore 规则拒绝了本次读写。请部署 firestore.rules（firebase deploy --only firestore:rules），数据目前只存在本机。");
  try {
    if (window.Utils && window.Utils.toast) {
      window.Utils.toast("云端同步被 Firestore 规则拒绝，数据暂时只保存在本机", "warning", 6000);
    }
  } catch (_) { /* 提示失败不影响主流程 */ }
}

async function fsGet(collectionPath, docId) {
  const db = window.FirebaseConfig.getDb();
  if (!db) return null;
  try {
    const ref = db.doc(`${collectionPath}/${docId}`);
    const snap = await ref.get();
    return snap.exists ? snap.data() : null;
  } catch (e) {
    console.error("[FS] 读取失败:", e);
    noteSyncError(e);
    return null;
  }
}

async function fsSet(collectionPath, docId, data) {
  const db = window.FirebaseConfig.getDb();
  if (!db) return false;
  try {
    const ref = db.doc(`${collectionPath}/${docId}`);
    await ref.set({ ...data, updatedAt: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true });
    Storage._syncDenied = false;
    return true;
  } catch (e) {
    console.error("[FS] 写入失败:", e);
    noteSyncError(e);
    return false;
  }
}

async function fsGetCollection(collectionPath) {
  const db = window.FirebaseConfig.getDb();
  if (!db) return [];
  try {
    const snap = await db.collection(collectionPath).get();
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (e) {
    console.error("[FS] 读取集合失败:", e);
    noteSyncError(e);
    return [];
  }
}

// ===== 对外统一接口 =====
const Storage = {
  _uid: null,
  _online: navigator.onLine,
  // Firestore 规则拒绝过读写？供界面提示用
  _syncDenied: false,
  _syncDeniedNotified: false,

  setUid(uid) {
    this._uid = uid;
  },

  isOnline() {
    // 如果 Firebase 连接失败，返回 false 强制使用本地模式
    if (window.FirebaseConfig.isFailed()) {
      return false;
    }
    return this._online && window.FirebaseConfig.isConfigured();
  },

  // 通用读取：先查 IDB，在线时查 Firestore
  async get(storeName, key) {
    // 先从本地读取
    let data = await idbGet(storeName, key);

    // 在线时尝试从 Firestore 读取最新数据
    if (this.isOnline() && this._uid) {
      const fsData = await fsGet(`users/${this._uid}/${storeName}`, key);
      if (fsData) {
        // 用 Firestore 数据更新本地缓存
        await idbSet(storeName, key, fsData);
        data = fsData;
      }
    }

    return data;
  },

  // 通用写入：同时写 IDB 和 Firestore
  async set(storeName, key, data) {
    // 先写本地
    await idbSet(storeName, key, data);

    // 在线时写 Firestore
    if (this.isOnline() && this._uid) {
      await fsSet(`users/${this._uid}/${storeName}`, key, data);
    } else {
      // 离线时加入待同步队列
      await this.addToSyncQueue(storeName, key, data);
    }
  },

  // 获取全部
  async getAll(storeName) {
    let localData = await idbGetAll(storeName);

    if (this.isOnline() && this._uid) {
      const fsData = await fsGetCollection(`users/${this._uid}/${storeName}`);
      if (fsData.length > 0) {
        // 合并：以 Firestore 为准，合并本地新增
        const merged = new Map();
        localData.forEach(d => merged.set(d.id || JSON.stringify(d), d));
        for (const d of fsData) {
          if (!d.id) continue;
          merged.set(d.id, d);
          // 更新本地缓存（await，否则异常变成未处理的 Promise 拒绝）
          await idbSet(storeName, d.id, d);
        }
        return Array.from(merged.values());
      }
    }

    return localData;
  },

  // 删除
  async delete(storeName, key) {
    await idbDelete(storeName, key);
    if (this.isOnline() && this._uid) {
      const db = window.FirebaseConfig.getDb();
      if (db) {
        try {
          await db.doc(`users/${this._uid}/${storeName}/${key}`).delete();
        } catch (e) {
          console.error("[Storage] 删除失败:", e);
        }
      }
    }
  },

  // 添加到同步队列（读-改-写串行化，避免并发写互相覆盖）
  async addToSyncQueue(storeName, key, data) {
    this._syncQueueLock = (this._syncQueueLock || Promise.resolve()).then(() => this._enqueueSync(storeName, key, data));
    return this._syncQueueLock;
  },

  async _enqueueSync(storeName, key, data) {
    const queue = await idbGet(STORES.pendingSync, "queue") || [];
    queue.push({ storeName, key, data, timestamp: Date.now() });
    await idbSet(STORES.pendingSync, "queue", queue);
  },

  // 同步待同步队列
  async syncPending() {
    if (!this.isOnline() || !this._uid) return;

    const queue = await idbGet(STORES.pendingSync, "queue") || [];
    if (queue.length === 0) return;

    console.log(`[Storage] 同步 ${queue.length} 条待同步数据...`);

    const failed = [];
    for (const item of queue) {
      const ok = await fsSet(`users/${this._uid}/${item.storeName}`, item.key, item.data);
      if (!ok) failed.push(item);
    }

    // 只移除已成功同步的条目，失败的保留以便下次重试
    await idbSet(STORES.pendingSync, "queue", failed);
    console.log(`[Storage] 同步完成，成功 ${queue.length - failed.length} 条，失败 ${failed.length} 条`);
  },

  // 清空所有数据（登出时可选）
  async clearAll() {
    for (const store of Object.values(STORES)) {
      await idbClear(store);
    }
  },

  // 监听在线状态
  // app.js 和 auth.js 都会调一次，用 _onlineHooked 挡住，否则监听器叠两遍、toast 弹两次
  initOnlineListener() {
    if (this._onlineHooked) return;
    this._onlineHooked = true;

    const notify = (msg, type) => {
      if (window.Utils && window.Utils.toast) window.Utils.toast(msg, type, 3000);
    };

    window.addEventListener("online", () => {
      this._online = true;
      console.log("[Storage] 网络已恢复，开始同步...");
      notify("网络已恢复，正在同步数据", "success");
      this.syncPending();
    });
    window.addEventListener("offline", () => {
      this._online = false;
      console.log("[Storage] 网络已断开，切换为离线模式");
      // 离线不是错误，学习照常进行，只是不往云端写
      notify("网络已断开，学习数据先存在本机", "warning");
    });
  }
};

// 导出
window.Storage = Storage;
window.IDB = { get: idbGet, getAll: idbGetAll, set: idbSet, delete: idbDelete, clear: idbClear, STORES };
