// قائمة الموبايل + السنة في الفوتر + مبدّل اللغة
(function () {
  var toggle = document.getElementById('menuToggle');
  var nav = document.getElementById('nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // مبدّل اللغة: بياخد نفس القسم اللي انت واقف عنده للنسخة التانية
  var other = document.querySelector('.lang-switch a[data-other]');
  if (other) {
    var base = other.getAttribute('data-base') || other.getAttribute('href');
    var ids = ['top', 'services', 'process', 'results', 'work', 'about', 'contact'];
    var ticking = false;

    var update = function () {
      ticking = false;
      var mark = window.innerHeight * 0.35;
      var current = '';
      for (var i = 0; i < ids.length; i++) {
        var el = document.getElementById(ids[i]);
        if (!el) continue;
        var box = el.getBoundingClientRect();
        if (!box.height) continue; // قسم مخفي بـ display:none
        if (box.top <= mark) current = ids[i];
      }
      other.setAttribute('href', base + (current ? '#' + current : ''));
    };

    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });

    window.addEventListener('resize', update, { passive: true });
    // لحظة الضغط على السويتش بنحسب القسم تاني، مش بس وقت الاسكرول
    other.addEventListener('click', update);
    update();
  }
})();
