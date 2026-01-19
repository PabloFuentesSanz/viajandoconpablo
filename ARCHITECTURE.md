# 🏗️ Arquitectura del Proyecto

Este documento explica la arquitectura y las decisiones de diseño del blog de viajes de lujo.

## 📐 Arquitectura General

El proyecto sigue una **arquitectura híbrida** que combina:

1. **SSG (Static Site Generation)** para páginas de contenido
2. **SSR (Server-Side Rendering)** cuando sea necesario
3. **Componentes React** para interactividad
4. **Sanity CMS** como fuente de datos headless

```
┌─────────────────────────────────────────────────────────┐
│                    USUARIO (Browser)                     │
└─────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│                   VERCEL (Hosting)                       │
│  ┌────────────────────────────────────────────────────┐ │
│  │              Astro Application                     │ │
│  │  ┌──────────────┐  ┌──────────────┐              │ │
│  │  │  Static HTML │  │ React Islands│              │ │
│  │  │  (SEO-ready) │  │ (Interactive)│              │ │
│  │  └──────────────┘  └──────────────┘              │ │
│  └────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│              SANITY CMS (Content API)                    │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐       │
│  │  Countries │  │   Posts    │  │   Images   │       │
│  └────────────┘  └────────────┘  └────────────┘       │
└─────────────────────────────────────────────────────────┘
```

## 🗂️ Estructura de Carpetas

```
/
├── public/                 # Assets estáticos (favicon, imágenes)
├── sanity/
│   └── schemas/           # Schemas de Sanity CMS
│       ├── country.ts     # Schema de países
│       ├── post.ts        # Schema de posts
│       └── index.ts       # Exportación de schemas
├── src/
│   ├── components/        # Componentes React
│   │   ├── Hero.tsx       # Hero section con animaciones
│   │   ├── Hero.css
│   │   ├── PostCard.tsx   # Tarjeta de post
│   │   ├── PostCard.css
│   │   ├── TravelToolbox.tsx  # Widget de afiliados
│   │   ├── TravelToolbox.css
│   │   ├── Navigation.tsx # Navegación principal
│   │   ├── Navigation.css
│   │   ├── Footer.tsx     # Footer del sitio
│   │   └── Footer.css
│   ├── layouts/           # Layouts de Astro
│   │   └── BaseLayout.astro  # Layout base con SEO
│   ├── lib/               # Utilidades y configuración
│   │   └── sanity.ts      # Cliente Sanity + queries
│   ├── pages/             # Páginas (rutas)
│   │   ├── index.astro    # Home page
│   │   ├── blog/
│   │   │   ├── index.astro    # Lista de posts
│   │   │   └── [slug].astro   # Post individual
│   │   └── destino/
│   │       └── [slug].astro   # País individual
│   └── styles/
│       └── global.css     # Estilos globales + design system
├── astro.config.mjs       # Configuración de Astro
├── package.json
├── tsconfig.json
├── .env.example           # Template de variables de entorno
├── README.md              # Documentación principal
└── SETUP.md               # Guía de configuración
```

## 🎨 Sistema de Diseño

### Tokens de Diseño (CSS Custom Properties)

Todos los valores de diseño están centralizados en `src/styles/global.css`:

```css
:root {
  /* Tipografía */
  --font-serif: "Playfair Display";
  --font-sans: "Inter";

  /* Colores */
  --color-primary: hsl(25, 70%, 50%);
  --color-accent: hsl(200, 80%, 50%);

  /* Espaciado */
  --space-xs: 0.5rem;
  --space-sm: 1rem;
  /* ... */

  /* Transiciones */
  --transition-fast: 150ms;
  --transition-base: 300ms;
}
```

### Jerarquía Tipográfica

1. **Serif (Playfair Display)**: Títulos, headings, elementos destacados
2. **Sans-serif (Inter)**: Cuerpo de texto, navegación, UI

### Paleta de Colores

- **Primary**: Naranja cálido (viajes, aventura)
- **Accent**: Azul (confianza, profesionalismo)
- **Neutrales**: Escala de grises para texto y fondos

## 🔄 Flujo de Datos

### 1. Contenido en Sanity

```typescript
// Crear contenido en Sanity Studio
País → Post → Publicar
```

### 2. Fetch en Build Time

```typescript
// src/pages/index.astro
const posts = await sanityClient.fetch(QUERIES.featuredPosts);
```

### 3. Generación Estática

```typescript
// Astro genera HTML estático
export async function getStaticPaths() {
  const countries = await sanityClient.fetch(QUERIES.allCountries);
  return countries.map((country) => ({
    params: { slug: country.slug.current },
  }));
}
```

### 4. Hidratación de React

