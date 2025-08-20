// Contador regresivo
function updateCountdown() {
    const weddingDate = new Date('November 20, 2025 20:00:00').getTime();
    const now = new Date().getTime();
    const distance = weddingDate - now;

    // Cálculos de tiempo
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Actualizar el HTML
    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');

    // Si ya pasó la fecha
    if (distance < 0) {
        clearInterval(countdownInterval);
        document.getElementById('countdown-timer').innerHTML = '<h3>¡Hoy es el gran día!</h3>';
    }
}

// Animación al hacer scroll
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.animate');
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
            element.classList.add('visible');
        }
    });
};

// Inicializar el contador
const countdownInterval = setInterval(updateCountdown, 1000);
updateCountdown(); // Llamar inmediatamente para evitar retraso inicial

// Variables para el carrusel
let slideIndex = 0;
let slides = [];
let dots = [];

// Función para mover el carrusel
function moveSlide(n) {
    showSlides(slideIndex += n);
}

// Función para ir a un slide específico
function currentSlide(n) {
    showSlides(slideIndex = n - 1);
}

// Función principal del carrusel
function showSlides(n) {
    if (!slides.length) {
        slides = document.getElementsByClassName('carousel-slide')[0].children;
        dots = document.getElementsByClassName('dot');
    }
    
    // Si llegamos al final, volver al principio
    if (n >= slides.length) { slideIndex = 0; }
    // Si estamos antes del principio, ir al final
    if (n < 0) { slideIndex = slides.length - 1; }
    
    // Ocultar todos los slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = 'none';
    }
    
    // Desactivar todos los puntos
    for (let i = 0; i < dots.length; i++) {
        dots[i].classList.remove('active');
    }
    
    // Mostrar el slide actual
    slides[slideIndex].style.display = 'block';
    
    // Activar el punto correspondiente
    if (dots[slideIndex]) {
        dots[slideIndex].classList.add('active');
    }
}

// Inicializar animaciones al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    // Mostrar la primera sección con animación
    document.querySelector('.hero').classList.add('visible');
    
    // Configurar el Intersection Observer para las animaciones
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1
    });

    // Observar todas las secciones con la clase animate
    document.querySelectorAll('.animate').forEach((section) => {
        observer.observe(section);
    });
});

// Actualizar animaciones al hacer scroll
window.addEventListener('scroll', animateOnScroll);
