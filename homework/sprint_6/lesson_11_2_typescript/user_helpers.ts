// 1. Функция складывает два числа
function add(a: number, b: number): number {
  return a + b;
}

// 2. Функция вычитает два числа
function subtract(a: number, b: number): number {
  return a - b;
}

// 3. Функция перемножает два числа
function multiply(a: number, b: number): number {
  return a * b;
}

// 4. Функция делит два числа с обработкой деления на ноль
function divide(a: number, b: number): number | string {
  if (b === 0) {
    return 'Error: Division by zero';
  }
  return a / b;
}

// 5. Функция выполняет операцию (+, -, *, /) над двумя числами
type MathOperation = '+' | '-' | '*' | '/';
function calculate(operation: MathOperation, x: number, y: number): number | string {
  switch (operation) {
    case '+':
      return add(x, y);
    case '-':
      return subtract(x, y);
    case '*':
      return multiply(x, y);
    case '/':
      return divide(x, y);
    default:
      return 'Error: Unknown operation';
  }
}

export { add, calculate, divide, multiply, subtract };
