# 🚀 Guía de Configuración Rápida

Esta guía te ayudará a configurar tu blog de viajes de lujo en minutos.

## 📋 Prerrequisitos

- Node.js 20.18.0 o superior
- npm o pnpm
- Cuenta en Sanity.io (gratis)
- Cuenta en Vercel (opcional, para despliegue)

## 🎯 Paso 1: Configurar Sanity CMS

### Opción A: Crear proyecto desde Sanity.io

1. Ve a [sanity.io/manage](https://sanity.io/manage)
2. Haz clic en "Create New Project"
3. Dale un nombre a tu proyecto (ej: "luxury-travel-blog")
4. Selecciona el dataset "production"
5. Copia el **Project ID** que aparece

### Opción B: Usar Sanity CLI

```bash
# Instalar Sanity CLI globalmente
npm install -g @sanity/cli

# Inicializar Sanity en una carpeta separada
mkdir sanity-studio
cd sanity-studio
sanity init

# Sigue las instrucciones:
# - Selecciona "Create new project"
# - Dale un nombre
# - Usa el dataset "production"
# - Selecciona "Clean project with no predefined schemas"
```

## 🔑 Paso 2: Configurar Variables de Entorno

1. Copia el archivo de ejemplo:

   ```bash
   cp .env.example .env
   ```

2. Edita `.env` y añade tu Project ID:
   ```env
   PUBLIC_SANITY_PROJECT_ID=tu-project-id-aqui
   PUBLIC_SANITY_DATASET=production
   ```

## 📝 Paso 3: Configurar Sanity Studio (Panel de Administración)

Si usaste la Opción B del Paso 1:

1. Copia los schemas a tu proyecto de Sanity:

   ```bash
   # Desde la raíz de este proyecto
   cp -r sanity/schemas/* ../sanity-studio/schemas/
   ```

2. Actualiza `sanity.config.ts` en tu proyecto de Sanity:

   ```typescript
   import { defineConfig } from "sanity";
   import { structureTool } from "sanity/structure";
   import { visionTool } from "@sanity/vision";
   import { schemaTypes } from "./schemas";

   export default defineConfig({
     name: "default",
     title: "Luxury Travel Blog",
     projectId: "tu-project-id",
     dataset: "production",
     plugins: [structureTool(), visionTool()],
     schema: {
       types: schemaTypes,
     },
   });
   ```

3. Ejecuta Sanity Studio:

   ```bash
   cd sanity-studio
   sanity dev
   ```

4. Abre [http://localhost:3333](http://localhost:3333) y empieza a crear contenido

## 🎨 Paso 4: Crear Contenido de Ejemplo

### Crear un País

1. En Sanity Studio, haz clic en "País" → "Create"
2. Rellena los campos:
   - **Nombre**: Japón
   - **Slug**: japon (se genera automáticamente)
   - **Descripción**: "Descubre la perfecta fusión entre tradición milenaria y modernidad futurista"
   - **Imagen Hero**: Sube una imagen de Japón
   - **Coordenadas**: Lat: 35.6762, Lng: 139.6503 (Tokio)
3. Haz clic en "Publish"

### Crear un Post

1. Haz clic en "Post" → "Create"
2. Rellena los campos:
   - **Título**: "Guía Definitiva para Visitar Tokio"
   - **Slug**: guia-definitiva-tokio
   - **Extracto**: "Todo lo que necesitas saber para tu primera visita a la capital japonesa"
   - **Imagen Principal**: Sube una imagen de Tokio
   - **País**: Selecciona "Japón"
   - **Etiquetas**: Selecciona "Top" y "Guía"
   - **Destacado**: Marca como true
   - **Fecha de Publicación**: Selecciona la fecha actual
   - **Contenido**: Escribe tu artículo
   - **Coordenadas**: Lat: 35.6762, Lng: 139.6503
   - **URL de Booking**: (opcional) Tu link de afiliado
   - **URL de Skyscanner**: (opcional) Tu link de afiliado
3. Haz clic en "Publish"

## 🚀 Paso 5: Ejecutar el Proyecto

```bash
# Desde la raíz del proyecto
npm run dev
```

Abre [http://localhost:4321](http://localhost:4321) en tu navegador.

## 🎯 Verificación

Deberías ver:

- ✅ La página de inicio con tu hero section
- ✅ El post destacado que creaste
- ✅ La sección de destinos con Japón
- ✅ La navegación funcionando

## 🐛 Solución de Problemas

### Error: "Cannot find module '@sanity/client'"

```bash
npm install
```

### Error: "PUBLIC_SANITY_PROJECT_ID is not defined"

- Verifica que el archivo `.env` existe
- Verifica que el Project ID es correcto
- Reinicia el servidor de desarrollo

### No aparece contenido

- Verifica que publicaste el contenido en Sanity Studio
- Verifica que el dataset es "production"
- Revisa la consola del navegador para errores

### Imágenes no cargan

- Verifica que las imágenes están subidas en Sanity
- Verifica que el Project ID en `.env` es correcto
- Las imágenes de Sanity pueden tardar unos segundos en procesarse

## 📚 Próximos Pasos

1. **Personaliza el diseño**: Edita `src/styles/global.css`
2. **Añade más contenido**: Crea más países y posts en Sanity
3. **Configura dominios**: Actualiza `site` en `astro.config.mjs`
4. **Despliega en Vercel**: Conecta tu repositorio

## 🆘 Ayuda

Si tienes problemas:

1. Revisa la [documentación de Astro](https://docs.astro.build)
2. Revisa la [documentación de Sanity](https://www.sanity.io/docs)
3. Abre un issue en el repositorio

---

**¡Feliz viaje! ✈️**
