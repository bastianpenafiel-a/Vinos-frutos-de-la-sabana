 /* -------------------------------------------------------
       1. MENÚ HAMBURGUESA
       Alterna la clase "active" en el nav al hacer clic
    ------------------------------------------------------- */
    const hamburger = document.getElementById('hamburger');
    const navMenu   = document.getElementById('nav-menu');

    hamburger.addEventListener('click', function () {
      navMenu.classList.toggle('active');
      hamburger.classList.toggle('open');
    });


    /* -------------------------------------------------------
       2. CARRUSEL
       - Calcula cuántas tarjetas mostrar según el ancho
       - Mueve el track con translateX
       - Auto-avanza cada 5 segundos
    ------------------------------------------------------- */
    const track     = document.getElementById('carouselTrack');
    const prevBtn   = document.getElementById('prevBtn');
    const nextBtn   = document.getElementById('nextBtn');
    const dotsWrap  = document.getElementById('dots');

    const totalCards = 6;   // número total de vinos
    let currentIndex = 0;   // índice de la tarjeta visible
    let autoSlide;          // referencia al intervalo automático

    /* Cuántas tarjetas se ven a la vez según el ancho de pantalla */
    function tarjetasVisibles() {
      if (window.innerWidth < 640)  return 1;
      if (window.innerWidth < 1024) return 2;
      return 3;
    }

    /* Índice máximo que puede tener el carrusel */
    function maxIndex() {
      return totalCards - tarjetasVisibles();
    }

    /* Dibuja los puntos indicadores */
    function crearPuntos() {
      dotsWrap.innerHTML = '';
      const total = maxIndex() + 1;
      for (let i = 0; i < total; i++) {
        const dot = document.createElement('button');
        dot.classList.add('dot');
        dot.setAttribute('aria-label', 'Ir a slide ' + (i + 1));
        dot.addEventListener('click', function () {
          currentIndex = i;
          moverCarrusel();
          reiniciarAuto();
        });
        dotsWrap.appendChild(dot);
      }
      actualizarPuntos();
    }

    /* Marca como activo el punto del índice actual */
    function actualizarPuntos() {
      document.querySelectorAll('.dot').forEach(function (dot, i) {
        dot.classList.toggle('active', i === currentIndex);
      });
    }

    /* Mueve el carrusel al índice actual */
    function moverCarrusel() {
      const porcentaje = (100 / tarjetasVisibles()) * currentIndex;
      track.style.transform = 'translateX(-' + porcentaje + '%)';
      actualizarPuntos();
    }

    /* Avanza al siguiente */
    function siguiente() {
      currentIndex = currentIndex >= maxIndex() ? 0 : currentIndex + 1;
      moverCarrusel();
    }

    /* Retrocede al anterior */
    function anterior() {
      currentIndex = currentIndex <= 0 ? maxIndex() : currentIndex - 1;
      moverCarrusel();
    }

    /* Inicia el auto-avance cada 5 segundos */
    function iniciarAuto() {
      autoSlide = setInterval(siguiente, 5000);
    }

    /* Reinicia el auto-avance (cuando el usuario navega manualmente) */
    function reiniciarAuto() {
      clearInterval(autoSlide);
      iniciarAuto();
    }

    /* Eventos de los botones de flecha */
    nextBtn.addEventListener('click', function () {
      siguiente();
      reiniciarAuto();
    });

    prevBtn.addEventListener('click', function () {
      anterior();
      reiniciarAuto();
    });

    /* Recalcular al redimensionar la ventana */
    window.addEventListener('resize', function () {
      if (currentIndex > maxIndex()) currentIndex = maxIndex();
      crearPuntos();
      moverCarrusel();
    });

    /* Inicializar carrusel */
    crearPuntos();
    moverCarrusel();
    iniciarAuto();


    /* -------------------------------------------------------
       3. MODAL
       - abrirModal(): llena el contenido y muestra el modal
       - cerrarModal(): oculta el modal
    ------------------------------------------------------- */
    function abrirModal(nombre, descripcion, ingredientes, maridaje) {
      document.getElementById('modal-nombre').textContent      = nombre;
      document.getElementById('modal-descripcion').textContent = descripcion;
      document.getElementById('modal-ingredientes').textContent = ingredientes;
      document.getElementById('modal-maridaje').textContent    = maridaje;

      document.getElementById('modalOverlay').classList.add('active');
      document.body.style.overflow = 'hidden'; /* evita scroll de fondo */
    }

    function cerrarModal(event) {
      /* Solo cierra si se hace clic en el overlay o en el botón X */
      if (!event || event.target === document.getElementById('modalOverlay') || event.target.classList.contains('modal-close')) {
        document.getElementById('modalOverlay').classList.remove('active');
        document.body.style.overflow = '';
      }
    }