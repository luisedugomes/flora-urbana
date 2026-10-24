(function () {
  const products = window.floraProducts;
  const storage = window.floraStorage;
  const page = document.body.dataset.page;
  const money = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
  const one = (selector, parent = document) => parent.querySelector(selector);
  const all = (selector, parent = document) => [
    ...parent.querySelectorAll(selector),
  ];
  const read = (key, fallback) => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  };
  const save = (key, value) => localStorage.setItem(key, JSON.stringify(value));
  const cart = () => read(storage.cart, []);
  const cartCount = () =>
    cart().reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = () =>
    cart().reduce((total, item) => {
      const product = products.find((entry) => entry.id === item.id);
      return total + (product ? product.price * item.quantity : 0);
    }, 0);
  const shippingCost = () =>
    cartSubtotal() === 0 || cartSubtotal() >= 180 ? 0 : 15;
  const cartTotal = () => cartSubtotal() + shippingCost();
  const findProduct = (id) =>
    products.find((product) => product.id === id) || products[0];
  const clone = (templateId) => {
    const template = one(`#${templateId}`);
    return template?.content.firstElementChild.cloneNode(true) || null;
  };
  const setText = (selector, value, parent = document) => {
    const element = one(selector, parent);
    if (element) element.textContent = value;
  };
  const setVisibility = (element, visible) => {
    if (element) element.hidden = !visible;
  };

  function showToast(message) {
    const container = one("[data-toast-container]");
    const toast = clone("toast-template");
    if (!container || !toast) return;
    setText("[data-toast-message]", message, toast);
    container.append(toast);
    const instance = new bootstrap.Toast(toast, { delay: 2800 });
    instance.show();
    toast.addEventListener("hidden.bs.toast", () => toast.remove());
  }

  function updateCartBadge() {
    all("[data-cart-count]").forEach((badge) => {
      badge.textContent = cartCount();
    });
  }

  function productCard(product) {
    const card = clone("product-card-template");
    if (!card) return null;
    const productUrl = `produto.html?id=${encodeURIComponent(product.id)}`;
    all("[data-product-link]", card).forEach((link) => {
      link.href = productUrl;
    });
    const image = one("[data-product-image]", card);
    image.src = product.image;
    image.alt = product.name;
    setText("[data-product-tag]", product.badge, card);
    setText("[data-product-category]", product.category, card);
    setText("[data-product-name]", product.name, card);
    setText("[data-product-rating]", product.rating.toFixed(1), card);
    setText("[data-product-price]", money.format(product.price), card);
    const oldPrice = one("[data-old-price]", card);
    if (product.oldPrice) {
      oldPrice.textContent = money.format(product.oldPrice);
      oldPrice.hidden = false;
      oldPrice.classList.remove("d-none");
    }
    const favoriteButton = one("[data-favorite]", card);
    favoriteButton.dataset.favorite = product.id;
    const isFavorite = read(storage.favorites, []).includes(product.id);
    favoriteButton.classList.toggle("is-active", isFavorite);
    favoriteButton.setAttribute(
      "aria-label",
      isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos",
    );
    one("[data-add-cart]", card).dataset.addCart = product.id;
    return card;
  }

  function renderProductGrid(target, items) {
    if (!target) return;
    target.replaceChildren();
    if (!items.length) {
      const empty = clone("empty-products-template");
      if (empty) target.append(empty);
      return;
    }
    items.forEach((product) => {
      const card = productCard(product);
      if (card) target.append(card);
    });
  }

  function renderHome() {
    renderProductGrid(one("[data-featured-grid]"), products.slice(0, 4));
  }

  function renderCatalog() {
    const grid = one("[data-product-grid]");
    if (!grid) return;
    const category = one("[data-category-filter]")?.value || "Todas";
    const query = (one("[data-catalog-search]")?.value || "")
      .trim()
      .toLocaleLowerCase("pt-BR");
    const prices = all("[data-price-filter]:checked").map(
      (input) => input.dataset.priceFilter,
    );
    const petOnly = one("[data-pet-filter]")?.checked;
    const inStock = one("[data-stock-filter]")?.checked;
    let visible = products.filter((product) => {
      const matchesCategory =
        category === "Todas" || product.category === category;
      const searchText =
        `${product.name} ${product.category} ${product.description}`.toLocaleLowerCase(
          "pt-BR",
        );
      const matchesQuery = !query || searchText.includes(query);
      const matchesPrice =
        !prices.length ||
        prices.some((range) =>
          range === "0-100"
            ? product.price <= 100
            : range === "100-180"
              ? product.price > 100 && product.price <= 180
              : product.price > 180,
        );
      const matchesPet = !petOnly || product.badge === "Pet friendly";
      return (
        matchesCategory &&
        matchesQuery &&
        matchesPrice &&
        matchesPet &&
        (!inStock || product.stock > 0)
      );
    });
    const sort = one("[data-sort]")?.value;
    if (sort === "price-asc") visible.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") visible.sort((a, b) => b.price - a.price);
    if (sort === "name")
      visible.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
    renderProductGrid(grid, visible);
    setText("[data-result-count]", String(visible.length));
    all("[data-category-chip]").forEach((chip) =>
      chip.classList.toggle(
        "is-active",
        chip.dataset.categoryChip === category,
      ),
    );
    one("[data-pet-chip]")?.classList.toggle("is-active", petOnly);
  }

  function renderProduct() {
    const product = findProduct(new URLSearchParams(location.search).get("id"));
    const image = one("[data-detail-image]");
    image.src = product.image;
    image.alt = product.name;
    setText("[data-product-breadcrumb]", product.name);
    setText("[data-detail-category]", product.category);
    setText("[data-detail-badge]", product.badge);
    setText("[data-detail-name]", product.name);
    setText("[data-detail-rating]", product.rating.toFixed(1));
    setText("[data-detail-description]", product.description);
    setText("[data-detail-price]", money.format(product.price));
    setText("[data-detail-light]", product.light);
    setText("[data-detail-water]", product.water);
    setText("[data-detail-size]", product.size);
    document.title = `${product.name} | Flora Urbana`;
    const oldPrice = one("[data-detail-old-price]");
    if (product.oldPrice) {
      oldPrice.textContent = money.format(product.oldPrice);
      oldPrice.hidden = false;
    }
    const addButton = one("[data-detail-add]");
    addButton.dataset.addCart = product.id;
    const quantity = one("[data-detail-quantity-value]");
    quantity.max = product.stock;
    const favorite = one("[data-detail-favorite]");
    favorite.dataset.favorite = product.id;
    const isFavorite = read(storage.favorites, []).includes(product.id);
    favorite.classList.toggle("is-active", isFavorite);
    favorite.setAttribute(
      "aria-label",
      isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos",
    );
    const related = products
      .filter((entry) => entry.id !== product.id)
      .slice(0, 4);
    renderProductGrid(one("[data-related-grid]"), related);
  }

  function renderCart() {
    const items = cart()
      .map((item) => ({
        ...item,
        product: products.find((product) => product.id === item.id),
      }))
      .filter((item) => item.product);
    const empty = one("[data-cart-empty]");
    const filled = one("[data-cart-filled]");
    setVisibility(empty, items.length === 0);
    setVisibility(filled, items.length > 0);
    if (!items.length) return;
    const itemList = one("[data-cart-items]");
    itemList.replaceChildren();
    items.forEach(({ product, quantity }) => {
      const row = clone("cart-item-template");
      if (!row) return;
      all("[data-cart-product-link]", row).forEach((link) => {
        link.href = `produto.html?id=${encodeURIComponent(product.id)}`;
      });
      const image = one("[data-cart-product-image]", row);
      image.src = product.image;
      image.alt = product.name;
      setText("[data-cart-product-name]", product.name, row);
      setText(
        "[data-cart-product-meta]",
        `${product.category} · ${product.badge}`,
        row,
      );
      setText(
        "[data-cart-item-price]",
        money.format(product.price * quantity),
        row,
      );
      one("[data-cart-quantity]", row).value = quantity;
      all("[data-cart-change]", row).forEach((button) => {
        button.dataset.id = product.id;
      });
      one("[data-remove-item]", row).dataset.removeItem = product.id;
      itemList.append(row);
    });
    setText("[data-cart-subtotal]", money.format(cartSubtotal()));
    setText(
      "[data-cart-shipping]",
      shippingCost() ? money.format(shippingCost()) : "Grátis",
    );
    setText("[data-cart-total]", money.format(cartTotal()));
    const shippingMessage = one("[data-shipping-message]");
    shippingMessage.textContent = shippingCost()
      ? `Faltam ${money.format(180 - cartSubtotal())} para ganhar entrega grátis.`
      : "Entrega por nossa conta neste pedido.";
    shippingMessage.classList.toggle("text-success", shippingCost() === 0);
  }

  function renderCheckout() {
    const hasItems = cartCount() > 0;
    setVisibility(one("[data-checkout-empty]"), !hasItems);
    setVisibility(one("[data-checkout-content]"), hasItems);
    if (!hasItems) return;
    const itemList = one("[data-checkout-items]");
    itemList.replaceChildren();
    cart().forEach(({ id, quantity }) => {
      const product = findProduct(id);
      const row = clone("checkout-item-template");
      if (!row) return;
      setText(
        "[data-checkout-item-name]",
        `${product.name} × ${quantity}`,
        row,
      );
      setText(
        "[data-checkout-item-price]",
        money.format(product.price * quantity),
        row,
      );
      itemList.append(row);
    });
    setText("[data-checkout-subtotal]", money.format(cartSubtotal()));
    setText(
      "[data-checkout-shipping]",
      shippingCost() ? money.format(shippingCost()) : "Grátis",
    );
    setText("[data-checkout-total]", money.format(cartTotal()));
    setText(
      "[data-standard-shipping]",
      shippingCost() ? money.format(shippingCost()) : "Grátis",
    );
  }

  function renderAccountMode(register) {
    const form = one("[data-account-form]");
    setText(
      "[data-account-heading]",
      register ? "Comece seu jardim." : "Bem-vinda de volta.",
    );
    setText(
      "[data-account-intro]",
      register
        ? "Crie sua conta e acompanhe sua coleção."
        : "Acesse seu jardim particular e acompanhe seus pedidos.",
    );
    one("[data-name-field]").hidden = !register;
    one("#accountName").required = register;
    one("#accountPassword").autocomplete = register
      ? "new-password"
      : "current-password";
    setText(
      "[data-account-submit-label]",
      register ? "Criar minha conta" : "Entrar na minha conta",
    );
    setText(
      "[data-account-switch-copy]",
      register ? "Já tem uma conta?" : "Ainda não tem uma conta?",
    );
    setText(
      "[data-account-switch]",
      register ? "Entrar" : "Inicie sua coleção",
    );
    form.dataset.register = register;
  }

  function renderAccount() {
    const user = read(storage.user, null);
    setVisibility(one("[data-account-form-container]"), !user);
    setVisibility(one("[data-account-welcome]"), Boolean(user));
    if (!user) {
      renderAccountMode(false);
      return;
    }
    setText("[data-account-first-name]", user.name.split(" ")[0]);
    setText("[data-account-avatar]", user.name.slice(0, 1).toUpperCase());
  }

  function renderProfile() {
    const user = read(storage.user, {
      name: "Clara Ribeiro",
      email: "clara@email.com",
    });
    const orders = read(storage.orders, []);
    setText("[data-profile-avatar]", user.name.slice(0, 1).toUpperCase());
    setText("[data-profile-name]", user.name);
    setText("[data-profile-email]", user.email || "");
    setVisibility(one("[data-orders-empty]"), orders.length === 0);
    const orderList = one("[data-order-list]");
    orderList.replaceChildren();
    orders.forEach((order) => {
      const row = clone("order-row-template");
      if (!row) return;
      setText("[data-order-id]", `Pedido #${order.id}`, row);
      setText(
        "[data-order-date]",
        `${new Date(order.date).toLocaleDateString("pt-BR")} · ${order.items.length} ${order.items.length === 1 ? "item" : "itens"}`,
        row,
      );
      setText("[data-order-total]", money.format(order.total), row);
      setText("[data-order-status]", order.status, row);
      orderList.append(row);
    });
  }

  function addToCart(id, quantity = 1) {
    const product = products.find((entry) => entry.id === id);
    if (!product) return;
    const items = cart();
    const item = items.find((entry) => entry.id === id);
    if (item) item.quantity = Math.min(product.stock, item.quantity + quantity);
    else items.push({ id, quantity: Math.min(product.stock, quantity) });
    save(storage.cart, items);
    updateCartBadge();
    showToast(`${product.name} adicionada à sua sacola.`);
  }

  function initPage() {
    updateCartBadge();
    if (page === "home") renderHome();
    if (page === "catalog") {
      const params = new URLSearchParams(location.search);
      const category = params.get("categoria");
      if (category) one("[data-category-filter]").value = category;
      one("[data-catalog-search]").value = params.get("q") || "";
      if (params.has("pet")) one("[data-pet-filter]").checked = true;
      renderCatalog();
    }
    if (page === "product") renderProduct();
    if (page === "cart") renderCart();
    if (page === "checkout") renderCheckout();
    if (page === "account") renderAccount();
    if (page === "profile") renderProfile();
  }

  document.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add-cart]");
    if (addButton) {
      const detailQuantity = one("[data-detail-quantity-value]");
      addToCart(
        addButton.dataset.addCart,
        addButton.hasAttribute("data-detail-add")
          ? Math.max(1, Number(detailQuantity.value) || 1)
          : 1,
      );
    }
    const favoriteButton = event.target.closest(
      "[data-favorite], [data-detail-favorite]",
    );
    if (favoriteButton) {
      const favorites = read(storage.favorites, []);
      const index = favorites.indexOf(favoriteButton.dataset.favorite);
      if (index >= 0) favorites.splice(index, 1);
      else favorites.push(favoriteButton.dataset.favorite);
      save(storage.favorites, favorites);
      favoriteButton.classList.toggle("is-active", index < 0);
      favoriteButton.setAttribute(
        "aria-label",
        index < 0 ? "Remover dos favoritos" : "Adicionar aos favoritos",
      );
      showToast(
        index < 0
          ? "Salva na sua lista de desejos."
          : "Removida da sua lista de desejos.",
      );
    }
    const quantityButton = event.target.closest("[data-detail-quantity]");
    if (quantityButton) {
      const input = one("[data-detail-quantity-value]");
      input.value = Math.max(
        1,
        Math.min(
          Number(input.max) || 10,
          (Number(input.value) || 1) +
            Number(quantityButton.dataset.detailQuantity),
        ),
      );
    }
    const cartButton = event.target.closest("[data-cart-change]");
    if (cartButton) {
      const items = cart();
      const item = items.find((entry) => entry.id === cartButton.dataset.id);
      if (item)
        item.quantity = Math.min(
          findProduct(item.id).stock,
          item.quantity + Number(cartButton.dataset.cartChange),
        );
      save(
        storage.cart,
        items.filter((entry) => entry.quantity > 0),
      );
      renderCart();
      updateCartBadge();
    }
    const removeButton = event.target.closest("[data-remove-item]");
    if (removeButton) {
      save(
        storage.cart,
        cart().filter((item) => item.id !== removeButton.dataset.removeItem),
      );
      renderCart();
      updateCartBadge();
      showToast("Produto removido da sacola.");
    }
    const categoryChip = event.target.closest("[data-category-chip]");
    if (categoryChip) {
      one("[data-category-filter]").value = categoryChip.dataset.categoryChip;
      renderCatalog();
    }
    const petChip = event.target.closest("[data-pet-chip]");
    if (petChip) {
      one("[data-pet-filter]").checked = !one("[data-pet-filter]").checked;
      renderCatalog();
    }
    if (event.target.closest("[data-clear-filters]")) {
      one("[data-category-filter]").value = "Todas";
      all("[data-price-filter], [data-pet-filter]").forEach((input) => {
        input.checked = false;
      });
      one("[data-stock-filter]").checked = true;
      one("[data-catalog-search]").value = "";
      renderCatalog();
    }
    if (event.target.closest("[data-account-switch]")) {
      renderAccountMode(one("[data-account-form]").dataset.register !== "true");
    }
    if (event.target.closest("[data-sign-out]")) {
      localStorage.removeItem(storage.user);
      location.href = "conta.html";
    }
    if (event.target.closest("[data-profile-edit]")) {
      const user = read(storage.user, {
        name: "Clara Ribeiro",
        email: "clara@email.com",
      });
      const name = prompt("Como podemos chamar você?", user.name);
      if (name?.trim()) {
        user.name = name.trim();
        save(storage.user, user);
        renderProfile();
      }
    }
  });

  document.addEventListener("input", (event) => {
    if (event.target.matches("[data-catalog-search]")) renderCatalog();
  });
  document.addEventListener("change", (event) => {
    if (
      event.target.matches(
        "[data-category-filter], [data-sort], [data-price-filter], [data-pet-filter], [data-stock-filter]",
      )
    )
      renderCatalog();
    if (event.target.matches('[name="delivery"]')) {
      const delivery =
        event.target.value === "Expressa" ? 24.9 : shippingCost();
      setText(
        "[data-checkout-shipping]",
        delivery ? money.format(delivery) : "Grátis",
      );
      setText("[data-checkout-total]", money.format(cartSubtotal() + delivery));
    }
  });
  document.addEventListener("submit", async (event) => {
    const searchForm = event.target.closest("[data-search-form]");
    if (searchForm) {
      event.preventDefault();
      const query = new FormData(searchForm).get("q").trim();
      location.href = `produtos.html${query ? `?q=${encodeURIComponent(query)}` : ""}`;
      return;
    }
    const newsletter = event.target.closest("[data-newsletter]");
    if (newsletter) {
      event.preventDefault();
      newsletter.reset();
      showToast("Pronto. Em breve, novidades verdes na sua caixa de entrada.");
      return;
    }
    const accountForm = event.target.closest("[data-account-form]");
    if (accountForm) {
      event.preventDefault();
      accountForm.classList.add("was-validated");
      if (!accountForm.checkValidity()) return;
      const formData = new FormData(accountForm);
      const existing = read(storage.user, null);
      const email = String(formData.get("email")).trim();
      const name =
        accountForm.dataset.register === "true"
          ? String(formData.get("name")).trim()
          : existing?.email === email
            ? existing.name
            : email
                .split("@")[0]
                .replace(/[._-]/g, " ")
                .replace(/\b\w/g, (letter) => letter.toUpperCase());
      save(storage.user, { name, email });
      location.href = "perfil.html";
      return;
    }
    const checkoutForm = event.target.closest("[data-checkout-form]");
    if (checkoutForm) {
      event.preventDefault();
      checkoutForm.classList.add("was-validated");
      if (!checkoutForm.checkValidity()) {
        checkoutForm.querySelector(":invalid")?.focus();
        return;
      }
      const formData = new FormData(checkoutForm);
      const shipping =
        formData.get("delivery") === "Expressa" ? 24.9 : shippingCost();
      const order = {
        id: String(Date.now()).slice(-8),
        date: new Date().toISOString(),
        status: "Confirmado",
        name: formData.get("name"),
        email: formData.get("email"),
        payment: formData.get("payment"),
        delivery: formData.get("delivery"),
        address: `${formData.get("street")}, ${formData.get("number")} - ${formData.get("district")}, ${formData.get("city")}`,
        items: cart(),
        total: cartSubtotal() + shipping,
      };
      save(storage.orders, [order, ...read(storage.orders, [])]);
      save(storage.user, { name: order.name, email: order.email });
      save(storage.cart, []);
      const success = one("[data-order-success]");
      success.textContent = `Pedido #${order.id} confirmado. Você receberá os próximos passos por e-mail.`;
      success.classList.remove("d-none");
      checkoutForm.querySelector('button[type="submit"]').disabled = true;
      updateCartBadge();
      success.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });

  document.addEventListener("focusout", async (event) => {
    if (!event.target.matches("[data-cep]")) return;
    const cep = event.target.value.replace(/\D/g, "");
    const message = one("[data-cep-message]");
    if (!/^\d{8}$/.test(cep)) return;
    message.textContent = "Buscando endereço…";
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      if (!response.ok) throw new Error("CEP indisponível");
      const address = await response.json();
      if (address.erro) throw new Error("CEP não encontrado");
      one("#customerStreet").value = address.logradouro || "";
      one("#customerDistrict").value = address.bairro || "";
      one("#customerCity").value = [address.localidade, address.uf]
        .filter(Boolean)
        .join(" - ");
      message.textContent =
        "Endereço encontrado. Confira os dados antes de continuar.";
      one("#customerNumber").focus();
    } catch {
      message.textContent =
        "Não encontramos esse CEP. Você pode preencher o endereço manualmente.";
    }
  });

  initPage();
})();
