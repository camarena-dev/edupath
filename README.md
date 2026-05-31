# EduPath — Plataforma de Aprendizaje Adaptativo 📱

> Aplicación web progresiva (PWA) mobile-first para educación interactiva con seguimiento de progreso, cursos adaptativos y sistema de logros.

---

## 📋 Tabla de Contenidos

1. [Descripción del Proyecto](#descripción-del-proyecto)
2. [Público Dirigido](#público-dirigido)
3. [Financiamiento Necesario](#financiamiento-necesario)
4. [Características](#características)
5. [Requerimientos de Hardware](#requerimientos-de-hardware)
6. [Requerimientos de Software](#requerimientos-de-software)
7. [Arquitectura del Proyecto](#arquitectura-del-proyecto)
8. [Páginas de la App](#páginas-de-la-app)
9. [Base de Datos](#base-de-datos)
10. [API Externa](#api-externa)
11. [Instalación y Ejecución](#instalación-y-ejecución)
12. [Uso de la Aplicación](#uso-de-la-aplicación)
13. [Créditos](#créditos)

---

## Descripción del Proyecto

**EduPath** es una Progressive Web App (PWA) orientada a dispositivos móviles que permite a estudiantes de nivel básico e intermedio acceder a cursos interactivos en distintas materias. La aplicación opera sin conexión gracias al Service Worker y almacena el progreso localmente mediante IndexedDB.

Materias disponibles: Matemáticas, Ciencias Naturales, Historia de México, Gramática Española, Programación, Geografía, Inglés y Arte.

---

## Público Dirigido

| Segmento | Descripción |
|---|---|
| **Primario** | Estudiantes de educación básica y media superior (10–18 años) con acceso a smartphone |
| **Secundario** | Docentes que buscan recursos digitales complementarios para sus clases |
| **Terciario** | Adultos en proceso de alfabetización digital o actualización académica |
| **Institucional** | Escuelas públicas con limitado presupuesto tecnológico que requieren soluciones offline-first |

### Justificación del Público

- Según el INEGI (2023), el 88.6 % de la población mexicana de 6+ años usa smartphone, pero solo el 47.3 % tiene acceso estable a internet. EduPath responde a esta brecha con capacidad offline.
- El segmento de 12–18 años representa el grupo con mayor adopción de apps educativas en México (SEP, 2022).

---

## Financiamiento Necesario

### Estimación para Desarrollo Profesional (MVP a 6 meses)

| Rubro | Detalle | Costo Estimado (MXN) |
|---|---|---|
| **Desarrollo frontend** | 2 desarrolladores × 6 meses | $180,000 |
| **Diseño UX/UI** | 1 diseñador × 3 meses | $45,000 |
| **Backend + API** | Servidor Node.js, base de datos cloud | $36,000 |
| **Infraestructura** | Hosting, CDN, dominio (anual) | $12,000 |
| **Contenido académico** | Redacción y revisión por pedagogos | $30,000 |
| **QA y pruebas** | Testing en dispositivos reales | $15,000 |
| **Marketing inicial** | Redes sociales, instituciones | $18,000 |
| **Legal y constitución** | SAPI / REPSE, propiedad intelectual | $8,000 |
| **Imprevistos (10%)** | — | $34,400 |
| **TOTAL** | | **$378,400 MXN (~$19,000 USD)** |

### Fuentes de Financiamiento Recomendadas

- **INADEM / NAFIN**: Apoyos PYME para startups educativas mexicanas.
- **CONACYT / CONAHCYT**: Convocatorias de innovación tecnológica para proyectos con impacto social.
- **SEP – Fondo de Tecnología Educativa**: Alianzas con instituciones para piloto en escuelas.
- **Fondos internacionales**: UNESCO, BID Lab (innovación educativa en América Latina).
- **Modelo Freemium**: App gratuita con cursos premium para autofinanciamiento post-lanzamiento.

---

## Características

- ✅ 5 páginas con navegación intuitiva mediante barra inferior
- ✅ Base de datos local IndexedDB (sin servidor requerido)
- ✅ Integración con API externa (Quotable.io) para frases motivacionales
- ✅ Sistema de XP, niveles y racha de aprendizaje
- ✅ Quizzes interactivos con retroalimentación inmediata
- ✅ Modo offline completo con Service Worker (PWA)
- ✅ Búsqueda y filtrado de cursos por categoría
- ✅ Perfil de usuario editable con configuraciones persistentes
- ✅ Gráfica de actividad semanal

---

## Requerimientos de Hardware

### Dispositivo Mínimo (Usuario Final)

| Componente | Mínimo Requerido |
|---|---|
| **Procesador** | Dual-core 1.4 GHz (ARM Cortex-A53 o superior) |
| **RAM** | 2 GB |
| **Almacenamiento libre** | 80 MB (app + datos locales) |
| **Pantalla** | 4.5" con resolución mínima 720 × 1280 px |
| **Conectividad** | WiFi o datos móviles (solo para carga inicial y API de frases) |
| **Batería** | No aplica restricción específica |

### Dispositivo Recomendado

| Componente | Recomendado |
|---|---|
| **Procesador** | Octa-core 2.0 GHz |
| **RAM** | 4 GB |
| **Almacenamiento libre** | 200 MB |
| **Pantalla** | 6.0" Full HD+ (1080 × 2400 px) |
| **Conectividad** | WiFi 5 GHz o 4G LTE |

### Servidor (para despliegue institucional)

| Componente | Especificación |
|---|---|
| **CPU** | 2 vCPUs |
| **RAM** | 1 GB (solo archivos estáticos) |
| **Almacenamiento** | 5 GB SSD |
| **Ancho de banda** | 100 Mbps |
| **SO** | Ubuntu 22.04 LTS |

---

## Requerimientos de Software

### Entorno de Ejecución (Usuario Final)

| Componente | Versión Mínima | Recomendada |
|---|---|---|
| **Navegador móvil** | Chrome 80 / Firefox 75 / Safari 13 | Chrome 110+ / Safari 16+ |
| **Android** | 8.0 (Oreo) | 12.0 o superior |
| **iOS / iPadOS** | 13.0 | 16.0 o superior |
| **IndexedDB** | Soportado (nativo en todos los navegadores modernos) | — |
| **Service Worker** | Requerido para modo offline | — |

### Entorno de Desarrollo

| Herramienta | Versión | Propósito |
|---|---|---|
| **Node.js** | 18.x LTS | Servidor local de desarrollo |
| **npm** | 9.x | Gestión de dependencias |
| **Git** | 2.40+ | Control de versiones |
| **VS Code** | 1.85+ (recomendado) | Editor de código |
| **Live Server** | Extensión VS Code | Recarga en caliente |
| **Chrome DevTools** | Integrado | Debug y emulación móvil |

### Dependencias del Proyecto

| Dependencia | Tipo | Descripción |
|---|---|---|
| Google Fonts (Syne + DM Sans) | CDN | Tipografías |
| Quotable.io API | Externa | Frases motivacionales |
| IndexedDB (Web API) | Nativa | Base de datos local |
| Service Worker (Web API) | Nativa | Caché offline |

> **Nota**: No se requieren frameworks JS ni bundlers. La app usa Vanilla JS puro para máxima compatibilidad.

---

## Arquitectura del Proyecto

```
edupath/
├── index.html              # Punto de entrada PWA
├── manifest.json           # Configuración PWA
├── sw.js                   # Service Worker (cache offline)
├── README.md               # Documentación
└── src/
    ├── assets/
    │   └── styles.css      # Estilos globales (CSS custom properties)
    ├── db/
    │   └── database.js     # Capa de acceso a IndexedDB
    ├── api/
    │   └── quotes.js       # Integración API externa (Quotable.io)
    ├── components/
    │   └── router.js       # Sistema de navegación SPA
    ├── pages/
    │   ├── splash.js       # Pantalla de bienvenida
    │   ├── home.js         # Página principal
    │   ├── explore.js      # Explorar cursos
    │   ├── lessons.js      # Lecciones + detalle + quiz
    │   ├── progress.js     # Progreso y estadísticas
    │   └── profile.js      # Perfil y configuración
    └── app.js              # Punto de entrada JS
```

---

## Páginas de la App

| # | Página | Ruta Lógica | Descripción |
|---|---|---|---|
| 1 | **Splash / Onboarding** | (inicial) | Presentación de características, botón de entrada |
| 2 | **Inicio** | `home` | Saludo, estadísticas rápidas, frase del día (API), cursos recientes, reto diario |
| 3 | **Explorar** | `explore` | Búsqueda y filtrado por categoría de todos los cursos disponibles |
| 4 | **Lecciones** | `lessons` | Listado de lecciones del curso seleccionado + vista de detalle con quiz |
| 5 | **Progreso** | `progress` | Gráfica circular, estadísticas de XP/nivel/racha, actividad semanal |
| 6 | **Perfil** | `profile` | Edición de nombre, configuraciones, información de la app |

---

## Base de Datos

**Tecnología**: IndexedDB (Web API nativa, sin servidor)

### Colecciones (Object Stores)

| Store | Clave | Índices | Descripción |
|---|---|---|---|
| `users` | `id` (auto) | `email` (único) | Datos del usuario: nombre, XP, nivel, racha |
| `courses` | `id` (manual) | — | Catálogo de cursos disponibles |
| `progress` | `id` (auto) | `userId_lessonId` (único) | Lecciones completadas por usuario |
| `settings` | `key` | — | Configuraciones de la app (clave-valor) |
| `activity` | `id` (auto) | `date` | Registro de actividad para gráfica semanal |

### Modelo de Usuario

```json
{
  "id": 1,
  "name": "Estudiante",
  "email": "estudiante@edupath.app",
  "level": 3,
  "xp": 240,
  "streak": 5,
  "lastActive": "2026-05-31T10:30:00.000Z",
  "joinedAt": "2026-05-01T00:00:00.000Z"
}
```

---

## API Externa

**Servicio**: [Quotable.io](https://quotable.io)  
**Endpoint**: `https://api.quotable.io/random?tags=education|knowledge|inspirational`  
**Método**: GET  
**Autenticación**: Ninguna (API pública gratuita)

### Respuesta de ejemplo

```json
{
  "content": "La educación es el pasaporte al futuro.",
  "author": "Malcolm X",
  "tags": ["education", "inspirational"]
}
```

### Estrategia de fallback

Si la API no está disponible (sin conexión), se utiliza un banco de frases local en español con 8 citas predefinidas. El Service Worker también cachea la respuesta de la API para su uso posterior offline.

---

## Instalación y Ejecución

### Opción 1: Servidor local con Node.js

```bash
# Clonar repositorio
git clone https://github.com/TU_USUARIO/edupath.git
cd edupath

# Instalar servidor estático (una sola vez)
npm install -g serve

# Ejecutar
serve . -p 3000

# Abrir en navegador
# http://localhost:3000
```

### Opción 2: VS Code Live Server

1. Abrir carpeta `edupath/` en VS Code
2. Instalar extensión "Live Server" (Ritwick Dey)
3. Click derecho en `index.html` → "Open with Live Server"

### Opción 3: Python (sin instalación extra)

```bash
cd edupath
python3 -m http.server 8080
# Abrir http://localhost:8080
```

### Instalar como PWA en celular

1. Abrir la URL de la app en Chrome Mobile
2. Tocar el menú (⋮) → "Agregar a pantalla de inicio"
3. Confirmar instalación
4. La app se instala y funciona sin navegador visible

---

## Uso de la Aplicación

1. **Primera apertura**: Se muestra el onboarding con las características principales.
2. **Explorar cursos**: Usar la pestaña "Explorar" para buscar y filtrar por categoría.
3. **Tomar una lección**: Tocar cualquier curso → seleccionar lección → leer contenido → responder quiz.
4. **Marcar como completada**: Al finalizar la lección, tocar "Marcar como completada" para ganar XP.
5. **Ver progreso**: En la pestaña "Progreso" se visualizan estadísticas, nivel y actividad semanal.
6. **Personalizar perfil**: En "Perfil" se puede cambiar el nombre y gestionar configuraciones.

---

## Créditos

Desarrollado como proyecto académico de la carrera de **Ingeniería en Sistemas Computacionales**  
**Instituto Tecnológico de Ciudad Victoria (ITCV)** — 2026

| Rol | Nombre |
|---|---|
| Desarrollo Full Stack | Estudiante ITCV |
| Diseño UI/UX | Estudiante ITCV |
| Asesor Académico | Docente ITCV |

**Stack tecnológico**: HTML5, CSS3 (Custom Properties), JavaScript ES2022+, IndexedDB, Service Worker API, PWA

---

*Documento generado para entrega académica — Proyecto de Aplicación Móvil*
