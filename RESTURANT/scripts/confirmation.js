// Order confirmation
const WHATSAPP_NUMBER = '09073932386'; // Velvet Table WhatsApp number
const RESTAURANT_EMAIL = 'contact@velvettable.com'; // Velvet Table contact email

document.addEventListener('DOMContentLoaded', () => {
  try {
    const orderDataStr = Utils.safeLocalStorageGet('orderData');
    const orderData = Utils.safeJSONParse(orderDataStr);
    
    if (!orderData) {
      window.location.href = '../index.html';
      return;
    }

    // Generate unique order ID
    const orderId = Utils.generateUUID();
    document.getElementById('orderId').textContent = orderId;

    // Display order details with sanitization
    const detailsDiv = document.getElementById('orderDetails');
    const itemsHtml = orderData.cart.map(item => `
      <div class="order-item">
        <span class="order-item__name">${Utils.sanitize(item.name)}</span>
        <span class="order-item__qty">x${item.quantity}</span>
        <span class="order-item__price">${Utils.formatCurrency(item.price * item.quantity)}</span>
      </div>
    `).join('');

    detailsDiv.innerHTML = `
      <div class="order-section">
        <h3>Customer Details</h3>
        <p><strong>Name:</strong> ${Utils.sanitize(orderData.name)}</p>
        <p><strong>Phone:</strong> ${Utils.sanitize(orderData.phone)}</p>
        <p><strong>Delivery Type:</strong> ${orderData.delivery === 'delivery' ? 'Delivery' : 'Pickup'}</p>
        ${orderData.address ? `<p><strong>Address:</strong> ${Utils.sanitize(orderData.address)}</p>` : ''}
        ${orderData.instructions ? `<p><strong>Special Instructions:</strong> ${Utils.sanitize(orderData.instructions)}</p>` : ''}
      </div>
      
      <div class="order-section">
        <h3>Order Items</h3>
        ${itemsHtml}
      </div>
      
      <div class="order-section order-total">
        <p><strong>Order Total:</strong> <span class="total-amount">${Utils.formatCurrency(orderData.total)}</span></p>
      </div>
    `;

    // WhatsApp Button
    document.getElementById('whatsappBtn').addEventListener('click', (e) => {
      e.preventDefault();
      try {
        const itemsList = orderData.cart.map(item => `${Utils.sanitize(item.name)} (x${item.quantity})`).join('\n');
        const message = `📦 New Order - ${orderId}\n\n👤 Customer: ${Utils.sanitize(orderData.name)}\n📞 Phone: ${Utils.sanitize(orderData.phone)}\n🏪 Type: ${orderData.delivery === 'delivery' ? 'Delivery' : 'Pickup'}\n${orderData.address ? `📍 Address: ${Utils.sanitize(orderData.address)}\n` : ''}📋 Items:\n${itemsList}\n\n💰 Total: ${Utils.formatCurrency(orderData.total)}\n\n${orderData.instructions ? `📝 Instructions: ${Utils.sanitize(orderData.instructions)}` : ''}`;
        
        // Convert to WhatsApp format with international number format
        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
        Utils.showToast('Opening WhatsApp...', 'info');
      } catch (e) {
        console.error('WhatsApp error:', e);
        Utils.showToast('Error opening WhatsApp', 'error');
      }
    });

    // Email Button
    document.getElementById('emailBtn').addEventListener('click', (e) => {
      e.preventDefault();
      try {
        const itemsList = orderData.cart.map(item => `${Utils.sanitize(item.name)} (x${item.quantity}) - ${Utils.formatCurrency(item.price * item.quantity)}`).join('\n');
        const subject = `Order Confirmation - ${orderId}`;
        const body = `Order ID: ${orderId}\n\nCustomer Details:\nName: ${Utils.sanitize(orderData.name)}\nPhone: ${Utils.sanitize(orderData.phone)}\nDelivery: ${orderData.delivery === 'delivery' ? 'Delivery' : 'Pickup'}\n${orderData.address ? `Address: ${Utils.sanitize(orderData.address)}\n` : ''}\nItems:\n${itemsList}\n\nTotal: ${Utils.formatCurrency(orderData.total)}\n\n${orderData.instructions ? `Special Instructions: ${Utils.sanitize(orderData.instructions)}` : ''}`;
        
        const emailUrl = `mailto:${RESTAURANT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.location.href = emailUrl;
        Utils.showToast('Opening email..', 'info');
      } catch (e) {
        console.error('Email error:', e);
        Utils.showToast('Error opening email', 'error');
      }
    });

    // Clear cart and order data
    try {
      localStorage.removeItem('cart');
      localStorage.removeItem('orderData');
    } catch (e) {
      console.error('Error clearing storage:', e);
    }
  } catch (e) {
    console.error('Confirmation page error:', e);
    Utils.showToast('Error loading order details', 'error');
  }
});