```astro
<!-- Solo componentes interactivos se hidratan -->
<Hero client:load />
<PostCard client:visible />
```

## 🎭 Patrones de Componentes

### Componentes de Astro (.astro)

- **Uso**: Páginas y layouts
- **Características**: SSG/SSR, sin JavaScript por defecto
- **Ejemplo**: `BaseLayout.astro`, `index.astro`

### Componentes de React (.tsx)

- **Uso**: Elementos interactivos
- **Características**: Animaciones, estado, eventos
- **Ejemplo**: `Hero.tsx`, `Navigation.tsx`

### Directivas de Cliente

```astro
client:load      → Hidrata inmediatamente
client:visible   → Hidrata cuando es visible
client:idle      → Hidrata cuando el navegador está idle
```

## 🗄️ Modelo de Datos (Sanity)

### Schema: Country

```typescript
{
  _type: 'country',
  name: string,
  slug: slug,
  description: text,
  heroImage: image,
  coordinates: {
    lat: number,
    lng: number
  }
}
```

### Schema: Post

```typescript
{
  _type: 'post',
  title: string,
  slug: slug,
  excerpt: text,
  mainImage: image,
  country: reference → Country,
  tags: ['top' | 'guide' | 'budget'],
  featured: boolean,
  publishedAt: datetime,
  body: portableText,
  coordinates: { lat, lng },
  bookingUrl: url,
  skyscannerUrl: url
}
```

### Relaciones

```
Country (1) ←→ (N) Posts
```

## 🚀 Optimizaciones de Rendimiento

### 1. Imágenes

- **Formato**: AVIF/WebP automático (Vercel)
- **CDN**: Sanity CDN para imágenes
- **Lazy Loading**: Nativo del navegador

### 2. JavaScript

- **Code Splitting**: Automático por Astro
- **Islands Architecture**: Solo componentes necesarios
- **Tree Shaking**: Eliminación de código no usado

### 3. CSS

- **Critical CSS**: Inline en `<head>`
- **Scoped Styles**: CSS modules por componente
- **Minificación**: Automática en build

### 4. Caching

- **Static Assets**: Cache infinito con hash
- **HTML**: Revalidación según necesidad
- **API Calls**: Sanity CDN con cache

## 🎬 Animaciones (Framer Motion)

### Principios

1. **Reveal on Scroll**: Elementos aparecen al hacer scroll
2. **Hover States**: Feedback visual en interacciones
3. **Page Transitions**: View Transitions API
4. **Parallax**: Efecto de profundidad en hero

### Configuración

```typescript
// Animación de entrada
initial={{ opacity: 0, y: 30 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.6 }}
```

## 🔍 SEO

### Meta Tags

- Title único por página
- Description personalizada
- Open Graph para redes sociales
- Twitter Cards
- Canonical URLs

### Sitemap

Generado automáticamente por `@astrojs/sitemap`

### Estructura

```html
<h1>Un solo H1 por página</h1>
<h2>Jerarquía correcta</h2>
<h3>Subsecciones</h3>
```

## 🔐 Variables de Entorno

```env
PUBLIC_SANITY_PROJECT_ID=xxx    # Público (client-side)
SANITY_API_TOKEN=xxx            # Privado (server-side)
```

**Importante**: Solo variables con `PUBLIC_` son accesibles en el cliente.

## 📦 Despliegue

### Vercel (Recomendado)

1. Conectar repositorio
2. Configurar variables de entorno
3. Deploy automático en cada push

### Build

```bash
npm run build
# → dist/ (archivos estáticos)
```

## 🧪 Extensibilidad

### Añadir un nuevo tipo de contenido

1. Crear schema en `sanity/schemas/`
2. Añadir al `index.ts`
3. Crear queries en `src/lib/sanity.ts`
4. Crear página en `src/pages/`

### Añadir una nueva página

1. Crear archivo en `src/pages/`
2. Usar `BaseLayout`
3. Fetch datos si es necesario

### Añadir un componente

1. Crear `.tsx` y `.css` en `src/components/`
2. Usar design tokens de `global.css`
3. Añadir animaciones con Framer Motion

## 🎯 Mejores Prácticas

1. **Usa design tokens** en lugar de valores hardcoded
2. **Componentes pequeños** y reutilizables
3. **TypeScript** para type safety
4. **Lazy loading** para componentes pesados
5. **Optimiza imágenes** antes de subir a Sanity
6. **Prueba en móvil** regularmente

## 📚 Referencias

- [Astro Docs](https://docs.astro.build)
- [Sanity Docs](https://www.sanity.io/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [View Transitions API](https://developer.chrome.com/docs/web-platform/view-transitions/)

---

**Última actualización**: Enero 2026
