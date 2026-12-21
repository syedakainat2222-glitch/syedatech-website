/* ==========================================
   SyedaTech - Interactive Core Script
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Professional Dynamic Logo Injection
  const professionalLogoHTML = `
    <svg width="36" height="36" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" style="flex-shrink:0;">
      <defs>
        <linearGradient id="logoGradJS" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#1e3a8a"/>
          <stop offset="50%" stop-color="#2563eb"/>
          <stop offset="100%" stop-color="#7c3aed"/>
        </linearGradient>
        <linearGradient id="swooshJS" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#60a5fa"/>
          <stop offset="100%" stop-color="#e879f9"/>
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="10" fill="url(#logoGradJS)"/>
      <path d="M13 13C13 10.5 15.5 9 19 9H27C29.5 9 31 10.5 31 13C31 15.5 29.5 17 27 17H17C15 17 14 18 14 20C14 22 15 23 17 23H25C28 23 30 25 30 28C30 31 28 33 25 33H16C13 33 11 31 11 29" stroke="white" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M9 26C15 18 24 14 33 13" stroke="url(#swooshJS)" stroke-width="3.5" stroke-linecap="round"/>
    </svg>
    <span class="logo-text">Syeda<span class="tech">Tech</span></span>
  `;

  document.querySelectorAll('.logo').forEach(logoEl => {
    logoEl.innerHTML = professionalLogoHTML;
  });

  // Mobile Navigation Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const isExpanded = navMenu.classList.contains('active');
      mobileToggle.setAttribute('aria-expanded', isExpanded);
    });
  }

  // FAQ Accordion Toggle
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const faqItem = question.parentElement;
      const isActive = faqItem.classList.contains('active');

      // Close all other items
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
      });

      // Toggle current
      if (!isActive) {
        faqItem.classList.add('active');
      }
    });
  });

  // Tools Page Live Filtering & Search
  const searchInput = document.getElementById('toolSearch');
  const filterTabs = document.querySelectorAll('.tab-btn');
  const toolCards = document.querySelectorAll('.tool-card-item');

  if (toolCards.length > 0) {
    let currentCategory = 'all';
    let currentQuery = '';

    const filterTools = () => {
      toolCards.forEach(card => {
        const category = card.getAttribute('data-category');
        const title = card.getAttribute('data-title').toLowerCase();
        const desc = card.getAttribute('data-desc').toLowerCase();

        const matchesCategory = (currentCategory === 'all' || category === currentCategory);
        const matchesSearch = title.includes(currentQuery) || desc.includes(currentQuery);

        if (matchesCategory && matchesSearch) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    };

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        currentQuery = e.target.value.toLowerCase().trim();
        filterTools();
      });
    }

    filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        filterTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        currentCategory = tab.getAttribute('data-category');
        filterTools();
      });
    });
  }

  // Contact Form Submission Simulation
  const contactForm = document.getElementById('contactForm');
  const contactSuccess = document.getElementById('contactSuccess');

  if (contactForm && contactSuccess) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      contactSuccess.style.display = 'block';
      contactForm.reset();

      setTimeout(() => {
        contactSuccess.style.display = 'none';
      }, 6000);
    });
  }
});
