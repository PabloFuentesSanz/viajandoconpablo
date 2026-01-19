# ⚡ Quick Start Guide

¡Empieza en 5 minutos!

## 🎯 Opción 1: Desarrollo Local (Sin Sanity)

Si solo quieres ver el diseño y la estructura:

```bash
# 1. Instalar dependencias (ya hecho)
npm install

# 2. Iniciar servidor de desarrollo
npm run dev

# 3. Abrir en el navegador
# http://localhost:4321
```

**Nota**: Sin Sanity configurado, verás la estructura pero sin contenido dinámico.

## 🎯 Opción 2: Con Sanity CMS (Recomendado)

### Paso 1: Crear Proyecto en Sanity

Ve a [sanity.io/manage](https://sanity.io/manage) y:

1. Crea una cuenta (gratis)
2. Crea un nuevo proyecto
3. Copia el **Project ID**

### Paso 2: Configurar Variables

```bash
# Copia el template
cp .env.example .env

# Edita .env y añade tu Project ID
# PUBLIC_SANITY_PROJECT_ID=tu-project-id-aqui
```

### Paso 3: Configurar Sanity Studio

```bash
# Instalar Sanity CLI
npm install -g @sanity/cli

# Crear carpeta para el studio
mkdir sanity-studio
cd sanity-studio

# Inicializar Sanity
sanity init

# Selecciona:
# - Tu proyecto existente
# - Dataset: production
# - Clean project
```

### Paso 4: Copiar Schemas

```bash
# Desde la raíz del proyecto
cp -r sanity/schemas/* sanity-studio/schemas/
```

### Paso 5: Actualizar sanity.config.ts

```typescript
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemas";

export default defineConfig({
  name: "default",
  title: "Luxury Travel Blog",
  projectId: "TU-PROJECT-ID",
  dataset: "production",
  plugins: [structureTool(), visionTool()],
  schema: {
    types: schemaTypes,
  },
});
```

### Paso 6: Iniciar Todo

```bash
# Terminal 1: Sanity Studio
cd sanity-studio
sanity dev
# → http://localhost:3333

# Terminal 2: Astro
cd ..
npm run dev
# → http://localhost:4321
```

## 📝 Crear Contenido de Ejemplo

### En Sanity Studio (localhost:3333):

1. **Crear un País**:
   - Nombre: "Japón"
   - Slug: "japon"
   - Descripción: "Tradición y modernidad en perfecta armonía"
   - Sube una imagen
   - Coordenadas: 35.6762, 139.6503
   - Publish

2. **Crear un Post**:
   - Título: "10 Días en Japón: Guía Completa"
   - Slug: "10-dias-japon"
   - Extracto: "Todo lo que necesitas para tu viaje perfecto"
   - Sube una imagen
   - País: Selecciona "Japón"
   - Tags: "top", "guide"
   - Destacado: ✓
   - Fecha: Hoy
   - Contenido: Escribe tu artículo
   - Publish

## ✅ Verificación

Visita [http://localhost:4321](http://localhost:4321) y deberías ver:

- ✅ Hero section con imagen
- ✅ Tu post destacado
- ✅ Sección de destinos con Japón
- ✅ Navegación funcionando
- ✅ Footer

## 🎨 Personalización Rápida

### Cambiar Colores

Edita `src/styles/global.css`:

```css
:root {
  --color-primary: hsl(25, 70%, 50%); /* Tu color principal */
  --color-accent: hsl(200, 80%, 50%); /* Tu color de acento */
}
```

### Cambiar Textos

Edita `src/pages/index.astro`:

```astro
<Hero
  title="Tu Título Aquí"
  subtitle="Tu subtítulo aquí"
  ...
/>
```

### Cambiar Logo

Edita `src/components/Navigation.tsx`:

```tsx
<span className="nav-logo-icon">🌍</span>  {/* Tu emoji/icono */}
<span className="nav-logo-text">Tu Marca</span>
```

## 🚀 Despliegue Rápido en Vercel

```bash
# 1. Instalar Vercel CLI
npm i -g vercel

# 2. Desplegar
vercel

# 3. Configurar variables de entorno en Vercel
# Dashboard → Settings → Environment Variables
# PUBLIC_SANITY_PROJECT_ID = tu-project-id
```

## 🆘 Problemas Comunes

### "Cannot find module '@sanity/client'"

```bash
npm install
```

### "No content showing"

- Verifica que publicaste el contenido en Sanity
- Verifica el Project ID en `.env`
- Reinicia el servidor (`Ctrl+C` y `npm run dev`)

### "Port already in use"

```bash
# Cambiar puerto
npm run dev -- --port 3000
```

### Imágenes no cargan

- Espera unos segundos (Sanity procesa las imágenes)
- Verifica que subiste las imágenes en Sanity
- Verifica el Project ID

## 📚 Siguiente Nivel

Una vez que todo funciona:

1. Lee [ARCHITECTURE.md](./ARCHITECTURE.md) para entender la estructura
2. Lee [SETUP.md](./SETUP.md) para configuración avanzada
3. Lee [README.md](./README.md) para documentación completa

## 💡 Tips

- **Usa imágenes de alta calidad** (min 1920px de ancho)
- **Escribe buenos extractos** (para SEO)
- **Usa las etiquetas** para organizar contenido
- **Marca posts como destacados** para la home
- **Añade coordenadas** para mapas

---

**¿Listo? ¡Empieza tu aventura! ✈️**
