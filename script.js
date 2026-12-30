'use strict';

const $ = selector => document.querySelector(selector);
const money = value => value.toLocaleString('ru-RU') + ' ₽';
const catalog = [
  {"name": "Пирог с фасолью", "photo": "catalog/5616236e0ca83.jpg", "ingredients": "Мука высшего сорта, дрожжи, вода, фасоль, соль, молотый перец, репчатый лук, растительное масло.", "prices": [1180, 1230, 1280], "category": "lean"},
  {"name": "Пирог с молодой капустой", "photo": "catalog/56182d4e55674.jpg", "ingredients": "Мука высшего сорта, дрожжи, капуста, репчатый лук, соль, растительное масло, грецкие орехи по желанию.", "prices": [1070, 1120, 1180], "category": "lean"},
  {"name": "Пирог с капустой и грецким орехом", "photo": "catalog/56181f5a99c03.jpg", "ingredients": "Мука высшего сорта, дрожжи, капуста, грецкий орех, репчатый лук, растительное масло, чёрный молотый перец, соль.", "prices": [1200, 1250, 1300], "category": "lean"},
  {"name": "Пирог с телятиной", "photo": "catalog/56183045e1c6c.jpg", "ingredients": "Мука высшего сорта, дрожжи, телятина, чеснок, репчатый лук, красный и чёрный перец, вода, соль, растительное масло.", "prices": [1380, 1430, 1490], "category": "pie"},
  {"name": "Пирог с капустой", "photo": "catalog/6b281096d4c03.jpg", "ingredients": "Мука высшего сорта, дрожжи, вода, свежая капуста, соль, растительное масло.", "prices": [1180, 1230, 1280], "category": "lean"},
  {"name": "Пирог с яблоками", "photo": "catalog/56161f7d71aab.jpg", "ingredients": "Мука высшего сорта, дрожжи, соль, молоко, яблоко, сливочное масло.", "prices": [1220, 1270, 1320], "category": "sweet"},
  {"name": "Пирог с кабачком", "photo": "catalog/561769eb8f129.jpg", "ingredients": "Мука высшего сорта, дрожжи, соль, кабачок, растительное масло.", "prices": [1150, 1250, 1310], "category": "lean"},
  {"name": "Пирог с мясом и грибами", "photo": "catalog/561835b9ebfd6.jpg", "ingredients": "Мука высшего сорта, дрожжи, говядина, грибы, чеснок, репчатый лук, красный и чёрный перец, вода, соль, растительное масло.", "prices": [1380, 1430, 1480], "category": "pie"},
  {"name": "Пирог с творогом и изюмом", "photo": "catalog/561628b3c2140.jpg", "ingredients": "Мука высшего сорта, дрожжи, соль, молоко, творог, изюм, сливочное масло.", "prices": [1210, 1260, 1310], "category": "sweet"},
  {"name": "Пирог с картофелем и сыром", "photo": "catalog/561667ec5de39.jpg", "ingredients": "Мука высшего сорта, дрожжи, вода, соль, картофель, осетинский сыр.", "prices": [1220, 1270, 1320], "category": "pie"},
  {"name": "Пирог с сыром и зеленью", "photo": "catalog/561837eeb5258.jpg", "ingredients": "Мука высшего сорта, дрожжи, сыр, зелёный лук, укроп, соль, растительное масло.", "prices": [1280, 1320, 1380], "category": "pie"},
  {"name": "Пирог с картофелем и грибами", "photo": "catalog/56166e979d284.jpg", "ingredients": "Мука высшего сорта, дрожжи, вода, соль, картофель, растительное масло, шампиньоны, перец.", "prices": [1210, 1260, 1310], "category": "lean"},
  {"name": "Пирог с вишней", "photo": "catalog/6b2863c72cc0a.jpg", "ingredients": "Мука высшего сорта, дрожжи, соль, молоко, вишня, сливочное масло.", "prices": [1200, 1250, 1350], "category": "sweet"},
  {"name": "Пирог со шпинатом и сыром", "photo": "catalog/561644d382eb2.jpg", "ingredients": "Мука высшего сорта, дрожжи, вода, куриные яйца, соль, молоко, осетинский сыр, сливочное масло, шпинат.", "prices": [1280, 1330, 1380], "category": "pie"},
  {"name": "Пирог с сыром и свекольными листьями", "photo": "catalog/6b28105d043ad.jpg", "ingredients": "Мука высшего сорта, дрожжи, вода, молоко, осетинский сыр, листья свёклы, сметана, соль, растительное масло.", "prices": [1280, 1320, 1390], "category": "pie"},
  {"name": "Пирог с сыром и курицей", "photo": "catalog/56052ae766602.jpg", "ingredients": "Мука высшего сорта, дрожжи, соль, молоко, курица, осетинский сыр, сливочное масло.", "prices": [1290, 1380, 1430], "category": "pie"},
  {"name": "Пирог с сыром и зелёным луком", "photo": "catalog/5616500846a64.jpg", "ingredients": "Мука высшего сорта, дрожжи, вода, куриные яйца, молоко, осетинский сыр, сливочное масло, зелёный лук, перец.", "prices": [1230, 1280, 1330], "category": "pie"},
  {"name": "Пирог с грибами", "photo": "catalog/561771ed4aa1f.jpg", "ingredients": "Мука высшего сорта, дрожжи, вода, соль, растительное масло, шампиньоны, перец.", "prices": [1280, 1300, 1330], "category": "lean"},
  {"name": "Пирог с сыром, капустой и зелёным луком", "photo": "catalog/564105cd908ab.jpg", "ingredients": "Мука высшего сорта, дрожжи, соль, молоко, зелёный лук, осетинский сыр, капуста, сливочное масло.", "prices": [1190, 1230, 1280], "category": "pie"},
  {"name": "Пирог с сыром", "photo": "catalog/6b28111dc7cf8.jpg", "ingredients": "Мука высшего сорта, дрожжи, вода, соль, осетинский сыр.", "prices": [1240, 1290, 1340], "category": "pie"},
  {"name": "Пирог с сыром и укропом", "photo": "catalog/561649fc0aa10.jpg", "ingredients": "Мука высшего сорта, дрожжи, вода, куриные яйца, соль, молоко, осетинский сыр, сливочное масло, укроп.", "prices": [1290, 1320, 1380], "category": "pie"},
  {"name": "Пирог с сыром и грибами", "photo": "catalog/5616536a21a8b.jpg", "ingredients": "Мука высшего сорта, дрожжи, соль, молоко, грибы, осетинский сыр, сливочное масло.", "prices": [1290, 1320, 1380], "category": "pie"},
  {"name": "Пирог с мясом и сыром", "photo": "catalog/55fdd6e602b72.jpg", "ingredients": "Мука высшего сорта, дрожжи, вода, куриные яйца, соль, молоко, сливочное масло, фарш из парной говядины «халяль», осетинский сыр.", "prices": [1350, 1400, 1450], "category": "pie"},
  {"name": "Пирог с рубленым мясом (традиционный)", "photo": "catalog/6b28107e44d16.jpg", "ingredients": "Мука высшего сорта, дрожжи, вода, куриные яйца, соль, молоко, сливочное масло, рубленая парная говядина «халяль».", "prices": [1350, 1400, 1450], "category": "pie"},
  {"name": "Пирог с сёмгой, сыром и зеленью", "photo": "catalog/5618340082cd8.jpg", "ingredients": "Мука высшего сорта, дрожжи, сёмга, сыр, зелёный лук, укроп, соль, растительное масло.", "prices": [1630, 1780, 1870], "category": "pie"},
  {"name": "Пирог с сыром и тыквой", "photo": "catalog/6b2863ad5b791.jpg", "ingredients": "Мука высшего сорта, дрожжи, сыр, тыква, репчатый лук, перец, соль, растительное масло.", "prices": [1230, 1280, 1330], "category": "pie"},
  {"name": "Пицца «Времена года»", "photo": "catalog/56263c3d9a47b.jpg", "ingredients": "Бекон, салями, ветчина, грибы, курица, ананас, креветки, лосось, помидор, перец, маслины, оливки, орегано, голландский сыр, моцарелла, фирменный соус.", "prices": [1050], "category": "pizza"},
  {"name": "Пицца «Вегетарианская»", "photo": "catalog/56263970c36f5.jpg", "ingredients": "Моцарелла, помидоры черри, соус, петрушка.", "prices": [1070], "category": "pizza"},
  {"name": "Пицца «Овощная»", "photo": "catalog/562638b515fab.jpg", "ingredients": "Лук, грибы, болгарский перец, брокколи, помидор, маслины, орегано, голландский сыр, моцарелла, фирменный соус.", "prices": [1000], "category": "pizza"},
  {"name": "Пицца «Верона»", "photo": "catalog/56263a44b0c4d.jpg", "ingredients": "Помидоры черри, руккола, дорблю, моцарелла, голландский сыр, фирменный соус.", "prices": [1020], "category": "pizza"},
  {"name": "Пицца «Маргарита»", "photo": "catalog/56263ab00e941.jpg", "ingredients": "Помидор, моцарелла, петрушка, голландский сыр, фирменный соус.", "prices": [1000], "category": "pizza"},
  {"name": "Пицца «Пикантная»", "photo": "catalog/56262c93cd7da.jpg", "ingredients": "Соус карри, моцарелла, ветчина, ананас, кукуруза, болгарский перец, куриная грудка, томаты, чеснок, зелень.", "prices": [1030], "category": "pizza"},
  {"name": "Пицца «Чичилина»", "photo": "catalog/562621e65f0da.jpg", "ingredients": "Салями, шампиньоны, лук, перец чили, соус чили.", "prices": [1060], "category": "pizza"},
  {"name": "Пицца «Гавайская»", "photo": "catalog/5626332c58cb4.jpg", "ingredients": "Томатный соус, ветчина, ананасы, моцарелла.", "prices": [1060], "category": "pizza"},
  {"name": "Пицца «4 сезона»", "photo": "catalog/5625f2f40955e.jpg", "ingredients": "Томатный соус, шпинат, моцарелла, шампиньоны, томаты, пеперони, болгарский перец, цукини, ветчина, лук, руккола.", "prices": [1070], "category": "pizza"},
  {"name": "Пицца «Грибная»", "photo": "catalog/5625f3f52c375.jpg", "ingredients": "Томатный соус, моцарелла, шампиньоны, белые грибы, томаты, чеснок, лук.", "prices": [1070], "category": "pizza"},
  {"name": "Пицца «Сырная»", "photo": "catalog/5626340d350b9.jpg", "ingredients": "Томатный соус, моцарелла.", "prices": [1070], "category": "pizza"},
  {"name": "Пицца «Салями»", "photo": "catalog/562620fad7c4f.jpg", "ingredients": "Салями, помидор, петрушка, голландский сыр, моцарелла, фирменный соус.", "prices": [1070], "category": "pizza"},
  {"name": "Пицца «Мясная»", "photo": "catalog/56263048b6d3c.jpg", "ingredients": "Томатный соус, моцарелла, буженина, говядина, фрикадельки, солёный огурец, шампиньоны, цукини, томаты, чеснок, зелень.", "prices": [1080], "category": "pizza"},
  {"name": "Пицца «Сицилиана»", "photo": "catalog/562628f92f1b6.jpg", "ingredients": "Свинина, бекон, ананас, помидоры, руккола, голландский сыр, моцарелла, фирменный соус.", "prices": [1080], "category": "pizza"},
  {"name": "Пицца «Альфредо»", "photo": "catalog/56262f42a88d9.jpg", "ingredients": "Ветчина, бекон, томаты, шампиньоны, сливочный соус «Шпинат Альфредо», моцарелла.", "prices": [1090], "category": "pizza"},
  {"name": "Пицца «Перфетто»", "photo": "catalog/56262327b4707.jpg", "ingredients": "Ветчина, шампиньоны, моцарелла, петрушка, фирменный соус.", "prices": [1090], "category": "pizza"},
  {"name": "Пицца «Маленькая Италия»", "photo": "catalog/56262b9ebc2fb.png", "ingredients": "Томатный соус, пепперони, итальянские колбаски, орегано, шампиньоны, маслины, моцарелла.", "prices": [1090], "category": "pizza"},
  {"name": "Пицца «Мексиканская»", "photo": "catalog/562631150e1ca.jpg", "ingredients": "Томатный соус, моцарелла, цукини, чили, болгарский перец, зелень, фасоль, кукуруза, репчатый лук, томаты, фрикадельки.", "prices": [1100], "category": "pizza"},
  {"name": "Пицца «Маринера»", "photo": "catalog/562637b6bd96b.png", "ingredients": "Томатный соус, креветки, лук, сладкий перец, маслины, моцарелла.", "prices": [1010], "category": "pizza"},
  {"name": "Пицца «Поло»", "photo": "catalog/5626227a3fe2e.jpg", "ingredients": "Копчёная курица, помидор, голландский сыр, моцарелла, пармезан, сливочный соус.", "prices": [1010], "category": "pizza"},
  {"name": "Пицца «Карбонаре»", "photo": "catalog/5626253ebba07.jpg", "ingredients": "Бекон, перепелиные яйца, помидор, лук, пармезан, голландский сыр, моцарелла, орегано, сливочный соус.", "prices": [1020], "category": "pizza"},
  {"name": "Пицца «Пармезано»", "photo": "catalog/562628a96d3c5.jpg", "ingredients": "Ветчина, руккола, помидоры черри, голландский сыр, моцарелла, фирменный соус.", "prices": [1020], "category": "pizza"},
  {"name": "Пицца «Флорентина»", "photo": "catalog/562632b25ff62.jpg", "ingredients": "Томатный соус, цыплёнок гриль, бекон, томаты, сливочный соус «Шпинат Альфредо», моцарелла.", "prices": [1030], "category": "pizza"},
  {"name": "Пицца «Деревенская»", "photo": "catalog/562629968c3da.jpg", "ingredients": "Бекон, лук, грибы, чеснок, петрушка, голландский сыр, моцарелла, фирменный соус.", "prices": [1040], "category": "pizza"},
  {"name": "Пицца «Капоне»", "photo": "catalog/562616d99fc9f.jpg", "ingredients": "Салями, бекон, помидор, петрушка, голландский сыр, моцарелла, фирменный горчичный соус.", "prices": [1050], "category": "pizza"},
  {"name": "Пицца «Палермо»", "photo": "catalog/562621869760b.jpg", "ingredients": "Бекон, салями, помидор, перец чили, соус чили, петрушка.", "prices": [1060], "category": "pizza"},
  {"name": "Пицца «Чили»", "photo": "catalog/56262823ea292.jpg", "ingredients": "Пепперони, корнишон, помидор, перец чили, петрушка, голландский сыр, моцарелла, фирменный соус.", "prices": [1060], "category": "pizza"},
  {"name": "Пицца «Капричиоза»", "photo": "catalog/562627a0f06f4.jpg", "ingredients": "Филе телятины, шампиньоны, помидор, корнишоны, лук, орегано, голландский сыр, моцарелла, сливочный соус.", "prices": [1060], "category": "pizza"},
  {"name": "Пицца «Чикен»", "photo": "catalog/5625fdf891a85.jpg", "ingredients": "Куриное филе, ананас, шампиньон, болгарский перец, голландский сыр, моцарелла, фирменный горчичный соус.", "prices": [1000], "category": "pizza"},
  {"name": "Пицца «Неаполитано»", "photo": "catalog/56262a07e61e6.jpg", "ingredients": "Ветчина, ананас, помидор, орегано, моцарелла, голландский сыр, фирменный соус.", "prices": [1020], "category": "pizza"}
];
const sizes = ['800 г', '1 кг', '1,2 кг'];
const dishes = [['Новогодний набор', 6500]];
const setId = 0;
for (const item of catalog) {
  item.variants = item.prices.map((price, index) => {
    const size = item.category === 'pizza' ? 'Ø 33 см' : sizes[index];
    return dishes.push([`${item.name} · ${size}`, price]) - 1;
  });
  item.selected = item.variants[1] ?? item.variants[0];
}
const categories = ['Все блюда','Осетинские пироги','Пицца','Сытные','Сладкие и постные'];
const matches = [
  () => true,
  type => type !== 'pizza',
  type => type === 'pizza',
  type => type !== 'sweet',
  type => type === 'sweet' || type === 'lean'
];
const cart = new Map();
const drawer = $('dialog');
const form = $('form');
const zone = $('#zone');
const storageKey = 'gorpekarnia-cart-v2';

