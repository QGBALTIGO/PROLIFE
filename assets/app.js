'use strict';
const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');
function closeMenu() { menuToggle.setAttribute('aria-expanded', 'false'); menuToggle.setAttribute('aria-label', 'Abrir menu'); mobileNav.hidden = true; }
menuToggle.addEventListener('click', () => { const opening = menuToggle.getAttribute('aria-expanded') !== 'true'; menuToggle.setAttribute('aria-expanded', String(opening)); menuToggle.setAttribute('aria-label', opening ? 'Fechar menu' : 'Abrir menu'); mobileNav.hidden = !opening; });
mobileNav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !mobileNav.hidden) { closeMenu(); menuToggle.focus(); } });
window.matchMedia('(min-width:900px)').addEventListener('change', event => { if (event.matches) closeMenu(); });
document.addEventListener('click', event => { if (!event.target.closest('.header')) closeMenu(); });
const mapButton = document.querySelector('#load-map');
mapButton.addEventListener('click', () => {
  const frame = document.createElement('iframe');
  frame.title = 'Localização da Clínica ProLife, Rua Vereador Salustiano Moura, 350, Cedro, Ceará';
  frame.src = 'https://maps.google.com/maps?q=' + encodeURIComponent('Rua Vereador Salustiano Moura, 350, Centro, Cedro, CE, 63400-000') + '&z=17&output=embed';
  frame.loading = 'lazy'; frame.referrerPolicy = 'no-referrer-when-downgrade'; frame.allowFullscreen = true;
  const parent = document.querySelector('#map-frame'); parent.append(frame); parent.hidden = false;
  document.querySelector('#map-placeholder').hidden = true;
});
const floatingButton = document.querySelector('.whatsapp-float');
const avoidVisibility = new Map();
const avoidObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => avoidVisibility.set(entry.target, entry.isIntersecting));
  const hide = [...avoidVisibility.values()].some(Boolean);
  floatingButton.classList.toggle('is-hidden', hide);
  if (hide) { floatingButton.setAttribute('tabindex', '-1'); floatingButton.setAttribute('aria-hidden', 'true'); }
  else { floatingButton.removeAttribute('tabindex'); floatingButton.removeAttribute('aria-hidden'); }
}, {rootMargin: '0px 0px 90px 0px'});
avoidObserver.observe(document.querySelector('.final-cta'));
avoidObserver.observe(document.querySelector('.footer'));
avoidObserver.observe(document.querySelector('.club-section'));
const privacyDialog = document.querySelector('.privacy-dialog');
document.querySelector('.privacy-open').addEventListener('click', () => privacyDialog.showModal());
document.querySelector('.privacy-close').addEventListener('click', () => privacyDialog.close());
privacyDialog.addEventListener('click', event => { if (event.target === privacyDialog) { const rect = privacyDialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) privacyDialog.close(); } });
const specialtiesToggle = document.querySelector('#specialties-toggle');
const extraSpecialties = document.querySelector('#more-specialties');
extraSpecialties.hidden = true;
specialtiesToggle.hidden = false;
specialtiesToggle.addEventListener('click', () => {
  const expand = specialtiesToggle.getAttribute('aria-expanded') !== 'true';
  extraSpecialties.hidden = !expand;
  specialtiesToggle.setAttribute('aria-expanded', String(expand));
  specialtiesToggle.textContent = expand ? 'Mostrar menos especialidades' : 'Ver as 12 especialidades';
  if (!expand) document.querySelector('#especialidades').scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
});
