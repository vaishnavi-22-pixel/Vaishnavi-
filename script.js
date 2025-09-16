// Toggle mobile menu  

const menuToggle = document.getElementById("menu-toggle");  

const navLinks = document.getElementById("nav-links");  

menuToggle.addEventListener("click", () => {  

  navLinks.classList.toggle("show");  

});  

// Dynamic footer year and name  

document.getElementById("year").textContent = new Date().getFullYear();  

document.getElementById("year").nextElementSibling.textContent = " Vaishnavi. S — Student Portfolio";