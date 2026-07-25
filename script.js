// =============================================
//   KOPI LELET WEKA — script.js
// =============================================

// Konfigurasi Nomor WhatsApp Admin
// Format: 62 + nomor tanpa angka 0 di depan
const WA_NUMBER = "6285728795214";

// =============================================
//   1. HAMBURGER MENU
// =============================================
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

// Tutup menu saat link diklik
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
    });
});

// Tutup menu saat klik di luar
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
    }
});

// =============================================
//   2. NAVBAR SCROLL EFFECT
// =============================================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// =============================================
//   3. SCROLL REVEAL ANIMATION
// =============================================
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            // Tambahkan delay bertahap untuk elemen sejajar
            const siblings = entry.target.parentElement.querySelectorAll('.reveal');
            siblings.forEach((el, idx) => {
                if (el === entry.target) {
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, idx * 80);
                }
            });
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// =============================================
//   4. ANIMATED COUNTER
// =============================================
function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 1800; // ms
    const stepTime = 16; // ~60fps
    const steps = duration / stepTime;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            el.textContent = target;
            clearInterval(timer);
        } else {
            el.textContent = Math.floor(current);
        }
    }, stepTime);
}

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counters = entry.target.querySelectorAll('.stat-number');
            counters.forEach(counter => animateCounter(counter));
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats');
if (statsSection) counterObserver.observe(statsSection);

// =============================================
//   5. ACTIVE NAV LINK ON SCROLL
// =============================================
const sections = document.querySelectorAll('section[id], header[id]');
const navItems = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navItems.forEach(link => {
                link.classList.remove('active-link');
                if (link.getAttribute('href') === `#${entry.target.id}`) {
                    link.classList.add('active-link');
                }
            });
        }
    });
}, { threshold: 0.4 });

sections.forEach(section => sectionObserver.observe(section));

// =============================================
//   6. WHATSAPP ORDER FUNCTIONS
// =============================================

/**
 * Buka WhatsApp dengan pesan terisi otomatis berdasarkan produk yang dipilih
 * @param {string} produk - Nama produk
 * @param {string} harga - Harga produk (format: '15.000')
 */
function pesanWhatsApp(produk, harga) {
    const pesan = encodeURIComponent(
        `Halo Admin Kopi WEKA 👋\n\n` +
        `Saya ingin memesan produk berikut:\n` +
        `🛒 *Produk:* ${produk}\n` +
        `💰 *Harga:* Rp ${harga}\n\n` +
        `Mohon informasi ketersediaan stok, total biaya + ongkir, dan cara pembayarannya ya.\n\n` +
        `Terima kasih! 🙏`
    );
    window.open(`https://wa.me/${WA_NUMBER}?text=${pesan}`, '_blank');
}

/**
 * Buka WhatsApp untuk pertanyaan/pesanan grosir
 */
function pesanKustom() {
    const pesan = encodeURIComponent(
        `Halo Admin Kopi WEKA 👋\n\n` +
        `Saya tertarik untuk memesan Kopi Lelet WEKA. Boleh minta info lebih lanjut mengenai produk dan ketersediaannya?\n\n` +
        `Terima kasih! 🙏`
    );
    window.open(`https://wa.me/${WA_NUMBER}?text=${pesan}`, '_blank');
}
