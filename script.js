/* ===== Oscar Oasis - Shared Site Script ===== */

document.addEventListener('DOMContentLoaded', function () {

    /* ---------- Hamburger Mobile Menu ---------- */
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const closeMenuBtn = document.getElementById('closeMenu');
    const navLinks = document.getElementById('navLinks');
    const navOverlay = document.getElementById('navOverlay');

    function openMenu() {
        if (navLinks) navLinks.classList.add('active');
        if (navOverlay) navOverlay.classList.add('active');
    }

    function closeMenu() {
        if (navLinks) navLinks.classList.remove('active');
        if (navOverlay) navOverlay.classList.remove('active');
    }

    if (hamburgerBtn) hamburgerBtn.addEventListener('click', openMenu);
    if (closeMenuBtn) closeMenuBtn.addEventListener('click', closeMenu);
    if (navOverlay) navOverlay.addEventListener('click', closeMenu);

    if (navLinks) {
        navLinks.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', closeMenu);
        });
    }

    /* ---------- Contact Form -> saves to localStorage for Admin Contact page ---------- */
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const name = document.getElementById('contactName').value.trim();
            const email = document.getElementById('contactEmail').value.trim();
            const phone = document.getElementById('contactPhone').value.trim();
            const message = document.getElementById('contactMessage').value.trim();

            if (!name || !email || !message) return;

            const messages = JSON.parse(localStorage.getItem('oscarContacts') || '[]');
            messages.unshift({
                id: Date.now(),
                name: name,
                email: email,
                phone: phone,
                message: message,
                date: new Date().toLocaleString()
            });
            localStorage.setItem('oscarContacts', JSON.stringify(messages));

            contactForm.reset();
            const successMsg = document.getElementById('formSuccessMsg');
            if (successMsg) {
                successMsg.style.display = 'block';
                setTimeout(function () {
                    successMsg.style.display = 'none';
                }, 4000);
            }
        });
    }

});
