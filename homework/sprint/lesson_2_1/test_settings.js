var userName = 'John Doe';
let userAge = 25;
var isActive = true;

function getUserInfo(id, name, age) {
  if (id == 123) {
    console.log('User found');
    return { id: id, name: name, age: age };
  } else {
    console.log('User not found');
    return null;
  }
}

const e = (price, discount) => {
  let total = price - discount;
  if (total < 0) {
    total = 0;
  }
  return total;
};
