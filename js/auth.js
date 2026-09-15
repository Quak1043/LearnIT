/* ============================================
 * 认证页面逻辑
 * ============================================ */

const AuthPage = {
  _initialized: false,

  _firebaseFailed: false,

  async init() {
    if (this._initialized) return;
    this._initialized = true;

    // 尝试初始化 Firebase
    try {
      await window.FirebaseConfig.init();
    } catch (e) {
      console.warn("[Auth] Firebase 初始化失败:", e.message);
      this._firebaseFailed = true;
      window.FirebaseConfig.setFailed(true);
    }

    // 初始化存储
    window.Storage.initOnlineListener();

    // 检查是否已登录
    if (window.FirebaseConfig.isConfigured() && !this._firebaseFailed) {
      const auth = window.FirebaseConfig.getAuth();
      if (auth) {
        auth.onAuthStateChanged((user) => {
          if (user) {
            // 已登录，跳转到应用
            window.location.href = "app.html";
          }
        });
      } else {
        // Auth 对象为空，说明 Firebase 连接失败
        this._firebaseFailed = true;
        this.showConfigNotice("Firebase 连接失败，已切换到本地模式");
      }
    } else {
      // 未配置 Firebase 或连接失败，显示提示
      this.showConfigNotice(this._firebaseFailed ? "Firebase 连接失败，已切换到本地模式" : null);
    }
  },

  // 显示未配置提示
  showConfigNotice(customMsg) {
    const notice = document.createElement("div");
    notice.style.cssText = "position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#FBF3E8;border:1px solid #D4C5B3;border-radius:12px;padding:12px 20px;font-size:13px;color:#6B5345;max-width:90vw;text-align:center;z-index:50;box-shadow:0 4px 12px rgba(139,69,19,0.1)";
    const msg = customMsg || "提示：Firebase 未配置，将以本地模式运行。请在 <code>js/firebase-config.js</code> 中填入配置以启用云端同步。";
    notice.innerHTML = msg;
    document.body.appendChild(notice);
  },

  // 切换标签
  switchTab(tab) {
    document.querySelectorAll(".auth-tab").forEach(t => t.classList.remove("active"));
    document.querySelector(`.auth-tab[data-tab="${tab}"]`).classList.add("active");

    document.querySelectorAll(".auth-form").forEach(f => f.style.display = "none");
    const formId = tab === "login" ? "loginForm" : tab === "register" ? "registerForm" : "resetForm";
    document.getElementById(formId).style.display = "block";
  },

  // 处理登录
  async handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    const btn = document.getElementById("loginBtn");

    btn.disabled = true;
    btn.textContent = "登录中...";

    try {
      if (window.FirebaseConfig.isConfigured() && !this._firebaseFailed) {
        // Firebase 登录
        const auth = window.FirebaseConfig.getAuth();
        const userCredential = await auth.signInWithEmailAndPassword(email, password);

        // 设置 UID
        window.Storage.setUid(userCredential.user.uid);

        // 同步待同步数据
        await window.Storage.syncPending();

        Utils.toast("登录成功！", "success");
        setTimeout(() => window.location.href = "app.html", 500);
      } else {
        // 本地模式登录
        const users = Utils.lsGet("localUsers", {});
        if (!users[email]) {
          throw new Error("用户不存在，请先注册");
        }
        if (users[email] !== btoa(password)) {
          throw new Error("密码错误");
        }
        Utils.lsSet("currentUser", { email, uid: `local_${btoa(email)}` });
        window.Storage.setUid(`local_${btoa(email)}`);
        Utils.toast("登录成功（本地模式）", "success");
        setTimeout(() => window.location.href = "app.html", 500);
      }
    } catch (error) {
      let msg = error.message || "登录失败";
      if (msg.includes("invalid-credential") || msg.includes("wrong-password")) {
        msg = "邮箱或密码错误";
      } else if (msg.includes("user-not-found")) {
        msg = "用户不存在，请先注册";
      } else if (msg.includes("too-many-requests")) {
        msg = "尝试次数过多，请稍后再试";
      }
      Utils.toast(msg, "error");
      btn.disabled = false;
      btn.textContent = "登录";
    }
  },

  // 处理注册
  async handleRegister(event) {
    event.preventDefault();
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPassword").value;
    const password2 = document.getElementById("regPassword2").value;
    const btn = document.getElementById("registerBtn");

    if (password !== password2) {
      Utils.toast("两次密码不一致", "error");
      return;
    }

    btn.disabled = true;
    btn.textContent = "注册中...";

    try {
      if (window.FirebaseConfig.isConfigured() && !this._firebaseFailed) {
        // Firebase 注册
        const auth = window.FirebaseConfig.getAuth();
        const userCredential = await auth.createUserWithEmailAndPassword(email, password);

        window.Storage.setUid(userCredential.user.uid);

        // 初始化用户数据
        await window.Storage.set(window.IDB.STORES.progress, "overview", {
          totalQuestions: 0,
          correctCount: 0,
          modules: {},
          createdAt: Date.now()
        });

        Utils.toast("注册成功！", "success");
        setTimeout(() => window.location.href = "app.html", 500);
      } else {
        // 本地模式注册
        const users = Utils.lsGet("localUsers", {});
        if (users[email]) {
          throw new Error("该邮箱已注册");
        }
        users[email] = btoa(password);
        Utils.lsSet("localUsers", users);
        Utils.lsSet("currentUser", { email, uid: `local_${btoa(email)}` });
        window.Storage.setUid(`local_${btoa(email)}`);

        Utils.toast("注册成功（本地模式）", "success");
        setTimeout(() => window.location.href = "app.html", 500);
      }
    } catch (error) {
      let msg = error.message || "注册失败";
      if (msg.includes("email-already-in-use")) {
        msg = "该邮箱已注册";
      } else if (msg.includes("weak-password")) {
        msg = "密码强度不足，至少6位";
      } else if (msg.includes("invalid-email")) {
        msg = "邮箱格式不正确";
      }
      Utils.toast(msg, "error");
      btn.disabled = false;
      btn.textContent = "注册";
    }
  },

  // 处理找回密码
  async handleReset(event) {
    event.preventDefault();
    const email = document.getElementById("resetEmail").value.trim();
    const btn = document.getElementById("resetBtn");

    btn.disabled = true;
    btn.textContent = "发送中...";

    try {
      if (window.FirebaseConfig.isConfigured() && !this._firebaseFailed) {
        const auth = window.FirebaseConfig.getAuth();
        await auth.sendPasswordResetEmail(email);
        Utils.toast("重置邮件已发送，请查收邮箱", "success");
        this.switchTab("login");
      } else {
        Utils.toast("本地模式不支持找回密码", "warning");
      }
    } catch (error) {
      let msg = error.message || "发送失败";
      if (msg.includes("user-not-found")) {
        msg = "该邮箱未注册";
      }
      Utils.toast(msg, "error");
    } finally {
      btn.disabled = false;
      btn.textContent = "发送重置邮件";
    }
  }
};

// 页面加载时初始化
document.addEventListener("DOMContentLoaded", () => AuthPage.init());

window.AuthPage = AuthPage;
