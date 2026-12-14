# InfoVerne · Revista digital / blog comunitario

Aplicación híbrida con **Ionic 8 + Angular 17 (standalone)** para el módulo de Desarrollo de Aplicaciones Híbridas (2º DAM, IES Julio Verne).
Actividad **AE U3.1 – Desarrolla tu primera aplicación IONIC**.

- **Autor/a:** Ildefonso Guerrero
- **Repositorio:** https://github.com/IldefonsoGuerrero/InfoVerne.git
- **Estado:** funcional. Los datos y la autenticación son **simulados en local** (sin backend).

## Documentación del proyecto

Definida antes del desarrollo:

- [Definición del proyecto](docs/DEFINICION.md) · objetivo, público y requisitos
- [Wireframes / mockups](docs/wireframes) · diseño de las vistas
- [Mapa de navegación](docs/navegacion.md) · relación entre pantallas
- [Componentes por vista y servicios](docs/componentes-y-servicios.md)

## Puesta en marcha

Requisitos: Node.js 20 (recomendado para Angular 17; con 22/24 puede mostrar avisos) y el CLI de Ionic.

```bash
nvm use 20
npm install
npx ionic serve   # http://localhost:8100
```

Alternativa sin el CLI de Ionic: `npm run dev` (http://localhost:4200).

Cuenta de prueba: `lector@infoverne.es` / `123456` (también puedes registrarte).

## Pantallas (vistas)

| Ruta | Página | Qué hace |
|---|---|---|
| `/tabs/home` | `HomePage` | Portada: buscador, filtros por categoría, noticias en rejilla responsive, scroll infinito, pull-to-refresh |
| `/tabs/article/:id` | `ArticleDetailPage` | Lectura con barra de progreso, guardar, compartir, action sheet y "te puede interesar" con items deslizables |
| `/tabs/saved` | `SavedPage` | Mi lista de lectura (item-sliding: compartir / quitar) |
| `/tabs/notifications` | `NotificationsPage` | Avisos con badge "Nuevo", item-sliding, avisos en tiempo real simulados |
| `/tabs/profile` | `ProfilePage` | Perfil, toggles de modo oscuro y avisos, modal de edición, accordion de ayuda |
| `/login` | `LoginPage` | Entrar / Registrarme (formularios reactivos con validación) |

## Componentes Ionic usados

- **Layout y responsive:** `ion-grid`, `ion-row`, `ion-col` (`size`, `sizeMd`, `sizeXl`), `ion-split-pane`
- **Navegación:** `ion-menu`, `ion-menu-button`, `ion-tabs`, `ion-tab-bar`, `ion-back-button`, `ion-router-outlet`
- **Contenido:** `ion-card`, `ion-chip`, `ion-list`, `ion-item`, `ion-thumbnail`, `ion-avatar`, `ion-badge`, `ion-icon`, `ion-note`, `ion-skeleton-text`
- **Interacción:** `ion-item-sliding`, `ion-toggle`, `ion-searchbar`, `ion-segment`, `ion-refresher`, `ion-infinite-scroll`, `ion-fab`, `ion-accordion`, `ion-modal`
- **Formularios:** `ion-input` (+ `ion-input-password-toggle`), `ion-textarea`, `ion-select`
- **Feedback:** `ion-toast`, `ion-alert`, `ion-loading`, `ion-action-sheet`, `ion-progress-bar`

## Servicios (`src/app/core/services`)

- `ArticlesService` – listado, filtro, artículos guardados (signals + localStorage)
- `AuthService` – login / registro / perfil **simulados** en local
- `NotificationsService` – avisos, contador de no leídos y feed "en vivo"
- `SettingsService` – modo oscuro (clase `ion-palette-dark`) y avisos push
- `InteractionService` – toast, alert, loading y action sheet centralizados
- `IoniconsService` – registra solo los iconos usados
- `StorageService` – envoltorio seguro de localStorage

## Buenas prácticas aplicadas

- Componentes **standalone** con carga perezosa (`loadComponent`) y `withComponentInputBinding` para el parámetro `:id`
- Estado con **signals** / `computed`, formularios reactivos tipados
- Tema propio en `src/theme/variables.scss` (paleta del centro + color nuevo `favorito`) y modo oscuro por clase
- Guard (`guestGuard`), página 404, estados vacíos y accesibilidad (`aria-label`)
- Imágenes con `loading="lazy"` y fallback local
- Control de versiones con commits por bloques funcionales (`feat:`, `docs:`, `style:`, `chore:`)

## Notas

- Los datos son de ejemplo (`core/data/articles.data.ts`); las imágenes se cargan de `picsum.photos` (con fallback a `assets/images/default.webp`).
- La autenticación es una simulación: **no** guarda contraseñas de forma segura. Para producción, usa Firebase Auth u otra API.
