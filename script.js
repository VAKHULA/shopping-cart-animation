// `stock` is how many pieces can be added to the cart.
// `width` and `height` are the image's own size, so the page doesn't jump while images load.
const products = [
  { name: 'Plant 1', src: 'assets/1.png', width: 359, height: 400, price: 25, stock: 1 },
  { name: 'Plant 2', src: 'assets/2.png', width: 396, height: 400, price: 10, stock: 2 },
  { name: 'Plant 3', src: 'assets/3.png', width: 296, height: 400, price: 20, stock: 3 },
  { name: 'Plant 4', src: 'assets/4.png', width: 302, height: 400, price: 30, stock: 4 },
  { name: 'Plant 5', src: 'assets/5.png', width: 400, height: 332, price: 100, stock: 5 },
  { name: 'Plant 6', src: 'assets/6.png', width: 239, height: 400, price: 5, stock: 6 },
  { name: 'Plant 7', src: 'assets/7.png', width: 270, height: 400, price: 5, stock: 7 },
  { name: 'Plant 8', src: 'assets/8.png', width: 400, height: 310, price: 100, stock: 8 },
  { name: 'Plant 9', src: 'assets/9.png', width: 333, height: 400, price: 10, stock: 9 },
  { name: 'Plant 10', src: 'assets/10.png', width: 224, height: 400, price: 5, stock: 10 },
  { name: 'Plant 11', src: 'assets/11.png', width: 271, height: 400, price: 5, stock: 11 },
  { name: 'Plant 12', src: 'assets/12.png', width: 333, height: 400, price: 0, stock: 12 },
];

const FLIGHT_MS = 1000;

const grid = document.querySelector('#products');
const cart = document.querySelector('#cart');
const cartItems = document.querySelector('#cart-items');
const cartPrice = document.querySelector('#cart-price');
const cartCount = document.querySelector('#cart-count');
const productTemplate = document.querySelector('#product-template');
const cartItemTemplate = document.querySelector('#cart-item-template');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

// Product -> { quantity, landed, element }, in the order the products were added.
// `quantity` changes on click, `landed` when the image reaches the cart.
const inCart = new Map();

// Product -> its card in the grid.
const cards = new Map();

function createCard(product) {
  const card = productTemplate.content.firstElementChild.cloneNode(true);
  const image = card.querySelector('img');

  image.width = product.width;
  image.height = product.height;
  image.src = product.src;
  card.querySelector('.product__name').textContent = product.name;
  card.querySelector('.product__price').textContent = `$${product.price}`;
  card.addEventListener('click', () => addProduct(product));

  cards.set(product, card);
  grid.append(card);
}

function createCartItem(product) {
  const element = cartItemTemplate.content.firstElementChild.cloneNode(true);
  const image = cards.get(product).querySelector('img').cloneNode();
  const removeButton = element.querySelector('.cart-item__remove');

  image.className = 'cart-item__image';
  image.alt = product.name;
  element.title = product.name;
  element.classList.add('cart-item--empty');
  element.prepend(image);
  removeButton.setAttribute('aria-label', `Remove ${product.name}`);
  removeButton.addEventListener('click', () => removeProduct(product));

  cartItems.append(element);
  return { quantity: 0, landed: 0, element };
}

function addProduct(product) {
  if (!inCart.has(product)) {
    inCart.set(product, createCartItem(product));
  }

  const item = inCart.get(product);
  item.quantity += 1;
  update();
  fly(product, item);
}

function removeProduct(product) {
  // Images that are still flying are inside the element, so they go away with it.
  inCart.get(product).element.remove();
  inCart.delete(product);
  update();
}

// Puts a full-size copy of the image inside the cart item, moves it back over the product
// with a transform, and animates that transform away.
async function fly(product, item) {
  const source = cards.get(product).querySelector('img');
  const from = source.getBoundingClientRect();
  const to = item.element.querySelector('.cart-item__image').getBoundingClientRect();
  const x = from.left + from.width / 2 - (to.left + to.width / 2);
  const y = from.top + from.height / 2 - (to.top + to.height / 2);

  const copy = source.cloneNode();
  copy.className = 'flying';
  item.element.append(copy);

  const animation = copy.animate(
    { transform: [`translate(${x}px, ${y}px) scale(1)`, `translate(0, 0) scale(${to.width / from.width})`] },
    { duration: reducedMotion.matches ? 0 : FLIGHT_MS, easing: 'ease', fill: 'forwards' },
  );
  await animation.finished;

  copy.remove();
  item.landed += 1;
  item.element.classList.remove('cart-item--empty');

  const count = item.element.querySelector('.cart-item__count');
  count.textContent = item.landed;
  count.hidden = item.landed < 2;
}

function update() {
  let count = 0;
  let price = 0;

  for (const [product, { quantity }] of inCart) {
    count += quantity;
    price += quantity * product.price;
  }

  for (const [product, card] of cards) {
    card.disabled = (inCart.get(product)?.quantity ?? 0) >= product.stock;
  }

  cartCount.textContent = count;
  cartPrice.textContent = `$${price}`;
  cart.classList.toggle('cart--open', count > 0);
  cart.inert = count === 0;
}

products.forEach(createCard);
