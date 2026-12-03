// contact.js - form validation (bootstrap way)
// form has novalidate so bootstrap shows the red borders + messages instead of the browser popups
// TODO: form doesn't actually send yet, needs a server

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function (event) {
  // stop it sending if something is missing
  if (!contactForm.checkValidity()) {
    event.preventDefault();
    event.stopPropagation();
  }

  contactForm.classList.add('was-validated'); // shows the messages
});
