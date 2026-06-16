// --- Portfolio Gallery Filtering & Lightbox Modal ---

document.addEventListener('DOMContentLoaded', () => {
  initPortfolioFilter();
  initPortfolioLightbox();
});

// --- Filter Grid Items by Category ---
function initPortfolioFilter() {
  const filterContainer = document.getElementById('portfolio-filters');
  const items = document.querySelectorAll('.portfolio-item');
  if (!filterContainer || !items.length) return;

  const buttons = filterContainer.querySelectorAll('.filter-btn');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      // Toggle Active Class on buttons
      buttons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');

      items.forEach(item => {
        const itemCategory = item.getAttribute('data-category');

        // Apply scale transition style
        item.style.transition = 'opacity 0.35s ease, transform 0.35s ease';

        if (filterValue === 'all' || itemCategory === filterValue) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.92)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 350);
        }
      });
    });
  });
}

// --- Lightbox / Image Zoom Viewer ---
function initPortfolioLightbox() {
  const items = document.querySelectorAll('.portfolio-item');
  const modal = document.getElementById('interactive-modal');
  const lightboxContent = document.getElementById('lightbox-modal-content');
  const bookingContent = document.getElementById('booking-modal-content');
  const dialogContent = document.getElementById('dialog-modal-content');
  const genericContent = document.getElementById('generic-modal-content');

  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCat = document.getElementById('lightbox-cat');

  if (!items.length || !modal || !lightboxContent) return;

  items.forEach(item => {
    item.addEventListener('click', () => {
      const imgPath = item.getAttribute('data-img');
      const category = item.querySelector('.portfolio-category')?.innerText || 'Creative';
      const title = item.querySelector('.portfolio-title')?.innerText || 'Project Title';

      if (!imgPath) return;

      // Close other layouts
      if (bookingContent) bookingContent.style.display = 'none';
      if (dialogContent) dialogContent.style.display = 'none';
      if (genericContent) genericContent.style.display = 'none';

      // Setup Lightbox Content
      lightboxImg.src = imgPath;
      lightboxTitle.innerText = title;
      lightboxCat.innerText = category;

      // Display Lightbox and open Modal
      lightboxContent.style.display = 'block';
      modal.classList.add('open');
    });
  });
}
