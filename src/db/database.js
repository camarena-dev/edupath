// ── EduPath Database (IndexedDB) ──────────────────────────────────────────
const DB_NAME    = 'EduPathDB';
const DB_VERSION = 1;
let db = null;

const EduDB = {
  async init() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);

      req.onupgradeneeded = (e) => {
        const d = e.target.result;

        // Users store
        if (!d.objectStoreNames.contains('users')) {
          const us = d.createObjectStore('users', { keyPath: 'id', autoIncrement: true });
          us.createIndex('email', 'email', { unique: true });
        }

        // Courses store
        if (!d.objectStoreNames.contains('courses')) {
          d.createObjectStore('courses', { keyPath: 'id' });
        }

        // Progress store
        if (!d.objectStoreNames.contains('progress')) {
          const ps = d.createObjectStore('progress', { keyPath: 'id', autoIncrement: true });
          ps.createIndex('userId_lessonId', ['userId', 'lessonId'], { unique: true });
        }

        // Settings store
        if (!d.objectStoreNames.contains('settings')) {
          d.createObjectStore('settings', { keyPath: 'key' });
        }

        // Activity log store
        if (!d.objectStoreNames.contains('activity')) {
          const as = d.createObjectStore('activity', { keyPath: 'id', autoIncrement: true });
          as.createIndex('date', 'date');
        }
      };

      req.onsuccess  = (e) => { db = e.target.result; resolve(db); };
      req.onerror    = () => reject(req.error);
    });
  },

  // ── Generic CRUD ─────────────────────────────────────────────────────────
  _tx(store, mode) { return db.transaction(store, mode).objectStore(store); },

  async get(store, key) {
    return new Promise((res, rej) => {
      const req = this._tx(store, 'readonly').get(key);
      req.onsuccess = () => res(req.result);
      req.onerror   = () => rej(req.error);
    });
  },

  async getAll(store) {
    return new Promise((res, rej) => {
      const req = this._tx(store, 'readonly').getAll();
      req.onsuccess = () => res(req.result);
      req.onerror   = () => rej(req.error);
    });
  },

  async put(store, value) {
    return new Promise((res, rej) => {
      const req = this._tx(store, 'readwrite').put(value);
      req.onsuccess = () => res(req.result);
      req.onerror   = () => rej(req.error);
    });
  },

  async delete(store, key) {
    return new Promise((res, rej) => {
      const req = this._tx(store, 'readwrite').delete(key);
      req.onsuccess = () => res(true);
      req.onerror   = () => rej(req.error);
    });
  },

  // ── User helpers ──────────────────────────────────────────────────────────
  async getOrCreateUser() {
    let user = await this.get('users', 1);
    if (!user) {
      user = {
        id: 1,
        name: 'Estudiante',
        email: 'estudiante@edupath.app',
        level: 1,
        xp: 0,
        streak: 0,
        lastActive: new Date().toISOString(),
        joinedAt: new Date().toISOString()
      };
      await this.put('users', user);
    }
    return user;
  },

  async updateUser(patch) {
    const user = await this.getOrCreateUser();
    const updated = { ...user, ...patch };
    await this.put('users', updated);
    return updated;
  },

  // ── Progress helpers ──────────────────────────────────────────────────────
  async markLessonComplete(userId, lessonId) {
    const existing = await this._getByIndex('progress', 'userId_lessonId', [userId, lessonId]);
    const record = existing || { userId, lessonId };
    record.completedAt = new Date().toISOString();
    record.completed = true;
    await this.put('progress', record);

    // Award XP
    const user = await this.get('users', userId);
    const newXp = (user.xp || 0) + 20;
    const newLevel = Math.floor(newXp / 100) + 1;
    await this.put('users', { ...user, xp: newXp, level: newLevel });

    // Log activity
    await this.put('activity', {
      userId, lessonId,
      date: new Date().toISOString().split('T')[0],
      type: 'lesson_complete'
    });
  },

  async getCompletedLessons(userId) {
    const all = await this.getAll('progress');
    return all.filter(p => p.userId === userId && p.completed).map(p => p.lessonId);
  },

  async _getByIndex(store, indexName, key) {
    return new Promise((res, rej) => {
      const tx  = db.transaction(store, 'readonly');
      const req = tx.objectStore(store).index(indexName).get(key);
      req.onsuccess = () => res(req.result);
      req.onerror   = () => rej(req.error);
    });
  },

  // ── Settings helpers ──────────────────────────────────────────────────────
  async getSetting(key, fallback = null) {
    const rec = await this.get('settings', key);
    return rec ? rec.value : fallback;
  },

  async setSetting(key, value) {
    await this.put('settings', { key, value });
  },

  // ── Activity / streak ────────────────────────────────────────────────────
  async getWeekActivity() {
    const days = [];
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      days.push(d.toISOString().split('T')[0]);
    }

    const all = await this.getAll('activity');
    return days.map(date => ({
      date,
      count: all.filter(a => a.date === date).length
    }));
  },

  // ── Seed data ─────────────────────────────────────────────────────────────
  async seedCourses() {
    const existing = await this.getAll('courses');
    if (existing.length > 0) return;

    const courses = [
      { id: 'math-basics',     title: 'Matemáticas Básicas',   emoji: '🔢', category: 'matematicas', lessons: 8,  difficulty: 'Básico',      color: '#7c6ff7' },
      { id: 'science-intro',   title: 'Ciencias Naturales',    emoji: '🌱', category: 'ciencias',    lessons: 6,  difficulty: 'Básico',      color: '#5fe3b0' },
      { id: 'history-mexico',  title: 'Historia de México',    emoji: '🏛️', category: 'historia',    lessons: 10, difficulty: 'Intermedio',  color: '#f7a26f' },
      { id: 'spanish-grammar', title: 'Gramática Española',    emoji: '📝', category: 'lenguaje',    lessons: 7,  difficulty: 'Básico',      color: '#f76464' },
      { id: 'programming',     title: 'Intro a Programación',  emoji: '💻', category: 'tecnologia',  lessons: 9,  difficulty: 'Intermedio',  color: '#7c6ff7' },
      { id: 'geography',       title: 'Geografía Mundial',     emoji: '🌍', category: 'geografia',   lessons: 5,  difficulty: 'Básico',      color: '#5fe3b0' },
      { id: 'english-basics',  title: 'Inglés para Principiantes', emoji: '🗣️', category: 'idiomas', lessons: 12, difficulty: 'Básico',    color: '#f7a26f' },
      { id: 'art-creativity',  title: 'Arte y Creatividad',    emoji: '🎨', category: 'arte',        lessons: 6,  difficulty: 'Fácil',       color: '#f76464' },
    ];

    for (const c of courses) await this.put('courses', c);
  }
};
