/**
 * BRIDGE Empréstimos — script principal
 * WhatsApp CTA, menu mobile, accordion FAQ, scroll suave,
 * animações de entrada, header sticky e otimizações de performance.
 */
(function () {
    'use strict';

    var WHATSAPP_NUMBER = '5511915156544';
    var WHATSAPP_MESSAGES = {
        hero: 'Olá! Vi o site da BRIDGE Empréstimos e quero saber mais sobre o crédito rápido.',
        menu: 'Olá! Gostaria de falar com um especialista da BRIDGE Empréstimos.',
        'cta-final': 'Olá! Quero solicitar meu crédito com a BRIDGE Empréstimos agora.',
        flutuante: 'Olá! Encontrei a BRIDGE Empréstimos e gostaria de mais informações.',
        default: 'Olá! Gostaria de saber mais sobre o crédito rápido da BRIDGE Empréstimos.'
    };

    /**
     * Abre o WhatsApp em uma nova aba com uma mensagem contextual
     * de acordo com a origem do clique (hero, menu, CTA final, botão flutuante).
     */
    function openWhatsApp(origin) {
        var message = WHATSAPP_MESSAGES[origin] || WHATSAPP_MESSAGES.default;
        var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
        window.open(url, '_blank', 'noopener,noreferrer');
    }

    // Exposta globalmente para uso nos atributos onclick do HTML.
    window.openWhatsApp = openWhatsApp;

    document.addEventListener('DOMContentLoaded', function () {
        initMobileMenu();
        initSmoothScroll();
        initHeaderScrollState();
        initAccordion();
        initScrollReveal();
        initRippleEffect();
        initFooterYear();
    });

    /* ----------------------------------------------------------------
     * Menu responsivo (mobile)
     * ---------------------------------------------------------------- */
    function initMobileMenu() {
        var toggle = document.getElementById('menu-toggle');
        var nav = document.getElementById('nav-menu');
        var overlay = document.getElementById('nav-overlay');

        if (!toggle || !nav || !overlay) return;

        var mobileQuery = window.matchMedia('(max-width: 992px)');

        // Mantém os links/botão do menu fora da ordem de tabulação
        // enquanto o painel mobile estiver fechado (fora da tela).
        function syncInert() {
            var isOpen = toggle.getAttribute('aria-expanded') === 'true';
            if (mobileQuery.matches && !isOpen) {
                nav.setAttribute('inert', '');
            } else {
                nav.removeAttribute('inert');
            }
        }

        function openMenu() {
            nav.classList.add('is-open');
            overlay.hidden = false;
            requestAnimationFrame(function () {
                overlay.classList.add('is-visible');
            });
            toggle.setAttribute('aria-expanded', 'true');
            toggle.setAttribute('aria-label', 'Fechar menu de navegação');
            document.body.style.overflow = 'hidden';
            syncInert();
        }

        function closeMenu() {
            nav.classList.remove('is-open');
            overlay.classList.remove('is-visible');
            toggle.setAttribute('aria-expanded', 'false');
            toggle.setAttribute('aria-label', 'Abrir menu de navegação');
            document.body.style.overflow = '';
            syncInert();
            setTimeout(function () {
                if (!nav.classList.contains('is-open')) {
                    overlay.hidden = true;
                }
            }, 300);
        }

        toggle.addEventListener('click', function () {
            var isOpen = toggle.getAttribute('aria-expanded') === 'true';
            isOpen ? closeMenu() : openMenu();
        });

        overlay.addEventListener('click', closeMenu);

        // Fecha o menu ao clicar em qualquer link ou botão dentro dele
        // (inclusive o CTA "Quero falar com um especialista").
        nav.querySelectorAll('a, button').forEach(function (item) {
            item.addEventListener('click', closeMenu);
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
                closeMenu();
                toggle.focus();
            }
        });

        // Fecha o menu automaticamente se a tela for redimensionada para desktop.
        window.addEventListener('resize', debounce(function () {
            if (window.innerWidth > 992 && toggle.getAttribute('aria-expanded') === 'true') {
                closeMenu();
            }
            syncInert();
        }, 150), { passive: true });

        syncInert();
    }

    /* ----------------------------------------------------------------
     * Scroll suave entre seções (fallback para navegadores sem
     * suporte a scroll-behavior + ajuste de foco por acessibilidade)
     * ---------------------------------------------------------------- */
    function initSmoothScroll() {
        var links = document.querySelectorAll('a[href^="#"]');
        var supportsNativeSmoothScroll = 'scrollBehavior' in document.documentElement.style;

        links.forEach(function (link) {
            link.addEventListener('click', function (e) {
                var targetId = link.getAttribute('href');
                if (!targetId || targetId === '#') return;

                var target = document.querySelector(targetId);
                if (!target) return;

                e.preventDefault();

                if (supportsNativeSmoothScroll) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                } else {
                    target.scrollIntoView();
                }

                // Move o foco para a seção de destino para leitores de tela.
                target.setAttribute('tabindex', '-1');
                target.focus({ preventScroll: true });
            });
        });
    }

    /* ----------------------------------------------------------------
     * Header sticky com estado "scrolled" + botão flutuante
     * ---------------------------------------------------------------- */
    function initHeaderScrollState() {
        var header = document.getElementById('header');
        if (!header) return;

        var ticking = false;

        function updateHeader() {
            header.classList.toggle('is-scrolled', window.scrollY > 40);
            ticking = false;
        }

        window.addEventListener('scroll', function () {
            if (!ticking) {
                requestAnimationFrame(updateHeader);
                ticking = true;
            }
        }, { passive: true });

        updateHeader();
    }

    /* ----------------------------------------------------------------
     * FAQ em formato accordion
     * ---------------------------------------------------------------- */
    function initAccordion() {
        var headers = document.querySelectorAll('.accordion-header');
        if (!headers.length) return;

        headers.forEach(function (header) {
            header.addEventListener('click', function () {
                var expanded = header.getAttribute('aria-expanded') === 'true';
                var content = document.getElementById(header.getAttribute('aria-controls'));

                // Fecha os demais itens (comportamento de accordion exclusivo).
                headers.forEach(function (otherHeader) {
                    if (otherHeader !== header) {
                        otherHeader.setAttribute('aria-expanded', 'false');
                        var otherContent = document.getElementById(otherHeader.getAttribute('aria-controls'));
                        if (otherContent) otherContent.hidden = true;
                    }
                });

                header.setAttribute('aria-expanded', String(!expanded));
                if (content) content.hidden = expanded;
            });
        });
    }

    /* ----------------------------------------------------------------
     * Animações de entrada ao rolar a página (IntersectionObserver)
     * ---------------------------------------------------------------- */
    function initScrollReveal() {
        var items = document.querySelectorAll('.reveal');
        if (!items.length) return;

        if (!('IntersectionObserver' in window)) {
            items.forEach(function (item) { item.classList.add('is-visible'); });
            return;
        }

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -40px 0px'
        });

        items.forEach(function (item) { observer.observe(item); });
    }

    /* ----------------------------------------------------------------
     * Efeito de hover/clique (ripple) nos botões de call-to-action
     * ---------------------------------------------------------------- */
    function initRippleEffect() {
        var buttons = document.querySelectorAll('.cta-btn, .whatsapp-btn');

        buttons.forEach(function (button) {
            button.addEventListener('click', function (e) {
                var rect = button.getBoundingClientRect();
                var ripple = document.createElement('span');
                var size = Math.max(rect.width, rect.height);
                var x = (e.clientX || rect.width / 2) - rect.left - size / 2;
                var y = (e.clientY || rect.height / 2) - rect.top - size / 2;

                ripple.className = 'ripple';
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = x + 'px';
                ripple.style.top = y + 'px';

                button.appendChild(ripple);
                ripple.addEventListener('animationend', function () {
                    ripple.remove();
                });
            });
        });
    }

    /* ----------------------------------------------------------------
     * Ano atual no rodapé
     * ---------------------------------------------------------------- */
    function initFooterYear() {
        var yearEl = document.getElementById('ano-atual');
        if (yearEl) yearEl.textContent = new Date().getFullYear();
    }

    /* ----------------------------------------------------------------
     * Utilitário: debounce (otimização de performance para eventos
     * disparados com alta frequência, como "resize").
     * ---------------------------------------------------------------- */
    function debounce(fn, wait) {
        var timeout;
        return function () {
            var context = this, args = arguments;
            clearTimeout(timeout);
            timeout = setTimeout(function () { fn.apply(context, args); }, wait);
        };
    }
})();
