// ============================================
// Mobile Menu Toggle
// ============================================
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Animar o menu toggle
        menuToggle.classList.toggle('active');
    });
}

// Fechar menu ao clicar em um item
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
    });
});

// ============================================
// Fechar menu ao clicar fora
// ============================================
document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar')) {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
    }
});

// ============================================
// Scroll Ativo na Navegação
// ============================================
window.addEventListener('scroll', () => {
    let current = '';
    
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ============================================
// Animar elementos ao scroll
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos de experiência e educação
document.querySelectorAll('.experience-item, .education-item, .contact-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ============================================
// Smooth Scroll Aprimorado
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// Animação de Scroll de Habilidades
// ============================================
const skillTags = document.querySelectorAll('.skill-tag');
skillTags.forEach((tag, index) => {
    tag.style.animation = `slideInLeft 0.5s ease-out ${index * 0.1}s both`;
});

// ============================================
// Adicionar Efeito de Ripple em Botões
// ============================================
const buttons = document.querySelectorAll('.btn, .social-link');

buttons.forEach(button => {
    button.addEventListener('mouseenter', function() {
        // Efeito hover já está no CSS
    });
});

// ============================================
// Analytics - Rastreamento de Cliques
// ============================================
document.addEventListener('click', (e) => {
    // Links de mídia social
    if (e.target.closest('a[href*="github.com"], a[href*="linkedin.com"]')) {
        const link = e.target.closest('a');
        console.log('Clique em link social:', link.href);
    }
    
    // Links de contato
    if (e.target.closest('a[href^="mailto:"], a[href^="tel:"]')) {
        const link = e.target.closest('a');
        console.log('Clique em contato:', link.href);
    }
});

// ============================================
// Detecção de Tema (Dark Mode é padrão)
// ============================================
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
const prefersLightScheme = window.matchMedia('(prefers-color-scheme: light)');

// Aplicar tema baseado na preferência do sistema
if (prefersLightScheme.matches) {
    // Se o usuário preferir tema claro, poderia ser adicionada lógica aqui
    console.log('Preferência de tema: Claro');
} else if (prefersDarkScheme.matches) {
    // Dark mode é o padrão
    console.log('Preferência de tema: Escuro');
}

// ============================================
// Validação e Feedback de Formulário (se adicionado)
// ============================================
function addFormValidation() {
    const form = document.querySelector('form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Validação básica
        const formData = new FormData(form);
        const email = formData.get('email');
        
        if (!email || !email.includes('@')) {
            console.error('Email inválido');
            return;
        }
        
        console.log('Formulário válido:', Object.fromEntries(formData));
    });
}

addFormValidation();

// ============================================
// Performance - Lazy Loading (se necessário)
// ============================================
if ('IntersectionObserver' in window) {
    const images = document.querySelectorAll('img[data-lazy]');
    
    images.forEach(img => {
        observer.observe(img);
    });
}

// ============================================
// Efeito Parallax Suave
// ============================================
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const header = document.querySelector('.hero::before');
    
    if (header) {
        // Efeito parallax suave
        document.documentElement.style.setProperty('--scroll', scrollY + 'px');
    }
});

// ============================================
// Inicialização
// ============================================
console.log('Portfolio de Lincoln Oliveira carregado com sucesso!');
