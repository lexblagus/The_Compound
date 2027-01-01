const dialog = document.querySelector('.lightbox');

if (dialog) {
  const fullImage = dialog.querySelector('.lightbox-image');
  const caption = dialog.querySelector('.lightbox-caption');
  const count = dialog.querySelector('.lightbox-count');
  const directLink = dialog.querySelector('.lightbox-direct-link');
  const closeButton = dialog.querySelector('.lightbox-close');
  const previousButton = dialog.querySelector('.lightbox-previous');
  const nextButton = dialog.querySelector('.lightbox-next');
  let gallery = [];
  let currentIndex = 0;
  let rightToLeft = false;

  const showImage = (index) => {
    currentIndex = (index + gallery.length) % gallery.length;
    const anchor = gallery[currentIndex];
    const image = anchor.querySelector('img');
    const description = anchor.dataset.lightboxCaption || image?.alt || 'Full-size image';

    fullImage.src = anchor.href;
    fullImage.alt = image?.alt || description;
    caption.textContent = description;
    directLink.href = anchor.href;
    count.textContent = `${currentIndex + 1} / ${gallery.length}`;
    const multiple = gallery.length > 1;
    previousButton.hidden = !multiple;
    nextButton.hidden = !multiple;
  };

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('a[data-lightbox]');
    if (!trigger) return;

    event.preventDefault();
    const group = trigger.dataset.lightbox;
    rightToLeft = trigger.dataset.lightboxDirection === 'rtl';
    previousButton.textContent = rightToLeft ? '→' : '←';
    nextButton.textContent = rightToLeft ? '←' : '→';
    previousButton.setAttribute('aria-label', rightToLeft ? 'Previous preview' : 'Previous image');
    nextButton.setAttribute('aria-label', rightToLeft ? 'Next preview' : 'Next image');
    gallery = [...document.querySelectorAll('a[data-lightbox]')]
      .filter((anchor) => anchor.dataset.lightbox === group);
    const index = gallery.indexOf(trigger);
    showImage(index < 0 ? 0 : index);
    dialog.showModal();
    closeButton.focus();
  });

  closeButton.addEventListener('click', () => dialog.close());
  previousButton.addEventListener('click', () => showImage(currentIndex - 1));
  nextButton.addEventListener('click', () => showImage(currentIndex + 1));

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' && gallery.length > 1) {
      event.preventDefault();
      showImage(currentIndex + (rightToLeft ? 1 : -1));
    }
    if (event.key === 'ArrowRight' && gallery.length > 1) {
      event.preventDefault();
      showImage(currentIndex + (rightToLeft ? -1 : 1));
    }
  });

  dialog.addEventListener('close', () => {
    fullImage.removeAttribute('src');
    gallery = [];
  });
}
