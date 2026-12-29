**English** · [Українська](README.uk.md)

# Shopping Cart Animation

Click a plant and it flies into the shopping cart. Plain HTML, CSS and JavaScript. No libraries and no build step: Yarn is only used for the local dev server.

**Live preview:** https://vakhula.github.io/shopping-cart-animation/

Inspired by [this CodePen by AbubakerSaeed](https://codepen.io/AbubakerSaeed/pen/poEMOXd). Based on [github-pages-starter](https://github.com/VAKHULA/github-pages-starter).

```
index.html     page and the templates for a product and a cart item
style.css      styles
script.js      product list, cart and animation
assets/        product images
404.html       "page not found" page
package.json   dev server (five-server)
.nvmrc         Node.js version (26)
.nojekyll      tells GitHub to publish the files as they are
```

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

Edit the `products` list at the top of `script.js`. Put new images in `assets/` and set `width` and `height` to the image's own size.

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
