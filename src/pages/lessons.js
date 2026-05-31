// ── Lessons Page ──────────────────────────────────────────────────────────
const LessonsPage = {
  currentCourse: null,

  LESSONS_DATA: {
    'math-basics': {
      title: 'Matemáticas Básicas',
      desc: 'Domina los fundamentos de las matemáticas desde cero.',
      lessons: [
        { id:'mb-1', title:'Números naturales y enteros', duration:'10 min',
          body:`<h3>¿Qué son los números naturales?</h3><p>Los números naturales son aquellos que usamos para contar objetos: 1, 2, 3, 4, 5... Se llaman "naturales" porque surgen de manera intuitiva en la vida cotidiana.</p><h3>Números enteros</h3><p>Los números enteros incluyen los naturales, el cero y los números negativos: ...–3, –2, –1, 0, 1, 2, 3... Son esenciales para representar temperaturas, deudas, altitudes bajo el nivel del mar y muchas otras situaciones.</p>`,
          quiz: { q:'¿Cuál de estos NO es un número natural?', opts:['5','–3','100','1000'], correct:1 }
        },
        { id:'mb-2', title:'Suma y resta', duration:'12 min',
          body:`<h3>La suma</h3><p>La suma es la operación que combina dos o más cantidades en una sola. El resultado se llama <strong>suma</strong> o <strong>total</strong>. Ejemplo: 45 + 37 = 82.</p><h3>La resta</h3><p>La resta es la operación inversa a la suma. Nos indica cuánto queda al quitar una cantidad de otra. Ejemplo: 100 – 64 = 36.</p>`,
          quiz: { q:'¿Cuánto es 256 + 144?', opts:['380','390','400','410'], correct:2 }
        },
        { id:'mb-3', title:'Multiplicación y división', duration:'15 min',
          body:`<h3>Multiplicación</h3><p>La multiplicación es una suma repetida. 4 × 6 significa sumar 4 seis veces: 4+4+4+4+4+4 = 24.</p><h3>División</h3><p>La división es el proceso de repartir una cantidad en partes iguales. 24 ÷ 6 = 4 significa que 24 se puede dividir en 6 grupos de 4.</p>`,
          quiz: { q:'¿Cuánto es 9 × 7?', opts:['54','63','72','81'], correct:1 }
        },
        { id:'mb-4', title:'Fracciones', duration:'18 min',
          body:`<h3>¿Qué es una fracción?</h3><p>Una fracción representa una parte de un todo. Se escribe como numerador/denominador. El numerador indica las partes tomadas y el denominador las partes totales.</p>`,
          quiz: { q:'¿Cuánto es 1/2 + 1/4?', opts:['1/2','2/6','3/4','1/8'], correct:2 }
        },
      ]
    },
    'programming': {
      title: 'Intro a Programación',
      desc: 'Aprende los conceptos fundamentales de la programación.',
      lessons: [
        { id:'pr-1', title:'¿Qué es programar?', duration:'8 min',
          body:`<h3>Definición</h3><p>Programar es escribir instrucciones que una computadora puede entender y ejecutar. Es como dar indicaciones paso a paso para resolver un problema.</p><h3>Lenguajes de programación</h3><p>Los lenguajes de programación son formas de comunicarse con la computadora: Python, JavaScript, Java, C++, entre muchos otros.</p>`,
          quiz: { q:'¿Para qué sirve un lenguaje de programación?', opts:['Para hablar con personas','Para dar instrucciones a la computadora','Para diseñar páginas web únicamente','Para almacenar datos'], correct:1 }
        },
        { id:'pr-2', title:'Variables y tipos de datos', duration:'12 min',
          body:`<h3>Variables</h3><p>Una variable es un espacio en memoria donde guardamos información. En Python: <code>nombre = "Ana"</code> o <code>edad = 15</code>.</p><h3>Tipos de datos</h3><p>Los tipos principales son: <strong>entero</strong> (int), <strong>decimal</strong> (float), <strong>texto</strong> (string) y <strong>booleano</strong> (True/False).</p>`,
          quiz: { q:'¿Qué tipo de dato es "Hola mundo"?', opts:['int','float','string','boolean'], correct:2 }
        },
        { id:'pr-3', title:'Condicionales if/else', duration:'15 min',
          body:`<h3>Condicionales</h3><p>Los condicionales permiten que el programa tome decisiones. En Python:<br><code>if edad >= 18:<br>    print("Mayor de edad")<br>else:<br>    print("Menor de edad")</code></p>`,
          quiz: { q:'¿Qué hace el bloque else?', opts:['Se ejecuta siempre','Se ejecuta si la condición es True','Se ejecuta si la condición es False','Termina el programa'], correct:2 }
        },
      ]
    },
    'history-mexico': {
      title: 'Historia de México',
      desc: 'Explora los eventos que forjaron la identidad mexicana.',
      lessons: [
        { id:'hm-1', title:'Las civilizaciones prehispánicas', duration:'14 min',
          body:`<h3>Los aztecas</h3><p>El Imperio Azteca, o Mexica, fue una de las civilizaciones más poderosas de Mesoamérica. Su capital, Tenochtitlán, fue fundada en 1325 en un islote del lago Texcoco (hoy Ciudad de México).</p><h3>Los mayas</h3><p>Los mayas desarrollaron uno de los sistemas de escritura más complejos del continente, un calendario preciso y avanzados conocimientos astronómicos.</p>`,
          quiz: { q:'¿Cuál fue la capital del Imperio Azteca?', opts:['Chichén Itzá','Tenochtitlán','Teotihuacán','Tula'], correct:1 }
        },
        { id:'hm-2', title:'La Conquista Española (1519–1521)', duration:'16 min',
          body:`<h3>Hernán Cortés</h3><p>En 1519, Hernán Cortés llegó a las costas de Veracruz con una pequeña tropa. Gracias a alianzas con pueblos enemigos de los aztecas y a factores como las enfermedades, logró la caída de Tenochtitlán en 1521.</p>`,
          quiz: { q:'¿En qué año cayó Tenochtitlán?', opts:['1492','1519','1521','1531'], correct:2 }
        },
      ]
    }
  },

  _getDefaultLessons(course) {
    return [
      { id: course.id+'-l1', title:'Introducción al tema', duration:'10 min', body:'<p>Bienvenido a este curso. Aquí aprenderás los fundamentos esenciales del tema, con ejemplos prácticos y ejercicios.</p>', quiz:{ q:'¿Por qué es importante este tema?', opts:['No lo es','Amplía nuestro conocimiento','Es obligatorio','Ninguna'], correct:1 } },
      { id: course.id+'-l2', title:'Conceptos básicos', duration:'12 min', body:'<p>En esta lección exploraremos los conceptos más importantes que forman la base del tema.</p>', quiz:{ q:'¿Cuál es el primer paso para aprender algo nuevo?', opts:['Ignorarlo','Estudiar los fundamentos','Saltarse la teoría','Adivinar'], correct:1 } },
      { id: course.id+'-l3', title:'Aplicaciones prácticas', duration:'15 min', body:'<p>Veremos cómo aplicar lo aprendido en situaciones del mundo real con ejemplos concretos.</p>', quiz:{ q:'¿Para qué sirve la práctica?', opts:['Para nada','Para afianzar el conocimiento','Para pasar el tiempo','Para confundirse'], correct:1 } },
    ];
  },

  async render() {
    const courses = await EduDB.getAll('courses');
    const courseId = this.currentCourse || (courses[0]?.id);
    const course  = courses.find(c => c.id === courseId) || courses[0];
    if (!course) return '<div class="page"><p>No hay cursos disponibles.</p></div>';

    const user      = await EduDB.getOrCreateUser();
    const completed = await EduDB.getCompletedLessons(user.id);
    const data      = this.LESSONS_DATA[course.id];
    const lessons   = data ? data.lessons : this._getDefaultLessons(course);

    return `
      <div class="page">
        <div class="lesson-hero">
          <div style="font-size:32px;margin-bottom:8px;">${course.emoji}</div>
          <h2>${course.title}</h2>
          <p>${data?.desc || 'Aprende a tu ritmo con lecciones interactivas.'}</p>
          <div style="margin-top:12px;background:rgba(255,255,255,0.07);border-radius:8px;height:6px;overflow:hidden;">
            <div style="height:100%;width:${Math.round((completed.filter(id => lessons.some(l=>l.id===id)).length / lessons.length)*100)}%;background:var(--accent);border-radius:8px;transition:width 0.5s;"></div>
          </div>
          <div style="font-size:12px;color:var(--text-3);margin-top:6px;">${completed.filter(id => lessons.some(l=>l.id===id)).length} / ${lessons.length} lecciones completadas</div>
        </div>

        <div id="lessons-list">
          ${lessons.map((l, i) => `
            <div class="lesson-item" data-id="${l.id}" data-index="${i}">
              <div class="lesson-num ${completed.includes(l.id) ? 'done' : ''}">${completed.includes(l.id) ? '✓' : i+1}</div>
              <div class="lesson-info">
                <h4>${l.title}</h4>
                <p>⏱ ${l.duration}</p>
              </div>
              <span class="lesson-arrow">›</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  // Render lesson detail (called from event listener in app.js)
  async renderDetail(lessonId) {
    const courses = await EduDB.getAll('courses');
    let lesson = null;
    for (const c of courses) {
      const data = this.LESSONS_DATA[c.id];
      if (data) { lesson = data.lessons.find(l => l.id === lessonId); if (lesson) break; }
      else { lesson = this._getDefaultLessons(c).find(l => l.id === lessonId); if (lesson) break; }
    }
    if (!lesson) return;

    const user = await EduDB.getOrCreateUser();
    const completed = await EduDB.getCompletedLessons(user.id);
    const isDone = completed.includes(lessonId);

    Router.showContent(`
      <div class="lesson-detail">
        <button class="back-btn" id="back-btn">‹ Volver</button>
        <h1>${lesson.title}</h1>
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:16px;">
          <span style="font-size:12px;color:var(--text-3);">⏱ ${lesson.duration}</span>
          ${isDone ? '<span style="font-size:12px;color:var(--accent3);">✅ Completada</span>' : ''}
        </div>

        <div class="lesson-body">${lesson.body}</div>

        ${lesson.quiz ? `
        <div class="quiz-card">
          <h3>📝 Pregunta</h3>
          <p style="font-size:14px;color:var(--text-2);margin-bottom:14px;">${lesson.quiz.q}</p>
          <div id="quiz-opts">
            ${lesson.quiz.opts.map((o, i) => `
              <button class="quiz-option" data-idx="${i}">${String.fromCharCode(65+i)}. ${o}</button>
            `).join('')}
          </div>
          <div class="quiz-result" id="quiz-result"></div>
        </div>` : ''}

        ${!isDone ? `<button class="btn-primary mt-16" id="complete-btn">Marcar como completada ✓</button>` : ''}
      </div>
    `);

    document.getElementById('back-btn')?.addEventListener('click', () => {
      Router.navigate('lessons', false);
    });

    // Quiz logic
    if (lesson.quiz) {
      document.getElementById('quiz-opts')?.addEventListener('click', async (e) => {
        const btn = e.target.closest('.quiz-option');
        if (!btn || btn.disabled) return;

        const idx     = parseInt(btn.dataset.idx);
        const correct = lesson.quiz.correct;
        const opts    = document.querySelectorAll('.quiz-option');
        opts.forEach(o => { o.disabled = true; });

        btn.classList.add(idx === correct ? 'correct' : 'wrong');
        opts[correct].classList.add('correct');

        const resultEl = document.getElementById('quiz-result');
        if (resultEl) {
          resultEl.textContent = idx === correct ? '¡Correcto! 🎉 +10 XP' : `Incorrecto. La respuesta era: ${lesson.quiz.opts[correct]}`;
          resultEl.style.color = idx === correct ? 'var(--accent3)' : '#f76464';
          if (idx === correct) {
            const u = await EduDB.get('users', user.id);
            await EduDB.put('users', { ...u, xp: (u?.xp || 0) + 10 });
          }
        }
      });
    }

    document.getElementById('complete-btn')?.addEventListener('click', async () => {
      await EduDB.markLessonComplete(user.id, lessonId);
      Router.navigate('lessons', false);
    });
  }
};
