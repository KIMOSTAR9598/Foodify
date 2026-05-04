// const themeButton = document.querySelector('.icon');
// const savedTheme = localStorage.getItem('theme') ;

// if (savedTheme === 'dark') {
//     document.documentElement.setAttribute('data-theme', 'dark');
//     if (themeButton) themeButton.textContent = '🌞';
//     } 

// if (themeButton) {    
//     themeButton.addEventListener('click', () => {
//         const currentTheme = document.documentElement.getAttribute('data-theme');
//         if (currentTheme === 'dark') {
//             document.documentElement.removeAttribute('data-theme');
//             localStorage.setItem('theme', 'light');
//             themeButton.textContent = '🌞';
//         } else {
//             document.documentElement.setAttribute('data-theme', 'dark');
//             localStorage.setItem('theme', 'dark');
//             themeButton.textContent = '🌙';
//         }
//     });
// }









function toggleDarkMode() {
    const html = document.documentElement;
    if (html.getAttribute('data-theme') === 'dark') {
        html.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
    } else {
        html.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    }
}










function toggleLayout() {
    const body = document.body;
    body.classList.toggle('side-layout');


    if (body.classList.contains('side-layout')) {
        localStorage.setItem('layout', 'side');
    } else {
        localStorage.setItem('layout', 'top');
    }
}


window.onload = function () {
    if (localStorage.getItem('theme') === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
    if (localStorage.getItem('layout') === 'side') {
        document.body.classList.add('side-layout');
    }
}







