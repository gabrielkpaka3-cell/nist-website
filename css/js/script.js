// MOBILE NAVIGATION

const menuToggle = document.getElementById('menuToggle');

const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', function () {

    navMenu.classList.toggle('active');

    const isExpanded = navMenu.classList.contains('active');

    menuToggle.setAttribute('aria-expanded', isExpanded);

    menuToggle.setAttribute(
        'aria-label',
        isExpanded ? 'Close navigation menu' : 'Open navigation menu'
    );

    menuToggle.textContent = isExpanded ? '✕' : '☰';

});