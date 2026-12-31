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

Los 7 botones de compra usan el marcador:

```
[URL DEL CHECKOUT DE HOTMART]
```

Cuando crees el producto en Hotmart, buscá y reemplazá ese marcador por el link del checkout (por ejemplo `https://pay.hotmart.com/XXXXXXXXX`). No hay que tocar nada más.

### Video de presentación (YouTube)

La sección "Por dentro de una clase" ya tiene la miniatura local (`assets/img/clase-en-pantalla.png`) y el reproductor listo. Mientras no haya video, la miniatura dice **"VIDEO DE PRESENTACIÓN · PRÓXIMAMENTE"** y el clic lleva a la sección de compra.

Para activarlo:
1. Subí el video a YouTube.
2. En `index.html`, buscá `id="demo-video"`.
3. Poné el ID del video (los 11 caracteres después de `watch?v=`) en `data-youtube-id=""`.
4. Cambiá el `href="#comprar"` por la URL del video.

`assets/js/main.js` carga el reproductor con `youtube-nocookie.com` solo al hacer clic.

### WhatsApp

Botón flotante con el número `+54 9 2604-222512` y mensaje precargado sobre Alemán en 30 días. Para cambiar el número, editá el link `https://wa.me/...` en `index.html`.

---

## Publicación en GitHub + Vercel

### 1. Crear el repositorio en GitHub

Con la cuenta `rodriperalta19-gif`, creá un repositorio nuevo (sin README) llamado, por ejemplo, `pagina-aleman-30-dias`. **No** uses `pagina-aleman`, que es el curso Alemán Completo.

### 2. Subir el código

```bash
git remote add origin https://github.com/rodriperalta19-gif/pagina-aleman-30-dias.git
git branch -M main
git push -u origin main
```

### 3. Conectar Vercel

1. Entrá a Vercel y elegí **Add New → Project**.
2. Importá el repositorio `pagina-aleman-30-dias`.
3. Framework Preset: **Other**. Build Command: `npm run build`. Output Directory: `.` (ya está en `vercel.json`).
4. Deploy.

### 4. Dominio

Cuando tengas el dominio, agregá en `<head>` de `index.html` las etiquetas pendientes: `og:url`, `og:image`, `twitter:image` y `link rel="canonical"` (requieren URL absoluta).

---

## Pendientes antes de publicar

- Reemplazar `[URL DEL CHECKOUT DE HOTMART]` por el link real del checkout. Precio de la página: **$49 USD** (antes $129 USD) · garantía de 7 días · pago único o hasta 2 cuotas.
- Subir el video de presentación a YouTube y pegar su ID en `data-youtube-id` (ver arriba).
- Las fotos de los testimonios son las mismas de Alemán Completo; se pueden cambiar en `assets/img/testimonio-*.webp`.
- El precio tachado ($129 USD) es el precio de referencia usado en la página; ajustalo si el precio normal del producto en Hotmart es otro.
