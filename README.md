**English** · [Українська](README.uk.md)

# Shopping Cart Animation

Click a plant and it flies into the shopping cart. Plain HTML, CSS and JavaScript. No libraries and no build step: Yarn is only used for the local dev server.

<p align="center">
  <a href="https://vakhula.github.io/shopping-cart-animation/">
    <img src="cart.webp" alt="Clicked plants fly into the shopping cart, then the cart is emptied. Open the live preview" width="100%">
  </a>
</p>

**Live preview:** https://vakhula.github.io/shopping-cart-animation/

Inspired by [this CodePen by AbubakerSaeed](https://codepen.io/AbubakerSaeed/pen/poEMOXd). Based on [github-pages-starter](https://github.com/VAKHULA/github-pages-starter).

```
index.html           page and the templates for a product and a cart item
css/style.css        styles
js/main.js           connects the products, the cart and the page
js/products.js       product list
js/cart.js           what is in the cart: quantities, total price, stock
js/product-card.js   a product in the grid
js/cart-item.js      a product in the cart
js/flight.js         the flying animation
assets/              product images
404.html             "page not found" page
cart.webp            looped animation for this README
preview.jpg          picture for link previews
package.json         dev server (five-server)
.nvmrc               Node.js version (26)
.nojekyll            tells GitHub to publish the files as they are
```

## How it works

- **Flight:** a copy of the image is placed in the cart right away, moved back over the product with a `transform`, and then animated to its place with the Web Animations API.
- **Cart:** the total and the stock change on click; the number next to an image changes when the plant lands.
- **Accessibility:** products are real buttons, so the page works with a keyboard. With reduced motion turned on in the system, plants appear in the cart without flying.

## Dev server

Requires Node.js 26 and Yarn. With nvm, switch to the right Node.js version in the project folder:

```sh
nvm use
```

Install once:

```sh
yarn install
```

Then start it:

```sh
yarn dev
```

It opens `http://localhost:5500` and reloads the page every time you save a file.

The path to the project folder must not contain a colon (`:`), otherwise Yarn can't find `five-server`.

## Change the products

Edit the list in `js/products.js`. Put new images in `assets/` and set `width` and `height` to the image's own size.

## Publish

Once: on GitHub, open Settings → Pages → *Deploy from a branch* → `main` → `/ (root)` → Save.

After that, publish every change with:

```sh
git add -A && git commit -m "Describe the change" && git push
```

For a custom domain, add a file named `CNAME` that contains the domain, and replace `/shopping-cart-animation/` with `/` in the links in `404.html`.

## TODO

- add sort/filter sidebar
- add Github link
- add action to buy button
