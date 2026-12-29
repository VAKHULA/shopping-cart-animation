import { Cart } from './cart.js';
import { CartItem } from './cart-item.js';
import { ProductCard } from './product-card.js';
import { products } from './products.js';

const productGrid = document.querySelector('#products');
const cartBar = document.querySelector('#cart');
const cartList = document.querySelector('#cart-items');
const cartPrice = document.querySelector('#cart-price');
const cartCount = document.querySelector('#cart-count');

const cart = new Cart();

/** Product -> its card in the grid */
const productCards = new Map();

/** Product -> its item in the cart */
const cartItems = new Map();

for (const product of products) {
  const card = new ProductCard(product, { onClick: () => addToCart(product) });

  productCards.set(product, card);
  productGrid.append(card.element);
}

function addToCart(product) {
  if (!cartItems.has(product)) {
    createCartItem(product);
  }

  cart.add(product);
  cartItems.get(product).receive(productCards.get(product).image);
  updatePage();
}

function removeFromCart(product) {
  cart.remove(product);
  cartItems.get(product).remove();
  cartItems.delete(product);
  updatePage();
}

function createCartItem(product) {
  const item = new CartItem(product, { onRemove: () => removeFromCart(product) });

  cartItems.set(product, item);
  cartList.append(item.element);
}

function updatePage() {
  const isEmpty = cart.count === 0;

  for (const [product, card] of productCards) {
    card.soldOut = cart.isSoldOut(product);
  }

  cartPrice.textContent = `$${cart.price}`;
  cartCount.textContent = cart.count;
  cartBar.classList.toggle('cart--open', !isEmpty);
  cartBar.inert = isEmpty;
}
