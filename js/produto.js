(() => {
  const params = new URLSearchParams(location.search);
  const products = window.PRODUCTS || [];
  const product = products.find(item => item.id === params.get('id')) || products[0];
  if (!product) return;
  const money = value => Number(value).toLocaleString('pt-BR', {style:'currency', currency:'BRL'});
  const $ = id => document.getElementById(id);
  $('productName').textContent = product.id === 'p1' ? 'Blusa Corset + Calça Alfaiataria' : product.name;
  $('productCategory').textContent = product.category.toUpperCase();
  $('productDescription').textContent = product.id === 'p1' ? 'Conjunto moderno e sofisticado, perfeito para diversas ocasiões. A blusa com alças finas e decote drapeado valoriza o visual, enquanto a calça de alfaiataria garante conforto e elegância.' : product.description;
  $('productPrice').textContent = product.price == null ? 'Preço sob consulta' : money(product.price);
  if (product.price == null) {
    const addButton = $('addProductToCart');
    addButton.disabled = true;
    addButton.textContent = 'PREÇO SOB CONSULTA';
    addButton.setAttribute('aria-label', 'Preço sob consulta');
  }
  const isBag = product.category === 'Bolsas';
  const isShoe = product.category === 'Sapatos';
  if (isBag) document.querySelectorAll('.choice-group').forEach(group => group.hidden = true);
  if (isShoe) {
    document.querySelector('.color-options')?.closest('.choice-group')?.setAttribute('hidden', '');
    const sizeOptions = document.querySelector('.size-options');
    if (sizeOptions) sizeOptions.innerHTML = [34,35,36,37,38,39,40].map((size,index) => `<label class="${index===2?'selected':''}"><input type="radio" name="size" value="${size}" ${index===2?'checked':''}><span>${size}</span></label>`).join('');
    const legend = sizeOptions?.closest('fieldset')?.querySelector('legend');
    if (legend) legend.textContent = 'Numeração:';
  }
  $('productImage').src = product.image;
  $('productImage').alt = product.name;
  const galleryImages = product.images && product.images.length ? product.images : [product.image];
  $('productThumbs').innerHTML = galleryImages.map((src, index) => `<button type="button" class="product-thumb ${index===0?'active':''}" data-image="${src}" aria-label="Ver imagem ${index+1}"><img src="${src}" alt=""></button>`).join('');
  $('productThumbs').addEventListener('click', event => {
    const button = event.target.closest('[data-image]'); if (!button) return;
    $('productImage').src = button.dataset.image;
    document.querySelectorAll('.product-thumb').forEach(item => item.classList.toggle('active', item === button));
  });
  let quantity = 1;
  const updateQty = () => $('productQty').textContent = quantity;
  $('qtyMinus').addEventListener('click', () => { quantity = Math.max(1, quantity-1); updateQty(); });
  $('qtyPlus').addEventListener('click', () => { quantity = Math.min(20, quantity+1); updateQty(); });
  document.querySelectorAll('.size-options label').forEach(label => label.addEventListener('click', () => {
    document.querySelectorAll('.size-options label').forEach(item => item.classList.toggle('selected', item === label));
  }));
  document.querySelectorAll('.color-choice').forEach(label => label.addEventListener('click', () => {
    document.querySelectorAll('.color-choice').forEach(item => item.classList.toggle('selected', item === label));
  }));
  const readFavorites = () => { try { return JSON.parse(localStorage.getItem('divasFavorites') || '[]'); } catch { return []; } };
  const favoriteButton = $('toggleProductFavorite');
  const renderFavorite = () => { const active = readFavorites().includes(product.id); favoriteButton.classList.toggle('is-favorite', active); favoriteButton.textContent = active ? '♥  Remover dos favoritos' : '♡  Adicionar aos favoritos'; };
  favoriteButton.addEventListener('click', () => { let ids = readFavorites(); ids = ids.includes(product.id) ? ids.filter(id => id !== product.id) : [...ids, product.id]; localStorage.setItem('divasFavorites', JSON.stringify(ids)); renderFavorite(); });
  renderFavorite();
  $('addProductToCart').addEventListener('click', () => {
    const color = document.querySelector('input[name="color"]:checked')?.value || 'Marrom';
    const size = document.querySelector('input[name="size"]:checked')?.value || (isShoe ? '36' : 'P');
    for (let i=0; i<quantity; i++) window.addToCart?.(product.id);
    const toast = $('productToast');
    toast.textContent = isBag
      ? `${quantity} ${quantity===1?'item adicionado':'itens adicionados'} à sacola`
      : isShoe
        ? `${quantity} ${quantity===1?'item adicionado':'itens adicionados'} à sacola · Numeração ${size}`
        : `${quantity} ${quantity===1?'item adicionado':'itens adicionados'} à sacola · ${color} · Tamanho ${size}`;
    toast.style.display = 'block';
    setTimeout(() => { toast.style.display = 'none'; }, 2600);
  });
})();
