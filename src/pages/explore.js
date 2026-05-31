// ── Explore Page ──────────────────────────────────────────────────────────
const ExplorePage = {
  allCourses: [],
  activeCategory: 'todos',

  async render() {
    this.allCourses = await EduDB.getAll('courses');

    const categories = ['todos', 'matematicas', 'ciencias', 'historia', 'lenguaje', 'tecnologia', 'idiomas', 'arte', 'geografia'];

    const html = `
      <div class="page">
        <div class="page-header">
          <h1>Explorar</h1>
          <p class="text-sm mt-8">Descubre nuevos cursos y temas</p>
        </div>

        <div class="search-wrap">
          <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input class="search-input" id="search-input" placeholder="Buscar cursos..." type="search" autocomplete="off" />
        </div>

        <div class="category-chips" id="category-chips">
          ${categories.map(c => `
            <div class="chip${c === 'todos' ? ' active' : ''}" data-cat="${c}">
              ${this._catLabel(c)}
            </div>
          `).join('')}
        </div>

        <div id="courses-list">
          ${this._renderCourseList(this.allCourses)}
        </div>
      </div>
    `;

    setTimeout(() => this._attachListeners(), 0);
    return html;
  },

  _catLabel(c) {
    const map = { todos:'Todos', matematicas:'🔢 Matemáticas', ciencias:'🌱 Ciencias', historia:'🏛️ Historia', lenguaje:'📝 Lenguaje', tecnologia:'💻 Tech', idiomas:'🗣️ Idiomas', arte:'🎨 Arte', geografia:'🌍 Geografía' };
    return map[c] || c;
  },

  _badgeHtml(c) {
    const badges = { 'english-basics':'pop', 'programming':'hot', 'science-intro':'new', 'art-creativity':'new' };
    const labels = { pop:'Popular', hot:'Tendencia', new:'Nuevo' };
    const cls    = badges[c.id];
    if (!cls) return '';
    return `<span class="badge badge-${cls}">${labels[cls]}</span>`;
  },

  _renderCourseList(courses) {
    if (courses.length === 0) return `
      <div class="empty-state">
        <div class="emoji">🔍</div>
        <p>No se encontraron cursos</p>
      </div>`;

    return courses.map(c => `
      <div class="course-list-item" data-id="${c.id}">
        <div class="icon-wrap" style="background:${c.color}22;">
          <span>${c.emoji}</span>
        </div>
        <div class="info">
          <h4>${c.title}</h4>
          <p>${c.lessons} lecciones · ${c.difficulty}</p>
        </div>
        ${this._badgeHtml(c)}
      </div>
    `).join('');
  },

  _attachListeners() {
    // Search
    document.getElementById('search-input')?.addEventListener('input', (e) => {
      this._filter(e.target.value, this.activeCategory);
    });

    // Category chips
    document.getElementById('category-chips')?.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      this.activeCategory = chip.dataset.cat;
      const query = document.getElementById('search-input')?.value || '';
      this._filter(query, this.activeCategory);
    });

    // Course click
    document.getElementById('courses-list')?.addEventListener('click', (e) => {
      const item = e.target.closest('.course-list-item');
      if (!item) return;
      LessonsPage.currentCourse = item.dataset.id;
      Router.navigate('lessons');
    });
  },

  _filter(query, category) {
    let filtered = this.allCourses;
    if (category !== 'todos') {
      filtered = filtered.filter(c => c.category === category);
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      filtered = filtered.filter(c => c.title.toLowerCase().includes(q) || c.category.toLowerCase().includes(q));
    }
    const list = document.getElementById('courses-list');
    if (list) list.innerHTML = this._renderCourseList(filtered);

    // Re-attach course click listeners
    document.getElementById('courses-list')?.addEventListener('click', (e) => {
      const item = e.target.closest('.course-list-item');
      if (!item) return;
      LessonsPage.currentCourse = item.dataset.id;
      Router.navigate('lessons');
    });
  }
};
