// ============================================================
// SRIVARSHINI R - PORTFOLIO SCRIPTS
// ============================================================

var submitted = false;

// 1. Google Form Success
function showSuccess() {
    if (submitted) {
        const form = document.getElementById('contactForm');
        const toast = document.getElementById('formSuccess');
        form.reset();
        toast.classList.remove('d-none');
        setTimeout(() => {
            toast.classList.add('d-none');
            submitted = false;
        }, 6000);
    }
}

// 2. Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const html = document.documentElement;

function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    themeIcon.className = theme === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
    localStorage.setItem('portfolio-theme', theme);
}

themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
});

const saved = localStorage.getItem('portfolio-theme');
if (saved) applyTheme(saved);
else if (window.matchMedia('(prefers-color-scheme: dark)').matches) applyTheme('dark');

// 3. Mobile Menu
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
});
document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// 4. Project Search
const searchInput = document.getElementById('projectSearch');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase().trim();
        document.querySelectorAll('.project-item').forEach(item => {
            const tech = item.getAttribute('data-tech').toLowerCase();
            const name = item.querySelector('.project-name')?.textContent.toLowerCase() || '';
            const show = !term || tech.includes(term) || name.includes(term);
            item.style.display = show ? 'block' : 'none';
        });
    });
}

// 5. Back to Top
const bttBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 400) {
        bttBtn.classList.add('visible');
    } else {
        bttBtn.classList.remove('visible');
    }
});
bttBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// 6. Scroll-triggered Animations (Intersection Observer)
const observerOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
};
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const delay = el.style.getPropertyValue('--delay') || '0s';
            setTimeout(() => {
                el.classList.add('in-view');
            }, parseFloat(delay) * 1000);
            observer.unobserve(el);
        }
    });
}, observerOptions);

document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));

// 7. Cursor Blob
const blob = document.getElementById('cursorBlob');
let mouseX = 0, mouseY = 0;
let blobX = 0, blobY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateBlob() {
    blobX += (mouseX - blobX) * 0.06;
    blobY += (mouseY - blobY) * 0.06;
    blob.style.left = blobX + 'px';
    blob.style.top = blobY + 'px';
    requestAnimationFrame(animateBlob);
}
animateBlob();

// 8. Floating Particles
function createParticles() {
    const container = document.getElementById('particles');
    const colors = ['#ff6b9d', '#9b7fe8', '#4ecdc4', '#ffb347'];
    for (let i = 0; i < 18; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        const size = Math.random() * 6 + 3;
        p.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${Math.random() * 100}%;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            animation-duration: ${Math.random() * 18 + 12}s;
            animation-delay: ${Math.random() * 10}s;
        `;
        container.appendChild(p);
    }
}
createParticles();

// 9. Active nav link on scroll
const sections = document.querySelectorAll('section[id], header[id]');
const navLinks = document.querySelectorAll('.nav-link');

const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) link.classList.add('active');
            });
        }
    });
}, { threshold: 0.4 });

sections.forEach(s => navObserver.observe(s));
