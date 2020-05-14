import { PriceByDistanceUnitEnum } from './../enums';

export interface VehiclePricingInterface {
  distance: Array<[number, number, PriceByDistanceUnitEnum]>;
}
