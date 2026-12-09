document.addEventListener('DOMContentLoaded', () => {
    // 1. Menu Mobile
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });

    // Fecha o menu ao clicar em um link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
        });
    });

    // 2. Animação suave ao rolar a página (Scroll Reveal)
    const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    revealElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight + 120) {
            el.classList.add('active');
        }
    });
};

window.addEventListener('scroll', revealOnScroll, { passive: true });
window.addEventListener('hashchange', revealOnScroll);
window.addEventListener('load', revealOnScroll);
revealOnScroll();
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Ativa elementos já visíveis no topo

    // 3. Envio do Formulário direcionando para o WhatsApp
    const quoteForm = document.getElementById('quoteForm');
    const feedback = document.getElementById('formFeedback');

    quoteForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nome = document.getElementById('nome').value.trim();
        const whatsapp = document.getElementById('whatsapp').value.trim();
        const select = document.getElementById('necessidade');
        const interesse = select.options[select.selectedIndex].text;

        // Substitua pelo número real da farmácia (DDI + DDD + Número)
        const numeroFarmacia = '5511999999999';

        const mensagem = `Olá, Alquimia & Cuidado! Me chamo *${nome}* (${whatsapp}). Gostaria de atendimento sobre: *${interesse}*.`;
        const urlWhatsApp = `https://wa.me/${numeroFarmacia}?text=${encodeURIComponent(mensagem)}`;

        feedback.textContent = 'Redirecionando para o atendimento farmacêutico...';

        setTimeout(() => {
            window.open(urlWhatsApp, '_blank');
            quoteForm.reset();
            feedback.textContent = '';
        }, 800);
    });
});