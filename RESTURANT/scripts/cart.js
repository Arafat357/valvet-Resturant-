// Cart management
const cart = {
  items: [],
  init: function() {
    try {
      this.items = Utils.safeJSONParse(Utils.safeLocalStorageGet('cart')) || [];
      this.updateUI();
      this.setupModalListener();
    } catch (e) {
      console.error('Cart init error:', e);
      Utils.showToast('Error loading cart', 'error');
    }
  },
  addItem: function(id, name, price) {
    try {
      const existing = this.items.find(item => item.id === id);
      if (existing) {
        existing.quantity++;
      } else {
        this.items.push({ id, name, price, quantity: 1 });
      }
      this.save();
      this.updateUI();
      Utils.showToast(`${Utils.sanitize(name)} added to cart!`, 'success');
    } catch (e) {
      console.error('Add item error:', e);
      Utils.showToast('Error adding item', 'error');
    }
  },
  removeItem: function(id) {
    try {
      this.items = this.items.filter(item => item.id !== id);
      this.save();
      this.updateUI();
      Utils.showToast('Item removed from cart', 'info');
    } catch (e) {
      console.error('Remove item error:', e);
      Utils.showToast('Error removing item', 'error');
    }
  },
  updateQuantity: function(id, quantity) {
    try {
      const item = this.items.find(item => item.id === id);
      if (item) {
        item.quantity = Math.max(1, quantity);
        if (item.quantity <= 0) {
          this.removeItem(id);
        } else {
          this.save();
          this.renderModal();
        }
      }
      this.updateUI();
    } catch (e) {
      console.error('Update quantity error:', e);
      Utils.showToast('Error updating quantity', 'error');
    }
  },
  getTotal: function() {
    try {
      return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2);
    } catch (e) {
      console.error('Calculate total error:', e);
      return '0.00';
    }
  },
  isEmpty: function() {
    return this.items.length === 0;
  },
  save: function() {
    return Utils.safeLocalStorageSet('cart', JSON.stringify(this.items));
  },
  updateUI: function() {
    try {
      const count = this.items.reduce((sum, item) => sum + item.quantity, 0);
      const cartBtn = document.getElementById('cartBtn');
      if (cartBtn) {
        cartBtn.textContent = `Cart (${count})`;
      }
      // Update modal if open
      const modal = document.getElementById('cartModal');
      if (modal && modal.classList.contains('show')) {
        this.renderModal();
      }
    } catch (e) {
      console.error('Update UI error:', e);
    }
  },
  showModal: function() {
    try {
      const modal = document.getElementById('cartModal');
      if (!modal) return;
      
      const content = modal.querySelector('.cart-modal__content');
      if (this.isEmpty()) {
        content.innerHTML = `
          <div class="cart-modal__header">
            <h2>Your Cart</h2>
            <button class="cart-modal__close" aria-label="Close">&times;</button>
          </div>
          <div class="cart-modal__body">
            <p class="cart-empty">Your cart is empty</p>
            <p><a href="pages/menu.html" class="btn btn--primary">Browse Menu</a></p>
          </div>
        `;
      } else {
        content.innerHTML = `
          <div class="cart-modal__header">
            <h2>Your Cart</h2>
            <button class="cart-modal__close" aria-label="Close">&times;</button>
          </div>
          <div class="cart-modal__body">
            <div id="cartItems"></div>
          </div>
          <div class="cart-modal__footer">
            <p class="cart-total">Total: <strong>${Utils.formatCurrency(this.getTotal())}</strong></p>
            <button class="btn btn--primary" onclick="window.location.href='pages/checkout.html'">Checkout</button>
          </div>
        `;
        this.renderModal();
      }
      
      modal.classList.add('show');
      
      // Close button
      content.querySelector('.cart-modal__close').addEventListener('click', () => this.hideModal());
    } catch (e) {
      console.error('Show modal error:', e);
      Utils.showToast('Error opening cart', 'error');
    }
  },
  hideModal: function() {
    try {
      const modal = document.getElementById('cartModal');
      if (modal) {
        modal.classList.remove('show');
      }
    } catch (e) {
      console.error('Hide modal error:', e);
    }
  },
  setupModalListener: function() {
    try {
      const modal = document.getElementById('cartModal');
      if (modal) {
        // Close on backdrop click
        modal.addEventListener('click', (e) => {
          if (e.target === modal) {
            this.hideModal();
          }
        });
      }
    } catch (e) {
      console.error('Setup modal listener error:', e);
    }
  },
  renderModal: function() {
    try {
      const itemsDiv = document.getElementById('cartItems');
      if (!itemsDiv) return;
      
      itemsDiv.innerHTML = this.items.map(item => `
        <div class="cart-item">
          <div class="cart-item__info">
            <span class="cart-item__name">${Utils.sanitize(item.name)}</span>
            <span class="cart-item__qty">x${item.quantity}</span>
          </div>
          <div class="cart-item__controls">
            <span class="cart-item__price">${Utils.formatCurrency(item.price * item.quantity)}</span>
            <button class="cart-item__btn" onclick="cart.updateQuantity(${item.id}, ${item.quantity - 1})" aria-label="Decrease quantity">−</button>
            <button class="cart-item__btn" onclick="cart.updateQuantity(${item.id}, ${item.quantity + 1})" aria-label="Increase quantity">+</button>
            <button class="cart-item__remove" onclick="cart.removeItem(${item.id})" aria-label="Remove item">✕</button>
          </div>
        </div>
      `).join('');
    } catch (e) {
      console.error('Render modal error:', e);
      Utils.showToast('Error rendering cart', 'error');
    }
  }
};