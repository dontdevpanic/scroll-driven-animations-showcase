const toTop = document.getElementById('toTop');

window.addEventListener('scroll', () => {
    toTop.classList.toggle('visible', window.scrollY > 400);
});

toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const code = btn.previousElementSibling.textContent;
        navigator.clipboard.writeText(code).then(() => {
            btn.textContent = 'kopiert ✓';
            btn.classList.add('copied');
            setTimeout(() => {
                btn.textContent = 'kopieren';
                btn.classList.remove('copied');
            }, 2000);
        });
    });
});

// MENU
const menuBtn = document.getElementById('menuBtn');
const navMenu = document.getElementById('navMenu');

menuBtn.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', isOpen);
    navMenu.setAttribute('aria-hidden', !isOpen);
    navMenu.toggleAttribute('inert', !isOpen);
});

navMenu.querySelectorAll('.nav-dropdown-item').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
        navMenu.setAttribute('aria-hidden', 'true');
        navMenu.setAttribute('inert', '');
    });
});

document.addEventListener('click', (e) => {
    if (!menuBtn.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
        navMenu.setAttribute('aria-hidden', 'true');
        navMenu.setAttribute('inert', '');
    }
});