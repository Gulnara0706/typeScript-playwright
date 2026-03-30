const users = ['Alice', 'Bob', 'Charlie'];
let executionTime;

let printUser = userName => {
  console.log(`Пользователь: ${userName}`);
};

for (let i = 0; i < users.length; i++) {
  printUser(users[i]);
}

const addUser = (userArray, newUser) => {
  userArray.push(newUser);
  console.log(`Пользователь ${newUser} добавлен`);
  console.log(userArray);
  return userArray;
};
addUser(users, 'Diana');

for (let name of users) {
  console.log(`Имя: ${name}`);
}

users.forEach(user => {
  console.log(`Привет, ${user}`);
});

const countUsers = userArray => {
  return userArray.length;
};

console.log(countUsers(users));
