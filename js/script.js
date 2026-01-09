/* ===============================
   SMOOTH SCROLL (NAV LINKS)
================================ */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});


/* ===============================
   REVEAL ANIMATION ON SCROLL
================================ */
const revealElements = document.querySelectorAll(
  '.skill-card, .project-card, .experience-card, .certificate-card, .education-card, .contact-card'
);

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(40px)';
  el.style.transition = 'all 0.6s ease';
  revealObserver.observe(el);
});


/* ===============================
   BUTTON HOVER MICRO EFFECT
================================ */
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    btn.style.transform = 'translateY(-4px)';
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'translateY(0)';
  });
});


/* ===============================
   THEME TOGGLE (PLACEHOLDER)
================================ */
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    alert('Dark mode is already enabled 🌙');
  });
}


/* ===============================
   CERTIFICATE FULLSCREEN MODAL
================================ */

// Create modal dynamically
const modal = document.createElement('div');
modal.className = 'certificate-modal';
modal.innerHTML = `
  <span class="modal-close">&times;</span>
  <img src="" alt="Certificate Full View">
  <a class="download-btn" href="" download>⬇ Download Certificate</a>
`;
document.body.appendChild(modal);

const modalImg = modal.querySelector('img');
const downloadBtn = modal.querySelector('.download-btn');
const closeBtn = modal.querySelector('.modal-close');

// Open modal on certificate click
document.querySelectorAll('.certificate-img').forEach(img => {
  img.addEventListener('click', () => {
    const fullSrc = img.dataset.full;
    const downloadSrc = img.dataset.download;

    modalImg.src = fullSrc;
    downloadBtn.href = downloadSrc;
    modal.style.display = 'flex';
  });
});

// Close modal (X button)
closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
  modalImg.src = '';
});

// Close modal (click outside image)
modal.addEventListener('click', e => {
  if (e.target === modal) {
    modal.style.display = 'none';
    modalImg.src = '';
  }
});
