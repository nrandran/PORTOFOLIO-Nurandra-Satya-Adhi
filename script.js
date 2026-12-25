/* ==========================================================================
   Portfolio of Nurandra Satya Adhi
   Header state, small-screen menu, current section, language switch, footer year.
   Every page works without this file; it only adds comfort.
   ========================================================================== */
(() => {
    'use strict';

    const root = document.documentElement;
    const header = document.getElementById('header');
    const nav = document.getElementById('nav');
    const menuBtn = document.getElementById('menuBtn');

    document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

    /* the header sits on blue at the top of the page and turns white after scrolling */
    if (header) {
        const update = () => header.classList.toggle('is-solid', window.scrollY > 24);
        addEventListener('scroll', update, { passive: true });
        requestAnimationFrame(() => requestAnimationFrame(update)); /* after the first layout, so it does not force one */
    }

    /* menu on small screens: the page behind it cannot be reached while it is open */
    if (nav && menuBtn) {
        const behind = document.querySelectorAll('.skip, main, footer');
        const close = root.lang === 'id' ? 'Tutup' : 'Close';
        const setMenu = open => {
            root.classList.toggle('menu-open', open);
            menuBtn.setAttribute('aria-expanded', String(open));
            menuBtn.textContent = open ? close : 'Menu';
            behind.forEach(el => { el.inert = open; });
        };
        menuBtn.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
        header.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
        addEventListener('keydown', e => {
            if (e.key === 'Escape' && root.classList.contains('menu-open')) { setMenu(false); menuBtn.focus(); }
        });
        matchMedia('(min-width: 960px)').addEventListener('change', e => { if (e.matches) setMenu(false); });
    }

    /* the language switch opens the other language at the section being read */
    const other = document.querySelector('.lang a');
    if (other) {
        other.addEventListener('click', () => {
            const read = [...document.querySelectorAll('section[id]')].filter(el => el.getBoundingClientRect().top < innerHeight / 3).pop();
            other.hash = read && scrollY > 24 ? read.id : '';
        });
    }

    /* underline the menu link of the section being read */
    const links = nav ? [...nav.querySelectorAll('a[href^="#"]')] : [];
    if (links.length && 'IntersectionObserver' in window) {
        const visible = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                const link = links.find(a => a.hash === `#${entry.target.id}`);
                if (entry.isIntersecting) link.setAttribute('aria-current', 'true');
                else link.removeAttribute('aria-current');
            });
        }, { rootMargin: '-45% 0px -54% 0px' });
        links.forEach(a => { const el = document.getElementById(a.hash.slice(1)); if (el) visible.observe(el); });
    }
})();
