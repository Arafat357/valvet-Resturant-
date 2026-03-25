// Checkout form handling
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('checkoutForm');
  const deliverySelect = document.getElementById('delivery');
  const addressField = document.getElementById('addressField');
  const addressInput = document.getElementById('address');

  // Toggle address field visibility and requirement
  deliverySelect.addEventListener('change', () => {
    if (deliverySelect.value === 'delivery') {
      addressField.style.display = 'block';
      addressInput.required = true;
    } else {
      addressField.style.display = 'none';
      addressInput.required = false;
      addressInput.value = '';
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form values
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const delivery = deliverySelect.value;
    const address = document.getElementById('address').value.trim();
    const instructions = document.getElementById('instructions').value.trim();

    // Validate empty cart
    const cart = Utils.safeJSONParse(Utils.safeLocalStorageGet('cart')) || [];
    if (cart.length === 0) {
      Utils.showToast('Your cart is empty. Please add items first.', 'error');
      return;
    }

    // Validate name
    if (!name || !Utils.validateName(name)) {
      Utils.showToast('Please enter a valid name (letters only, minimum 2 characters)', 'error');
      return;
    }

    // Validate phone
    if (!phone || !Utils.validatePhone(phone)) {
      Utils.showToast('Please enter a valid phone number (at least 7 characters)', 'error');
      return;
    }

    // Validate address for delivery
    if (delivery === 'delivery' && !address) {
      Utils.showToast('Please enter a delivery address', 'error');
      return;
    }

    // Create order data
    const formData = {
      name: Utils.sanitize(name),
      phone: Utils.sanitize(phone),
      delivery: delivery,
      address: Utils.sanitize(address),
      instructions: Utils.sanitize(instructions),
      cart: cart,
      total: parseFloat(cart.reduce((sum, item) => sum + item.price * item.quantity, 0)).toFixed(2),
      timestamp: new Date().toISOString()
    };

    // Save to localStorage
    if (!Utils.safeLocalStorageSet('orderData', JSON.stringify(formData))) {
      Utils.showToast('Error saving order. Please try again.', 'error');
      return;
    }

    // Redirect to confirmation
    window.location.href = 'confirmation.html';
  });

  // Load cart summary
  try {
    const cartItems = Utils.safeJSONParse(Utils.safeLocalStorageGet('cart')) || [];
    
    if (cartItems.length === 0) {
      document.getElementById('orderSummary').innerHTML = '<p class="empty-cart">Your cart is empty. <a href="menu.html">Browse Menu</a></p>';
      document.getElementById('totalPrice').textContent = '0.00';
      document.querySelector('button[type="submit"]').disabled = true;
    } else {
      const summaryDiv = document.getElementById('orderSummary');
      summaryDiv.innerHTML = cartItems.map(item => `
        <div class="summary-item">
          <span>${Utils.sanitize(item.name)} x${item.quantity}</span>
          <span>${Utils.formatCurrency(item.price * item.quantity)}</span>
        </div>
      `).join('');
      
      const total = parseFloat(cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)).toFixed(2);
      document.getElementById('totalPrice').textContent = total;
    }
  } catch (e) {
    console.error('Error loading cart summary:', e);
    Utils.showToast('Error loading cart summary', 'error');
  }
});