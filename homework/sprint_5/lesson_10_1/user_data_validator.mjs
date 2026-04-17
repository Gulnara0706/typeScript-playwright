import { jest } from '@jest/globals';
import * as test from 'node:test';
import {
  validateAge,
  validateEmail,
  validateSubscription,
  validateUsername,
} from './user_data_validator.js';

describe('validateUsername', () => {
  test('validate user name длина > 2', async () => {
    const logger = {
      info: () => {},
    };
    const infoSpy = jest.spyOn(logger, 'info');
    const data = await validateUsername('Alex', logger);
    expect(data).toHaveBeenCalledTimes(1);
    expect(infoSpy).toHaveBeenCalledWith('Alex');
    expect(data).toBe(true);
    infoSpy.mockClear();
  });

  test('validate user name длина = 2', async () => {
    const logger = {
      info: () => {},
    };
    const infoSpy = jest.spyOn(logger, 'info');
    const result = await validateUsername('Ai', logger);
    expect(result).toHaveBeenCalledTimes(1);
    expect(data).toBe(false);
    infoSpy.mockClear();
  });

  test('validate user - число, должно выбрасывать ошибку', async () => {
    const logger = {
      info: () => {},
    };
    const infoSpy = jest.spyOn(logger, 'info');
    const result = await validateUsername(1234, logger).rejects.toThrow(
      'Username должно быть строкой',
    );
    expect(result).toHaveBeenCalledTimes(1);
    expect(result).toHaveBeenCalledWith(1234);
    infoSpy.mockClear();
  });

  test('validate user - null, должно выбрасывать ошибку', async () => {
    const logger = {
      info: () => {},
    };
    const infoSpy = jest.spyOn(logger, 'info');
    const result = await validateUsername(null, logger).rejects.toThrow(
      'Username должно быть строкой',
    );
    expect(result).toHaveBeenCalledTimes(1);
    expect(result).toHaveBeenCalledWith(null);
    infoSpy.mockClear();
  });

  test('validate user - undefined, должно выбрасывать ошибку', async () => {
    const logger = {
      info: () => {},
    };
    const infoSpy = jest.spyOn(logger, 'info');
    const result = await validateUsername(undefined, logger).rejects.toThrow(
      'Username должно быть строкой',
    );
    expect(result).toHaveBeenCalledTimes(1);
    expect(result).toHaveBeenCalledWith(undefined);
    infoSpy.mockClear();
  });

  test('validate user -пустая строка', async () => {
    const logger = {
      info: () => {},
    };
    const infoSpy = jest.spyOn(logger, 'info');
    const result = await validateUsername('', logger);
    expect(result).toHaveBeenCalledTimes(1);
    expect(result).toHaveBeenCalledWith('');
    infoSpy.mockClear();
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
      const logger = {
        info: () => {},
      };
      const infoSpy = jest.spyOn(logger, 'info');
      const result = await validateEmail('Alice@mail.ru', logger);
      expect(result).toHaveBeenCalledTimes(1);
      expect(result).toHaveBeenCalledWith('Alice@mail.ru');
      expect(result).toBe(true);
      infoSpy.mockClear();
    });

    test('validateEmail - email число', async () => {
      const logger = {
        info: () => {},
      };
      const infoSpy = jest.spyOn(logger, 'info');
      const result = await validateEmail(33445, logger).rejects.toThrow(
        'Email должно быть строкой',
      );
      expect(result).toHaveBeenCalledTimes(1);
      expect(result).toHaveBeenCalledWith(33445);
      expect(result).toBe(false);
      infoSpy.mockClear();
    });

    test('validateEmail - email is null', async () => {
      const logger = {
        info: () => {},
      };
      const infoSpy = jest.spyOn(logger, 'info');
      const result = await validateEmail(null, logger).rejects.toThrow('Email должно быть строкой');
      expect(result).toHaveBeenCalledTimes(1);
      expect(result).toHaveBeenCalledWith(null);
      expect(result).toBe(false);
      infoSpy.mockClear();
    });

    test('validateEmail - email without @', async () => {
      const logger = {
        info: () => {},
      };
      const infoSpy = jest.spyOn(logger, 'info');
      const result = await validateEmail('Alicemail.ru', logger);
      expect(result).toHaveBeenCalledTimes(1);
      expect(result).toHaveBeenCalledWith('Alicemail.ru');
      expect(result).toBe(false);
      infoSpy.mockClear();
    });

    test('validateEmail - email without .', async () => {
      const logger = {
        info: () => {},
      };
      const infoSpy = jest.spyOn(logger, 'info');
      const result = await validateEmail('Alice@mailru', logger);
      expect(result).toHaveBeenCalledTimes(1);
      expect(result).toHaveBeenCalledWith('Alice@mailru');
      expect(result).toBe(false);
      infoSpy.mockClear();
    });

    test('validateEmail - email without @ и .', async () => {
      const logger = {
        info: () => {},
      };
      const infoSpy = jest.spyOn(logger, 'info');
      const result = await validateEmail('Alicemailru', logger);
      expect(result).toHaveBeenCalledTimes(1);
      expect(result).toHaveBeenCalledWith('Alicemailru');
      expect(result).toBe(false);
      infoSpy.mockClear();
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
      const logger = {
        info: () => {},
      };
      const infoSpy = jest.spyOn(logger, 'info');
      const result = await validateAge(34, logger);
      expect(result).toHaveBeenCalledTimes(1);
      expect(result).toHaveBeenCalledWith(34);
      expect(result).toBe(true);
      infoSpy.mockClear();
    });

    test('validateAge - age float', async () => {
      const logger = {
        info: () => {},
      };
      const infoSpy = jest.spyOn(logger, 'info');
      const result = await validateAge(34.58, logger);
      expect(result).toHaveBeenCalledTimes(1);
      expect(result).toHaveBeenCalledWith(34.58);
      expect(result).toBe(true);
      infoSpy.mockClear();
    });

    test('validateAge - age string', async () => {
      const logger = {
        info: () => {},
      };
      const infoSpy = jest.spyOn(logger, 'info');
      const result = await validateAge('qwer', logger);
      expect(result).toHaveBeenCalledTimes(1);
      expect(result).toHaveBeenCalledWith('qwer').reject.toThrow('Age должно быть числом');
      expect(result).toBe(false);
      infoSpy.mockClear();
    });

    test('validateAge - age = 18', async () => {
      const logger = {
        info: () => {},
      };
      const infoSpy = jest.spyOn(logger, 'info');
      const result = await validateAge(18, logger);
      expect(result).toHaveBeenCalledTimes(1);
      expect(result).toHaveBeenCalledWith(18);
      expect(result).toBe(true);
      infoSpy.mockClear();
    });

    test('validateAge - age >= 18', async () => {
      const logger = {
        info: () => {},
      };
      const infoSpy = jest.spyOn(logger, 'info');
      const result = await validateAge(19, logger);
      expect(result).toHaveBeenCalledTimes(1);
      expect(result).toHaveBeenCalledWith(19);
      expect(result).toBe(true);
      infoSpy.mockClear();
    });

    test('validateAge - age < 18', async () => {
      const logger = {
        info: () => {},
      };
      const infoSpy = jest.spyOn(logger, 'info');
      const result = await validateAge(17, logger);
      expect(result).toHaveBeenCalledTimes(1);
      expect(result).toHaveBeenCalledWith(17);
      expect(result).toBe(false);
      infoSpy.mockClear();
    });
  });

  describe('validateSubscription', () => {
    test('validateSubscription true', async () => {
      const logger = {
        info: () => {},
      };
      const infoSpy = jest.spyOn(logger, 'info');
      const result = await validateSubscription(true, logger);
      expect(result).toHaveBeenCalledTimes(1);
      expect(result).toHaveBeenCalledWith(true);
      expect(result).toBe(true);
      infoSpy.mockClear();
    });

    test('validateSubscription false', async () => {
      const logger = {
        info: () => {},
      };
      const infoSpy = jest.spyOn(logger, 'info');
      const result = await validateSubscription(false, logger);
      expect(result).toHaveBeenCalledTimes(1);
      expect(result).toHaveBeenCalledWith(false);
      expect(result).toBe(false);
      infoSpy.mockClear();
    });

    test('validateSubscription string', async () => {
      const logger = {
        info: () => {},
      };
      const infoSpy = jest.spyOn(logger, 'info');
      const result = await validateSubscription('qwert', logger).rejects.toThrow(
        'isSubscribed должно быть булевым значением',
      );
      expect(result).toHaveBeenCalledTimes(1);
      expect(result).toHaveBeenCalledWith('qwert');
      expect(result).toBe(false);
      infoSpy.mockClear();
    });

    test('validateSubscription " "', async () => {
      const logger = {
        info: () => {},
      };
      const infoSpy = jest.spyOn(logger, 'info');
      const result = await validateSubscription(' ', logger).rejects.toThrow(
        'isSubscribed должно быть булевым значением',
      );
      expect(result).toHaveBeenCalledTimes(1);
      expect(result).toHaveBeenCalledWith(' ');
      expect(result).toBe(false);
      infoSpy.mockClear();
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
