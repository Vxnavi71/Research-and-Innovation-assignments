// =========================================
//   ArcWatch — Product Showcase Script
//   Assignment 1 | BTech CSE
// =========================================


// ── 1. NAVBAR: Add "scrolled" class on scroll ──────────────────────────────
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});


// ── 2. HAMBURGER MENU (Mobile) ─────────────────────────────────────────────
const hamburger   = document.getElementById('hamburger');
const mobileMenu  = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', isOpen);

  // Animate hamburger bars into X
  const spans = hamburger.querySelectorAll('span');
  if (isOpen) {
    spans[0].style.transform = 'translateY(7px) rotate(45deg)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  }
});

// Close mobile menu when a link is clicked
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => {
      s.style.transform = '';
      s.style.opacity   = '';
    });
  });
});


// ── 3. FEATURE CARDS: Scroll-triggered fade-in via IntersectionObserver ────
const cards = document.querySelectorAll('.feature-card');

const cardObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const card  = entry.target;
        const delay = card.getAttribute('data-delay') || 0;

        // Apply staggered delay then reveal
        setTimeout(() => {
          card.classList.add('visible');
        }, parseInt(delay));

        cardObserver.unobserve(card); // Animate only once
      }
    });
  },
  { threshold: 0.15 }
);

cards.forEach(card => cardObserver.observe(card));


// ── 4. SMOOTH ACTIVE NAV LINK HIGHLIGHT on scroll ─────────────────────────
const sections  = document.querySelectorAll('section[id], footer[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === `#${id}`) {
            link.style.color = 'var(--text)';
          }
        });
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach(sec => sectionObserver.observe(sec));


// ── 5. WATCH LIVE CLOCK — updates the SVG time display every minute ────────
function updateWatchClock() {
  const now     = new Date();
  const hours   = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const timeStr = `${hours}:${minutes}`;

  // Update the SVG text element showing the time
  const timeEl = document.querySelector('.watch-svg text');
  if (timeEl) timeEl.textContent = timeStr;
}

updateWatchClock();
setInterval(updateWatchClock, 60000); // update every minute


// ── 6. BUTTON: Add ripple effect on click ─────────────────────────────────
document.querySelectorAll('.btn-primary, .btn-ghost, .nav-cta').forEach(btn => {
  btn.addEventListener('click', function (e) {
    // Prevent default only if href is "#"
    if (this.getAttribute('href') === '#') e.preventDefault();

    // Create ripple element
    const ripple = document.createElement('span');
    const rect   = this.getBoundingClientRect();
    const size   = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top  - size / 2;

    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      left: ${x}px;
      top: ${y}px;
      border-radius: 50%;
      background: rgba(255,255,255,0.2);
      transform: scale(0);
      animation: rippleAnim 0.5s ease-out forwards;
      pointer-events: none;
    `;

    // Ensure parent is positioned
    const prevPosition = getComputedStyle(this).position;
    if (prevPosition === 'static') this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);

    ripple.addEventListener('animationend', () => ripple.remove());
  });
});

// Inject ripple keyframes into document once
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes rippleAnim {
    to { transform: scale(2.5); opacity: 0; }
  }
`;
document.head.appendChild(rippleStyle);


// ── 7. COLOUR SWATCH: Watch strap colour picker ───────────────────────────
// (Bonus interactive feature — changes the watch strap SVG fill)
const straps = [
  { color: '#1a1a2e', name: 'Midnight' },
  { color: '#1a2e1a', name: 'Forest'   },
  { color: '#2e1a1a', name: 'Rust'     },
  { color: '#1a1e2e', name: 'Ocean'    },
];

// Build swatch container
const swatchContainer = document.createElement('div');
swatchContainer.id = 'swatches';
swatchContainer.style.cssText = `
  display: flex;
  gap: 10px;
  margin-top: 1.5rem;
  align-items: center;
`;

const swatchLabel = document.createElement('span');
swatchLabel.textContent = 'Strap:';
swatchLabel.style.cssText = 'font-size: 0.8rem; color: #6b6b8a; letter-spacing: 0.05em;';
swatchContainer.appendChild(swatchLabel);

straps.forEach((strap, i) => {
  const swatch = document.createElement('button');
  swatch.title = strap.name;
  swatch.style.cssText = `
    width: 22px; height: 22px;
    border-radius: 50%;
    border: 2px solid ${i === 0 ? '#ffc83c' : 'rgba(255,255,255,0.15)'};
    background: ${strap.color};
    cursor: pointer;
    transition: transform 0.2s, border-color 0.2s;
  `;
  swatch.addEventListener('mouseenter', () => { swatch.style.transform = 'scale(1.2)'; });
  swatch.addEventListener('mouseleave', () => { swatch.style.transform = 'scale(1)'; });

  swatch.addEventListener('click', () => {
    // Update all swatch borders
    swatchContainer.querySelectorAll('button').forEach(s => {
      s.style.borderColor = 'rgba(255,255,255,0.15)';
    });
    swatch.style.borderColor = '#ffc83c';

    // Change SVG strap rects (first 2 and last 2 rect elements = straps)
    const strapRects = document.querySelectorAll('.watch-svg rect');
    // Top strap = index 0, bottom strap = index 4
    if (strapRects[0]) strapRects[0].setAttribute('fill', strap.color);
    if (strapRects[1]) strapRects[1].setAttribute('fill', adjustBrightness(strap.color, -10));
    if (strapRects[4]) strapRects[4].setAttribute('fill', strap.color);
    if (strapRects[5]) strapRects[5].setAttribute('fill', adjustBrightness(strap.color, -10));
  });

  swatchContainer.appendChild(swatch);
});

// Insert swatches after hero-meta
const heroMeta = document.querySelector('.hero-meta');
if (heroMeta) heroMeta.insertAdjacentElement('afterend', swatchContainer);

// Helper: slightly darken a hex color
function adjustBrightness(hex, amount) {
  let r = parseInt(hex.slice(1, 3), 16);
  let g = parseInt(hex.slice(3, 5), 16);
  let b = parseInt(hex.slice(5, 7), 16);
  r = Math.max(0, Math.min(255, r + amount));
  g = Math.max(0, Math.min(255, g + amount));
  b = Math.max(0, Math.min(255, b + amount));
  return `#${r.toString(16).padStart(2,'0')}${g.toString(16).padStart(2,'0')}${b.toString(16).padStart(2,'0')}`;
}




// ── 8. PAGE LOAD: Console greeting ────────────────────────────────────────
console.log('%c ArcWatch Product Showcase ', 'background:#ffc83c; color:#07070f; font-weight:bold; padding:4px 10px; border-radius:4px;');
console.log('%c Assignment 1 | BTech CSE ', 'color:#6b6b8a; font-size:11px;');


// ── 9. BUY NOW → QR POPUP ───────────────────────────
const buyBtn = document.querySelector('.btn-primary');
const qrModal = document.getElementById('qrModal');
const closeQR = document.getElementById('closeQR');

buyBtn.addEventListener('click', (e) => {
  e.preventDefault();
  qrModal.style.display = 'flex';
});

closeQR.addEventListener('click', () => {
  qrModal.style.display = 'none';
});

// Close when clicking outside
window.addEventListener('click', (e) => {
  if (e.target === qrModal) {
    qrModal.style.display = 'none';
  }
});


// Fake price change widget
const priceEl = document.querySelector('.btn-primary');

setInterval(() => {
  let price = 24000 + Math.floor(Math.random() * 1000);
  priceEl.textContent = `Buy Now — ₹${price}`;
}, 4000);