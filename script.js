const total = 38;
const titles = ['Deliverables · Module 1','Table of Contents','Research dossier + field journal','Research dossier + field journal','Research dossier + field journal','Research dossier + field journal','Project statement','Visual research + reference map','Visual research + reference map','Primary observation material','Primary observation material','Drawing + image-making experiments','Drawing + image-making experiments','Narrative structure + storyboard','Typographic system','Typographic system','Visual identity','Primary main editorial object','Cover + title system','Physical / digital prototype','Editorial extension','Communication concept','Social media campaign','Launch / public-facing asset','Process documentation','Process documentation','Process documentation','Process documentation','Representation, credits + sources','Final jury presentation','Final project documentation','Final project documentation','Final project documentation','Final project documentation','Final project documentation','Final project documentation','Critical reflection','Thank you!'];
const image = document.querySelector('#slide-image');
const current = document.querySelector('#current-slide');
const progress = document.querySelector('#progress-line');
const caption = document.querySelector('#slide-caption');
const overview = document.querySelector('#overview');
const grid = document.querySelector('#thumbnail-grid');
const overviewButton = document.querySelector('.overview-toggle');
const closeButton = document.querySelector('.close-overview');
let slide = 1;
let touchStart = 0;
const pathFor = n => `assets/slides/slide-${String(n).padStart(2, '0')}.webp`;
const labelFor = n => `${String(n).padStart(2, '0')} · ${titles[n - 1]}`;
function show(n, updateHash = true) {
  slide = Math.max(1, Math.min(total, n));
  image.src = pathFor(slide);
  image.alt = `Slide ${slide} of ${total}: ${titles[slide - 1]}`;
  current.textContent = String(slide).padStart(2, '0');
  caption.textContent = titles[slide - 1];
  progress.style.width = `${slide / total * 100}%`;
  document.querySelectorAll('.thumbnail').forEach(button => button.setAttribute('aria-current', String(Number(button.dataset.slide) === slide)));
  if (updateHash) history.replaceState(null, '', `#slide-${slide}`);
}
function buildThumbnails() {
  const fragment = document.createDocumentFragment();
  for (let n = 1; n <= total; n += 1) {
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'thumbnail'; button.dataset.slide = n;
    button.setAttribute('aria-label', `Open ${labelFor(n)}`);
    button.innerHTML = `<img loading="lazy" src="${pathFor(n)}" alt="" /><span><b>${String(n).padStart(2, '0')}</b>${titles[n - 1]}</span>`;
    button.addEventListener('click', () => { show(n); closeOverview(); });
    fragment.append(button);
  }
  grid.append(fragment);
}
function openOverview() { overview.hidden = false; overviewButton.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; grid.querySelector(`[data-slide="${slide}"]`)?.scrollIntoView({ block: 'nearest' }); }
function closeOverview() { overview.hidden = true; overviewButton.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; overviewButton.focus(); }
function step(change) { show(slide + change); }
document.querySelector('.previous').addEventListener('click', () => step(-1));
document.querySelector('.next').addEventListener('click', () => step(1));
document.querySelector('.previous-arrow').addEventListener('click', () => step(-1));
document.querySelector('.next-arrow').addEventListener('click', () => step(1));
overviewButton.addEventListener('click', openOverview);
closeButton.addEventListener('click', closeOverview);
window.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !overview.hidden) return closeOverview();
  if (!overview.hidden) return;
  if (event.key === 'ArrowRight' || event.key === ' ') { event.preventDefault(); step(1); }
  if (event.key === 'ArrowLeft') { event.preventDefault(); step(-1); }
  if (event.key === 'Home') show(1);
  if (event.key === 'End') show(total);
});
document.querySelector('.stage').addEventListener('touchstart', event => { touchStart = event.changedTouches[0].screenX; }, { passive: true });
document.querySelector('.stage').addEventListener('touchend', event => { const distance = event.changedTouches[0].screenX - touchStart; if (Math.abs(distance) > 42) step(distance < 0 ? 1 : -1); }, { passive: true });
window.addEventListener('hashchange', () => { const n = Number(location.hash.replace('#slide-', '')); if (n >= 1 && n <= total) show(n, false); });
buildThumbnails();
const initial = Number(location.hash.replace('#slide-', ''));
show(initial >= 1 && initial <= total ? initial : 1, false);
