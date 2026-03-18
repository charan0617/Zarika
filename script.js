
// script.js

// Mobile Menu Toggle
const menuIcon = document.querySelector('.menu-icon');
const navbar = document.querySelector('.navbar');

if (menuIcon && navbar) {
  menuIcon.addEventListener('click', () => {
    navbar.classList.toggle('active');
    menuIcon.classList.toggle('open');
  });
}

// Dummy functionality: Wishlist and Cart Buttons
const cartButtons = document.querySelectorAll('.btn');
cartButtons.forEach(button => {
  button.addEventListener('click', () => {
    alert('This is a showcase. No functionality is implemented.');
  });
});

// Search functionality (dummy, just for UI interaction)
const searchIcon = document.querySelector('.icon-search');
if (searchIcon) {
  searchIcon.addEventListener('click', () => {
    alert('Search feature is not functional – showcase only.');
  });
}
