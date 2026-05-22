/* ========================================
   NAM ĐỊNH TOURISM - JavaScript
   3D Effects, Animations & Interactions
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
  // ======== Preloader ========
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
    }, 1200);
  });

  // Fallback: hide preloader after 4 seconds max
  setTimeout(() => {
    preloader.classList.add('hidden');
  }, 4000);

  // ======== Hero Particles ========
  createHeroParticles();

  // ======== Navigation ========
  initNavigation();

  // ======== 3D Tilt Effect for Attraction Cards ========
  init3DTiltCards();

  // ======== Hero Parallax ========
  initHeroParallax();

  // ======== Scroll Reveal Animations ========
  initScrollReveal();

  // ======== Stats Counter ========
  initStatsCounter();

  // ======== Back to Top Button ========
  initBackToTop();

  // ======== Smooth Scroll ========
  initSmoothScroll();

  // ======== 3D Mouse Move Effect on Hero ========
  initHero3D();

  // ======== Interactive Map ========
  initInteractiveMap();
});

// ======== Hero Particles Generation ========
function createHeroParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;

  const particleCount = 40;
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    const x = Math.random() * 100;
    const size = Math.random() * 4 + 2;
    const delay = Math.random() * 8;
    const duration = Math.random() * 6 + 6;
    const opacity = Math.random() * 0.5 + 0.2;
    
    particle.style.cssText = `
      left: ${x}%;
      width: ${size}px;
      height: ${size}px;
      animation-delay: ${delay}s;
      animation-duration: ${duration}s;
      opacity: ${opacity};
    `;
    
    // Random gold/red color
    if (Math.random() > 0.5) {
      particle.style.background = '#d4a843';
      particle.style.boxShadow = '0 0 6px rgba(212, 168, 67, 0.6)';
    } else {
      particle.style.background = '#c8102e';
      particle.style.boxShadow = '0 0 6px rgba(200, 16, 46, 0.6)';
    }
    
    container.appendChild(particle);
  }
}

// ======== Navigation ========
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const links = navLinks.querySelectorAll('a');

  // Scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile toggle
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close menu on link click
  links.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });

  // Active link on scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 200;
      const sectionId = section.getAttribute('id');
      
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        links.forEach(link => link.classList.remove('active'));
        const activeLink = navLinks.querySelector(`a[href="#${sectionId}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  });
}

// ======== 3D Tilt Cards ========
function init3DTiltCards() {
  const cards = document.querySelectorAll('.attraction-card');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;
      
      card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1200px) rotateX(0) rotateY(0) scale(1)';
    });
  });

  // 3D tilt for stat items
  const statItems = document.querySelectorAll('.stat-item');
  statItems.forEach(item => {
    item.addEventListener('mousemove', (e) => {
      const rect = item.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -10;
      const rotateY = ((x - centerX) / centerX) * 10;
      
      item.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });
    
    item.addEventListener('mouseleave', () => {
      item.style.transform = '';
    });
  });
}

// ======== Hero Parallax ========
function initHeroParallax() {
  const heroBg = document.getElementById('heroBgImg');
  
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    const heroSection = document.getElementById('hero');
    if (!heroSection) return;
    
    const heroHeight = heroSection.offsetHeight;
    
    if (scrollY <= heroHeight) {
      const parallax = scrollY * 0.4;
      if (heroBg) {
        heroBg.style.transform = `translateY(${parallax}px) scale(1.1)`;
      }
    }
  });
}

// ======== Hero 3D Mouse Move ========
function initHero3D() {
  const heroContent = document.getElementById('heroContent');
  const hero = document.getElementById('hero');
  
  if (!hero || !heroContent) return;
  
  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    
    heroContent.style.transform = `
      perspective(1200px) 
      rotateX(${y * -5}deg) 
      rotateY(${x * 5}deg) 
      translateZ(20px)
    `;
  });
  
  hero.addEventListener('mouseleave', () => {
    heroContent.style.transform = '';
  });
}

// ======== Scroll Reveal ========
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  revealElements.forEach(el => revealObserver.observe(el));
}

// ======== Stats Counter Animation ========
function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number');
  let hasAnimated = false;
  
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasAnimated) {
        hasAnimated = true;
        animateCounters();
      }
    });
  }, { threshold: 0.3 });
  
  const statsSection = document.querySelector('.stats-section');
  if (statsSection) {
    statsObserver.observe(statsSection);
  }
  
  function animateCounters() {
    statNumbers.forEach(num => {
      const target = parseInt(num.dataset.target);
      const duration = 2000;
      const startTime = performance.now();
      
      function updateCount(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);
        
        num.textContent = current.toLocaleString() + '+';
        
        if (progress < 1) {
          requestAnimationFrame(updateCount);
        }
      }
      
      requestAnimationFrame(updateCount);
    });
  }
}

// ======== Back to Top ========
function initBackToTop() {
  const backToTopBtn = document.getElementById('backToTop');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// ======== Smooth Scroll ========
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');
  
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const target = document.querySelector(targetId);
      
      if (target) {
        const offsetTop = target.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ======== Lightbox ========
function openLightbox(element) {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const img = element.querySelector('img');
  
  if (img && lightbox && lightboxImg) {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

// Close lightbox with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeLightbox();
  }
});

// ======== Magnetic Buttons ========
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
  });
  
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
  });
});

// ======== Culture Image Parallax ========
window.addEventListener('scroll', () => {
  const cultureImgs = document.querySelectorAll('.culture-img');
  const scrollY = window.pageYOffset;
  
  cultureImgs.forEach((img, index) => {
    const rect = img.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      const offset = (window.innerHeight - rect.top) * 0.03;
      const rotation = index === 0 ? -3 + offset * 0.1 : 3 - offset * 0.1;
      img.style.transform = `rotate(${rotation}deg) translateY(${offset * (index === 0 ? -1 : 1)}px)`;
    }
  });
});

// ======== Gallery Hover 3D ========
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('mousemove', (e) => {
    const rect = item.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    
    item.style.transform = `scale(1.02) perspective(800px) rotateX(${y * -5}deg) rotateY(${x * 5}deg)`;
  });
  
  item.addEventListener('mouseleave', () => {
    item.style.transform = '';
  });
});

// ======== Interactive Map ========
function initInteractiveMap() {
  const mapContainer = document.getElementById('leafletMap');
  if (!mapContainer || typeof L === 'undefined') return;

  // Center map on Nam Dinh
  const map = L.map('leafletMap', {
    scrollWheelZoom: false
  }).setView([20.35, 106.25], 10);

  L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    subdomains: 'abcd',
    maxZoom: 19
  }).addTo(map);

  const locations = [
    { name: "Phở Nam Định (Hàng Thao)", lat: 20.4370, lng: 106.1630, type: "food", desc: "Đặc sản số 1 Nam Định", link: "https://www.google.com/maps/dir/?api=1&destination=20.4370,106.1630" },
    { name: "Bánh Cuốn Làng Kênh", lat: 20.3700, lng: 106.1900, type: "food", desc: "Làng Kênh, Nam Trực", link: "https://www.google.com/maps/dir/?api=1&destination=20.3700,106.1900" },
    { name: "Bánh Gai Bà Thi", lat: 20.4360, lng: 106.1600, type: "food", desc: "Phố Hàng Tiện", link: "https://www.google.com/maps/dir/?api=1&destination=20.4360,106.1600" },
    { name: "Kẹo Sìu Châu", lat: 20.4350, lng: 106.1590, type: "food", desc: "Phố Sìu Châu", link: "https://www.google.com/maps/dir/?api=1&destination=20.4350,106.1590" },
    { name: "Đền Trần", lat: 20.4388, lng: 106.1773, type: "attraction", desc: "Di tích Quốc gia", link: "https://www.google.com/maps/dir/?api=1&destination=20.4388,106.1773" },
    { name: "Phủ Dầy", lat: 20.3583, lng: 106.0789, type: "attraction", desc: "Tín ngưỡng UNESCO", link: "https://www.google.com/maps/dir/?api=1&destination=20.3583,106.0789" },
    { name: "Vườn Quốc Gia Xuân Thủy", lat: 20.2500, lng: 106.5500, type: "attraction", desc: "Khu Ramsar", link: "https://www.google.com/maps/dir/?api=1&destination=20.2500,106.5500" },
    { name: "Cầu Ngói Chùa Lương", lat: 20.1828, lng: 106.2978, type: "attraction", desc: "Kiến trúc Cổ", link: "https://www.google.com/maps/dir/?api=1&destination=20.1828,106.2978" },
    { name: "Tháp Phổ Minh", lat: 20.4480, lng: 106.1730, type: "attraction", desc: "Bảo vật Quốc gia", link: "https://www.google.com/maps/dir/?api=1&destination=20.4480,106.1730" },
    { name: "Nhà Thờ Lớn Nam Định", lat: 20.4340, lng: 106.1680, type: "attraction", desc: "Kiến trúc Gothic", link: "https://www.google.com/maps/dir/?api=1&destination=20.4340,106.1680" }
  ];

  const markers = [];

  const createIcon = (color) => {
    return L.divIcon({
      className: 'custom-div-icon',
      html: `<div style="background-color:${color};width:14px;height:14px;border-radius:50%;border:2px solid white;box-shadow:0 0 10px ${color}"></div>`,
      iconSize: [14, 14],
      iconAnchor: [7, 7]
    });
  };

  const foodIcon = createIcon('#c8102e');
  const attractionIcon = createIcon('#d4a843');

  locations.forEach(loc => {
    const icon = loc.type === 'food' ? foodIcon : attractionIcon;
    const marker = L.marker([loc.lat, loc.lng], { icon: icon, type: loc.type }).addTo(map);
    
    const popupContent = `
      <div class="custom-popup">
        <div class="popup-title">${loc.name}</div>
        <div class="popup-type">${loc.type === 'food' ? '🍜 Đặc sản' : '🏛️ Thăm quan'} - ${loc.desc}</div>
        <a href="${loc.link}" target="_blank" rel="noopener" class="popup-btn">🗺️ Chỉ đường Google Maps</a>
      </div>
    `;
    
    marker.bindPopup(popupContent);
    markers.push(marker);
  });

  const filterBtns = document.querySelectorAll('.map-filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filter = btn.getAttribute('data-filter');
      
      markers.forEach(marker => {
        if (filter === 'all' || marker.options.type === filter) {
          map.addLayer(marker);
        } else {
          map.removeLayer(marker);
        }
      });
      
      const visibleMarkers = markers.filter(m => map.hasLayer(m));
      if (visibleMarkers.length > 0) {
        const group = new L.featureGroup(visibleMarkers);
        map.fitBounds(group.getBounds().pad(0.1));
      }
    });
  });
}

// ======== Cursor glow effect (Desktop) ========
if (window.matchMedia('(min-width: 768px)').matches) {
  const cursorGlow = document.createElement('div');
  cursorGlow.style.cssText = `
    position: fixed;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(212, 168, 67, 0.06) 0%, transparent 70%);
    pointer-events: none;
    z-index: 9998;
    transition: transform 0.15s ease;
    transform: translate(-50%, -50%);
  `;
  document.body.appendChild(cursorGlow);
  
  document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
  });
}

// Make functions global for onclick handlers
window.openLightbox = openLightbox;
window.closeLightbox = closeLightbox;
window.scrollToTop = scrollToTop;
