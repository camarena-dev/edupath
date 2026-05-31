// ── Splash / Onboarding Page ──────────────────────────────────────────────
const SplashPage = {
  async show() {
    const container = document.getElementById('page-container');
    container.innerHTML = `
      <div class="splash">
        <div class="splash-logo">E</div>
        <h1>EduPath</h1>
        <p>Tu plataforma de aprendizaje adaptativo.<br>Aprende a tu ritmo, donde quieras.</p>

        <div style="width:100%;margin-top:8px;">
          <div style="display:flex;flex-direction:column;gap:12px;">
            <div style="background:rgba(124,111,247,0.1);border:1px solid rgba(124,111,247,0.25);border-radius:14px;padding:14px 16px;display:flex;align-items:center;gap:12px;">
              <span style="font-size:22px;">📚</span>
              <div>
                <div style="font-weight:600;font-size:14px;">Cursos interactivos</div>
                <div style="font-size:12px;color:var(--text-3);">Contenido estructurado por niveles</div>
              </div>
            </div>
            <div style="background:rgba(95,227,176,0.08);border:1px solid rgba(95,227,176,0.2);border-radius:14px;padding:14px 16px;display:flex;align-items:center;gap:12px;">
              <span style="font-size:22px;">🎯</span>
              <div>
                <div style="font-weight:600;font-size:14px;">Seguimiento de progreso</div>
                <div style="font-size:12px;color:var(--text-3);">Visualiza tu avance día a día</div>
              </div>
            </div>
            <div style="background:rgba(247,162,111,0.08);border:1px solid rgba(247,162,111,0.2);border-radius:14px;padding:14px 16px;display:flex;align-items:center;gap:12px;">
              <span style="font-size:22px;">🏆</span>
              <div>
                <div style="font-weight:600;font-size:14px;">Sistema de logros</div>
                <div style="font-size:12px;color:var(--text-3);">Gana XP y sube de nivel</div>
              </div>
            </div>
          </div>
        </div>

        <button class="splash-btn" id="start-btn">Comenzar ahora →</button>
        <p style="font-size:12px;color:var(--text-3);text-align:center;margin-top:8px;">Sin registro requerido • 100% gratuito</p>
      </div>
    `;

    document.getElementById('start-btn').addEventListener('click', async () => {
      await EduDB.updateUser({ lastActive: new Date().toISOString() });
      Router.showNav();
      Router.navigate('home');
    });
  }
};
