let totalTime = 0;

const checkTesTime = (testName, executionTime) => {
  totalTime += executionTime;
  if (executionTime < 5) {
    console.log(`Тест ${testName} выполнен быстро: ${executionTime}с`);
  } else if (executionTime >= 5 && executionTime <= 10) {
    console.log(`Тест ${testName} выполнен нормально: ${executionTime}с`);
  } else if (executionTime > 10) {
    console.log(`Тест ${testName} выполнен медленно: ${executionTime}с`);
  }
};

checkTesTime('1', 2);
checkTesTime('2', 6);
checkTesTime('3', 16);

console.log(`Общее время выполнения всех тестов : ${totalTime}`);
