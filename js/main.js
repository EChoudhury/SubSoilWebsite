const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (event) => {
  if (!contactForm.checkValidity()) {
    event.preventDefault();
    event.stopPropagation();
  }

  contactForm.classList.add('was-validated');
});