// Utility functions for sanitization, validation, and notifications

const Utils = {
  // Sanitize HTML to prevent XSS
  sanitize: function(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  },

  // Validate phone number format (international)
  validatePhone: function(phone) {
    const phoneRegex = /^[\d\s+()-]*$/;
    return phone.length >= 7 && phoneRegex.test(phone);
  },

  // Validate email format
  validateEmail: function(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  // Validate name (no numbers or special chars)
  validateName: function(name) {
    const nameRegex = /^[a-zA-Z\s'-]+$/;
    return name.length >= 2 && nameRegex.test(name);
  },

  // Show toast notification
  showToast: function(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.classList.add('toast--active');
    }, 10);

    setTimeout(() => {
      toast.classList.remove('toast--active');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  },

  // Generate UUID for orders
  generateUUID: function() {
    return 'ORD-' + Math.random().toString(36).substr(2, 9) + '-' + Date.now();
  },

  // Format currency
  formatCurrency: function(amount) {
    return '$' + parseFloat(amount).toFixed(2);
  },

  // Parse JSON safely
  safeJSONParse: function(jsonString, fallback = null) {
    try {
      return JSON.parse(jsonString);
    } catch (e) {
      console.error('JSON parse error:', e);
      return fallback;
    }
  },

  // Safe localStorage get
  safeLocalStorageGet: function(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      console.error('localStorage access error:', e);
      return null;
    }
  },

  // Safe localStorage set
  safeLocalStorageSet: function(key, value) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch (e) {
      console.error('localStorage write error:', e);
      if (e.name === 'QuotaExceededError') {
        Utils.showToast('Storage limit exceeded. Please clear some items.', 'error');
      }
      return false;
    }
  },

  // Fallback image for broken or blocked image URLs
  getFallbackImage: function() {
    return 'data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22300%22%20height%3D%22200%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22%23e2e8f0%22%2F%3E%3Ctext%20x%3D%2250%25%22%20y%3D%2255%25%22%20text-anchor%3D%22middle%22%20fill%3D%22%23666%22%20font-family%3D%22Arial%2C%20sans-serif%22%20font-size%3D%2216%22%3EImage%20not%20available%3C%2Ftext%3E%3Ctext%20x%3D%2250%25%22%20y%3D%2275%25%22%20text-anchor%3D%22middle%22%20fill%3D%22%23999%22%20font-family%3D%22Arial%2C%20sans-serif%22%20font-size%3D%2212%22%3EPlease%20try%20again%20later%3C%2Ftext%3E%3C%2Fsvg%3E';
  }
};
