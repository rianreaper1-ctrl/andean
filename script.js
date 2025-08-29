/* script.js
   Funciones:
   - Toggle de menú móvil
   - Header: agrega clase 'scrolled' al hacer scroll
   - Slider simple para testimonios (auto)
   - Animaciones al entrar en viewport (fadeInUp)
*/

(function () {
  // DOM shortcuts
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const navList = document.getElementById('nav-list');
  const yearEl = document.getElementById('year');
  const testimonials = Array.from(document.querySelectorAll('#testimonial-grid .testimonial'));

  // 1) Header scrolled
  function onScroll() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, {passive: true});
  onScroll();

  // 2) Mobile menu toggle
  menuToggle.addEventListener('click', function () {
    navList.classList.toggle('show');
  });

  // 3) Simple testimonial rotator (fades)
  let tIndex = 0;
  function showTestimonial(i) {
    testimonials.forEach((t, idx) => {
      t.style.display = (idx === i) ? 'block' : 'none';
      t.style.opacity = (idx === i) ? '1' : '0';
    });
  }
  if (testimonials.length) {
    // initialize: show only first
    showTestimonial(tIndex);
    setInterval(() => {
      tIndex = (tIndex + 1) % testimonials.length;
      showTestimonial(tIndex);
    }, 4000);
  }

  // 4) Intersection Observer para animaciones al entrar en viewport
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fadeInUp');
        observer.unobserve(entry.target);
      }
    });
  }, {threshold: 0.15});

  document.querySelectorAll('.product-card, .about .content, .testimonial, .cta').forEach(el => {
    el.style.opacity = 0; // start hidden until anim
    observer.observe(el);
  });

  // 5) Year en footer
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 6) Close mobile nav when clicking a link (UX)
  navList.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navList.classList.remove('show');
    });
  });

})();
