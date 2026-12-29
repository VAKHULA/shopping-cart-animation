[English](README.md) · **Українська**

# Shopping Cart Animation

Клацніть на рослину, і вона полетить у кошик. Чисті HTML, CSS і JavaScript. Без бібліотек і без збирання: Yarn потрібен лише для локального dev-сервера.

**Превʼю:** https://vakhula.github.io/shopping-cart-animation/

За мотивами [CodePen від AbubakerSaeed](https://codepen.io/AbubakerSaeed/pen/poEMOXd). На основі [github-pages-starter](https://github.com/VAKHULA/github-pages-starter).

```
index.html     сторінка і шаблони товару та позиції в кошику
style.css      стилі
script.js      список товарів, кошик і анімація
assets/        картинки товарів
404.html       сторінка «не знайдено»
package.json   dev-сервер (five-server)
.nvmrc         версія Node.js (26)
.nojekyll      каже GitHub публікувати файли як є
```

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

Відредагуйте список `products` на початку `script.js`. Нові картинки кладіть в `assets/`, а у `width` і `height` вказуйте власний розмір картинки.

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
