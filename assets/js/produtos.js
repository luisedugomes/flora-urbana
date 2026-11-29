function addToCart(name, price) {
      document.getElementById('cart-item-name').innerText = name;
      document.getElementById('cart-item-price').innerText = price;
      document.getElementById('cart-subtotal').innerText = price;
      const cartEl = document.getElementById('cartOffcanvas');
      const bsOffcanvas = bootstrap.Offcanvas.getOrCreateInstance(cartEl);
      bsOffcanvas.show();
    }
