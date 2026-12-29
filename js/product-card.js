const template = document.querySelector('#product-template');

/** A product in the grid. */
export class ProductCard {
  constructor(product, { onClick }) {
    this.element = template.content.firstElementChild.cloneNode(true);
    this.image = this.element.querySelector('img');

    this.image.width = product.width;
    this.image.height = product.height;
    this.image.src = product.src;
    this.element.querySelector('.product__name').textContent = product.name;
    this.element.querySelector('.product__price').textContent = `$${product.price}`;
    this.element.addEventListener('click', onClick);
  }

  set soldOut(isSoldOut) {
    this.element.disabled = isSoldOut;
  }
}
