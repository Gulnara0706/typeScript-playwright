const testUser = {
  name: 'Olga',
  email: 'someEmail@mail.ru',
  age: 25,
  isActive: true,
};

testUser.isActive = false;
testUser.country = 'Russia';
console.log(testUser);

const userNames = ['Анна', 'Борис', 'Виктория', 'Дмитрий', 'Елена'];

userNames.push('Борис');
userNames.shift();

console.log(userNames);
console.log(userNames.length);
console.log(userNames[0]);
console.log(userNames[userNames.length - 1]);
