[English](README.md) · **Українська**

# Shopping Cart Animation

Клацніть на рослину, і вона полетить у кошик. Чисті HTML, CSS і JavaScript. Без бібліотек і без збирання: Yarn потрібен лише для локального dev-сервера.

<p align="center">
  <a href="https://vakhula.github.io/shopping-cart-animation/">
    <img src="cart.webp" alt="Рослини після кліку летять у кошик, потім кошик очищають. Відкрити живу версію" width="100%">
  </a>
</p>

**Превʼю:** https://vakhula.github.io/shopping-cart-animation/

За мотивами [CodePen від AbubakerSaeed](https://codepen.io/AbubakerSaeed/pen/poEMOXd). На основі [github-pages-starter](https://github.com/VAKHULA/github-pages-starter).

```
index.html           сторінка і шаблони товару та позиції в кошику
css/style.css        стилі
js/main.js           поєднує товари, кошик і сторінку
js/products.js       список товарів
js/cart.js           вміст кошика: кількість, сума, залишки
js/product-card.js   товар у сітці
js/cart-item.js      товар у кошику
js/flight.js         анімація польоту
assets/              картинки товарів
404.html             сторінка «не знайдено»
cart.webp            зациклена анімація для цього README
preview.jpg          картинка для превʼю посилань
package.json         dev-сервер (five-server)
.nvmrc               версія Node.js (26)
.nojekyll            каже GitHub публікувати файли як є
```

## Як це працює

- **Політ:** копія картинки одразу стає на своє місце в кошику, `transform` повертає її до товару, а Web Animations API анімує шлях назад у кошик.
- **Кошик:** сума й залишки змінюються після кліку, а число біля картинки – коли рослина долетіла.
- **Доступність:** товари зроблені справжніми кнопками, тож сторінка працює з клавіатури. Якщо в системі ввімкнено зменшення руху, рослини з'являються в кошику без польоту.

## Dev-сервер

Потрібні Node.js 26 і Yarn. Якщо у вас nvm, перемкніться на потрібну версію Node.js у папці проєкту:

```sh
nvm use
```

Один раз встановіть залежності:

```sh
yarn install
```

Потім запускайте:

```sh
yarn dev
```

Відкриється `http://localhost:5500`, і сторінка перезавантажуватиметься щоразу, коли ви зберігаєте файл.

У шляху до папки проєкту не має бути двокрапки (`:`), інакше Yarn не знайде `five-server`.

## Як змінити товари

Відредагуйте список у `js/products.js`. Нові картинки кладіть в `assets/`, а у `width` і `height` вказуйте власний розмір картинки.

## Публікація

Один раз: на GitHub відкрийте Settings → Pages → *Deploy from a branch* → `main` → `/ (root)` → Save.

Далі публікуйте кожну зміну так:

```sh
git add -A && git commit -m "Що змінилось" && git push
```

Для власного домену додайте файл `CNAME` з доменом і замініть `/shopping-cart-animation/` на `/` у посиланнях в `404.html`.

## TODO

- додати бічну панель із сортуванням і фільтрами
- додати посилання на GitHub
- додати дію для кнопки купівлі
