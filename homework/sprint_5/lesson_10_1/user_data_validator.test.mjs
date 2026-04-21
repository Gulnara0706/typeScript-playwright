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
    expect(name).toBe(false);
  });

  test('validate user name длина < 2', async () => {
    const name = await validateUsername('i');
    expect(name).toBe(false);
  });

  test('validate user - число, должно выбрасывать ошибку', async () => {
    await expect(validateUsername(1234)).rejects.toThrow('Username должно быть строкой');
  });

  test('validate user - null, должно выбрасывать ошибку', async () => {
    await expect(validateUsername(null)).rejects.toThrow('Username должно быть строкой');
  });

  test('validate user - undefined, должно выбрасывать ошибку', async () => {
    await expect(validateUsername(undefined)).rejects.toThrow('Username должно быть строкой');
  });

  test('validate user -пустая строка', async () => {
    const name = await validateUsername('');
    expect(name).toBe(false);
  });

  describe('toMachInlineSnapshot validateEmail', () => {
    test('validateEmail - valid', async () => {
      const result = await validateEmail('Alice@mail.ru');
      expect(result).toBe(true);
    });

    test('validateEmail - email число', async () => {
      await expect(validateEmail(33445)).rejects.toThrow('Email должно быть строкой');
    });

    test('validateEmail - email is null', async () => {
      await expect(validateEmail(null)).rejects.toThrow('Email должно быть строкой');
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
        await expect(validateAge('qwer')).rejects.toThrow('Age должно быть числом');
      });

      test('validateAge - age = 18', async () => {
        const result = await validateAge(18);
        expect(result).toBe(true);
      });

      test('validateAge - age > 18', async () => {
        const result = await validateAge(19);
        expect(result).toBe(true);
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
        await expect(validateSubscription('qwer')).rejects.toThrow(
          'isSubscribed должно быть булевым значением',
        );
      });

      test('validateSubscription " "', async () => {
        await expect(validateSubscription(' ')).rejects.toThrow(
          'isSubscribed должно быть булевым значением',
        );
      });
    });
  });
});
