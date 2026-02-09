const nav = document.querySelector('.js-nav');
const navBtn = document.querySelector('.js-mobile-nav-btn');

navBtn.onclick = function () {
    nav.classList.toggle('nav--open');
    navBtn.classList.toggle('mobile-nav-btn--open');
    document.body.classList.toggle('no-scroll');
};


