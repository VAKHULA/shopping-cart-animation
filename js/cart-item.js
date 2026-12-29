import { fly } from './flight.js';

const template = document.querySelector('#cart-item-template');

/** A product in the cart: a small image, the number of pieces and a remove button. */
export class CartItem {
  /** How many pieces have reached the cart. Pieces that are still flying don't count. */
  #landed = 0;

  constructor(product, { onRemove }) {
    this.element = template.content.firstElementChild.cloneNode(true);
    this.image = this.element.querySelector('.cart-item__image');
    this.countLabel = this.element.querySelector('.cart-item__count');

    this.image.width = product.width;
    this.image.height = product.height;
    this.image.src = product.src;
    this.image.alt = product.name;
    this.element.title = product.name;

    const removeButton = this.element.querySelector('.cart-item__remove');
    removeButton.setAttribute('aria-label', `Remove ${product.name}`);
    removeButton.addEventListener('click', onRemove);
  }

  /** Flies one more piece in from the product card. */
  async receive(productImage) {
    await fly(productImage, this.image);

    this.#landed += 1;
    this.countLabel.textContent = this.#landed;
    this.countLabel.hidden = this.#landed === 1;
    this.element.classList.remove('cart-item--empty');
  }

  /** Pieces that are still flying are inside the element, so they disappear with it. */
  remove() {
    this.element.remove();
  }
}
