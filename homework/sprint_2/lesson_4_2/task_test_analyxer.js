const getTestStatus = (testName, isPassed) => {
  if (isPassed) {
    console.log(`Test ${testName} is PASSED`);
  } else {
    console.log(`Test ${testName} is FAILED`);
  }
};

const getSummary = (total, passed) => {
  let failed;
  failed = total - passed;
  let successRate;
  successRate = (passed / total) * 100;

  console.log(`Общее количество тестов ${total}`);
  console.log(`Пройдено тестов ${passed}`);
  console.log(`Упало тестов ${failed}`);
  console.log(`Процент успешности ${successRate}`);
  if (successRate >= 80) {
    console.log('Отличный результат!');
  } else if (successRate >= 60) {
    console.log('Хороший результат');
  } else {
    console.log('Требуется доработка');
  }
};

getTestStatus('First', false);
getTestStatus('Second', true);
getTestStatus('Winter', true);
getTestStatus('Summer', true);

getSummary(4, 3);
