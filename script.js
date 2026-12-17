// ===== AÑO DINÁMICO EN EL FOOTER =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== MENÚ MÓVIL =====
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navLinks = document.querySelectorAll('.nav__link');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
    });
}

if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
}

navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
});

// ===== HEADER CON SOMBRA AL HACER SCROLL =====
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ===== LINK ACTIVO SEGÚN SECCIÓN =====
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.pageYOffset;

    sections.forEach((current) => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 90;
        const sectionId = current.getAttribute('id');
        const targetLink = document.querySelector(`.nav__menu a[href*="${sectionId}"]`);

        if (targetLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                targetLink.classList.add('active-link');
            } else {
                targetLink.classList.remove('active-link');
            }
        }
    });
}
window.addEventListener('scroll', scrollActive);

// ===== FILTRO DE GALERÍA =====
const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery__item');

filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        galleryItems.forEach((item) => {
            const category = item.getAttribute('data-category');
            if (filter === 'all' || category === filter) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// ===== LIGHTBOX DE IMÁGENES =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.getElementById('lightbox-close');

galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const title = item.querySelector('h4').textContent;
        lightboxImg.src = img.src;
        lightboxCaption.textContent = title;
        lightbox.classList.add('active');
    });
});

lightboxClose.addEventListener('click', () => {
    lightbox.classList.remove('active');
});

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove('active');
    }
});

// ===== FORMULARIO DE COTIZACIÓN =====
const quoteForm = document.getElementById('quote-form');
const formFeedback = document.getElementById('form-feedback');

quoteForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const servicio = document.getElementById('servicio').value;

    formFeedback.textContent = `¡Gracias, ${nombre}! Hemos recibido tu solicitud para "${servicio}". El equipo de ITA arquitectos se pondrá en contacto contigo pronto.`;
    formFeedback.style.color = '#d8dce2';

    quoteForm.reset();
});