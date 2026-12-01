/* ============================================
 * 考试技巧模块
 * ============================================ */

const ExamTipsModule = {
  exams: [],

  async render(container) {
    if (!window.ExamTipsData || !window.ExamTipsData.exams) {
      container.innerHTML = `<div class="empty-state"><p>考试技巧数据未加载</p></div>`;
      return;
    }
    this.exams = window.ExamTipsData.exams;

    container.innerHTML = `
      <div class="container">
        <h2 style="margin-bottom:8px" class="anim-fade-in-up">考试攻略</h2>
        <p class="text-muted anim-fade-in-up delay-1" style="margin-bottom:24px">CILS · CELI · PLIDA 题型与技巧</p>

        <div class="home-grid" id="examGrid"></div>

        <div class="card anim-fade-in-up delay-4" style="margin-top:24px">
          <div class="card-body">
            <h4 style="margin-bottom:16px">通用备考建议</h4>
            ${window.ExamTipsData.generalTips.beforeExam.map(tip => `<div style="margin-bottom:8px">• ${tip}</div>`).join("")}
          </div>
        </div>
      </div>
    `;

    this.renderExamList();
  },

  renderExamList() {
    const grid = document.getElementById("examGrid");
    const examIcons = {cils: "🟡", celi: "🔵", plida: "🟢"};
    
    grid.innerHTML = this.exams.map((exam, i) => `
      <div class="module-card anim-hidden" style="animation-delay:${(i+1)*60}ms" onclick="ExamTipsModule.viewExam('${exam.id}')">
        <div class="module-card-icon">${examIcons[exam.id]}</div>
        <h3>${exam.name}</h3>
        <p>${exam.fullName}</p>
        <div class="module-card-meta">
          <span class="badge badge-primary">${exam.levels.filter(l => l.startsWith("B")).length} 个级别</span>
        </div>
      </div>
    `).join("");

    setTimeout(() => {
      document.querySelectorAll("#examGrid .anim-hidden").forEach(el => {
        el.classList.add("animate-in");
        el.classList.remove("anim-hidden");
      });
    }, 100);
  },

  viewExam(examId) {
    const exam = this.exams.find(e => e.id === examId);
    if (!exam) return;

    const main = document.getElementById("mainContent");
    main.innerHTML = `
      <div class="container">
        <button class="btn btn-link" style="margin-bottom:16px;padding:0" onclick="ExamTipsModule.render(document.getElementById('mainContent'))">
          ← 返回考试列表
        </button>

        <div class="card anim-fade-in-up" style="margin-bottom:24px">
          <div class="card-body">
            <h2 style="margin-bottom:8px">${exam.name}</h2>
            <p class="text-muted">${exam.description}</p>
            <div style="margin-top:12px">
              <span class="badge badge-primary">级别: ${exam.levels.filter(l => l.startsWith("B")).join(", ")}</span>
            </div>
          </div>
        </div>

        <h3 style="margin-bottom:16px" class="anim-fade-in-up delay-1">考试结构</h3>
        ${exam.sections.map((section, i) => `
          <div class="card anim-fade-in-up" style="margin-bottom:16px;animation-delay:${(i+2)*60}ms">
            <div class="card-body">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
                <h4 style="margin:0">${section.nameCn || section.name}</h4>
                <span class="badge badge-primary">${section.duration}</span>
              </div>
              <p class="text-muted" style="font-size:14px;margin-bottom:12px">${section.format}</p>
              ${section.tips ? `
                <div style="background:var(--bg-secondary);padding:12px;border-radius:8px">
                  <div style="font-weight:600;margin-bottom:8px">💡 答题技巧</div>
                  <ul style="margin:0;padding-left:20px;font-size:14px">
                    ${section.tips.map(tip => `<li>${tip}</li>`).join("")}
                  </ul>
                </div>
              ` : ""}
              ${section.commonTraps && section.commonTraps.length > 0 ? `
                <div style="background:#fff3e0;padding:12px;border-radius:8px;margin-top:12px">
                  <div style="font-weight:600;margin-bottom:8px;color:#e65100">⚠️ 常见陷阱</div>
                  <ul style="margin:0;padding-left:20px;font-size:14px">
                    ${section.commonTraps.map(trap => `<li>${trap}</li>`).join("")}
                  </ul>
                </div>
              ` : ""}
              ${section.scoringCriteria ? `
                <div style="margin-top:12px">
                  <div style="font-weight:600;margin-bottom:8px">📊 评分标准</div>
                  <table style="width:100%;font-size:14px;border-collapse:collapse">
                    <tr style="border-bottom:1px solid var(--border-color)">
                      <th style="text-align:left;padding:8px 0">分数</th>
                      <th style="text-align:left;padding:8px 0">描述</th>
                    </tr>
                    ${Object.entries(section.scoringCriteria).map(([score, desc]) => `
                      <tr style="border-bottom:1px solid var(--border-color)">
                        <td style="padding:8px 0">${score}</td>
                        <td style="padding:8px 0;font-size:13px;color:var(--text-muted)">${desc}</td>
                      </tr>
                    `).join("")}
                  </table>
                </div>
              ` : ""}
            </div>
          </div>
        `).join("")}

        <h3 style="margin-bottom:16px;margin-top:24px" class="anim-fade-in-up">备考策略</h3>
        <div class="card anim-fade-in-up delay-5">
          <div class="card-body">
            <ul style="margin:0;padding-left:20px">
              ${exam.strategies.map(s => `<li style="margin-bottom:8px">${s}</li>`).join("")}
            </ul>
          </div>
        </div>
      </div>
    `;
  },

  // renderDetail 占位已删除：examtips-detail 路由没有任何入口，详情页就是本文件的 render()。
};

window.ExamTipsModule = ExamTipsModule;
