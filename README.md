# BarberLanding Kit

Landing page premium para barberías locales construida con Astro, Tailwind CSS y JavaScript ligero. No usa backend, base de datos, login ni pagos. Toda la información editable del cliente vive en `src/data/business.json`.

## Instalar

```bash
npm install
```

## Correr local

```bash
npm run dev
```

Astro mostrará una URL local, normalmente `http://localhost:4321`.

## Editar datos del cliente

Actualiza `src/data/business.json` para cambiar:

- Nombre, slogan y descripción.
- WhatsApp, dirección, Google Maps y redes sociales.
- Horarios.
- Servicios, precios y descripciones.
- Promoción activa.
- Barberos.
- Imágenes de galería.

Las imágenes se referencian desde `public/images`. Para duplicar la plantilla a otro cliente, reemplaza estos archivos:

```text
public/images/hero.webp
public/images/logo.webp
public/images/gallery/
public/images/barbers/
```

El formato recomendado es WebP. Mantén rutas absolutas desde `public`, por ejemplo `/images/gallery/tools.webp`.

## Compilar

```bash
npm run build
```

La salida estática se genera en `dist/`.

## Vista previa de producción

```bash
npm run preview
```

## Desplegar en Cloudflare Pages

1. Sube el proyecto a un repositorio Git.
2. En Cloudflare Pages, crea un proyecto conectado al repo.
3. Configura:
   - Framework preset: `Astro`
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Despliega.

No se requieren variables de entorno porque la página es 100% estática.

## Personalización rápida

- Paleta principal: `tailwind.config.mjs`
- Estilos globales: `src/styles/global.css`
- Secciones: `src/components/`
- Orden de la landing: `src/pages/index.astro`
