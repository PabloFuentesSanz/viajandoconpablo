# 🌍 Luxury Travel Blog

Un blog de viajes premium inspirado en el diseño de Bellevoire, construido con **Astro**, **React**, y **Sanity CMS**.

## ✨ Características

- 🎨 **Diseño Premium**: Inspirado en Bellevoire con tipografías elegantes (Playfair Display + Inter)
- 🚀 **Alto Rendimiento**: SSR con Astro y optimización de imágenes
- 📱 **Responsive**: Diseño adaptable a todos los dispositivos
- 🎬 **Animaciones Suaves**: Framer Motion para transiciones y efectos parallax
- 🗺️ **Organización por Países**: Estructura jerárquica de destinos
- 💼 **Monetización**: Integración de afiliados (Booking.com, Skyscanner)
- 📍 **Mapas Interactivos**: Coordenadas y enlaces a Google Maps
- 🔍 **SEO Optimizado**: Meta tags, Open Graph, y sitemap automático
- ✨ **View Transitions**: Transiciones fluidas entre páginas

## 🛠️ Stack Tecnológico

- **Framework**: [Astro](https://astro.build) v4
- **UI Library**: [React](https://react.dev) v19
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **CMS**: [Sanity](https://www.sanity.io)
- **Deployment**: [Vercel](https://vercel.com)
- **Styling**: Vanilla CSS con Custom Properties
- **Fonts**: Google Fonts (Playfair Display, Inter)

## 📁 Estructura del Proyecto

```
/
├── public/              # Assets estáticos
├── sanity/
│   └── schemas/         # Esquemas de Sanity
│       ├── country.ts   # Schema de países
│       ├── post.ts      # Schema de posts
│       └── index.ts     # Exportación de schemas
├── src/
│   ├── components/      # Componentes React
│   │   ├── Hero.tsx
│   │   ├── PostCard.tsx
│   │   └── TravelToolbox.tsx
│   ├── layouts/         # Layouts de Astro
│   │   └── BaseLayout.astro
│   ├── lib/             # Utilidades y configuración
│   │   └── sanity.ts    # Cliente y queries de Sanity
│   ├── pages/           # Páginas de Astro
│   │   └── index.astro  # Página principal
│   └── styles/          # Estilos globales
│       └── global.css
├── astro.config.mjs     # Configuración de Astro
├── package.json
└── tsconfig.json
```

## 🚀 Inicio Rápido

### 1. Instalar Dependencias

```bash
npm install
```

### 2. Configurar Sanity

#### Opción A: Crear un nuevo proyecto de Sanity

1. Ve a [sanity.io](https://www.sanity.io) y crea una cuenta
2. Crea un nuevo proyecto
3. Copia el **Project ID** y el **Dataset** (normalmente "production")

#### Opción B: Usar Sanity CLI

```bash
npm install -g @sanity/cli
sanity init
```

### 3. Configurar Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto:

```bash
cp .env.example .env
```

Edita `.env` y añade tus credenciales de Sanity:

```env
PUBLIC_SANITY_PROJECT_ID=tu-project-id
PUBLIC_SANITY_DATASET=production
```

### 4. Configurar Sanity Studio (Opcional)

Si quieres un panel de administración visual:

```bash
npm install -g @sanity/cli
cd sanity
sanity init
# Selecciona tu proyecto existente
# Copia los schemas desde /sanity/schemas
```

### 5. Ejecutar el Proyecto

```bash
npm run dev
```

Abre [http://localhost:4321](http://localhost:4321) en tu navegador.

## 📝 Schemas de Sanity

### Country (País)

```typescript
{
  name: string; // Nombre del país
  slug: slug; // URL amigable
  description: text; // Descripción breve
  heroImage: image; // Imagen principal
  coordinates: {
    // Coordenadas GPS
    lat: number;
    lng: number;
  }
}
```

### Post (Entrada de Blog)

```typescript
{
  title: string; // Título del post
  slug: slug; // URL amigable
  excerpt: text; // Resumen
  mainImage: image; // Imagen principal
  country: reference; // Referencia al país
  tags: array; // ['top', 'guide', 'budget']
  featured: boolean; // Destacado en home
  publishedAt: datetime; // Fecha de publicación
  body: array; // Contenido (Portable Text)
  coordinates: {
    // Coordenadas GPS
    lat: number;
    lng: number;
  }
  bookingUrl: url; // Link de afiliado Booking
  skyscannerUrl: url; // Link de afiliado Skyscanner
}
```

## 🎨 Personalización

### Colores

Edita las variables CSS en `src/styles/global.css`:

```css
:root {
  --color-primary: hsl(25, 70%, 50%);
  --color-accent: hsl(200, 80%, 50%);
  /* ... más colores */
}
```

### Tipografías

Las fuentes se importan desde Google Fonts. Para cambiarlas, edita:

1. La URL de importación en `src/styles/global.css`
2. Las variables `--font-serif` y `--font-sans`

### Animaciones

Los componentes React usan Framer Motion. Personaliza las animaciones en cada componente.

## 🚢 Despliegue

### Vercel (Recomendado)

1. Conecta tu repositorio a Vercel
2. Configura las variables de entorno en Vercel:
   - `PUBLIC_SANITY_PROJECT_ID`
   - `PUBLIC_SANITY_DATASET`
3. Despliega automáticamente

```bash
npm run build
```

### Otros Proveedores

El proyecto usa el adaptador de Vercel, pero puedes cambiarlo:

```bash
npx astro add netlify  # Para Netlify
npx astro add cloudflare  # Para Cloudflare
```

## 📚 Recursos

- [Documentación de Astro](https://docs.astro.build)
- [Documentación de Sanity](https://www.sanity.io/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [Inspiración: Bellevoire](https://bellevoire.framer.website)

## 🎯 Próximos Pasos

1. **Configurar Sanity Studio**: Instala y configura el panel de administración
2. **Crear Contenido**: Añade países y posts desde Sanity
3. **Personalizar Diseño**: Ajusta colores, tipografías y espaciados
4. **Añadir Páginas**: Crea páginas para países individuales y posts
5. **Optimizar SEO**: Añade meta descriptions personalizadas
6. **Configurar Analytics**: Integra Google Analytics o Vercel Analytics

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Por favor, abre un issue o pull request.

## 📄 Licencia

MIT

---

**Hecho con ❤️ y ☕ para viajeros apasionados**
