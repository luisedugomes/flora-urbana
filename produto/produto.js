// Função para trocar imagem principal da galeria
      function switchImage(buttonElement, src, altPrompt) {
        const mainImg = document.getElementById('mainPlantImage');
        if (mainImg) {
          mainImg.src = src;
          mainImg.setAttribute('data-alt', altPrompt);
        }
        const thumbs = document.querySelectorAll('#galleryThumbs .thumb-flora');
        thumbs.forEach(t => t.classList.remove('active'));
        buttonElement.classList.add('active');
      }

      // Função para seletor de acabamento de vaso
      function selectPot(cardElement, potName, price) {
        document.querySelectorAll('.pot-card').forEach(card => {
          card.classList.remove('active');
          const icon = card.querySelector('.pot-check');
          if (icon) {
            icon.className = 'bi bi-circle text-muted fs-5 pot-check';
          }
        });

        cardElement.classList.add('active');
        const activeIcon = cardElement.querySelector('.pot-check');
        if (activeIcon) {
          activeIcon.className = 'bi bi-check-circle-fill text-success fs-5 pot-check';
        }

        const potLabel = document.getElementById('selectedPotName');
        if (potLabel) potLabel.textContent = potName;

        const priceLabel = document.getElementById('priceDisplay');
        if (priceLabel) priceLabel.textContent = price.toFixed(2).replace('.', ',');
      }

      // Quantidade de produto
      let currentQuantity = 1;
      function changeQty(delta) {
        currentQuantity += delta;
        if (currentQuantity < 1) currentQuantity = 1;
        if (currentQuantity > 10) currentQuantity = 10;
        const qtySpan = document.getElementById('productQty');
        if (qtySpan) qtySpan.textContent = currentQuantity;
      }

      // Calcular frete simulado
      function calculateShipping() {
        const input = document.getElementById('cepInput');
        const result = document.getElementById('shippingResult');
        if (input && input.value.trim().length >= 8) {
          result.classList.remove('d-none');
        } else {
          alert('Por favor, informe um CEP válido com 8 dígitos.');
        }
      }

      // Toast feedback
      function showFeedbackToast() {
        const toastEl = document.getElementById('cartToast');
        if (toastEl && window.bootstrap) {
          const toast = new bootstrap.Toast(toastEl, { delay: 3500 });
          toast.show();
        }
      }
