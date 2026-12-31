// Menu sur petit ecran, section active, et langue qui garde la position dans la page.
(function () {
  var bouton = document.querySelector('.menu');
  var nav = document.getElementById('nav');
  function fermer() { nav.classList.remove('ouvert'); bouton.setAttribute('aria-expanded', 'false'); }
  bouton.addEventListener('click', function () {
    var ouvert = nav.classList.toggle('ouvert');
    bouton.setAttribute('aria-expanded', String(ouvert));
  });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) fermer(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('ouvert')) { fermer(); bouton.focus(); }
  });

  var liens = {};
  nav.querySelectorAll('a[href^="#"]').forEach(function (a) { liens[a.getAttribute('href').slice(1)] = a; });
  var courante = '';
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (e) {
        if (!e.isIntersecting) return;
        courante = e.target.id;
        Object.keys(liens).forEach(function (id) {
          if (id === courante) liens[id].setAttribute('aria-current', 'true'); else liens[id].removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    document.querySelectorAll('main > section[id]').forEach(function (s) { obs.observe(s); });
  }

  // Les blocs sortent de la brume quand ils entrent dans l'ecran, une seule fois.
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var blocs = document.querySelectorAll('main > section:not(.hero) > .cadre > :not(.projet), .projet > *');
    var voir = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('net');
        voir.unobserve(e.target);
      });
    }, { threshold: 0 });
    blocs.forEach(function (b) { b.classList.add('brume'); voir.observe(b); });
  }

  // Ouverture directe du fichier sur l'ordinateur : viser index.html au lieu du dossier.
  var langue = document.querySelector('.langue');
  var cible = langue.getAttribute('href');
  if (location.protocol === 'file:') cible += 'index.html';
  langue.setAttribute('href', cible);
  langue.addEventListener('click', function () {
    langue.setAttribute('href', cible + (courante && courante !== 'accueil' ? '#' + courante : ''));
  });
})();
