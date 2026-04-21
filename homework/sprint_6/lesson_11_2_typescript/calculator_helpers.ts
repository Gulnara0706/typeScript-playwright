// Интерфейс для пользователя
interface User {
  firstName: string;
  lastName: string;
  email: string;
  birthYear: number;
  isSubscribed: boolean;
  paymentStatus: string;
}

// Интерфейс для профиля пользователя
interface UserProfile {
  name: string;
  email: string;
  age: number;
  isPremium: boolean;
}

// 1. Функция объединяет имя и фамилию
function getUserFullName(firstName: string, lastName: string): string {
  return `${firstName} ${lastName}`;
}

// 2. Функция вычисляет возраст по году рождения
function calculateUserAge(birthYear: number): number {
  const currentYear = new Date().getFullYear();
  return currentYear - birthYear;
}

// 3. Функция проверяет, является ли пользователь премиумом
function isUserPremium(isSubscribed: boolean, paymentStatus: string): boolean {
  return isSubscribed && paymentStatus === 'paid';
}

// 4. Функция возвращает информацию о пользователе
interface User {
  firstName: string;
  lastName: string;
  email: string;
}
function getUserInfo(user: User): string {
  return `User: ${user.firstName} ${user.lastName}, Email: ${user.email}`;
}

type UserTypes = {
  name: string;
  email: string;
  age: number;
  isPremium: boolean;
};
// 5. Функция создаёт профиль пользователя
function createUserProfile(name: string, email: string, age: number): UserTypes {
  return {
    name: name,
    email: email,
    age: age,
    isPremium: age >= 18,
  };
}

export { calculateUserAge, createUserProfile, getUserFullName, getUserInfo, isUserPremium };
export type { User, UserProfile };
