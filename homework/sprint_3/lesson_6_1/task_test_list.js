const testNames = [
  'Login Test',
  'Search Test',
  'Cart Test',
  'Payment Test',
  'Profile Test',
  'Logout Test',
];

console.log('Первый элемент:', testNames[0]);
console.log('Последний элемент:', testNames[5]);
console.log('Общее количество тестов:', testNames.length);

for (let i = 0; i < testNames.length; i++) {
  console.log(`Тест ${i} : ${testNames[i]}`);
}

for (let name of testNames) {
  if (name.includes('Test')) {
    console.log(name);
  }
}

testNames.push('Registration Test');
console.log(testNames);

testNames.splice(2, 1);
console.log(testNames);

testNames.unshift('Startup Test');
console.log(testNames);
console.log(testNames.length);
