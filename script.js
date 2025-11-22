// script.js
document.addEventListener('DOMContentLoaded', () => {
  /* -------------------------------
     AOS Animation Initialization
  -------------------------------- */
  AOS.init({
    duration: 1000,
    easing: 'ease-in-out-cubic',
    once: true,
    offset: 100,
    delay: 100,
    mirror: false
  });

  /* -------------------------------
     Enhanced Loading Screen
  -------------------------------- */
  const loadingScreen = document.getElementById('loading-screen');
  let progress = 0;
  const simulateLoading = () => {
    const interval = setInterval(() => {
      progress += Math.random() * 15;
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          loadingScreen.classList.add('fade-out');
          setTimeout(() => {
            loadingScreen.style.display = 'none';
            document.body.classList.add('loaded');
          }, 500);
        }, 300);
      }
    }, 100);
  };
  simulateLoading();

  /* -------------------------------
     Header Scroll Effect
  -------------------------------- */
  const header = document.querySelector('header');
  let lastScrollY = window.scrollY;
  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    if (currentScrollY > 100) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
    header.style.transform = currentScrollY > lastScrollY && currentScrollY > 200 ? 'translateY(-100%)' : 'translateY(0)';
    lastScrollY = currentScrollY;
  });

  /* -------------------------------
     Mobile Menu Toggle
  -------------------------------- */
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const closeMenu = document.querySelector('.close-menu');
  let touchStartX = 0, touchEndX = 0;

  const toggleMobileMenu = (show) => {
    const isActive = show ?? !mobileMenu.classList.contains('active');
    hamburger.classList.toggle('active', isActive);
    mobileMenu.classList.toggle('active', isActive);
    document.body.style.overflow = isActive ? 'hidden' : '';
    mobileMenu.style.transform = isActive ? 'translateX(0)' : 'translateX(100%)';
  };
  hamburger.addEventListener('click', () => toggleMobileMenu());
  closeMenu.addEventListener('click', () => toggleMobileMenu(false));
  mobileMenu.addEventListener('touchstart', e => touchStartX = e.changedTouches[0].screenX);
  mobileMenu.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    if (touchStartX - touchEndX > 50) toggleMobileMenu(false);
  });
  document.querySelectorAll('.mobile-menu a').forEach(link => link.addEventListener('click', () => toggleMobileMenu(false)));

  /* -------------------------------
     Back to Top with Scroll Progress
  -------------------------------- */
  const backToTopBtn = document.getElementById('back-to-top');
  const progressCircle = document.createElement('div');
  progressCircle.className = 'back-to-top-progress';
  backToTopBtn.appendChild(progressCircle);
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    if (scrollTop > 300) {
      backToTopBtn.classList.add('active');
      progressCircle.style.background = `conic-gradient(#FB8500 ${progress}%, transparent ${progress}%)`;
    } else backToTopBtn.classList.remove('active');
  });
  backToTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* -------------------------------
     Portfolio Filter + Search
  -------------------------------- */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');
  const portfolioContainer = document.querySelector('.portfolio-container');
  let activeFilter = 'all';

  const searchContainer = document.createElement('div');
  searchContainer.className = 'portfolio-search';
  searchContainer.innerHTML = `<input type="text" placeholder="Search projects..." class="search-input"><button class="search-clear" style="display:none;">×</button>`;
  document.querySelector('.filter-buttons').parentNode.insertBefore(searchContainer, portfolioContainer);
  const searchInput = document.querySelector('.search-input');
  const searchClear = document.querySelector('.search-clear');

  const filterPortfolio = (category = activeFilter, searchTerm = '') => {
    let visibleItems = 0;
    portfolioItems.forEach(item => {
      const matchesCategory = category === 'all' || item.dataset.category === category;
      const matchesSearch = item.querySelector('.portfolio-info h3').textContent.toLowerCase().includes(searchTerm.toLowerCase());
      if (matchesCategory && matchesSearch) {
        item.style.display = 'block';
        setTimeout(() => (item.style.opacity = '1'), visibleItems * 100);
        visibleItems++;
      } else item.style.display = 'none';
    });
    const noResults = document.querySelector('.no-results') || Object.assign(document.createElement('div'), { className: 'no-results', innerHTML: '<p>No projects found.</p>' });
    if (!document.querySelector('.no-results')) portfolioContainer.appendChild(noResults);
    noResults.style.display = visibleItems === 0 ? 'block' : 'none';
  };

  filterButtons.forEach(button => button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    activeFilter = button.dataset.category;
    filterPortfolio(activeFilter, searchInput.value);
  }));

  searchInput.addEventListener('input', e => {
    searchClear.style.display = e.target.value ? 'block' : 'none';
    filterPortfolio(activeFilter, e.target.value);
  });
  searchClear.addEventListener('click', () => {
    searchInput.value = '';
    searchClear.style.display = 'none';
    filterPortfolio(activeFilter, '');
  });

  /* -------------------------------
     Video Modal
  -------------------------------- */
  const modal = document.getElementById('video-modal');
  const modalVideo = document.getElementById('modal-video');
  const closeModalBtn = document.querySelector('.close-modal');
  const playIcons = document.querySelectorAll('.play-icon');

  const openModal = (src) => {
    modalVideo.src = src; // use direct /preview link
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.style.display = 'none';
    modalVideo.src = ''; // stop playback
    document.body.style.overflow = '';
  };

  // Open modal on play icon click
  playIcons.forEach(icon => {
    icon.addEventListener('click', (e) => {
      e.preventDefault();
      const videoSrc = icon.parentElement.getAttribute('href');
      openModal(videoSrc);
    });
  });

  // Close modal when X is clicked
  closeModalBtn.addEventListener('click', closeModal);

  // Close modal on ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
      closeModal();
    }
  });

  // Optional: close modal when clicking outside video
  window.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  /* -------------------------------
     Contact Form with EmailJS
  -------------------------------- */
  const contactForm = document.getElementById("contact-form");
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const templateParams = {
      from_name: formData.get("name"),
      from_email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    };
    const submitBtn = contactForm.querySelector("button[type='submit']");
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;

    try {
      await emailjs.send("service_3jwr8mj", "template_op7t8sl", templateParams);
      submitBtn.textContent = "Sent Successfully!";
      showNotification("Message sent successfully!", "success");
      setTimeout(() => {
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }, 3000);
    } catch (error) {
      console.error("EmailJS Error:", error);
      submitBtn.textContent = "Failed to Send";
      showNotification("Failed to send message. Please try again.", "error");
      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }, 3000);
    }
  });

  function showNotification(message, type = "info") {
    const n = document.createElement("div");
    n.className = `notification notification-${type}`;
    n.innerHTML = `<span>${message}</span><button class="notification-close">×</button>`;
    document.body.appendChild(n);
    setTimeout(() => n.classList.add("show"), 100);
    setTimeout(() => { n.classList.remove("show"); setTimeout(() => n.remove(), 300); }, 5000);
    n.querySelector(".notification-close").addEventListener("click", () => { n.remove(); });
  }

  /* -------------------------------
     Typing Effect for Hero Title
  -------------------------------- */
  const heroTitle = document.querySelector('.hero h1');
  if (heroTitle) {
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    const cursor = document.createElement('span');
    cursor.className = 'typing-cursor';
    cursor.textContent = '|';
    heroTitle.appendChild(cursor);
    let i = 0;
    (function type() {
      if (i < text.length) {
        const span = document.createElement('span');
        span.textContent = text.charAt(i++);
        heroTitle.insertBefore(span, cursor);
        setTimeout(type, 50 + Math.random() * 50);
      } else {
        setInterval(() => (cursor.style.opacity = cursor.style.opacity === '0' ? '1' : '0'), 500);
      }
    })();
  }
});
