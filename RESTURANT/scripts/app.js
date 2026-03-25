// Main app logic
document.addEventListener('DOMContentLoaded', () => {
  // Initialize cart
  cart.init();
  
  // Cart button handlers
  const cartBtn = document.getElementById('cartBtn');
  const floatingCart = document.getElementById('floatingCart');
  if (cartBtn) cartBtn.addEventListener('click', () => cart.showModal());
  if (floatingCart) floatingCart.addEventListener('click', () => cart.showModal());
  
  // Add fallback handler for static images on any page
  const fallbackImage = Utils.getFallbackImage();
  document.querySelectorAll('img').forEach(img => {
    img.onerror = function() {
      this.onerror = null;
      this.src = fallbackImage;
    };
  });

  // Load menu if on menu page or preview
  if (document.querySelector('.menu__grid')) {
    menu.loadMenu();
  }
  
  // Load events if on events page or preview
  if (document.querySelector('.events__grid')) {
    loadEvents();
  }
});

// Load events function
async function loadEvents() {
  try {
    const response = await fetch('data/events.json');
    const events = await response.json();
    const grid = document.querySelector('.events__grid');
    const fallbackImage = Utils.getFallbackImage();
    grid.innerHTML = events.map(event => `
      <article class="event-card card">
        <img src="${event.image}" alt="${event.title}" loading="lazy" onerror="this.onerror=null;this.src='${fallbackImage}';">
        <div class="dish-card__content">
          <h3>${event.title}</h3>
          <p>${event.description}</p>
          <p><strong>Date:</strong> ${event.date}</p>
          <button class="btn btn--primary" onclick="rsvp(${event.id})">RSVP</button>
        </div>
      </article>
    `).join('');
    // Add fallback for broken images
    grid.querySelectorAll('img').forEach(img => {
      img.onerror = () => {
        img.src = Utils.getFallbackImage();
      };
    });
  } catch (error) {
    console.error('Error loading events:', error);
    Utils.showToast('Error loading events', 'error');
  }
}

function rsvp(id) {
  Utils.showToast(`RSVP for event ${id} confirmed!`, 'success');
}