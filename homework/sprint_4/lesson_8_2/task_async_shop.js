class AsyncShop {
  constructor() {
    this.stock = {
      apple: 10,
      banana: 0,
      orange: 5,
    };
  }
  async checkAvailability(product) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (product in this.stock) {
          resolve(this.stock[product]);
        } else {
          reject(new Error('Товар не найден'));
        }
      }, 1000);
    });
  }

  async buy(product, quantity) {
    const available = await this.checkAvailability(product);
    if (available >= quantity) {
      this.stock[product] -= quantity;
      return `Заказ принят: ${quantity} * ${product}`;
    } else {
      throw new Error('Недостаточно товара на складе');
    }
  }

  async processOrder(order) {
    let totalItems = 0;
    for (const quantity of Object.values(order)) {
      totalItems += quantity;
    }

    for (const [product, quantity] of Object.entries(order)) {
      await this.buy(product, quantity);
    }
    return `Обработано успешно: ${totalItems} позиций`;
  }
}

const shop = new AsyncShop();
async function main(product) {
  try {
    const quantity = await shop.checkAvailability(product);
    console.log(`Количество товара ${product}: ${quantity}`);
  } catch (error) {
    console.log(error.message);
  }
}

main('grape');
main('apple');
main('apples');
main('orange');

async function mainShop() {
  try {
    const result = await shop.processOrder(order);
    console.log(result);
    console.log('Заказ завершён успешно');
  } catch (error) {
    console.error('Ошибка при обработке заказа:', error.message);
  }
}
const order = {
  apple: 1,
  banana: 0,
  orange: 0,
};
mainShop(order);
