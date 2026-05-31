// ── Home Page ─────────────────────────────────────────────────────────────
const HomePage = {
  async render() {
    const user    = await EduDB.getOrCreateUser();
    const courses = await EduDB.getAll('courses');
    const completed = await EduDB.getCompletedLessons(user.id);
    const hour    = new Date().getHours();
    const greeting = hour < 12 ? 'Buenos días' : hour < 18 ? 'Buenas tardes' : 'Buenas noches';

    // Build featured courses (first 5)
    const featured = courses.slice(0, 5);

    const html = `
      <div class="page" id="home-page">
        <div class="page-header">
          <div class="greeting">${greeting} 👋</div>
          <h1>${user.name}</h1>
        </div>

        <div class="streak-row">
          <div class="streak-card">
            <div class="num">${user.streak}</div>
            <div class="lbl">🔥 Racha</div>
          </div>
          <div class="streak-card">
            <div class="num">${user.xp}</div>
            <div class="lbl">⚡ XP Total</div>
          </div>
          <div class="streak-card">
            <div class="num">${completed.length}</div>
            <div class="lbl">✅ Completadas</div>
          </div>
        </div>

        <!-- Quote API -->
        <div class="quote-card" id="quote-section">
          <div class="loading-quote">Cargando frase del día...</div>
        </div>

        <!-- Featured courses -->
        <div class="section-header">
          <h2>Continúa aprendiendo</h2>
          <a href="#" id="see-all-btn">Ver todo</a>
        </div>
        <div class="course-row" id="course-row">
          ${featured.map(c => `
            <div class="course-mini" data-id="${c.id}">
              <div class="emoji">${c.emoji}</div>
              <h4>${c.title}</h4>
              <div class="meta">${c.lessons} lecciones · ${c.difficulty}</div>
              <div class="progress-bar-wrap">
                <div class="progress-bar-fill" style="width:${Math.round(Math.random()*60)}%"></div>
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Daily challenge -->
        <div class="section-header" style="margin-top:28px;">
          <h2>Reto del día</h2>
        </div>
        <div class="card" style="border-left:3px solid var(--accent2);">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
            <span style="font-size:28px;">🧩</span>
            <div>
              <div style="font-size:14px;font-weight:600;">Completa una lección hoy</div>
              <div style="font-size:12px;color:var(--text-3);">Gana +50 XP extra</div>
            </div>
          </div>
          <div style="background:rgba(255,255,255,0.05);border-radius:8px;height:8px;overflow:hidden;">
            <div style="height:100%;width:${completed.length > 0 ? '100%' : '0%'};background:var(--accent2);border-radius:8px;transition:width 0.6s;"></div>
          </div>
          <div style="font-size:12px;color:var(--text-3);margin-top:6px;">${completed.length > 0 ? '¡Reto completado! 🎉' : 'Sin completar aún'}</div>
        </div>
      </div>
    `;

    // After rendering, load quote async
    setTimeout(async () => {
      const quoteEl = document.getElementById('quote-section');
      if (quoteEl) {
        const q = await QuotesAPI.getQuote();
        quoteEl.innerHTML = `
          <div class="quote-mark">"</div>
          <div class="quote-text">${q.content}</div>
          <div class="quote-author">— ${q.author}</div>
        `;
      }

      // Course click -> go to lessons
      document.querySelectorAll('.course-mini').forEach(el => {
        el.addEventListener('click', () => {
          LessonsPage.currentCourse = el.dataset.id;
          Router.navigate('lessons');
        });
      });

      document.getElementById('see-all-btn')?.addEventListener('click', (e) => {
        e.preventDefault();
        Router.navigate('explore');
      });
    }, 0);

    return html;
  }
};
