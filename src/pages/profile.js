// ── Profile Page ──────────────────────────────────────────────────────────
const ProfilePage = {
  async render() {
    const user    = await EduDB.getOrCreateUser();
    const darkMode = await EduDB.getSetting('darkMode', true);
    const notifs   = await EduDB.getSetting('notifications', true);
    const initials = user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

    const levelNames = { 1:'Principiante', 2:'Aprendiz', 3:'Explorador', 4:'Conocedor', 5:'Experto', 6:'Maestro' };
    const levelName  = levelNames[user.level] || `Nivel ${user.level}`;

    const html = `
      <div class="page">
        <!-- Profile hero -->
        <div class="profile-hero">
          <div class="avatar">${initials}</div>
          <div class="profile-info">
            <h2 id="display-name">${user.name}</h2>
            <p id="display-email">${user.email}</p>
            <div class="level-badge">🏅 ${levelName}</div>
          </div>
        </div>

        <!-- Edit name -->
        <div class="card" style="margin-bottom:16px;">
          <div style="font-size:13px;color:var(--text-2);margin-bottom:8px;">Nombre de usuario</div>
          <div style="display:flex;gap:8px;">
            <input id="name-input" type="text" value="${user.name}"
              style="flex:1;background:var(--bg-surface);border:1px solid var(--border);border-radius:var(--radius-sm);padding:10px 12px;color:var(--text-1);font-family:var(--font-body);font-size:14px;outline:none;"
            />
            <button id="save-name-btn" style="padding:10px 14px;background:var(--accent);border:none;border-radius:var(--radius-sm);color:white;font-family:var(--font-body);font-size:13px;font-weight:600;cursor:pointer;">
              Guardar
            </button>
          </div>
        </div>

        <!-- Settings -->
        <div class="section-header">
          <h2>Configuración</h2>
        </div>
        <div class="settings-list">
          <div class="settings-item">
            <div class="si-left">
              <div class="si-icon" style="background:rgba(124,111,247,0.12);">🔔</div>
              <div class="si-text">
                <h4>Notificaciones</h4>
                <p>Recordatorios de estudio</p>
              </div>
            </div>
            <label class="toggle-wrap">
              <input type="checkbox" id="notif-toggle" ${notifs ? 'checked' : ''} />
              <span class="toggle-slider"></span>
            </label>
          </div>
          <div class="settings-item">
            <div class="si-left">
              <div class="si-icon" style="background:rgba(95,227,176,0.12);">🎯</div>
              <div class="si-text">
                <h4>Meta diaria</h4>
                <p>3 lecciones por día</p>
              </div>
            </div>
            <span class="chevron">›</span>
          </div>
          <div class="settings-item">
            <div class="si-left">
              <div class="si-icon" style="background:rgba(247,162,111,0.12);">🌐</div>
              <div class="si-text">
                <h4>Idioma</h4>
                <p>Español</p>
              </div>
            </div>
            <span class="chevron">›</span>
          </div>
          <div class="settings-item">
            <div class="si-left">
              <div class="si-icon" style="background:rgba(247,100,100,0.12);">🗑️</div>
              <div class="si-text">
                <h4>Limpiar datos</h4>
                <p>Reiniciar progreso</p>
              </div>
            </div>
            <span class="chevron" id="clear-btn">›</span>
          </div>
        </div>

        <!-- App info -->
        <div class="card" style="margin-top:20px;text-align:center;">
          <div style="font-size:24px;margin-bottom:8px;">E</div>
          <div style="font-family:var(--font-head);font-weight:800;font-size:16px;">EduPath</div>
          <div style="font-size:12px;color:var(--text-3);margin-top:4px;">Versión 1.0.0</div>
          <div style="font-size:12px;color:var(--text-3);">Plataforma de aprendizaje adaptativo</div>
          <div style="font-size:11px;color:var(--text-3);margin-top:12px;line-height:1.5;">
            Proyecto académico · ITCV 2026<br>
            Ingeniería en Sistemas Computacionales
          </div>
        </div>
      </div>
    `;

    setTimeout(() => {
      // Save name
      document.getElementById('save-name-btn')?.addEventListener('click', async () => {
        const name = document.getElementById('name-input')?.value.trim();
        if (!name) return;
        await EduDB.updateUser({ name });
        document.getElementById('display-name').textContent = name;
        const btn = document.getElementById('save-name-btn');
        if (btn) { btn.textContent = '✓ Guardado'; setTimeout(() => { btn.textContent = 'Guardar'; }, 1500); }
      });

      // Notifications toggle
      document.getElementById('notif-toggle')?.addEventListener('change', async (e) => {
        await EduDB.setSetting('notifications', e.target.checked);
      });

      // Clear data
      document.getElementById('clear-btn')?.addEventListener('click', async () => {
        if (confirm('¿Seguro que quieres limpiar todo el progreso? Esta acción no se puede deshacer.')) {
          await EduDB.put('users', { id:1, name:'Estudiante', email:'estudiante@edupath.app', level:1, xp:0, streak:0, lastActive:new Date().toISOString(), joinedAt:new Date().toISOString() });
          Router.navigate('home');
        }
      });
    }, 0);

    return html;
  }
};
