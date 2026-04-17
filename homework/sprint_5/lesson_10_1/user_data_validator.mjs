import * as test from 'node:test';
import {
  validateAge,
  validateEmail,
  validateSubscription,
  validateUsername,
} from './user_data_validator.js';

describe('toMachInlineSnapshot', () => {
  test('validate user name длина > 2', async () => {
    const result = await validateUsername('Alice');
    expect(result).toMatchInlineSnapshot();
  });

  test('validate user name длина <= 2', async () => {
    const result = await validateUsername('Ai');
    expect(result).toMatchInlineSnapshot();
  });

  test('validate user - число, должно выбрасывать ошибку', async () => {
    const result = await validateUsername(1234);
    expect(result).rejects.toMatchInlineSnapshot();
  });

  test('validate user - null, должно выбрасывать ошибку', async () => {
    const result = await validateUsername(null);
    expect(result).rejects.toMatchInlineSnapshot();
  });

  test('validate user - undefined, должно выбрасывать ошибку', async () => {
    const result = await validateUsername(undefined);
    expect(result).rejects.toMatchInlineSnapshot();
  });

  test('validate user -пустая строка', async () => {
    const result = await validateUsername('');
    expect(result).rejects.toMatchSnapshot();
  });
});

describe('toMachInlineSnapshot validateEmail', () => {
  test('validateEmail - valid', async () => {
    const result = await validateEmail('Alice@mail.ru');
    expect(result).toMatchInlineSnapshot();
  });

  test('validateEmail - email число', async () => {
    const result = await validateEmail(33445);
    expect(result).rejects.toMatchInlineSnapshot();
  });

  test('validateEmail - email is null', async () => {
    const result = await validateEmail(null);
    expect(result).rejects.toMatchInlineSnapshot();
  });

  test('validateEmail - email without @', async () => {
    const result = await validateEmail('Alicemail.ru');
    expect(result).rejects.toMatchInlineSnapshot();
  });

  test('validateEmail - email without .', async () => {
    const result = await validateEmail('Alice@mailru');
    expect(result).rejects.toMatchInlineSnapshot();
  });

  test('validateEmail - email without @ и .', async () => {
    const result = await validateEmail('Alicemailru');
    expect(result).rejects.toMatchInlineSnapshot();
  });
});

describe('toMachInlineSnapshot validateAge', () => {
  test('validateAge - valid', async () => {
    const result = await validateAge(34);
    expect(result).toMatchInlineSnapshot();
  });

  test('validateAge - age float', async () => {
    const result = await validateAge(34.58);
    expect(result).rejects.toMatchInlineSnapshot();
  });

  test('validateAge - age string', async () => {
    const result = await validateAge('qwer');
    expect(result).rejects.toMatchInlineSnapshot();
  });

  test('validateAge - age = 18', async () => {
    const result = await validateAge(18);
    expect(result).toMatchInlineSnapshot();
  });

  test('validateAge - age >= 18', async () => {
    const result = await validateAge(19);
    expect(result).toMatchInlineSnapshot();
  });

  test('validateAge - age < 18', async () => {
    const result = await validateAge(17);
    expect(result).rejects.toMatchInlineSnapshot();
  });
});

describe('validateSubscription', () => {
  test('validateSubscription true', async () => {
    const result = await validateSubscription(true);
    expect(result).toMatchInlineSnapshot();
  });

  test('validateSubscription false', async () => {
    const result = await validateSubscription(false);
    expect(result).rejects.toMatchInlineSnapshot();
  });

  test('validateSubscription string', async () => {
    const result = await validateSubscription('qwert');
    expect(result).rejects.toMatchInlineSnapshot();
  });

  test('validateSubscription " "', async () => {
    const result = await validateSubscription(' ');
    expect(result).rejects.toMatchInlineSnapshot();
  });
});
