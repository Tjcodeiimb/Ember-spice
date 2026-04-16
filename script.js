/* ============================================
   EMBER & SPICE CAFÉ — Main JavaScript
   ============================================ */

// ---- MENU DATA ----
const menuData = {
  coffee: [
    {
      img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=400&q=80",
      tag: "Signature",
      name: "Masala Cold Brew",
      desc: "Our house cold brew steeped for 18 hours, spiced with cardamom, cinnamon & a hint of black pepper.",
      price: "₹220",
      badge: "popular"
    },
    {
      img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=400&q=80",
      tag: "Classic",
      name: "Cardamom Flat White",
      desc: "Silky microfoam milk over a double ristretto, finished with freshly ground elaichi.",
      price: "₹180",
      badge: "popular"
    },
    {
      img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=400&q=80",
      tag: "Seasonal",
      name: "Saffron Oat Latte",
      desc: "Creamy oat milk latte infused with premium Kashmiri saffron and a touch of honey.",
      price: "₹240",
      badge: "new"
    },
    {
      img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=400&q=80",
      tag: "Refresher",
      name: "Mango Espresso Tonic",
      desc: "Bright Alphonso mango purée, premium tonic water & a shot of our single-origin espresso.",
      price: "₹260",
      badge: "new"
    }
  ],
  food: [
    {
      img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=400&q=80",
      tag: "Dessert",
      name: "Gulab Jamun Cheesecake",
      desc: "New York cheesecake base topped with our house gulab jamun syrup & rose petal crumble.",
      price: "₹195",
      badge: "popular"
    },
    {
      img: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=400&q=80",
      tag: "Breakfast",
      name: "Millet Banana Bread",
      desc: "Wholesome ragi & jowar loaf with ripe banana, toasted walnuts & a honey butter spread.",
      price: "₹145",
      badge: ""
    },
    {
      img: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=400&q=80",
      tag: "Snack",
      name: "Masala Avocado Toast",
      desc: "Multigrain sourdough, smashed avo seasoned with chaat masala, pomegranate & micro herbs.",
      price: "₹175",
      badge: ""
    },
    {
      img: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=400&q=80",
      tag: "Dessert",
      name: "Kulfi Affogato",
      desc: "Traditional malai kulfi drowned in a hot shot of our espresso — a perfect east-meets-west dessert.",
      price: "₹165",
      badge: "popular"
    }
  ],
  specials: [
    {
      img: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=400&q=80",
      tag: "Weekend Only",
      name: "Sunrise Brunch Platter",
      desc: "A curated platter: two egg preparations, grilled sourdough, seasonal salad & a hot beverage of choice.",
      price: "₹395",
      badge: "new"
    },
    {
      img: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=400&q=80",
      tag: "Chef's Pick",
      name: "Nankhatai Tiramisu",
      desc: "A desi twist on the Italian classic — layers of mascarpone with crumbled nankhatai & chai-soaked sponge.",
      price: "₹215",
      badge: "popular"
    },
    {
      img: "https://images.unsplash.com/photo-1506459225024-1428097a7e18?auto=format&fit=crop&w=400&q=80",
      tag: "Cold",
      name: "Kokum Cold Coffee",
      desc: "Tangy Konkan kokum shrub blended with cold brew & oat milk — refreshing and utterly unique.",
      price: "₹230",
      badge: "new"
    },
    {
      img: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=400&q=80",
      tag: "Breakfast",
      name: "Poha French Toast",
      desc: "Flattened rice–stuffed brioche French toast, topped with coconut chutney and jaggery drizzle.",
      price: "₹185",
      badge: ""
    }
  ]
};

// ---- NAVBAR ----
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  document.getElementById('backToTop').classList.toggle('visible', window.scrollY > 400);
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ---- BACK TO TOP ----
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---- MENU TABS ----
function renderMenu(tab) {
  const grid = document.getElementById('menuGrid');
  const items = menuData[tab];
  grid.style.opacity = '0';
  grid.style.transform = 'translateY(16px)';
  setTimeout(() => {
    grid.innerHTML = items.map(item => `
      <div class="menu-card">
        <div class="menu-card-img">
          <img src="${item.img}" alt="${item.name}" loading="lazy"/>
        </div>
        <div class="menu-card-body">
          <p class="menu-card-tag">${item.tag}</p>
          <h3 class="menu-card-name">${item.name}</h3>
          <p class="menu-card-desc">${item.desc}</p>
          <div class="menu-card-footer">
            <span class="menu-price">${item.price}</span>
            ${item.badge ? `<span class="menu-badge ${item.badge}">${item.badge === 'popular' ? '🔥 Popular' : '✨ New'}</span>` : ''}
          </div>
        </div>
      </div>
    `).join('');
    grid.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
    grid.style.opacity = '1';
    grid.style.transform = 'translateY(0)';
  }, 200);
}

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderMenu(btn.dataset.tab);
  });
});
renderMenu('coffee');

