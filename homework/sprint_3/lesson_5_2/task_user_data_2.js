let userName = 'Olga';
let status = 'active';

const user = {
  name: userName,
  age: 54,
  status: status,
  greet: function () {
    console.log(`Привет, меня зовут ${this.name}`);
  },
  updated: function (newStatus) {
    this.status = newStatus;
  },
};

user['city'] = 'Moscow';
console.log(user);
user.greet();
console.log(user['name']);
console.log(user['status']);

user.updated('inactive');
console.log(user['status']);

delete user['city'];

console.log(user);
