(function () {
  var d, p;
  function aller(s) { p.scrollBy({ left: s * p.clientWidth, behavior: 'smooth' }); }
  function creer() {
    d = document.createElement('dialog');
    d.className = 'visionneuse';
    d.innerHTML = '<div class="visionneuse__piste"></div>' +
      '<button type="button" class="visionneuse__fermer" aria-label="Fermer">×</button>' +
      '<button type="button" class="visionneuse__prec" aria-label="Image précédente">←</button>' +
      '<button type="button" class="visionneuse__suiv" aria-label="Image suivante">→</button>';
    document.body.appendChild(d);
    p = d.firstChild;
    d.querySelector('.visionneuse__fermer').onclick = function () { d.close(); };
    d.querySelector('.visionneuse__prec').onclick = function () { aller(-1); };
    d.querySelector('.visionneuse__suiv').onclick = function () { aller(1); };
    d.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') aller(-1);
      if (e.key === 'ArrowRight') aller(1);
    });
  }
  function ouvrir(imgs, i, nb) {
    if (!d) creer();
    p.textContent = '';
    p.classList.toggle('visionneuse__piste--nb', nb);
    imgs.forEach(function (s) {
      var im = new Image();
      im.src = s.currentSrc || s.src;
      im.alt = '';
      var f = document.createElement('figure');
      var c = document.createElement('figcaption');
      c.textContent = (s.getAttribute('src') || '').split('/').pop();
      f.appendChild(im);
      f.appendChild(c);
      var v = document.createElement('div');
      v.className = 'visionneuse__vue';
      v.appendChild(f);
      p.appendChild(v);
    });
    d.showModal();
    p.scrollLeft = i * p.clientWidth;
  }
  document.addEventListener('click', function (e) {
    var im = e.target.closest && e.target.closest('.bulles img, .photos img');
    if (!im) return;
    var g = im.parentNode;
    var l = [].slice.call(g.querySelectorAll('img'));
    ouvrir(l, l.indexOf(im), g.classList.contains('photos'));
  });
})();
