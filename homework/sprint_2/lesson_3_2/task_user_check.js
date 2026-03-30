const username = 'AlexAlex';

const email = 'alex@example.com';
const age = 25;
const isSubscribed = true;

const checkUserSubscribe = (username, email, age, isSubscribed) => {
  if (username.length > 2) {
    console.log(`Имя  "${username} корректно, длина: ${username.length} символов`);
  } else {
    console.log(`Ошибка: имя "${username} слишком короткое`);
  }

  if (email.includes('@')) {
    console.log(`Email "${email}" корректен`);
  } else {
    console.log(`Ошибка: email "${email}" некорректен`);
  }

  if (age >= 18) {
    console.log(`Возраст ${age} лет — соответствует требованиям`);
  } else {
    console.log(`Ошибка: возраст ${age} лет — не соответствует требованиям (минимум 18)`);
  }

  const isTrueSubscribed = isSubscribed === true;
  const isFalseSubscribed = isSubscribed === false;

  if (isTrueSubscribed) {
    console.log(`Пользователь имеет подписку ${isTrueSubscribed}`);
  } else {
    console.log(`Пользователь не имеет подписки ${isFalseSubscribed}`);
  }
};
checkUserSubscribe(username, email, age, isSubscribed);
