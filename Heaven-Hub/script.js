const navLinks = document.getElementById('navLinks');
const menuIcon = document.getElementById('menuIcon');

menuIcon.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});

