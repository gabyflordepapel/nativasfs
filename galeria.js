// Visor de fotos a pantalla completa: flechas del teclado, deslizar en celular.
(function () {
  var enlaces = Array.prototype.slice.call(document.querySelectorAll('.galeria a'));
  if (!enlaces.length) return;

  var visor = document.createElement('div');
  visor.className = 'visor';
  visor.hidden = true;
  visor.innerHTML =
    '<img alt=""><p class="leyenda"></p>' +
    '<button class="cerrar" aria-label="Cerrar">×</button>' +
    '<button class="prev" aria-label="Anterior">‹</button>' +
    '<button class="next" aria-label="Siguiente">›</button>';
  document.body.appendChild(visor);
  var img = visor.querySelector('img');
  var leyenda = visor.querySelector('.leyenda');
  var actual = 0;

  function mostrar(i) {
    actual = (i + enlaces.length) % enlaces.length;
    img.src = enlaces[actual].href;
    leyenda.textContent = enlaces[actual].dataset.leyenda || '';
    visor.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function cerrar() {
    visor.hidden = true;
    document.body.style.overflow = '';
  }

  enlaces.forEach(function (a, i) {
    a.addEventListener('click', function (ev) { ev.preventDefault(); mostrar(i); });
  });
  visor.querySelector('.cerrar').onclick = cerrar;
  visor.querySelector('.prev').onclick = function (ev) { ev.stopPropagation(); mostrar(actual - 1); };
  visor.querySelector('.next').onclick = function (ev) { ev.stopPropagation(); mostrar(actual + 1); };
  visor.addEventListener('click', function (ev) { if (ev.target === visor) cerrar(); });
  document.addEventListener('keydown', function (ev) {
    if (visor.hidden) return;
    if (ev.key === 'Escape') cerrar();
    if (ev.key === 'ArrowLeft') mostrar(actual - 1);
    if (ev.key === 'ArrowRight') mostrar(actual + 1);
  });

  var x0 = null;
  visor.addEventListener('touchstart', function (ev) {
    x0 = ev.touches.length === 1 ? ev.touches[0].clientX : null;
  }, { passive: true });
  visor.addEventListener('touchend', function (ev) {
    if (x0 === null) return;
    var dx = ev.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) mostrar(actual + (dx < 0 ? 1 : -1));
    x0 = null;
  });
})();
