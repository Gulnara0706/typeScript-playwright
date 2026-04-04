class AsyncCalculator {
  constructor() {}

  async add(a, b) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return a + b;
  }
  async divide(a, b) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    if (b === 0) {
      throw new Error('Деление на ноль');
    }
    return a / b;
  }
}

const calculator = new AsyncCalculator();
async function callAdd(a, b) {
  try {
    const result = await calculator.add(a, b);
    console.log(`Результат: ${result}`);
  } catch (error) {
    console.error('Ошибка при выполнении сложения:', error.message);
  }
}

callAdd(5, 7);

async function callMultiply(a, b) {
  try {
    const result = await calculator.divide(a, b);
    console.log(`Результат: ${result}`);
  } catch (error) {
    console.error('Ошибка при выполнении сложения:', error.message);
  }
}

callMultiply(10, 2);
callMultiply(10, 0);
