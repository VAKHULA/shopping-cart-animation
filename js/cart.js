/** What is in the cart. Knows nothing about the page. */
export class Cart {
  /** Product -> number of pieces */
  #quantities = new Map();

  add(product) {
    this.#quantities.set(product, this.#quantityOf(product) + 1);
  }

  /** Removes all pieces of the product. */
  remove(product) {
    this.#quantities.delete(product);
  }

  isSoldOut(product) {
    return this.#quantityOf(product) >= product.stock;
  }

  get count() {
    let count = 0;
    for (const quantity of this.#quantities.values()) {
      count += quantity;
    }
    return count;
  }

  get price() {
    let price = 0;
    for (const [product, quantity] of this.#quantities) {
      price += product.price * quantity;
    }
    return price;
  }

  #quantityOf(product) {
    return this.#quantities.get(product) ?? 0;
  }
}
