// portfolio.js - gallery page
// builds the photos for each category + opens the lightbox

// all the photos
// to add one: put it in img/ and add a line to the right list
const gallerySections = {
  'model-test': {
    title: 'Model Test',
    items: [
      { src: 'img/model-film-noir.jpg',      title: 'Film Noir Motion' },
      { src: 'img/model-soft-studio.jpg',    title: 'Soft Studio Glow' },
      { src: 'img/model-rainy-street.jpg',   title: 'Rainy Street Scene' },
      { src: 'img/model-golden-light.jpg',   title: 'Golden Light' },
      { src: 'img/model-editorial-mood.jpg', title: 'Editorial Mood' },
      { src: 'img/model-quiet-moment.jpg',   title: 'Quiet Moment' }
    ]
  },
  'portrait': {
    title: 'Portrait',
    items: [
      { src: 'img/portrait-field-of-light.jpg',    title: 'Field of Light' },
      { src: 'img/portrait-autumn-mood.jpg',       title: 'Autumn Mood' },
      { src: 'img/portrait-studio-reflection.jpg', title: 'Studio Reflection' },
      { src: 'img/portrait-soft-contrast.jpg',     title: 'Soft Contrast' },
      { src: 'img/portrait-hands-texture.jpg',     title: 'Hands & Texture' },
      { src: 'img/portrait-nature-frame.jpg',      title: 'Nature Frame' }
    ]
  },
  'art': {
    title: 'Art',
    items: [
      { src: 'img/art-self-study.jpg',       title: 'Self Study' },
      { src: 'img/art-retro-saturation.jpg', title: 'Retro Saturation' },
      { src: 'img/hero-header.png',          title: 'Architectural Edge' },
      { src: 'img/art-neon-frame.jpg',       title: 'Neon Frame' },
      { src: 'img/model-golden-light.jpg',   title: 'Warm Portrait' },
      { src: 'img/model-editorial-mood.jpg', title: 'Dark Contrast' }
    ]
  }
};

const DEFAULT_SECTION = 'model-test';


// elements from the page
const portfolioGrid   = document.getElementById('portfolioGrid');
const sectionTitle    = document.getElementById('sectionTitle');
const categoryButtons = document.querySelectorAll('.sidebar-link');

const lightbox      = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxLabel = document.getElementById('lightboxLabel');
const lightboxTitle = document.getElementById('lightboxTitle');


// shows the photos for one category
// each photo is a button so it works with the keyboard too
function renderSection(sectionName) {
  const section = gallerySections[sectionName];

  sectionTitle.textContent = section.title;

  // clear the old ones
  portfolioGrid.innerHTML = '';

  section.items.forEach(function (item) {
    // bootstrap column
    const column = document.createElement('div');
    column.classList.add('col');

    // the card (opens the modal)
    const card = document.createElement('button');
    card.type = 'button';
    card.classList.add('portfolio-item');
    card.setAttribute('data-bs-toggle', 'modal');
    card.setAttribute('data-bs-target', '#lightbox');
    card.dataset.src = item.src;
    card.dataset.label = section.title;
    card.dataset.title = item.title;
    card.setAttribute('aria-label', 'Open ' + item.title + ' full size');

    const image = document.createElement('img');
    image.src = item.src;
    image.alt = item.title;
    image.loading = 'lazy'; // loads when you scroll to it

    // caption
    const overlay = document.createElement('div');
    overlay.classList.add('portfolio-overlay');

    const caption = document.createElement('div');

    const label = document.createElement('strong');
    label.textContent = section.title;

    const title = document.createElement('p');
    title.textContent = item.title;

    const openHint = document.createElement('span');
    openHint.classList.add('portfolio-open');
    openHint.textContent = 'Open full size';

    // put it all together
    caption.appendChild(label);
    caption.appendChild(title);
    overlay.appendChild(caption);
    overlay.appendChild(openHint);
    card.appendChild(image);
    card.appendChild(overlay);
    column.appendChild(card);
    portfolioGrid.appendChild(column);
  });
}


// highlights the category that's selected
function setActiveButton(sectionName) {
  categoryButtons.forEach(function (button) {
    const isActive = button.dataset.section === sectionName;
    button.classList.toggle('active', isActive);
    // for screen readers
    if (isActive) {
      button.setAttribute('aria-current', 'true');
    } else {
      button.removeAttribute('aria-current');
    }
  });
}


// sidebar buttons
categoryButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    const sectionName = button.dataset.section;
    setActiveButton(sectionName);
    renderSection(sectionName);
  });
});


// lightbox - relatedTarget is the photo that was clicked
lightbox.addEventListener('show.bs.modal', function (event) {
  const clickedCard = event.relatedTarget;

  lightboxImage.src = clickedCard.dataset.src;
  lightboxImage.alt = clickedCard.dataset.title;
  lightboxLabel.textContent = clickedCard.dataset.label;
  lightboxTitle.textContent = clickedCard.dataset.title;
});

// clear it when closed so the old photo doesn't flash next time
lightbox.addEventListener('hidden.bs.modal', function () {
  lightboxImage.src = '';
});


// on load - home page links go to portfolio.html#art etc, so open that one
// otherwise just model test
const hashName = window.location.hash.slice(1); // "#art" -> "art"
const startSection = gallerySections.hasOwnProperty(hashName) ? hashName : DEFAULT_SECTION;

setActiveButton(startSection);
renderSection(startSection);
