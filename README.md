# FRANCESCO — Next.js + Sanity CMS

Base de desarrollo local para la web institucional de FRANCESCO. Incluye:
- Web pública en Next.js App Router.
- Sanity Studio integrado en `/studio`.
- Esquemas editables para marcas, locales, reseñas, promociones, galería y configuración general.
- Datos de demostración para que la portada pueda verse antes de conectar Sanity.
- Configuración centralizada mediante variables de entorno.

## 1. Requisitos

- Node.js LTS instalado.
- npm.
- Una cuenta gratuita de Sanity: https://www.sanity.io/

## 2. Ejecutar la web localmente

```bash
npm install
```

Copiar `.env.example` como `.env.local`. Para ver la portada con contenido de demostración, se puede dejar el proyecto de Sanity sin configurar.

```bash
npm run dev
```

Abrir http://localhost:3000

## 3. Conectar Sanity CMS

1. Crear un proyecto en https://www.sanity.io/manage.
2. Copiar el `Project ID`.
3. En `.env.local`, completar:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=tu_project_id_real
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-01-01
```

4. Reiniciar `npm run dev`.
5. Abrir http://localhost:3000/studio e iniciar sesión con la cuenta de Sanity.
6. Desde el Studio cargar las marcas, imágenes, links de menú y el resto del contenido.

El Studio usa el mismo esquema definido en `src/sanity/schemas`. No se incluye una cuenta ni un proyecto Sanity creado: eso debe pertenecer al cliente/propietario del sitio.

## 4. Estructura

```text
src/
  app/
    page.tsx                 # Portada pública
    layout.tsx
    globals.css
    studio/[[...tool]]/      # Sanity Studio
  components/
    Header.tsx
    Footer.tsx
  sanity/
    client.ts
    queries.ts
    schemas/
      brand.ts
      location.ts
      review.ts
      promotion.ts
      galleryItem.ts
      siteSettings.ts
```

## 5. Qué falta completar con el cliente

- Logos definitivos de las tres marcas.
- Fotografías reales.
- Direcciones, horarios y teléfonos de los locales.
- URLs de los menús online.
- Redes sociales y enlaces de contacto.
- Reseñas autorizadas y promociones vigentes.

Los textos e imágenes visibles sin configurar Sanity son contenido demostrativo. No representan información comercial confirmada.

## 6. Próximas etapas recomendadas

1. Confirmar identidad visual y cargar logos/fotografías.
2. Completar la portada con secciones de locales, reseñas, galería y redes conectadas al CMS.
3. Incorporar modal promocional administrable desde Sanity.
4. Ajustar SEO, analítica, accesibilidad y despliegue en Vercel.

## Nota sobre acceso al panel

`/studio` es el administrador de contenido de Sanity y requiere iniciar sesión con una cuenta autorizada por el proyecto. No es un sistema de usuarios propio ni un panel de gestión de pedidos.
