// ── EduPath API — Quotes + Fallback ──────────────────────────────────────
// Uses quotable.io (API externa) with local fallback

const QuotesAPI = {
  ENDPOINT: 'https://api.quotable.io/random?tags=education|knowledge|inspirational',

  // Fallback quotes (si la API no está disponible / sin conexión)
  FALLBACK: [
    { content: 'La educación es el arma más poderosa que puedes usar para cambiar el mundo.', author: 'Nelson Mandela' },
    { content: 'El aprendizaje es un tesoro que seguirá a su dueño a todas partes.', author: 'Proverbio Chino' },
    { content: 'Dime y lo olvido. Enséñame y lo recuerdo. Involúcrame y lo aprendo.', author: 'Benjamin Franklin' },
    { content: 'La mente no es un vaso por llenar, sino un fuego por encender.', author: 'Plutarco' },
    { content: 'Invierte en tu conocimiento, que siempre genera los mejores intereses.', author: 'Benjamin Franklin' },
    { content: 'El éxito es la suma de pequeños esfuerzos repetidos día tras día.', author: 'Robert Collier' },
    { content: 'No importa lo lento que vayas mientras no te detengas.', author: 'Confucio' },
    { content: 'Cada experto fue alguna vez un principiante.', author: 'Helen Hayes' },
  ],

  async fetchQuote() {
    try {
      const controller = new AbortController();
      const timeout    = setTimeout(() => controller.abort(), 5000);

      const res  = await fetch(this.ENDPOINT, { signal: controller.signal });
      clearTimeout(timeout);

      if (!res.ok) throw new Error('API error');
      const data = await res.json();

      return {
        content: data.content,
        author:  data.author,
        source:  'api'   // indica que vino de la API externa
      };
    } catch {
      // Sin conexión: usar fallback local
      const q = this.FALLBACK[Math.floor(Math.random() * this.FALLBACK.length)];
      return { ...q, source: 'local' };
    }
  },

  // Cache para no repetir la misma frase en la misma sesión
  _cache: null,
  async getQuote(forceRefresh = false) {
    if (!forceRefresh && this._cache) return this._cache;
    this._cache = await this.fetchQuote();
    return this._cache;
  }
};
