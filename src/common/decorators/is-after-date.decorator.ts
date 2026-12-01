import {
  registerDecorator,
  ValidationArguments,
  ValidationOptions,
} from 'class-validator';

export function IsAfterDate(
  property: string,
  validationOptions?: ValidationOptions,
) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isAfterDate',
      target: object.constructor,
      propertyName,
      constraints: [property],
      options: validationOptions,
      validator: {
        validate(value: unknown, args: ValidationArguments) {
          const [relatedPropertyName] = args.constraints as [string];
          const relatedValue = (args.object as Record<string, unknown>)[
            relatedPropertyName
          ];

          if (!value || !relatedValue) {
            return true;
          }

          const endDate = new Date(value as string | number | Date);
          const startDate = new Date(relatedValue as string | number | Date);

          if (Number.isNaN(endDate.getTime()) || Number.isNaN(startDate.getTime())) {
            return false;
          }

          return endDate.getTime() > startDate.getTime();
        },
        defaultMessage(args: ValidationArguments) {
          const [relatedPropertyName] = args.constraints as [string];
          return `${args.property} phải lớn hơn ${relatedPropertyName}`;
        },
      },
    });
  };
}