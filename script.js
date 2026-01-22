const toggleBtn = document.querySelector('.nav__toggle');
const mobileNav = document.getElementById('mobile-nav');

toggleBtn.addEventListener('click', () => {
  const expanded = mobileNav.getAttribute('aria-expanded') === 'true';
  mobileNav.setAttribute('aria-expanded', !expanded);
  toggleBtn.setAttribute('aria-expanded', !expanded);
  toggleBtn.classList.toggle('active');
});
