class AsyncShop {
  constructor() {
    this.stock = {
      apple: 10,
      banana: 0,
      orange: 5,
    };
  }
  async checkAvailability(product) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    if (product in this.stock) {
      return this.stock[product];
    } else {
      throw new Error('Товар не найден');
    }
  }

  async buy(product, quantity) {
    if (this.checkAvailability(product) <= quantity) {
      console.log(`Заказ принят: ${quantity} * ${product}`);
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

//main('grape');
//main('apple');
//main('apples');
//main('orange');

async function mainShop(product) {
  try {
    await shop.processOrder(product);
    console.log('Заказ завершён успешно');
  } catch (error) {
    console.log(error.message);
  }
}
const order = {
  apple: 3,
  banana: 10,
  orange: 10,
};
mainShop(order);
