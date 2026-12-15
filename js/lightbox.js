// Agrandissement des captures au clic (pages de preuves)
(function () {
    const images = document.querySelectorAll('.proof-item img');
    if (!images.length) return;

    const overlay = document.createElement('div');
    overlay.className = 'lightbox';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.innerHTML = '<button class="lightbox-close" aria-label="Fermer">&times;</button><img alt=""><p class="lightbox-caption"></p>';
    document.body.appendChild(overlay);

    const big = overlay.querySelector('img');
    const caption = overlay.querySelector('.lightbox-caption');

    function open(img) {
        big.src = img.currentSrc || img.src;
        big.alt = img.alt;
        caption.textContent = img.alt;
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function close() {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
        big.removeAttribute('src');
    }

    images.forEach(img => {
        img.setAttribute('tabindex', '0');
        img.addEventListener('click', () => open(img));
        img.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(img); }
        });
    });

    overlay.addEventListener('click', close);
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && overlay.classList.contains('open')) close();
    });
})();
