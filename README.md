# Mi meta diaria

App web instalable en el iPhone: un ejercicio al día en casa, agua, pasos, menú y medidas.

- `index.html`: toda la app, sin dependencias ni compilación.
- `sw.js` y `manifest.webmanifest`: instalación y uso sin conexión.
- `supabase.sql`: tabla `meta_diaria`, ya creada en Supabase.

Los datos personales no están en este repositorio. Se guardan en Supabase y cada usuario solo puede leer y cambiar los suyos. La clave que aparece en `index.html` es la publicable, pensada para usarse en el navegador.

Se publica con GitHub Pages: Settings, Pages, Deploy from a branch, `main`, `/ (root)`.
