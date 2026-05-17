/* ===========================
   Header — scroll state
   =========================== */
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY > 60;
  header.classList.toggle('scrolled', scrolled);
}, { passive: true });

/* ===========================
   Hero parallax
   =========================== */
const heroBg = document.getElementById('heroBg');

if (heroBg) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    heroBg.style.transform = `translateY(${y * 0.35}px)`;
  }, { passive: true });
}

/* ===========================
   Hamburger menu
   =========================== */
const hamburger = document.getElementById('hamburger');
const navMobile = document.getElementById('navMobile');

function closeMenu() {
  hamburger.classList.remove('active');
  navMobile.classList.remove('open');
  document.body.style.overflow = '';
  hamburger.setAttribute('aria-label', 'メニューを開く');
}

hamburger.addEventListener('click', () => {
  const isOpen = navMobile.classList.contains('open');
  if (isOpen) {
    closeMenu();
  } else {
    hamburger.classList.add('active');
    navMobile.classList.add('open');
    document.body.style.overflow = 'hidden';
    hamburger.setAttribute('aria-label', 'メニューを閉じる');
  }
});

navMobile.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeMenu);
});

/* ===========================
   Fade-in on scroll
   =========================== */
const fadeEls = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px'
});

fadeEls.forEach(el => observer.observe(el));
