import { jest } from '@jest/globals';

import {
  validateAge,
  validateEmail,
  validateSubscription,
  validateUsername,
} from './user_data_validator.js';

describe('validateUsername', () => {
  test('validate user name длина > 2', async () => {
    const name = await validateUsername('Alex');
    expect(name).toBe(true);
  });

  test('validate user name длина = 2', async () => {
    const name = await validateUsername('Ai');
    expect(name).toBe(true);
  });

  test('validate user name длина < 2', async () => {
    const name = await validateUsername('i');
    expect(name).toBe(false);
  });

  test('validate user - число, должно выбрасывать ошибку', async () => {
    const name = await validateUsername(1234);
    expect(name).toBe(false);
  });

  test('validate user - null, должно выбрасывать ошибку', async () => {
    const name = await validateUsername(null);
    expect(name).toBe(false);
  });

  test('validate user - undefined, должно выбрасывать ошибку', async () => {
    const name = await validateUsername(undefined);
    expect(name).toBe(false);
  });

  test('validate user -пустая строка', async () => {
    const name = await validateUsername('');
    expect(name).toBe(false);
  });

  test('ожидает 10 мс перед выполнением логики', () => {
    const logger = { info: jest.fn() };
    validateUsername('test', logger);
    expect(logger.info).not.toBeCalled();
    sleep(10);
    expect(logger.info).toBeCalled();
  });

  describe('toMachInlineSnapshot validateEmail', () => {
    test('validateEmail - valid', async () => {
      const result = await validateEmail('Alice@mail.ru');
      expect(result).toBe(true);
    });

    test('validateEmail - email число', async () => {
      const result = await validateEmail(33445);
      expect(result).toBe(false);
    });

    test('validateEmail - email is null', async () => {
      const result = await validateEmail(null);
      expect(result).toBe(false);
    });

    test('validateEmail - email without @', async () => {
      const result = await validateEmail('Alicemail.ru');
      expect(result).toBe(false);
    });

    test('validateEmail - email without .', async () => {
      const result = await validateEmail('Alice@mailru');
      expect(result).toBe(false);
    });

    test('validateEmail - email without @ и .', async () => {
      const result = await validateEmail('Alicemailru');
      expect(result).toBe(false);
    });

    test('validateEmail - ожидает 10 мс перед выполнением логики', async () => {
      const logger = { info: jest.fn() };
      await validateEmail('Alice@mail.ru', logger);

      expect(logger.info).not.toBeCalled();
      sleep(10);
      expect(logger.info).toHaveBeenCalledWith('Alice@mail.ru');
    });
  });

  describe('toMachInlineSnapshot validateAge', () => {
    test('validateAge - valid', async () => {
      const result = await validateAge(34);
      expect(result).toBe(true);
    });

    test('validateAge - age float', async () => {
      const result = await validateAge(34.58);
      expect(result).toBe(true);
    });

    test('validateAge - age string', async () => {
      const result = await validateAge('qwer');
      expect(result).toBe(false);
    });

    test('validateAge - age = 18', async () => {
      const result = await validateAge(18);
      expect(result).toBe(true);
    });

    test('validateAge - age >= 18', async () => {
      const result = await validateAge(19);
      expect(result).toBe(false);
    });

    test('validateAge - age < 18', async () => {
      const result = await validateAge(17);
      expect(result).toBe(false);
    });
  });

  describe('validateSubscription', () => {
    test('validateSubscription true', async () => {
      const result = await validateSubscription(true);
      expect(result).toBe(true);
    });

    test('validateSubscription false', async () => {
      const result = await validateSubscription(false);
      expect(result).toBe(false);
    });

    test('validateSubscription string', async () => {
      const result = await validateSubscription('qwert');
      expect(result).toBe(false);
    });

    test('validateSubscription " "', async () => {
      const result = await validateSubscription(' ');
      expect(result).toBe(false);
    });

    test('validateSubscription - ожидает 10 мс перед выполнением логики', async () => {
      const logger = { info: jest.fn() };
      await validateSubscription(true, logger);
      expect(logger.info).not.toBeCalled();
      sleep(10);
      expect(logger.info).toHaveBeenCalledWith(true);
    });
  });
});
