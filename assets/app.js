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

// Client-side professional directory search and area filters.
const teamTools = document.querySelector('.team-tools');
const teamSearch = document.querySelector('#team-search');
const teamClear = document.querySelector('#team-search-clear');
const teamFilters = [...document.querySelectorAll('[data-team-filter]')];
const teamCards = [...document.querySelectorAll('[data-team-category]')];
const teamCount = document.querySelector('#team-count');
const teamEmpty = document.querySelector('.team-empty');
let selectedTeamArea = 'all';
const normalizeTeamSearch = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').trim();
function updateTeamDirectory() {
  const query = normalizeTeamSearch(teamSearch.value);
  let visibleCount = 0;
  for (const card of teamCards) {
    const areaMatches = selectedTeamArea === 'all' || card.dataset.teamCategory === selectedTeamArea;
    const queryMatches = !query || normalizeTeamSearch(card.dataset.teamSearch).includes(query);
    card.hidden = !(areaMatches && queryMatches);
    if (!card.hidden) visibleCount += 1;
  }
  teamCount.textContent = `${visibleCount} ${visibleCount === 1 ? 'profissional' : 'profissionais'}${query || selectedTeamArea !== 'all' ? (visibleCount === 1 ? ' encontrado' : ' encontrados') : ''}`;
  teamEmpty.hidden = visibleCount !== 0;
  teamClear.hidden = teamSearch.value.length === 0;
}
teamTools.hidden = false;
teamSearch.addEventListener('input', updateTeamDirectory);
teamClear.addEventListener('click', () => { teamSearch.value = ''; updateTeamDirectory(); teamSearch.focus(); });
for (const filter of teamFilters) {
  filter.addEventListener('click', () => {
    selectedTeamArea = filter.dataset.teamFilter;
    teamFilters.forEach(button => button.setAttribute('aria-pressed', String(button === filter)));
    updateTeamDirectory();
  });
}
updateTeamDirectory();
