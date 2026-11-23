function openCart() {
      const cartEl = document.getElementById('cartOffcanvas');
      const bsOffcanvas = bootstrap.Offcanvas.getOrCreateInstance(cartEl);
      bsOffcanvas.show();
    }

    function toggleWishlist(btn) {
      btn.classList.toggle('active');
      const icon = btn.querySelector('i');
      if (btn.classList.contains('active')) {
        icon.classList.remove('bi-heart');
        icon.classList.add('bi-heart-fill');
      } else {
        icon.classList.remove('bi-heart-fill');
        icon.classList.add('bi-heart');
      }
    }
