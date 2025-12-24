const btnToggle = document.getElementById('btnToggle');
const mobileNavbar = document.getElementById('mobile-navbar');
const dropdownBar = document.getElementById('dropdown');
btnToggle.onclick = function(){
    mobileNavbar.classList.toggle('active');
}
btnToggle.onclose = function(){
    dropdownBar.classList.toggle('active');
}