$('footer nav').innerHTML = $('#links').innerHTML;
document.querySelectorAll('.numbers').forEach(el => el.append($('.phones').cloneNode(true)));
$('#filters').innerHTML = categories.map((name,i) =>
  `<button data-filter="${i}">${name}</button>`).join('');

function showMenu(filter) {
  document.querySelectorAll('#filters button').forEach((button,i) =>
    button.setAttribute('aria-pressed', i === filter));
  $('#products').innerHTML = catalog.map((item, index) => {
    const {name, photo, ingredients, variants, selected, category} = item;
    if (!matches[filter](category)) return '';
    const options = variants.map((id,i) =>
      `<option value="${id}" ${id === selected ? 'selected' : ''}>${sizes[i]} · ${money(dishes[id][1])}</option>`
    ).join('');
    return `<article>
      <img class="food" src="${photo}" alt="${name}" loading="lazy">
      <h3>${name}</h3>
      <p class="ingredients">${ingredients}</p>
      ${category === 'pizza' ? '<span class="diameter">Ø 33 см</span>' :
        `<select data-index="${index}" aria-label="Вес — ${name}">${options}</select>`}
      <div class="row"><b aria-live="polite">${money(dishes[selected][1])}</b>
      <button data-add="${selected}">В корзину</button></div>
    </article>`;
  }).join('');
}

