// 粉絲專頁建立後，將網址貼到這裡
const FACEBOOK_PAGE_URL = ''; // 例如: 'https://www.facebook.com/YupeiMotorGarage'

document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  const form = document.getElementById('bookingForm');
  const success = document.getElementById('bookingSuccess');
  const dateInput = document.getElementById('date');

  // 設定 Facebook 粉絲專頁連結
  if (FACEBOOK_PAGE_URL) {
    document.querySelectorAll('#fbLink, #fbPageLink, #navFbLink, #footerFbLink').forEach(el => {
      el.href = FACEBOOK_PAGE_URL;
    });
  }

  // Mobile menu
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });

  // Date min = today
  if (dateInput) {
    dateInput.setAttribute('min', new Date().toISOString().split('T')[0]);
  }

  // Form submit
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.style.display = 'none';
    success.classList.add('show');
  });

  // Scroll reveal animations
  const revealElements = document.querySelectorAll(
    '.about-wrapper, .features-grid, .services-grid, .process-steps, .gallery-grid, .reviews-grid, .booking-form, .contact-grid'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal', 'visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealElements.forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });

  // Counter animation
  const statNumbers = document.querySelectorAll('.stat-number');
  let countersStarted = false;

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersStarted) {
        countersStarted = true;
        statNumbers.forEach(counter => {
          const target = parseInt(counter.getAttribute('data-target'));
          animateCounter(counter, target);
        });
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  if (statNumbers.length) {
    counterObserver.observe(statNumbers[0].closest('.about-stats'));
  }

  function animateCounter(el, target) {
    let current = 0;
    const increment = Math.ceil(target / 60);
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        el.textContent = target + '+';
        clearInterval(timer);
      } else {
        el.textContent = current;
      }
    }, 25);
  }
});
