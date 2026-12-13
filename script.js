const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  nav.classList.toggle('open', !isOpen);
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
  });
});

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -28px 0px' });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('visible'));
}

document.querySelector('#year').textContent = new Date().getFullYear();

console.log("Helo and welcome in console. Why are you even here?");

// gallary

// ---------- Project image galleries ----------

let activeGallery = [];
let activeImageIndex = 0;

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxCounter = document.getElementById('lightbox-counter');

function openGallery(gallery, index) {
  activeGallery = [];

  const images = gallery.querySelectorAll('.gallery-main img, .gallery-thumbnails img');
  const usedSources = [];

  images.forEach(function(image) {
    const source = image.getAttribute('src');

    if (!usedSources.includes(source)) {
      usedSources.push(source);
      activeGallery.push({
        src: source,
        alt: image.getAttribute('alt') || 'Project screenshot'
      });
    }
  });

  activeImageIndex = index;
  updateGallery();
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeGallery() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function changeGalleryImage(direction) {
  activeImageIndex += direction;

  if (activeImageIndex < 0) {
    activeImageIndex = activeGallery.length - 1;
  }

  if (activeImageIndex >= activeGallery.length) {
    activeImageIndex = 0;
  }

  updateGallery();
}

function updateGallery() {
  if (activeGallery.length === 0) return;

  lightboxImage.src = activeGallery[activeImageIndex].src;
  lightboxImage.alt = activeGallery[activeImageIndex].alt;
  lightboxCounter.textContent = (activeImageIndex + 1) + ' / ' + activeGallery.length;
}

document.querySelectorAll('.project-gallery').forEach(function(gallery) {
  gallery.querySelectorAll('[data-image-index]').forEach(function(button) {
    button.addEventListener('click', function() {
      openGallery(gallery, Number(button.dataset.imageIndex));
    });
  });
});

document.querySelector('.lightbox-close').addEventListener('click', closeGallery);
document.querySelector('.lightbox-prev').addEventListener('click', function() {
  changeGalleryImage(-1);
});
document.querySelector('.lightbox-next').addEventListener('click', function() {
  changeGalleryImage(1);
});

lightbox.addEventListener('click', function(event) {
  if (event.target === lightbox) {
    closeGallery();
  }
});

document.addEventListener('keydown', function(event) {
  if (!lightbox.classList.contains('open')) return;

  if (event.key === 'Escape') closeGallery();
  if (event.key === 'ArrowLeft') changeGalleryImage(-1);
  if (event.key === 'ArrowRight') changeGalleryImage(1);
});
