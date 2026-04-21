export async function validateUsername(username) {
  await new Promise(resolve => setTimeout(resolve, 10));
  if (typeof username !== 'string') {
    throw new Error('Username должно быть строкой');
  }
  return username.length > 2;
}

export async function validateEmail(email) {
  await new Promise(resolve => setTimeout(resolve, 10));
  if (typeof email !== 'string') {
    throw new Error('Email должно быть строкой');
  }
  return email.includes('@') && email.includes('.');
}

export async function validateAge(age) {
  await new Promise(resolve => setTimeout(resolve, 10));
  if (typeof age !== 'number') {
    throw new Error('Age должно быть числом');
  }
  return age >= 18;
}

export async function validateSubscription(isSubscribed) {
  await new Promise(resolve => setTimeout(resolve, 10));
  if (typeof isSubscribed !== 'boolean') {
    throw new Error('isSubscribed должно быть булевым значением');
  }
  return isSubscribed === true;
}

export const userValidators = {
  validateUsername,
  validateEmail,
  validateAge,
  validateSubscription,
};
