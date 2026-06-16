// --- Common UI Interactivity & Form Handlers ---

document.addEventListener('DOMContentLoaded', () => {
  initNavbarScroll();
  initMobileMenu();
  initPolicyTriggers();
  initContactForm();
});

// --- Navbar Scrolled State ---
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const checkScroll = () => {
    // If on homepage and at the top, navbar is transparent. On other pages it is always scrolled style.
    const isHomepage = window.location.pathname.endsWith('index.html') || window.location.pathname === '/' || !window.location.pathname.includes('.html');
    if (window.scrollY > 50 || !isHomepage) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', checkScroll);
  checkScroll(); // Initial check
}

// --- Mobile Navigation Menu Toggler ---
function initMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const links = document.getElementById('nav-links');
  if (!toggle || !links) return;

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    links.classList.toggle('open');
    toggle.classList.toggle('open');
  });

  // Close menu when clicking a link
  const navLinks = links.querySelectorAll('a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.classList.remove('open');
    });
  });

  // Close menu when clicking outside the navbar
  document.addEventListener('click', (e) => {
    const navbar = document.getElementById('navbar');
    if (navbar && !navbar.contains(e.target)) {
      links.classList.remove('open');
      toggle.classList.remove('open');
    }
  });

  // Handle window resizing
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      links.classList.remove('open');
      toggle.classList.remove('open');
    }
  });
}

// --- Footer Policy Dialogs ---
function initPolicyTriggers() {
  const triggers = document.querySelectorAll('.policy-link-trigger');
  const modal = document.getElementById('interactive-modal');
  const genericContent = document.getElementById('generic-modal-content');
  const bookingContent = document.getElementById('booking-modal-content');
  const lightboxContent = document.getElementById('lightbox-modal-content');
  const dialogContent = document.getElementById('dialog-modal-content');
  
  if (!triggers || !modal) return;

  const policies = {
    privacy: {
      title: 'Privacy Policy',
      message: 'At The Shutter Factory, we value your privacy. We collect minimal information required to fulfill orders and book sessions. We do not sell or share your personal data with third parties. All files are securely processed.'
    },
    accessibility: {
      title: 'Accessibility Statement',
      message: 'We are committed to ensuring digital accessibility for people with disabilities. We are continually improving the user experience for everyone, and applying the relevant accessibility standards (WCAG 2.1 level AA).'
    },
    shipping: {
      title: 'Shipping Policy',
      message: 'All physical studio merchandise (desk mats, apparel) is processed within 2-3 business days. Domestic shipping takes 3-7 business days. You will receive a tracking link via email once shipped.'
    },
    terms: {
      title: 'Terms & Conditions',
      message: 'By booking a photography or videography session, you agree to our base deposit and cancelation rules. Deposits are refundable up to 48 hours prior to the session date. Full copyright details are agreed upon contract signing.'
    },
    refund: {
      title: 'Refund Policy',
      message: 'We want you to love your studio merchandise. If you are not satisfied with your apparel or desk mat, you can return it within 30 days of delivery in unused condition for a full refund.'
    }
  };

  triggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const type = trigger.getAttribute('data-type');
      const policy = policies[type];
      if (!policy) return;

      // Close all other layouts in the modal
      if (bookingContent) bookingContent.style.display = 'none';
      if (lightboxContent) lightboxContent.style.display = 'none';
      if (dialogContent) dialogContent.style.display = 'none';

      // Setup and open generic modal
      document.getElementById('generic-title').innerText = policy.title;
      document.getElementById('generic-message').innerText = policy.message;
      
      const iconBox = document.getElementById('generic-modal-icon-box');
      if (iconBox) {
        iconBox.innerHTML = '<i data-lucide="shield-check"></i>';
        lucide.createIcons();
      }

      genericContent.style.display = 'block';
      modal.classList.add('open');
    });
  });

  // Modal closing logic
  const closeBtn = document.getElementById('modal-close-btn');
  const genericClose = document.getElementById('generic-close-btn');
  
  const closeModal = () => {
    modal.classList.remove('open');
    setTimeout(() => {
      genericContent.style.display = 'none';
      if (bookingContent) bookingContent.style.display = 'none';
      if (lightboxContent) lightboxContent.style.display = 'none';
      if (dialogContent) dialogContent.style.display = 'none';
    }, 400);
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (genericClose) genericClose.addEventListener('click', closeModal);

  // Close when clicking overlay (modal background)
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });
}

// --- Contact Form Submission & Validation ---
function initContactForm() {
  const form = document.getElementById('contact-form-element');
  const modal = document.getElementById('interactive-modal');
  const genericContent = document.getElementById('generic-modal-content');
  
  if (!form || !modal || !genericContent) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;
    const project = document.getElementById('contact-project').value;

    // Simulate database write / email API
    console.log("Submitting Contact outreach request:", { name, email, project });

    // Setup Success Modal
    document.getElementById('generic-title').innerText = 'Thank You, ' + name + '!';
    document.getElementById('generic-message').innerText = 'Your outreach message has been successfully received. We will check our schedule and get back to you at ' + email + ' within 24 hours to discuss your ' + project + ' project.';
    
    const iconBox = document.getElementById('generic-modal-icon-box');
    if (iconBox) {
      iconBox.innerHTML = '<i data-lucide="mail-check"></i>';
      lucide.createIcons();
    }

    // Reset Form
    form.reset();

    // Show Modal
    genericContent.style.display = 'block';
    modal.classList.add('open');
  });
}
