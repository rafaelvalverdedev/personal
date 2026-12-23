document.addEventListener('DOMContentLoaded', function () {

    const menuButton = document.querySelector('.menu-button');
    const navList = document.querySelector('.nav-list');
    const links = navList.querySelectorAll('a');

    // Abrir e fechar menu
    menuButton.addEventListener('click', function () {
        navList.classList.toggle('active');
        menuButton.classList.toggle('active');
    });

    // Ao selecionar uma opção
    links.forEach(link => {
        link.addEventListener('click', function (event) {
            event.preventDefault();
            navList.classList.remove('active');
            menuButton.classList.remove('active');
        });
    });
});
