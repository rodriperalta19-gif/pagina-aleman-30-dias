/**
 * Alemán en 30 días — interactividad de la página de ventas.
 * Sin dependencias externas. Se carga al final del <body>.
 */
(function () {
  'use strict';

  /* ------------------------------------------------------------
     1) Pestañas accesibles de niveles MCER (A1 – C1)
     ------------------------------------------------------------ */
  function initTabs() {
    var tablist = document.querySelector('[role="tablist"]');
    if (!tablist) return;

    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));
    var panels = tabs.map(function (tab) {
      return document.getElementById(tab.getAttribute('aria-controls'));
    });

    function activateTab(index) {
      tabs.forEach(function (tab, i) {
        var isSelected = i === index;
        tab.setAttribute('aria-selected', String(isSelected));
        tab.setAttribute('tabindex', isSelected ? '0' : '-1');

        if (isSelected) {
          tab.classList.remove(
            'bg-surface-container',
            'text-on-surface',
            'border',
            'border-outline-variant',
            'hover:bg-surface-container-low'
          );
          tab.classList.add('bg-brand-black', 'text-inverse-on-surface');
        } else {
          tab.classList.remove('bg-brand-black', 'text-inverse-on-surface');
          tab.classList.add(
            'bg-surface-container',
            'text-on-surface',
            'border',
            'border-outline-variant',
            'hover:bg-surface-container-low'
          );
        }

        if (panels[i]) panels[i].hidden = !isSelected;
      });
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        activateTab(index);
      });

      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = (index + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;

        if (next !== null) {
          e.preventDefault();
          activateTab(next);
          tabs[next].focus();
        }
      });
    });
  }

  /* ------------------------------------------------------------
     2) Menú móvil animado
     ------------------------------------------------------------ */
  function initMobileMenu() {
    var toggle = document.getElementById('menu-toggle');
    var panel = document.getElementById('menu-movil');
    if (!toggle || !panel) return;

    var DESKTOP_BREAKPOINT = 768;

    function isOpen() {
      return toggle.getAttribute('aria-expanded') === 'true';
    }

    function setOpen(open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute(
        'aria-label',
        open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
      );
      panel.classList.toggle('is-open', open);
    }

    toggle.addEventListener('click', function () {
      setOpen(!isOpen());
    });

    // Cerrar al elegir una opción del menú
    panel.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });

    // Cerrar con Escape y devolver el foco al botón
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen()) {
        setOpen(false);
        toggle.focus();
      }
    });

    // Cerrar al hacer clic fuera del encabezado
    document.addEventListener('click', function (e) {
      if (isOpen() && !e.target.closest('header')) setOpen(false);
    });

    // Cerrar al pasar a tamaño de escritorio
    window.addEventListener('resize', function () {
      if (window.innerWidth >= DESKTOP_BREAKPOINT && isOpen()) setOpen(false);
    });
  }

  /* ------------------------------------------------------------
     3) Año dinámico del pie de página (si se añade un rango con año)
     ------------------------------------------------------------ */
  function initYear() {
    var el = document.getElementById('year');
    if (el) el.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------
     4) Video demo: miniatura → iframe de YouTube al hacer clic
     ------------------------------------------------------------ */
  function initDemoVideo() {
    var enlace = document.getElementById('demo-video');
    var wrap = document.getElementById('demo-video-wrap');
    if (!enlace || !wrap) return;

    // El ID de YouTube se carga en el atributo data-youtube-id de #demo-video.
    // Mientras esté vacío, el enlace funciona como enlace normal (#comprar).
    var videoId = enlace.getAttribute('data-youtube-id');
    if (!videoId) return;

    enlace.addEventListener('click', function (e) {
      e.preventDefault();

      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(videoId) + '?autoplay=1&rel=0';
      iframe.title = 'Video de presentación del curso Alemán en 30 días';
      iframe.setAttribute(
        'allow',
        'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
      );
      iframe.setAttribute('allowfullscreen', '');
      iframe.className = 'absolute inset-0 w-full h-full border-0 rounded-lg';

      wrap.appendChild(iframe);
      enlace.remove();
    });
  }

  /* ------------------------------------------------------------
     5) Barra de compra fija en movil
     - Aparece al hacer scroll (solo < 1024px).
     - Se oculta cuando la seccion de precio esta a la vista,
       para no repetir el mismo CTA.
     - Eleva el boton de WhatsApp para no taparlo.
     ------------------------------------------------------------ */
  function initMobileCta() {
    var barra = document.getElementById('mobile-cta');
    var precio = document.getElementById('comprar');
    var whatsapp = document.querySelector('.whatsapp-float');
    if (!barra || !precio) return;

    var esMovil = window.matchMedia('(max-width: 1023px)');
    var sobrePrecio = false;

    function actualizar() {
      var mostrar = esMovil.matches && window.scrollY > 500 && !sobrePrecio;
      barra.classList.toggle('is-visible', mostrar);
      if (whatsapp) whatsapp.classList.toggle('is-raised', mostrar);
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        sobrePrecio = entries[0].isIntersecting;
        actualizar();
      }, { threshold: 0.15 }).observe(precio);
    }

    window.addEventListener('scroll', actualizar, { passive: true });
    window.addEventListener('resize', actualizar, { passive: true });
    if (esMovil.addEventListener) esMovil.addEventListener('change', actualizar);
    actualizar();
  }

  function init() {
    initTabs();
    initMobileMenu();
    initYear();
    initDemoVideo();
    initMobileCta();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
