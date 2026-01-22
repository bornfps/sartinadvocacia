/* ========================================
   SARTIN ADVOCACIA - MAIN JAVASCRIPT
   Funcionalidades: Menu Mobile, Scroll Suave, 
   Formulário Netlify, Animações
   ======================================== */

// ========== MOBILE MENU TOGGLE ==========
const navToggle = document.getElementById('nav-toggle');
const nav = document.getElementById('nav');
const navLinks = document.querySelectorAll('.nav__link');

// Abrir/Fechar menu mobile
if (navToggle) {
    navToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
        navToggle.classList.toggle('active');
        
        // Prevenir scroll quando menu está aberto
        if (nav.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });
}

// Fechar menu ao clicar em um link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
        navToggle.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Fechar menu ao clicar fora dele
document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !navToggle.contains(e.target)) {
        nav.classList.remove('active');
        navToggle.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// ========== SCROLL SUAVE ==========
// Suavizar scroll para âncoras
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Ignorar links vazios (#)
        if (href === '#') {
            e.preventDefault();
            return;
        }
        
        const target = document.querySelector(href);
        
        if (target) {
            e.preventDefault();
            
            // Offset para compensar header fixo
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ========== ACTIVE LINK ON SCROLL ==========
// Destacar link ativo baseado na seção visível
const sections = document.querySelectorAll('section[id]');

function highlightActiveLink() {
    const scrollY = window.pageYOffset;
    const headerHeight = document.querySelector('.header').offsetHeight;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - headerHeight - 50;
        const sectionId = section.getAttribute('id');
        const correspondingLink = document.querySelector(`.nav__link[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (correspondingLink) {
                correspondingLink.classList.add('active');
            }
        }
    });
}

window.addEventListener('scroll', highlightActiveLink);

// ========== HEADER SCROLL EFFECT ==========
// Adicionar sombra ao header ao rolar
const header = document.querySelector('.header');

function handleHeaderScroll() {
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.12)';
    } else {
        header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
    }
}

window.addEventListener('scroll', handleHeaderScroll);

// ========== FADE IN ON SCROLL ==========
// Animar elementos quando entram na viewport
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar cards de áreas e diferenciais
const animateOnScroll = document.querySelectorAll('.area-card, .differential, .about__content');
animateOnScroll.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ========== WHATSAPP CLICK TRACKING ==========
// Abrir WhatsApp com mensagem pré-definida (opcional)
const whatsappButtons = document.querySelectorAll('a[href^="https://wa.me/"]');

whatsappButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        // Opcional: Adicionar mensagem padrão
        const currentHref = button.getAttribute('href');
        
        // Se o link ainda for placeholder, alertar
        if (currentHref.includes('[SEUNUMERO]')) {
            e.preventDefault();
            alert('Configure o número do WhatsApp no código HTML.\nSubstituir: [SEUNUMERO] por seu número no formato internacional.\nEx: 5511999999999');
        } else {
            // Opcional: Adicionar mensagem padrão ao link
            // button.setAttribute('href', currentHref + '?text=Olá! Gostaria de agendar uma consulta.');
        }
    });
});

// ========== INSTAGRAM CLICK TRACKING ==========
const instagramButtons = document.querySelectorAll('a[href^="https://instagram.com/"]');

instagramButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const currentHref = button.getAttribute('href');
        
        // Se o link ainda for placeholder, alertar
        if (currentHref.includes('[SEUHANDLE]')) {
            e.preventDefault();
            alert('Configure o handle do Instagram no código HTML.\nSubstituir: [SEUHANDLE] por seu @ sem o símbolo.\nEx: sartinadvocacia');
        }
    });
});

// ========== FORM HANDLING (NETLIFY) ==========
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');

if (contactForm) {
    // Detectar se a página foi carregada após envio do formulário (Netlify redireciona)
    // Netlify Forms redireciona para a mesma página após envio
    const urlParams = new URLSearchParams(window.location.search);
    
    // Se houver parâmetro de sucesso na URL
    if (urlParams.get('success') === 'true') {
        // Mostrar mensagem de sucesso
        if (formSuccess && contactForm) {
            contactForm.style.display = 'none';
            formSuccess.classList.add('active');
            
            // Scroll suave até a mensagem de sucesso
            setTimeout(() => {
                formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 100);
        }
    }
    
    // Validação adicional antes de enviar
    contactForm.addEventListener('submit', function(e) {
        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const telefone = document.getElementById('telefone').value.trim();
        const assunto = document.getElementById('assunto').value.trim();
        const mensagem = document.getElementById('mensagem').value.trim();
        const lgpd = document.getElementById('lgpd').checked;
        
        // Validações básicas
        if (!nome || !email || !telefone || !assunto || !mensagem) {
            e.preventDefault();
            alert('Por favor, preencha todos os campos obrigatórios.');
            return false;
        }
        
        if (!lgpd) {
            e.preventDefault();
            alert('Por favor, aceite os termos de uso de dados (LGPD).');
            return false;
        }
        
        // Validação de e-mail simples
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            e.preventDefault();
            alert('Por favor, insira um e-mail válido.');
            return false;
        }
        
        // Adicionar parâmetro de sucesso à URL após envio
        // Netlify Forms funciona nativamente, mas podemos adicionar feedback visual
        const form = e.target;
        const formAction = form.action || window.location.pathname;
        
        // Adicionar parâmetro de sucesso
        if (!formAction.includes('?')) {
            form.action = formAction + '?success=true';
        }
        
        // Mostrar loading no botão (opcional)
        const submitButton = form.querySelector('button[type="submit"]');
        if (submitButton) {
            submitButton.innerHTML = '<span style="opacity: 0.7;">Enviando...</span>';
            submitButton.disabled = true;
        }
        
        // O formulário será enviado normalmente pelo Netlify
        // Não precisamos usar e.preventDefault() se tudo estiver correto
    });
    
    // Máscara de telefone (opcional)
    const telefoneInput = document.getElementById('telefone');
    if (telefoneInput) {
        telefoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            
            if (value.length <= 11) {
                // Formato: (XX) XXXXX-XXXX ou (XX) XXXX-XXXX
                if (value.length <= 10) {
                    value = value.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3');
                } else {
                    value = value.replace(/^(\d{2})(\d{5})(\d{0,4}).*/, '($1) $2-$3');
                }
            }
            
            e.target.value = value;
        });
    }
}

// ========== MAPA GOOGLE PLACEHOLDER ==========
// Alertar se iframe do mapa ainda estiver com placeholder
window.addEventListener('load', () => {
    const mapIframe = document.querySelector('.contact__map iframe');
    if (mapIframe) {
        const src = mapIframe.getAttribute('src');
        if (src && src.includes('[INSERIR_CÓDIGO_DO_GOOGLE_MAPS]')) {
            console.warn('⚠️ Configure o Google Maps embed no HTML (seção contact__map)');
        }
    }
});

// ========== LOGO PLACEHOLDER CHECK ==========
// Verificar se logo ainda está como placeholder
window.addEventListener('load', () => {
    const logos = document.querySelectorAll('img[src*="logo.png"]');
    logos.forEach(logo => {
        logo.addEventListener('error', function() {
            // Se a imagem não carregar, mostrar aviso
            console.warn('⚠️ Logo não encontrado. Adicione o arquivo logo.png na pasta assets/');
            // Opcional: Substituir por texto
            // this.alt = 'Sartin Advocacia';
            // this.style.display = 'none';
        });
    });
});

// ========== LOADING INICIAL ==========
// Remover classe de loading quando página carregar
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// ========== SCROLL TO TOP BUTTON (OPCIONAL) ==========
// Botão para voltar ao topo (pode ser adicionado ao HTML se necessário)
function createScrollToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '↑';
    button.className = 'scroll-to-top';
    button.setAttribute('aria-label', 'Voltar ao topo');
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background-color: var(--color-accent);
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 20px;
        cursor: pointer;
        display: none;
        z-index: 999;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(button);
    
    // Mostrar/esconder botão baseado no scroll
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            button.style.display = 'block';
        } else {
            button.style.display = 'none';
        }
    });
    
    // Ação ao clicar
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Hover effect
    button.addEventListener('mouseenter', () => {
        button.style.transform = 'translateY(-5px)';
        button.style.backgroundColor = '#07252d';
    });
    
    button.addEventListener('mouseleave', () => {
        button.style.transform = 'translateY(0)';
        button.style.backgroundColor = '#46616a';
    });
}

// Ativar botão de scroll to top (descomente para usar)
// createScrollToTopButton();

// ========== CONSOLE MESSAGE ==========
console.log('%c🔒 Sartin Advocacia', 'font-size: 20px; font-weight: bold; color: #07252d;');
console.log('%c⚖️ Site desenvolvido para Sartin Advocacia', 'font-size: 12px; color: #46616a;');
console.log('%c📋 Checklist de configuração:', 'font-size: 14px; font-weight: bold; color: #07252d; margin-top: 10px;');
console.log('1. ✅ Adicionar logo.png na pasta assets/');
console.log('2. ✅ Configurar números de WhatsApp (substituir [SEUNUMERO])');
console.log('3. ✅ Configurar handles de redes sociais');
console.log('4. ✅ Configurar iframe do Google Maps');
console.log('5. ✅ Conectar repositório com Netlify');
console.log('6. ✅ Verificar formulário no painel Netlify (Forms)');
console.log('%c🚀 Pronto para produção!', 'font-size: 14px; font-weight: bold; color: #22c55e; margin-top: 10px;');
