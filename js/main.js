/* ==========================================
   SyedaTech - Interactive Core Script
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Inject Favicon dynamically across all pages
  const faviconLink = document.createElement('link');
  faviconLink.rel = 'icon';
  faviconLink.type = 'image/svg+xml';
  faviconLink.href = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='24' fill='%231e3a8a'/><text x='50%' y='55%' dominant-baseline='middle' text-anchor='middle' fill='white' font-size='60' font-weight='bold' font-family='sans-serif'>S</text></svg>";
  document.head.appendChild(faviconLink);

  // Clean Text-Only Logo Rendering across all pages
  document.querySelectorAll('.logo').forEach(logoEl => {
    const href = logoEl.getAttribute('href') || 'index.html';
    logoEl.innerHTML = `<a href="${href}" class="logo" style="display:inline-flex; align-items:center; text-decoration:none;"><span class="logo-text">Syeda<span class="tech" style="color:var(--secondary);">Tech</span></span></a>`;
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
