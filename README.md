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

## SEO y contacto

Antes de publicar:

1. Copia `.env.example` a `.env`.
2. Define `SITE_URL` con el dominio canónico real, por ejemplo `https://www.midominio.com`. Al estar configurado, Astro genera las URLs canónicas, el sitemap y la referencia al sitemap en `robots.txt`.
3. Define `PUBLIC_CONTACT_EMAIL` con el correo oficial de admisiones para activar el enlace de contacto.
4. Revisa y reemplaza el contenido de presentación con los programas, ubicación, credenciales y datos oficiales de la escuela.

No se emite un sitemap ni una URL canónica hasta configurar el dominio real. `robots.txt` permite el rastreo y añade la URL del sitemap cuando el dominio está definido.

## Verificación y producción

```sh
npm run check
npm run build
npm run preview
```

La animación de scroll se desactiva cuando el visitante tiene activada la preferencia de movimiento reducido. El contenido permanece visible y disponible sin animaciones.
