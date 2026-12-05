# CIFA Transmandu C.A.

Landing page en español para un centro de instrucción aeronáutica, construido con Astro y TypeScript. El sitio prioriza HTML estático, carga ligera, accesibilidad y SEO; GSAP anima la ruta de vuelo al desplazarse por la página.

## Requisitos

- Node.js `>=22.23.4`
- npm

## Desarrollo

```sh
npm install
npm run dev
```

## SEO y contenido

Antes de publicar:

1. Copia `.env.example` a `.env`.
2. Define `SITE_URL` con el dominio canónico real, por ejemplo `https://www.midominio.com`. Al estar configurado, Astro genera las URLs canónicas, el sitemap y la referencia al sitemap en `robots.txt`.
3. Revisa y reemplaza el contenido de presentación con los programas, ubicación, credenciales y datos oficiales de la escuela.

No se emite un sitemap ni una URL canónica hasta configurar el dominio real. `robots.txt` permite el rastreo y añade la URL del sitemap cuando el dominio está definido.

## Verificación y producción

```sh
npm run check
npm run build
npm run preview
```

La animación de scroll se desactiva cuando el visitante tiene activada la preferencia de movimiento reducido. El contenido permanece visible y disponible sin animaciones.

## CSS y renderizado inicial

Astro inserta los estilos del sitio directamente en el HTML de producción para evitar una solicitud de CSS que bloquee el primer renderizado. Al ser una página estática de una sola ruta, esto prioriza el LCP sobre la caché independiente de la hoja de estilos.

## Compresión HTTP en Plesk

`public/.htaccess` activa gzip para HTML, CSS, JavaScript, JSON, XML y SVG cuando Apache y los módulos `mod_deflate`, `mod_filter` y `mod_headers` están habilitados. Astro copia este archivo al directorio `dist` al compilar.

Si Nginx sirve los archivos estáticos directamente, Apache no procesa `.htaccess`. En Plesk, abre **Sitios web y dominios → Apache y nginx → Directivas adicionales de nginx** y añade:

```nginx
gzip on;
gzip_vary on;
gzip_min_length 1024;
gzip_types text/plain text/css text/javascript application/javascript application/json application/xml image/svg+xml;
```

Guarda los cambios y vuelve a publicar el contenido de `dist` si es necesario. La compresión se aplica al servir las respuestas; no cambia los archivos generados por Astro.
