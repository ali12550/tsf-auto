// --- Custom Package Builder Logic ---

document.addEventListener('DOMContentLoaded', () => {
  initPackageBuilder();
});

function initPackageBuilder() {
  const serviceCards = document.querySelectorAll('.service-item-detail');
  const countLabel = document.getElementById('builder-count-label');
  const listLabel = document.getElementById('builder-services-list');
  const priceLabel = document.getElementById('builder-total-price');
  const bookBtn = document.getElementById('open-booking-modal-btn');

  const modal = document.getElementById('interactive-modal');
  const bookingContent = document.getElementById('booking-modal-content');
  const genericContent = document.getElementById('generic-modal-content');
  const modalPrice = document.getElementById('booking-modal-price-display');

  if (!serviceCards.length || !priceLabel || !bookBtn) return;

  let selectedServices = new Map(); // Store ID -> { name, price }

  serviceCards.forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-service-id');
      const name = card.querySelector('.service-detail-title').innerText;
      const price = parseFloat(card.getAttribute('data-price'));

      card.classList.toggle('selected');

      if (card.classList.contains('selected')) {
        selectedServices.set(id, { name, price });
      } else {
        selectedServices.delete(id);
      }

      updateBuilderSummary();
    });
  });

  function updateBuilderSummary() {
    let total = 0;
    let names = [];

    selectedServices.forEach(service => {
      total += service.price;
      names.push(service.name);
    });

    // Update Count Label
    const count = selectedServices.size;
    if (count === 0) {
      countLabel.innerText = '0 Services Selected';
      listLabel.innerText = 'Select your services above to build a custom package.';
      priceLabel.innerText = '$0';
      bookBtn.disabled = true;
    } else {
      countLabel.innerText = `${count} ${count === 1 ? 'Service' : 'Services'} Selected`;
      listLabel.innerText = names.join(' + ');
      priceLabel.innerText = `$${total}`;
      bookBtn.disabled = false;
    }
  }

  // --- Open Booking Form ---
  bookBtn.addEventListener('click', () => {
    let total = 0;
    selectedServices.forEach(service => total += service.price);

    // Setup Booking Modal Content
    modalPrice.innerText = `$${total}`;

    // Hide other layouts in modal
    const children = modal.querySelectorAll('.dialog-modal-card, #lightbox-modal-content');
    children.forEach(child => child.style.display = 'none');

    bookingContent.style.display = 'block';
    modal.classList.add('open');
  });

  // --- Submit Booking Form ---
  const bookingForm = document.getElementById('booking-form-element');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('booking-name').value;
      const email = document.getElementById('booking-email').value;
      const date = document.getElementById('booking-date').value;
      
      let names = [];
      let total = 0;
      selectedServices.forEach(service => {
        names.push(service.name);
        total += service.price;
      });

      console.log("Submitting custom booking request:", { name, email, date, services: names, total });

      // Close Booking Form & Show Generic Success Modal
      bookingContent.style.display = 'none';

      document.getElementById('generic-title').innerText = 'Booking Request Received!';
      document.getElementById('generic-message').innerText = 
        `Hey ${name}, we have locked in your estimate of $${total} for: ${names.join(', ')}. ` +
        `We will check our availability for ${date} and reach out to you at ${email} shortly to finalize your booking!`;

      const iconBox = document.getElementById('generic-modal-icon-box');
      if (iconBox) {
        iconBox.innerHTML = '<i data-lucide="calendar-check"></i>';
        lucide.createIcons();
      }

      // Reset Builder Selection & Form
      serviceCards.forEach(card => card.classList.remove('selected'));
      selectedServices.clear();
      updateBuilderSummary();
      bookingForm.reset();

      genericContent.style.display = 'block';
    });
  }
}
