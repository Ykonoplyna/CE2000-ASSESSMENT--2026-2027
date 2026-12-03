// main.js - used on every page
// the navbar menu + scrollspy are done by bootstrap so nothing needed for those here

// footer year - so i don't have to change it every year
const currentYear = new Date().getFullYear();

document.querySelectorAll('.js-year').forEach(function (yearSpan) {
  yearSpan.textContent = currentYear;
});


// fade in on scroll
// anything with .fade-in-up starts hidden (in the css), this adds .visible when it comes on screen
const revealElements = document.querySelectorAll('.fade-in-up');

if ('IntersectionObserver' in window) {
  const revealOptions = { threshold: 0.1, rootMargin: '0px 0px -40px 0px' };

  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); // only fade in once
      }
    });
  }, revealOptions);

  revealElements.forEach(function (element) {
    revealObserver.observe(element);
  });
} else {
  // really old browsers - just show everything
  revealElements.forEach(function (element) {
    element.classList.add('visible');
  });
}
