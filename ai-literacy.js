const lightbox = document.getElementById('image-lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const closeButton = document.querySelector('.lightbox-close');

let previousFocus;

document.querySelectorAll('.lightbox-trigger').forEach(link => {
    link.addEventListener('click', event => {
        event.preventDefault();

        previousFocus = link;
        const preview = link.closest('figure')?.querySelector('img');

        lightboxImage.src = link.href;
        lightboxImage.alt =
    preview?.alt ||
    link.getAttribute('aria-label') ||
    'Enlarged course screenshot';

        lightbox.showModal();
        document.body.classList.add('lightbox-open');
        closeButton.focus();
    });
});

closeButton.addEventListener('click', () => {
    lightbox.close();
});

lightbox.addEventListener('click', event => {
    if (event.target === lightbox) {
        lightbox.close();
    }
});

lightbox.addEventListener('close', () => {
    document.body.classList.remove('lightbox-open');
    previousFocus?.focus();
});
