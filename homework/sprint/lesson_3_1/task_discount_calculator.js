const productName = 'Apple';
const originalPrice = 300;
let discountPercent = 0.2;
let quantity = 10;

const sumPrice = (originalPrice, productName) => {
  let sum = discountPercent * originalPrice;
  console.log(`Сумма скидки для одного ${productName} : ${sum}`);
};

const price = (originalPrice, discountPercent) => {
  const priceWithDiscount = originalPrice - discountPercent * originalPrice;
  console.log(`Цена одного ${productName} со скидкой : ${priceWithDiscount}`);
};

const totalCost = (quantity, originalPrice, discountPercent) => {
  const priceWithDiscount = originalPrice - discountPercent * originalPrice;
  const total = quantity * priceWithDiscount;
  console.log(`Итоговая стоимость ${quantity} ${productName} со скидкой: ${total} руб.`);
};

const totalSavings = (quantity, originalPrice) => {
  const sumTotalDiscount = discountPercent * originalPrice;
  const savings = quantity * sumTotalDiscount;
  console.log(`Общая экономия от скидки на ${quantity} ${productName}: ${savings} руб.`);
};

//Сумма скидки для одного товара
sumPrice(originalPrice, productName);

//Цена одного товара со скидкой
price(originalPrice, discountPercent);

totalCost(quantity, originalPrice, discountPercent);

//Итоговая стоимость всех товаров со скидкой
totalSavings(quantity, originalPrice);
