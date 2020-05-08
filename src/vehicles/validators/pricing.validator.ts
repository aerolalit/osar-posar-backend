import { BadRequestException } from '@nestjs/common';
import {
  registerDecorator,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
  ValidationArguments,
} from 'class-validator';

@ValidatorConstraint({ async: true })
export class IsPricingConstraint implements ValidatorConstraintInterface {
  public validate(values: any[], args: ValidationArguments): boolean {
    const [unitEnum]: any[] = args.constraints;

    for (const value of values) {
      if (typeof value[0] !== 'number' || value[0] < 0) {
        throw new BadRequestException(`pricing.${args.property}: Range should be number > 0`);
      }
      if (typeof value[1] !== 'number' || value[1] < 0) {
        throw new BadRequestException(
          `pricing.${args.property}: Price should be a positive number`,
        );
      }

      const isValidUnit: boolean = Object.keys(unitEnum).some(k => unitEnum[k] === value[2]);
      if (!isValidUnit) {
        throw new BadRequestException(`pricing.${args.property}: Invalid unit for pricing`);
      }
    }

    return true;
  }
}

export function IsPricing(
  unit: object,
  validationOptions?: ValidationOptions,
): (object: object, string: string) => void {
  return (object: object, propertyName: string): void => {
    registerDecorator({
      constraints: [unit],
      options: validationOptions,
      propertyName: propertyName,
      target: object.constructor,
      validator: IsPricingConstraint,
    });
  };
}
