import { registerDecorator, ValidationOptions } from 'class-validator';

export function checkNationalCode(nationalCode: string): boolean {
  if (!/^\d{10}$/.test(nationalCode)) {
    return false;
  }

  if (/^(\d)\1{9}$/.test(nationalCode)) {
    return false;
  }

  const checksum = Number(nationalCode[9]);

  const sum = [...nationalCode.slice(0, 9)].reduce(
    (total, digit, index) => total + Number(digit) * (10 - index),
    0,
  );

  const remainder = sum % 11;

  const expectedChecksum = remainder < 2 ? remainder : 11 - remainder;

  return checksum === expectedChecksum;
}

export function IsNationalCode(
  validationOptions?: ValidationOptions,
): PropertyDecorator {
  return (target: object, propertyKey: string | symbol) => {
    registerDecorator({
      name: 'isNationalCode',
      target: target.constructor,
      propertyName: propertyKey.toString(),
      options: validationOptions,
      validator: {
        validate(value: unknown): boolean {
          return typeof value === 'string' && checkNationalCode(value);
        },
        defaultMessage(): string {
          return 'Please provide a valid Iranian national code.';
        },
      },
    });
  };
}
