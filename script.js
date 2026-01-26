const toggleBtn = document.querySelector('.nav__toggle');
const mobileNav = document.getElementById('mobile-nav');
const navLinks = mobileNav.querySelectorAll('a'); 

function closeNav() {
  mobileNav.setAttribute('aria-expanded', 'false');
  toggleBtn.setAttribute('aria-expanded', 'false');
  toggleBtn.classList.remove('active');
}

toggleBtn.addEventListener('click', () => {
  const expanded = mobileNav.getAttribute('aria-expanded') === 'true';
  mobileNav.setAttribute('aria-expanded', !expanded);
  toggleBtn.setAttribute('aria-expanded', !expanded);
  toggleBtn.classList.toggle('active');
});


navLinks.forEach(link => {
  link.addEventListener('click', () => {
    closeNav();
  });
});


document.addEventListener('click', (e) => {
  const isClickInside = mobileNav.contains(e.target) || toggleBtn.contains(e.target);
  if (!isClickInside && mobileNav.getAttribute('aria-expanded') === 'true') {
    closeNav();
  }
});
