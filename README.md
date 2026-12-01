# PRETTYEYES — Proyecto web multipágina

Sitio académico para una marca ficticia de insumos de pestañas. Desarrollado con HTML5, CSS3, Bootstrap 5 y JavaScript.

## Estructura
- `index.html`: inicio, presentación y carrusel.
- `nosotros.html`: historia, valores y video incrustado.
- `productos.html`: catálogo en tarjetas Bootstrap con filtro por categoría.
- `contacto.html`: formulario validado, tabla de horarios y mapa.
- `css/style.css`: identidad visual y estilos personalizados.
- `js/main.js`: filtro de catálogo y validación del formulario.
- `img/`: ilustraciones SVG locales creadas para el proyecto.

## Cómo visualizar
1. Descomprime la carpeta.
2. Abre `index.html` en un navegador.
3. Para una experiencia local más estable, abre la carpeta en Visual Studio Code y utiliza la extensión Live Server.

## Publicar en GitHub Pages
1. Crea un repositorio público en GitHub.
2. Sube el contenido de esta carpeta (no solo el ZIP).
3. Entra a **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**.
5. Selecciona `main` y `/ (root)`, guarda y espera el enlace publicado.

## Consideraciones
- Bootstrap 5.3.3, Bootstrap Icons y Google Fonts se cargan por CDN; se requiere conexión a internet para esos recursos.
- El formulario valida los campos y muestra confirmación en el navegador, pero no envía correos ni almacena datos. Para producción debe conectarse a un backend o servicio de formularios.
- Los precios, datos de contacto, horarios y ubicación son referenciales para el caso académico.
- El video y el mapa se cargan desde servicios externos.