$('#products').addEventListener('change', event => {
  const select = event.target;
  const item = catalog[select.dataset.index];
  item.selected = Number(select.value);
  const card = select.closest('article');
  card.querySelector('b').textContent = money(dishes[item.selected][1]);
  card.querySelector('button').dataset.add = item.selected;
});

function summary() {
  let subtotal = 0, count = 0;
  for (const [id,qty] of cart) {
    subtotal += dishes[id][1] * qty;
    count += qty;
  }
  const outside = zone.selectedIndex === 1;
  const delivery = outside ? 'по согласованию' : money(200);
  const total = outside ? 'Без доставки: ' + money(subtotal) : 'Итого: ' + money(subtotal + 200);
  return {count, valid: count >= 2 || cart.has(setId), delivery, total, subtotal};
}

function renderCart() {
  const {count, valid, delivery, total, subtotal} = summary();
  $('#count').textContent = count;
  $('#items').innerHTML = [...cart].map(([id,qty]) => `
    <div class="row"><div>${dishes[id][0]}<br><b>${money(qty * dishes[id][1])}</b></div>
    <div class="step"><button data-minus="${id}" aria-label="Уменьшить количество">−</button>
    ${qty}<button data-add="${id}" aria-label="Увеличить количество">+</button></div></div>`).join('');
  $('#hint').innerHTML = !count ? 'Корзина пока пуста.' : !valid
    ? 'Добавьте ещё один пирог или пиццу для минимального заказа.'
    : cart.has(setId) ? 'Набор доступен по предзаказу на 25–31 декабря. Укажите дату в комментарии.' : '';
  $('#hint').innerHTML += ' <a href="#menu" data-filter="0">К меню →</a>';
  form.hidden = !count;
  $('#order').disabled = !valid;
  $('#total').innerHTML = `Блюда: ${money(subtotal)}<br>Доставка: ${delivery}<br><b>${total}</b>`;
  try { localStorage.setItem(storageKey, JSON.stringify([...cart])); } catch {}
}

