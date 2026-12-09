const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('#main-nav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Abrir menú');
    });
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());

// Accessible photo carousel: arrows, keyboard navigation, and selectable thumbnails.
const galleryImage = document.querySelector('#gallery-image');
const galleryCaption = document.querySelector('#gallery-caption');
const galleryCounter = document.querySelector('#gallery-counter');
const galleryThumbs = Array.from(document.querySelectorAll('.gallery-thumb'));
const previousButton = document.querySelector('.gallery-prev');
const nextButton = document.querySelector('.gallery-next');
let activeGalleryIndex = Math.max(0, galleryThumbs.findIndex((thumb) => thumb.classList.contains('is-active')));

function showGalleryImage(index) {
  if (!galleryImage || !galleryThumbs.length) return;
  activeGalleryIndex = (index + galleryThumbs.length) % galleryThumbs.length;
  const selected = galleryThumbs[activeGalleryIndex];
  const source = selected.dataset.src;
  const alt = selected.dataset.alt;
  const caption = selected.dataset.caption;
  if (!source || !alt) return;

  galleryImage.src = source;
  galleryImage.alt = alt;
  if (galleryCaption) galleryCaption.textContent = caption || '';
  if (galleryCounter) {
    galleryCounter.textContent = `${String(activeGalleryIndex + 1).padStart(2, '0')} / ${String(galleryThumbs.length).padStart(2, '0')}`;
  }
  galleryThumbs.forEach((thumb, i) => {
    const active = i === activeGalleryIndex;
    thumb.classList.toggle('is-active', active);
    thumb.setAttribute('aria-pressed', String(active));
  });
  selected.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
}

galleryThumbs.forEach((thumb, index) => {
  thumb.addEventListener('click', () => showGalleryImage(index));
});
if (previousButton) previousButton.addEventListener('click', () => showGalleryImage(activeGalleryIndex - 1));
if (nextButton) nextButton.addEventListener('click', () => showGalleryImage(activeGalleryIndex + 1));

document.addEventListener('keydown', (event) => {
  if (!galleryImage) return;
  const gallery = document.querySelector('#galeria');
  if (!gallery) return;
  const rect = gallery.getBoundingClientRect();
  const galleryIsVisible = rect.top < window.innerHeight && rect.bottom > 0;
  if (!galleryIsVisible || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === 'ArrowLeft') showGalleryImage(activeGalleryIndex - 1);
  if (event.key === 'ArrowRight') showGalleryImage(activeGalleryIndex + 1);
});


// YouTube previews: keep local file previews error-free; load the inline player once hosted.
const youtubePreviews = document.querySelectorAll('.youtube-preview[data-video-id]');
youtubePreviews.forEach((preview) => {
  preview.addEventListener('click', (event) => {
    // file:// pages do not provide a normal HTTP Referer, which YouTube needs for its embedded player.
    // In that case, keep the normal link and open the video on YouTube.
    if (window.location.protocol === 'file:') return;
    event.preventDefault();
    const videoId = preview.dataset.videoId;
    if (!videoId) return;
    const frame = document.createElement('iframe');
    frame.className = 'youtube-player-inline';
    frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
    frame.title = preview.getAttribute('aria-label') || 'Video de Matias Viamonte';
    frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    frame.referrerPolicy = 'origin';
    frame.allowFullscreen = true;
    preview.replaceWith(frame);
  });
});

// Separate photo carousel for Los Elementales.
const bandImage = document.querySelector('#band-gallery-image');
const bandCounter = document.querySelector('#band-gallery-counter');
const bandLabel = document.querySelector('#band-gallery-label');
const bandThumbs = Array.from(document.querySelectorAll('.band-gallery-thumb'));
const bandPrevious = document.querySelector('.band-gallery-prev');
const bandNext = document.querySelector('.band-gallery-next');
let activeBandIndex = Math.max(0, bandThumbs.findIndex((thumb) => thumb.classList.contains('is-active')));

function showBandImage(index) {
  if (!bandImage || !bandThumbs.length) return;
  activeBandIndex = (index + bandThumbs.length) % bandThumbs.length;
  const selected = bandThumbs[activeBandIndex];
  const source = selected.dataset.src;
  const alt = selected.dataset.alt;
  const caption = selected.dataset.caption;
  if (!source || !alt) return;
  bandImage.src = source;
  bandImage.alt = alt;
  if (bandLabel) bandLabel.textContent = caption || 'Los Elementales';
  if (bandCounter) bandCounter.textContent = `${String(activeBandIndex + 1).padStart(2, '0')} / ${String(bandThumbs.length).padStart(2, '0')}`;
  bandThumbs.forEach((thumb, i) => {
    const active = i === activeBandIndex;
    thumb.classList.toggle('is-active', active);
    thumb.setAttribute('aria-pressed', String(active));
  });
  selected.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
}

bandThumbs.forEach((thumb, index) => thumb.addEventListener('click', () => showBandImage(index)));
if (bandPrevious) bandPrevious.addEventListener('click', () => showBandImage(activeBandIndex - 1));
if (bandNext) bandNext.addEventListener('click', () => showBandImage(activeBandIndex + 1));
