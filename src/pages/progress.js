// ── Progress Page ─────────────────────────────────────────────────────────
const ProgressPage = {
  async render() {
    const user      = await EduDB.getOrCreateUser();
    const completed = await EduDB.getCompletedLessons(user.id);
    const courses   = await EduDB.getAll('courses');
    const weekData  = await EduDB.getWeekActivity();

    const totalLessons = courses.reduce((sum, c) => sum + (c.lessons || 0), 0);
    const pct          = Math.round((completed.length / Math.max(totalLessons, 1)) * 100);
    const xpToNext     = 100 - (user.xp % 100);
    const days         = ['Do','Lu','Ma','Mi','Ju','Vi','Sá'];
    const maxAct       = Math.max(...weekData.map(d => d.count), 1);
    const todayIdx     = new Date().getDay();

    // Per-course progress
    const courseProgress = courses.slice(0, 5).map(c => {
      const done = completed.filter(id => id.startsWith(c.id.substring(0, 4))).length;
      const pct2 = Math.round((done / c.lessons) * 100);
      return { ...c, done, pct: pct2 };
    });

    return `
      <div class="page">
        <div class="page-header">
          <h1>Mi Progreso</h1>
        </div>

        <!-- Circular progress -->
        <div class="progress-circle-wrap">
          <svg width="140" height="140" viewBox="0 0 140 140" class="circular-chart">
            <defs>
              <linearGradient id="prog-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style="stop-color:#7c6ff7"/>
                <stop offset="100%" style="stop-color:#f7a26f"/>
              </linearGradient>
            </defs>
            <circle class="circle-bg" cx="70" cy="70" r="58"/>
            <circle class="circle-prog" cx="70" cy="70" r="58"
              stroke-dasharray="${Math.round(2*Math.PI*58)}"
              stroke-dashoffset="${Math.round(2*Math.PI*58 * (1 - pct/100))}"
            />
            <g class="circle-text">
              <text x="70" y="66" class="circle-pct" text-anchor="middle">${pct}%</text>
              <text x="70" y="78" class="circle-lbl" text-anchor="middle">completado</text>
            </g>
          </svg>
        </div>

        <!-- Stats grid -->
        <div class="stats-grid">
          <div class="stat-cell">
            <div class="val">${user.xp}</div>
            <div class="key">⚡ XP Total</div>
          </div>
          <div class="stat-cell">
            <div class="val">${user.level}</div>
            <div class="key">🏅 Nivel</div>
          </div>
          <div class="stat-cell">
            <div class="val">${completed.length}</div>
            <div class="key">✅ Lecciones</div>
          </div>
          <div class="stat-cell">
            <div class="val">${user.streak}</div>
            <div class="key">🔥 Racha</div>
          </div>
        </div>

        <!-- XP to next level -->
        <div class="card mb-8">
          <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
            <span style="font-size:13px;color:var(--text-2);">Nivel ${user.level} → ${user.level+1}</span>
            <span style="font-size:13px;color:var(--accent);">${xpToNext} XP restante</span>
          </div>
          <div style="background:rgba(255,255,255,0.07);border-radius:8px;height:8px;overflow:hidden;">
            <div style="height:100%;width:${user.xp % 100}%;background:linear-gradient(90deg,var(--accent),var(--accent2));border-radius:8px;transition:width 0.6s;"></div>
          </div>
        </div>

        <!-- Weekly activity -->
        <div class="section-header">
          <h2>Actividad semanal</h2>
        </div>
        <div class="card">
          <div class="week-bar-chart">
            ${weekData.map((d, i) => {
              const realDay = (todayIdx - 6 + i + 7) % 7;
              const isToday = i === 6;
              const h = Math.round((d.count / maxAct) * 60) || 6;
              return `
                <div class="week-bar">
                  <div class="bar-fill ${isToday ? 'today' : ''}" style="height:${h}px;"></div>
                  <span class="bar-day">${days[realDay]}</span>
                </div>`;
            }).join('')}
          </div>
        </div>

        <!-- Course progress breakdown -->
        <div class="section-header">
          <h2>Por curso</h2>
        </div>
        ${courseProgress.map(c => `
          <div class="card mt-8">
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
              <span style="font-size:22px;">${c.emoji}</span>
              <div style="flex:1;">
                <div style="font-size:14px;font-weight:500;margin-bottom:4px;">${c.title}</div>
                <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-3);">
                  <span>${c.done} / ${c.lessons} lecciones</span>
                  <span style="color:var(--accent);">${c.pct}%</span>
                </div>
              </div>
            </div>
            <div style="background:rgba(255,255,255,0.07);border-radius:8px;height:6px;overflow:hidden;">
              <div style="height:100%;width:${c.pct}%;background:${c.color};border-radius:8px;"></div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }
};
