# Alemán en 30 días — Página de ventas

Página de venta del curso **Alemán en 30 días: de 0 a A2 para trabajar en Alemania** (Afiliados Alma).

> Este proyecto es un curso distinto de **Alemán Completo (A1–C1)**. No comparten repositorio ni contenido.
> - Alemán Completo: repositorio `pagina-aleman`.
> - Alemán en 30 días: este proyecto (repositorio nuevo, por ejemplo `pagina-aleman-30-dias`).

El diseño es el mismo de la página de Alemán Completo: Tailwind compilado localmente, Material Symbols, SEO con JSON-LD, menú móvil, pestañas de niveles, video de YouTube preparado, garantía, medios de pago, botón de WhatsApp y barra de compra fija en móvil.

---

## Contenido

- [Tecnologías](#tecnologías)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Comandos disponibles](#comandos-disponibles)
- [Integraciones](#integraciones)
- [Publicación en GitHub + Vercel](#publicación-en-github--vercel)
- [Pendientes antes de publicar](#pendientes-antes-de-publicar)

---

## Tecnologías

| Área | Detalle |
| --- | --- |
| Estructura | HTML5 semántico, una sola página (`index.html`) |
| Estilos | Tailwind CSS 3.4.17 compilado localmente (sin CDN) |
| Fuentes | Google Fonts: Mulish e Instrument Sans |
| Iconos | Material Symbols Outlined |
| JavaScript | Vanilla JS en `assets/js/main.js` |
| Imágenes | Portada, ilustraciones y captura de clase del curso + bonos y testimonios |
| SEO | JSON-LD (`Course` + `FAQPage`), Open Graph, Twitter Card, favicon |

---

## Estructura del proyecto

```
.
├── index.html
├── src/input.css              # CSS base de Tailwind + estilos propios
├── tailwind.config.js
├── assets/
│   ├── css/tailwind.css       # CSS compilado (lo que carga el sitio)
│   ├── js/main.js             # Pestañas N1–N4, menú móvil, video, barra de compra
│   ├── img/                   # Logo, portada, bonos, testimonios, captura de clase
│   └── icons/
├── scripts/
│   ├── serve.mjs              # Servidor estático local
│   └── optimize-images.mjs
├── package.json
├── vercel.json
└── .gitignore
```

---

## Comandos disponibles

| Comando | Qué hace |
| --- | --- |
| `npm run build` | Compila `src/input.css` → `assets/css/tailwind.css` |
| `npm run watch` | Recompila ante cada cambio |
| `npm run serve` | Levanta el sitio en <http://localhost:8080> |

Si agregás clases nuevas de Tailwind en el HTML, corré `npm run build` antes de publicar.

---

## Integraciones

### Hotmart (botones de compra)

Los 7 botones de compra apuntan al checkout de Hotmart:

```
https://pay.hotmart.com/M109300160D
```

Para cambiarlo, reemplazá esa URL en `index.html`.

### Video de presentación (YouTube)

La sección "Por dentro de una clase" ya tiene la miniatura local (`assets/img/clase-en-pantalla.png`) y el reproductor listo. Mientras no haya video, la miniatura dice **"VIDEO DE PRESENTACIÓN · PRÓXIMAMENTE"** y el clic lleva a la sección de compra.

El video de presentación ya está activo: https://youtu.be/ca2eCuRbmUY (ID `ca2eCuRbmUY`).

Si cambia el video:
1. En `index.html`, buscá `id="demo-video"`.
2. Poné el ID del video (los 11 caracteres después de `youtu.be/` o `watch?v=`) en `data-youtube-id`.
3. Cambiá el `href` por la URL del video.

`assets/js/main.js` carga el reproductor con `youtube-nocookie.com` solo al hacer clic.

### WhatsApp

Botón flotante con el número `+54 9 2604-222512` y mensaje precargado sobre Alemán en 30 días. Para cambiar el número, editá el link `https://wa.me/...` en `index.html`.

---

## Publicación en GitHub + Vercel

Ya publicado:

- Repositorio: <https://github.com/rodriperalta19-gif/pagina-aleman-30-dias> (cuenta `rodriperalta19-gif`; es un repo nuevo, distinto de `pagina-aleman`).
- Página en producción: <https://pagina-aleman-30-dias.vercel.app/>
- Proyecto Vercel: `pagina-aleman-30-dias`, conectado al repo de GitHub. Cada push a la rama `main` redeploya solo.
- Configuración de Vercel: Framework **Other**, Build Command `npm run build`, Output Directory `.` (ya está en `vercel.json`).

Para subir cambios:

```bash
git add -A
git commit -m "Descripción del cambio"
git push
```

### Dominio

Cuando tengas el dominio, agregá en `<head>` de `index.html` las etiquetas pendientes: `og:url`, `og:image`, `twitter:image` y `link rel="canonical"` (requieren URL absoluta).

---

## Pendientes antes de publicar

- Checkout de Hotmart cargado: `https://pay.hotmart.com/M109300160D`. Precio de la página: **$49 USD** (antes $129 USD) · garantía de 7 días · pago único o hasta 2 cuotas.
- Video de presentación de YouTube cargado: https://youtu.be/ca2eCuRbmUY.
- Las fotos de los testimonios son las mismas de Alemán Completo; se pueden cambiar en `assets/img/testimonio-*.webp`.
- El precio tachado ($129 USD) es el precio de referencia usado en la página; ajustalo si el precio normal del producto en Hotmart es otro.