function toggleMenu(open) {
  $('#links').classList.toggle('open',open);
  $('#burger').setAttribute('aria-expanded',open);
  $('#burger').textContent = open ? '×' : '☰';
}

document.addEventListener('click', event => {
  const button = event.target.closest('button,a');
  toggleMenu(button === $('#burger') && !$('#links').classList.contains('open'));
  if (!button) return;
  const {filter,add,minus} = button.dataset;
  if (filter !== undefined) {
    drawer.close();
    showMenu(Number(filter));
  }
  if (add !== undefined || minus !== undefined) {
    const id = Number(add ?? minus);
    const qty = (cart.get(id) || 0) + (add !== undefined ? 1 : -1);
    if (qty > 0) cart.set(id,qty);
    else cart.delete(id);
    renderCart();
  }
  if ((button.id === 'basket' || add !== undefined) && !drawer.open) drawer.showModal();
  if (button.id === 'close') drawer.close();
});
drawer.onclick = event => {
  if (event.clientX < drawer.getBoundingClientRect().left) drawer.close();
};
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') toggleMenu(false);
});
zone.onchange = renderCart;
form.elements.phone.oninput = function () {
  this.setCustomValidity(/^(7|8)?\d{10}$/.test(this.value.replace(/[\s()+-]/g,'')) ? '' : 'Введите российский номер телефона');
};
form.onsubmit = event => {
  event.preventDefault();
  const {valid,delivery,total} = summary();
  if (!valid) return;
  form.elements.phone.oninput();
  if (!form.reportValidity()) return;
  const data = Object.fromEntries(new FormData(form));
  const body = [
    ...[...cart].map(([id,qty]) => dishes[id][0] + ' × ' + qty),
    zone.value, 'Доставка: ' + delivery, total,
    data.customer, data.phone, data.address, data.comment
  ].join('\r\n');
  location.href = 'mailto:datuchapie@gmail.com?subject=' + encodeURIComponent('Заказ с gorpekarnia.ru') + '&body=' + encodeURIComponent(body);
};

try {
  for (const [id,qty] of JSON.parse(localStorage.getItem(storageKey) || '[]')) {
    if (Number.isInteger(id) && dishes[id] && Number.isSafeInteger(qty) && qty > 0) cart.set(id,qty);
  }
} catch {}

showMenu(0);
renderCart();

