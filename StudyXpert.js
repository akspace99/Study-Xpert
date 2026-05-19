const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.nav');

if (menuButton) {
    menuButton.addEventListener('click', () => {
        nav.classList.toggle('active');
    });
}

const newsForm = document.querySelector('.news_form');
const emailInput = document.querySelector('.news_email');

if (newsForm) {
    newsForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const emailValue = emailInput.value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(emailValue)) {
            alert('Enter a valid email');
            return;
        }
        alert('Subscribed Successfully');
        emailInput.value = '';
    });
}