function setBotanicalTab(tab) {
      const ordersBtn = document.getElementById('tab-orders-trigger');
      const favsBtn = document.getElementById('tab-favs-trigger');
      const ordersPane = document.getElementById('pane-orders');
      const favsPane = document.getElementById('pane-favorites');

      if (tab === 'orders') {
        ordersBtn.classList.add('active');
        favsBtn.classList.remove('active');
        ordersPane.classList.remove('d-none');
        ordersPane.classList.add('d-flex');
        favsPane.classList.add('d-none');
      } else {
        favsBtn.classList.add('active');
        ordersBtn.classList.remove('active');
        favsPane.classList.remove('d-none');
        ordersPane.classList.add('d-none');
        ordersPane.classList.remove('d-flex');
      }
    }

    function showToastFeedback(title, price) {
      const toastEl = document.getElementById('liveToast');
      const msgEl = document.getElementById('liveToastMessage');
      msgEl.textContent = `${title} movida para a sacola! (${price})`;
      const toast = new bootstrap.Toast(toastEl, { delay: 3500 });
      toast.show();
    }
