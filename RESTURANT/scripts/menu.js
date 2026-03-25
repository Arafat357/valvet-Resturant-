// Menu loading and interaction
const menu = {
  loadMenu: async function() {
    try {
      const response = await fetch('data/menu.json');
      const data = await response.json();
      this.renderCategories(data);
      this.renderDishes(data.flatMap(cat => cat.dishes)); // Default to all
      // Tab switching
      document.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
          document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
          e.target.classList.add('active');
          const category = data.find(cat => cat.category.toLowerCase() === e.target.dataset.category);
          this.renderDishes(category ? category.dishes : data.flatMap(cat => cat.dishes));
        });
      });
    } catch (error) {
      console.error('Error loading menu:', error);
    }
  },
  renderCategories: function(data) {
    const tabs = document.querySelector('.menu-tabs');
    tabs.innerHTML = '<button class="tab active" data-category="all">All</button>' +
      data.map(cat => `<button class="tab" data-category="${cat.category.toLowerCase()}">${cat.category}</button>`).join('');
  },
  renderDishes: function(dishes) {
    const grid = document.querySelector('.menu__grid');
    grid.innerHTML = dishes.map(dish => `
      <article class="dish-card card">
        <img src="${dish.image}" alt="${dish.name}" loading="lazy" class="dish-card__image">
        <div class="dish-card__content">
          <h3>${dish.name}</h3>
          <p>${dish.description}</p>
          <p><strong>$${dish.price}</strong></p>
          <button class="btn btn--primary" onclick="cart.addItem(${dish.id}, '${dish.name}', ${dish.price})">Add to Cart</button>
        </div>
      </article>
    `).join('');
    // Add fallback for broken images
    grid.querySelectorAll('img').forEach(img => {
      img.onerror = () => {
        img.src = Utils.getFallbackImage();
      };
    });
  }
};