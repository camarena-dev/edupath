// ── EduPath Router ────────────────────────────────────────────────────────
const Router = {
  currentPage: null,
  history: [],

  pages: {
    home:     () => HomePage.render(),
    explore:  () => ExplorePage.render(),
    lessons:  () => LessonsPage.render(),
    progress: () => ProgressPage.render(),
    profile:  () => ProfilePage.render(),
  },

  nav: null,
  container: null,

  init() {
    this.nav       = document.getElementById('bottom-nav');
    this.container = document.getElementById('page-container');

    // Nav click events
    this.nav.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const page = btn.dataset.page;
        this.navigate(page);
      });
    });
  },

  async navigate(page, pushHistory = true) {
    if (this.currentPage === page) return;

    if (pushHistory && this.currentPage) {
      this.history.push(this.currentPage);
    }

    // Update nav active state
    this.nav.querySelectorAll('.nav-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.page === page);
    });

    this.currentPage = page;

    // Render page
    if (this.pages[page]) {
      this.container.innerHTML = '';
      const content = await this.pages[page]();
      if (content) this.container.innerHTML = content;
    }

    this.container.scrollTop = 0;
  },

  showNav() { this.nav.classList.remove('hidden'); },
  hideNav() { this.nav.classList.add('hidden'); },

  goBack() {
    if (this.history.length > 0) {
      const prev = this.history.pop();
      this.navigate(prev, false);
    }
  },

  // Show custom content (e.g. lesson detail) without changing nav
  showContent(html) {
    this.container.innerHTML = html;
    this.container.scrollTop = 0;
  }
};
