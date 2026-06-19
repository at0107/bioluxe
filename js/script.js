let menu = document.querySelector('#menu_bar');
let navbar = document.querySelector('.navbar')

menu.addEventListener('click',()=>{
    menu.classList.toggle('fa-times');
    menu.classList.toggle('fa-bars');
    navbar.classList.toggle('active');
});

window.onscroll = () => {
    menu.classList.add('fa-bars')
    menu.classList.remove('fa-times');
    navbar.classList.remove('active')
}