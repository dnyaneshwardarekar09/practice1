// Toggle mobile nav
const toggleBtn = document.getElementById('nav-toggle');
const navLinks = document.querySelector('.nav-links');
toggleBtn.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});

// Contact form submission simulation
const form = document.getElementById('contact-form');
const response = document.getElementById('form-response');


const formName = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
 const submitBtn = document.querySelector(".btn");


if (formName && email && message) {
  submitBtn.addEventListener('click', function (e) {
    response.textContent = "Thank you for reaching out!";
    response.style.color = "green";
  e.preventDefault();
   });
  
  // Simple validation
  } else {
    // response.textContent = "Please fill in all fields.";
    response.style.color = "red";
  }

  

