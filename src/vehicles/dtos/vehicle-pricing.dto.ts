import { PriceByDistanceUnitEnum } from '../enums';
import { IsPricing } from '../validators';

export class VehiclePricingDto {
  @IsPricing(PriceByDistanceUnitEnum)
  public distance: Array<[number, number, PriceByDistanceUnitEnum]>;
}