// ---- TESTIMONIALS SLIDER ----
const cards = document.querySelectorAll('.testimonial-card');
const dotsContainer = document.getElementById('tDots');
let current = 0;

function showCard(idx) {
  cards.forEach((c, i) => c.classList.toggle('active', i === idx));
  dotsContainer.querySelectorAll('.t-dot').forEach((d, i) => d.classList.toggle('active', i === idx));
  current = idx;
}

// Create dots
cards.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.classList.add('t-dot');
  dot.setAttribute('aria-label', `Review ${i + 1}`);
  dot.addEventListener('click', () => showCard(i));
  dotsContainer.appendChild(dot);
});
showCard(0);

document.getElementById('tNext').addEventListener('click', () => showCard((current + 1) % cards.length));
document.getElementById('tPrev').addEventListener('click', () => showCard((current - 1 + cards.length) % cards.length));

// Auto-advance testimonials
let autoSlide = setInterval(() => showCard((current + 1) % cards.length), 5000);
document.querySelector('.testimonial-controls').addEventListener('mouseenter', () => clearInterval(autoSlide));
document.querySelector('.testimonial-controls').addEventListener('mouseleave', () => {
  autoSlide = setInterval(() => showCard((current + 1) % cards.length), 5000);
});

// ---- CONTACT FORM VALIDATION ----
const contactForm = document.getElementById('contactForm');

function validateField(id, errorId, msg) {
  const el = document.getElementById(id);
  const err = document.getElementById(errorId);
  const val = el.value.trim();
  if (!val) { err.textContent = msg; el.style.borderColor = '#c0392b'; return false; }
  if (id === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
    err.textContent = 'Please enter a valid email address.';
    el.style.borderColor = '#c0392b';
    return false;
  }
  err.textContent = '';
  el.style.borderColor = '';
  return true;
}

['name', 'email', 'subject', 'message'].forEach(id => {
  document.getElementById(id)?.addEventListener('input', () => {
    const errorId = id + 'Error';
    if (document.getElementById(errorId)) {
      document.getElementById(errorId).textContent = '';
      document.getElementById(id).style.borderColor = '';
    }
  });
});

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const v1 = validateField('name', 'nameError', 'Please enter your name.');
  const v2 = validateField('email', 'emailError', 'Please enter your email.');
  const v3 = validateField('subject', 'subjectError', 'Please select a subject.');
  const v4 = validateField('message', 'messageError', 'Please enter your message.');
  if (!v1 || !v2 || !v3 || !v4) return;

  const btn = document.getElementById('submitBtn');
  btn.querySelector('.btn-text').style.display = 'none';
  btn.querySelector('.btn-loading').style.display = 'inline';
  btn.disabled = true;

  setTimeout(() => {
    btn.querySelector('.btn-text').style.display = 'inline';
    btn.querySelector('.btn-loading').style.display = 'none';
    btn.disabled = false;
    contactForm.reset();
    const success = document.getElementById('formSuccess');
    success.classList.add('show');
    setTimeout(() => success.classList.remove('show'), 6000);
  }, 1800);
});

// ---- NEWSLETTER FORM ----
document.getElementById('newsletterForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = e.target.querySelector('button');
  btn.textContent = '✓ Subscribed!';
  btn.style.background = '#27ae60';
  setTimeout(() => {
    btn.textContent = 'Subscribe';
    btn.style.background = '';
    e.target.reset();
  }, 3000);
});

// ---- SCROLL REVEAL ----
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

// ---- ACTIVE NAV LINK ON SCROLL ----
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(link => {
        link.classList.toggle('active-nav', link.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { rootMargin: '-40% 0px -40% 0px' });

sections.forEach(s => sectionObserver.observe(s));

// ---- SMOOTH LINK SCROLL ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

console.log('%c☕ Ember & Spice Café', 'font-size:18px;color:#D4622A;font-weight:bold;');
console.log('%cWebsite built with HTML, CSS & JavaScript', 'font-size:12px;color:#7a5c4a;');
