const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#mobile-nav');
function toggleMenu(open) {
  navigation.hidden = !open;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}
menuButton.addEventListener('click', () => toggleMenu(navigation.hidden));
navigation.addEventListener('click', () => toggleMenu(false));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !navigation.hidden) {
    toggleMenu(false);
    menuButton.focus();
  }
});
window.matchMedia('(max-width:680px)').addEventListener('change', () => toggleMenu(false));

const slides = Array.from(document.querySelectorAll('.hero-image'));
if (slides.length) {
  const names = ['HR Coils', 'Sheets', 'Plates', 'CTL Sheets'];
  let selected = 0;
  function showSlide(step) {
    slides[selected].classList.remove('shown');
    selected = (selected + step + slides.length) % slides.length;
    slides[selected].classList.add('shown');
    document.querySelector('.slide-title').textContent = names[selected];
    document.querySelector('#slide-count').textContent = String(selected + 1).padStart(2, '0');
  }
  document.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => showSlide(Number(button.dataset.step)));
  });
}

